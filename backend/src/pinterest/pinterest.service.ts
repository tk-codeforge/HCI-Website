import {
  BadGatewayException,
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
  ServiceUnavailableException,
  UnauthorizedException,
} from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, LessThan } from 'typeorm';
import {
  createCipheriv,
  createDecipheriv,
  createHash,
  randomBytes,
} from 'crypto';
import { PinterestConnection } from './entities/pinterest-connection.entity';
import { PinterestOAuthState } from './entities/pinterest-oauth-state.entity';
import { PinterestPinLog } from './entities/pinterest-pin-log.entity';

const PINTEREST_API = 'https://api.pinterest.com/v5';
const PINTEREST_OAUTH = 'https://www.pinterest.com/oauth/';
const REQUIRED_SCOPES = [
  'boards:read',
  'boards:write',
  'pins:read',
  'pins:write',
  'user_accounts:read',
];
const CONNECTION_ID = 1;
const STATE_TTL_MS = 10 * 60 * 1000;
const TOKEN_REFRESH_SKEW_MS = 5 * 60 * 1000;

interface PinterestTokenResponse {
  access_token: string;
  refresh_token?: string;
  expires_in?: number;
  refresh_token_expires_in?: number;
  scope?: string;
}

@Injectable()
export class PinterestService {
  constructor(
    private readonly httpService: HttpService,
    @InjectRepository(PinterestConnection)
    private readonly connectionRepo: Repository<PinterestConnection>,
    @InjectRepository(PinterestOAuthState)
    private readonly stateRepo: Repository<PinterestOAuthState>,
    @InjectRepository(PinterestPinLog)
    private readonly pinLogRepo: Repository<PinterestPinLog>,
  ) {}

  private requiredEnv(name: string): string {
    const value = String(process.env[name] || '').trim();
    if (!value) {
      throw new ServiceUnavailableException(`Pinterest is not configured. Set ${name} in the backend environment.`);
    }
    return value;
  }

  private getClientCredentials() {
    return {
      clientId: this.requiredEnv('PINTEREST_CLIENT_ID'),
      clientSecret: this.requiredEnv('PINTEREST_CLIENT_SECRET'),
      redirectUri: this.requiredEnv('PINTEREST_REDIRECT_URI'),
    };
  }

  private getFrontendBaseUrl(): URL {
    const value = this.requiredEnv('FRONTEND_BASE_URL');
    try {
      const url = new URL(value);
      if (!['https:', 'http:'].includes(url.protocol)) throw new Error('Unsupported protocol');
      return url;
    } catch {
      throw new ServiceUnavailableException('FRONTEND_BASE_URL must be a valid absolute HTTP(S) URL.');
    }
  }

  private encryptionKey(): Buffer {
    const raw = this.requiredEnv('PINTEREST_TOKEN_ENCRYPTION_KEY');
    let key: Buffer;
    if (/^[a-f0-9]{64}$/i.test(raw)) {
      key = Buffer.from(raw, 'hex');
    } else {
      key = Buffer.from(raw, 'base64');
    }
    if (key.length !== 32) {
      throw new ServiceUnavailableException(
        'PINTEREST_TOKEN_ENCRYPTION_KEY must decode to exactly 32 bytes. Generate it with: openssl rand -hex 32',
      );
    }
    return key;
  }

  private encryptToken(value: string): string {
    const iv = randomBytes(12);
    const cipher = createCipheriv('aes-256-gcm', this.encryptionKey(), iv);
    const encrypted = Buffer.concat([cipher.update(value, 'utf8'), cipher.final()]);
    const tag = cipher.getAuthTag();
    return `v1.${iv.toString('base64')}.${tag.toString('base64')}.${encrypted.toString('base64')}`;
  }

  private decryptToken(value: string): string {
    try {
      const [version, ivPart, tagPart, encryptedPart] = String(value).split('.');
      if (version !== 'v1' || !ivPart || !tagPart || !encryptedPart) throw new Error('Invalid token envelope');
      const decipher = createDecipheriv(
        'aes-256-gcm',
        this.encryptionKey(),
        Buffer.from(ivPart, 'base64'),
      );
      decipher.setAuthTag(Buffer.from(tagPart, 'base64'));
      return Buffer.concat([
        decipher.update(Buffer.from(encryptedPart, 'base64')),
        decipher.final(),
      ]).toString('utf8');
    } catch {
      throw new ServiceUnavailableException(
        'The stored Pinterest credentials could not be decrypted. Check that PINTEREST_TOKEN_ENCRYPTION_KEY has not changed.',
      );
    }
  }

  private hashState(state: string): string {
    return createHash('sha256').update(state).digest('hex');
  }

  private safeReturnTo(value: string | undefined): string {
    const requested = String(value || '/cms/blog').trim();
    const frontend = this.getFrontendBaseUrl();
    let parsed: URL;
    try {
      parsed = new URL(requested, frontend);
    } catch {
      throw new BadRequestException('Invalid Pinterest returnTo path.');
    }
    // Only return to same-origin CMS pages; prevents open redirects.
    if (
      parsed.origin !== frontend.origin ||
      !parsed.pathname.startsWith('/cms/') ||
      parsed.pathname.startsWith('//') ||
      requested.includes('\\')
    ) {
      throw new BadRequestException('Pinterest can only return to an HCI CMS page.');
    }
    return `${parsed.pathname}${parsed.search}${parsed.hash}`.slice(0, 500);
  }

  buildFrontendReturnUrl(returnTo: string, result: 'connected' | 'denied' | 'error'): string {
    const target = new URL(this.safeReturnTo(returnTo), this.getFrontendBaseUrl());
    target.searchParams.set('pinterest', result);
    return target.toString();
  }

  async getStatus() {
    const row = await this.connectionRepo.findOne({ where: { id: CONNECTION_ID } });
    return {
      connected: !!row?.access_token_encrypted,
      accountName: row?.account_name || null,
      connectedBy: row?.connected_by || null,
      connectedAt: row?.connected_at || null,
      scopes: row?.granted_scopes ? row.granted_scopes.split(/[ ,]+/).filter(Boolean) : [],
      reconnectRequired:
        !!row?.access_token_encrypted &&
        !!row?.refresh_token_expires_at &&
        row.refresh_token_expires_at.getTime() <= Date.now(),
    };
  }

  /** Admin: forget the stored Pinterest tokens. Pin history is kept. */
  async disconnect() {
    await this.connectionRepo.delete({ id: CONNECTION_ID });
    return { connected: false };
  }

  /** Recent Pins created from the CMS, newest first. */
  async getPinHistory(limit = 50) {
    const take = Math.min(Math.max(Number(limit) || 50, 1), 200);
    const items = await this.pinLogRepo.find({ order: { created_at: 'DESC' }, take });
    return { items };
  }

  /** Pins already created for this image (any board) so the CMS can warn about duplicates. */
  async findPinsForImage(imageUrl: string) {
    const url = String(imageUrl || '').trim();
    if (!url) return { items: [] };
    const items = await this.pinLogRepo.find({
      where: { image_url: url },
      order: { created_at: 'DESC' },
      take: 20,
    });
    return { items };
  }

  async startConnect(returnTo: string, requestedBy?: string) {
    const { clientId, redirectUri } = this.getClientCredentials();
    // Validate the encryption key now, before sending the Admin through OAuth.
    this.encryptionKey();
    // Validate the configured redirect URI before sending the user to Pinterest.
    try {
      const redirect = new URL(redirectUri);
      if (!['https:', 'http:'].includes(redirect.protocol)) throw new Error('Invalid protocol');
    } catch {
      throw new ServiceUnavailableException('PINTEREST_REDIRECT_URI must be a valid absolute URL.');
    }

    await this.stateRepo.delete({ expires_at: LessThan(new Date()) });
    const state = randomBytes(32).toString('hex');
    await this.stateRepo.save(
      this.stateRepo.create({
        state_hash: this.hashState(state),
        return_to: this.safeReturnTo(returnTo),
        requested_by: requestedBy ? String(requestedBy).slice(0, 150) : null,
        expires_at: new Date(Date.now() + STATE_TTL_MS),
      }),
    );

    const authorization = new URL(PINTEREST_OAUTH);
    authorization.searchParams.set('client_id', clientId);
    authorization.searchParams.set('redirect_uri', redirectUri);
    authorization.searchParams.set('response_type', 'code');
    authorization.searchParams.set('scope', REQUIRED_SCOPES.join(','));
    authorization.searchParams.set('state', state);
    return { authorizationUrl: authorization.toString() };
  }

  /** Validate, delete, and return a one-time state before exchanging the code. */
  async consumeOAuthState(state: string): Promise<{ returnTo: string; requestedBy: string | null }> {
    if (!state || state.length > 200) throw new UnauthorizedException('Invalid Pinterest OAuth state.');
    const stateHash = this.hashState(state);
    const record = await this.stateRepo.findOne({ where: { state_hash: stateHash } });
    if (!record || record.expires_at.getTime() <= Date.now()) {
      if (record) await this.stateRepo.delete({ id: record.id });
      throw new UnauthorizedException('Pinterest authorization expired. Start the connection again.');
    }
    const deleted = await this.stateRepo.delete({ id: record.id, state_hash: stateHash });
    if (!deleted.affected) throw new UnauthorizedException('Pinterest OAuth state has already been used.');
    return { returnTo: record.return_to, requestedBy: record.requested_by };
  }

  private async tokenRequest(
    form: Record<string, string>,
  ): Promise<PinterestTokenResponse> {
    const { clientId, clientSecret } = this.getClientCredentials();
    const body = new URLSearchParams(form).toString();
    try {
      const response = await this.httpService.axiosRef.post<PinterestTokenResponse>(
        `${PINTEREST_API}/oauth/token`,
        body,
        {
          timeout: 20000,
          headers: {
            Authorization: `Basic ${Buffer.from(`${clientId}:${clientSecret}`).toString('base64')}`,
            'Content-Type': 'application/x-www-form-urlencoded',
            Accept: 'application/json',
          },
        },
      );
      if (!response.data?.access_token) throw new Error('Pinterest did not return an access token.');
      return response.data;
    } catch (error: any) {
      const providerMessage = error?.response?.data?.message || error?.response?.data?.error_description;
      throw new BadGatewayException(
        providerMessage
          ? `Pinterest token request failed: ${String(providerMessage).slice(0, 250)}`
          : 'Pinterest token request failed. Check the developer app credentials and redirect URI.',
      );
    }
  }

  async exchangeAuthorizationCode(code: string, connectedBy: string | null = null) {
    const { redirectUri } = this.getClientCredentials();
    const form: Record<string, string> = {
      grant_type: 'authorization_code',
      code,
      redirect_uri: redirectUri,
    };
    // This is required for legacy Pinterest apps; newer apps automatically receive continuous refresh tokens.
    form.continuous_refresh = 'true';
    const tokens = await this.tokenRequest(form);

    let accountName: string | null = null;
    try {
      const account = await this.pinterestGet('/user_account', tokens.access_token);
      accountName = account?.username || account?.business_name || null;
    } catch {
      // Account-name display is optional; successful OAuth and token storage remain valid.
    }

    const existing = await this.connectionRepo.findOne({ where: { id: CONNECTION_ID } });
    const now = new Date();
    const row = existing || this.connectionRepo.create({ id: CONNECTION_ID });
    row.access_token_encrypted = this.encryptToken(tokens.access_token);
    if (tokens.refresh_token) row.refresh_token_encrypted = this.encryptToken(tokens.refresh_token);
    row.access_token_expires_at = tokens.expires_in
      ? new Date(now.getTime() + Number(tokens.expires_in) * 1000)
      : null;
    if (tokens.refresh_token_expires_in) {
      row.refresh_token_expires_at = new Date(now.getTime() + Number(tokens.refresh_token_expires_in) * 1000);
    } else if (tokens.refresh_token) {
      row.refresh_token_expires_at = null;
    }
    row.account_name = accountName;
    row.granted_scopes = tokens.scope || REQUIRED_SCOPES.join(' ');
    row.connected_at = now;
    row.connected_by = connectedBy ? String(connectedBy).slice(0, 150) : null;
    await this.connectionRepo.save(row);
    return { connected: true, accountName };
  }

  private async refreshAccessToken(row: PinterestConnection): Promise<string> {
    if (!row.refresh_token_encrypted) {
      throw new UnauthorizedException('Pinterest authorization has expired. An Admin must reconnect the HCI account.');
    }
    if (row.refresh_token_expires_at && row.refresh_token_expires_at.getTime() <= Date.now()) {
      throw new UnauthorizedException('Pinterest refresh token has expired. An Admin must reconnect the HCI account.');
    }

    const refreshToken = this.decryptToken(row.refresh_token_encrypted);
    const tokens = await this.tokenRequest({
      grant_type: 'refresh_token',
      refresh_token: refreshToken,
    });
    row.access_token_encrypted = this.encryptToken(tokens.access_token);
    if (tokens.refresh_token) row.refresh_token_encrypted = this.encryptToken(tokens.refresh_token);
    row.access_token_expires_at = tokens.expires_in
      ? new Date(Date.now() + Number(tokens.expires_in) * 1000)
      : null;
    if (tokens.refresh_token_expires_in) {
      row.refresh_token_expires_at = new Date(Date.now() + Number(tokens.refresh_token_expires_in) * 1000);
    }
    if (tokens.scope) row.granted_scopes = tokens.scope;
    await this.connectionRepo.save(row);
    return tokens.access_token;
  }

  private async getAccessToken(): Promise<string> {
    const row = await this.connectionRepo.findOne({ where: { id: CONNECTION_ID } });
    if (!row?.access_token_encrypted) {
      throw new NotFoundException('The HCI Pinterest account is not connected. An Admin must connect it first.');
    }

    const expiresSoon = !row.access_token_expires_at ||
      row.access_token_expires_at.getTime() <= Date.now() + TOKEN_REFRESH_SKEW_MS;
    if (expiresSoon) return this.refreshAccessToken(row);
    return this.decryptToken(row.access_token_encrypted);
  }

  private async pinterestRequest<T = any>(
    method: 'GET' | 'POST',
    path: string,
    accessToken: string,
    data?: any,
    params?: Record<string, any>,
  ): Promise<T> {
    try {
      const response = await this.httpService.axiosRef.request<T>({
        method,
        url: `${PINTEREST_API}${path}`,
        data,
        params,
        timeout: 20000,
        headers: {
          Authorization: `Bearer ${accessToken}`,
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
      });
      return response.data;
    } catch (error: any) {
      const status = error?.response?.status;
      const providerMessage = error?.response?.data?.message || error?.response?.data?.error;
      if (status === 401) {
        throw new UnauthorizedException('Pinterest rejected the stored credentials. An Admin may need to reconnect the account.');
      }
      if (status === 403) {
        throw new ForbiddenException(providerMessage || 'The HCI Pinterest account does not have permission for this action.');
      }
      if (status === 404) throw new NotFoundException(providerMessage || 'Pinterest resource not found.');
      throw new BadGatewayException(
        providerMessage
          ? `Pinterest API request failed: ${String(providerMessage).slice(0, 250)}`
          : 'Pinterest API request failed. Check the Pinterest app access tier and granted scopes.',
      );
    }
  }

  private pinterestGet<T = any>(path: string, accessToken: string, params?: Record<string, any>) {
    return this.pinterestRequest<T>('GET', path, accessToken, undefined, params);
  }

  async getBoards() {
    const accessToken = await this.getAccessToken();
    const items: Array<{ id: string; name: string }> = [];
    let bookmark: string | undefined;
    let pageCount = 0;

    do {
      const params: Record<string, any> = { page_size: 250 };
      if (bookmark) params.bookmark = bookmark;
      const result = await this.pinterestGet<any>('/boards', accessToken, params);
      for (const board of Array.isArray(result?.items) ? result.items : []) {
        if (board?.id) items.push({ id: String(board.id), name: String(board.name || 'Untitled board') });
      }
      bookmark = result?.bookmark || undefined;
      pageCount += 1;
    } while (bookmark && pageCount < 10);

    return { items };
  }

  private parseHttpsUrl(value: any, field: string): URL {
    let parsed: URL;
    try {
      parsed = new URL(String(value || '').trim());
    } catch {
      throw new BadRequestException(`${field} must be an absolute HTTPS URL.`);
    }
    if (parsed.protocol !== 'https:' || parsed.username || parsed.password) {
      throw new BadRequestException(`${field} must be a public HTTPS URL without embedded credentials.`);
    }
    return parsed;
  }

  private assertHciDestination(link: string) {
    const target = this.parseHttpsUrl(link, 'link');
    const frontend = this.getFrontendBaseUrl();
    const frontendHost = frontend.hostname.toLowerCase().replace(/^www\./, '');
    const targetHost = target.hostname.toLowerCase().replace(/^www\./, '');
    if (targetHost !== frontendHost && !targetHost.endsWith(`.${frontendHost}`)) {
      throw new BadRequestException('The Pin destination link must point to the HCI website.');
    }
    return target.toString();
  }

  async createPin(body: any, pinnedBy?: string) {
    const boardId = String(body?.boardId || '').trim();
    const title = String(body?.title || '').trim();
    const description = String(body?.description || '').trim();
    const altText = String(body?.altText || title).trim();
    if (!boardId || boardId.length > 100) throw new BadRequestException('A valid Pinterest board is required.');
    if (!title || title.length > 100) throw new BadRequestException('Pin title is required and must be 100 characters or fewer.');
    if (!description || description.length > 500) throw new BadRequestException('Pin description is required and must be 500 characters or fewer.');
    if (!altText || altText.length > 500) throw new BadRequestException('Pin alt text must be 1–500 characters.');

    const image = this.parseHttpsUrl(body?.imageUrl, 'imageUrl');
    const link = this.assertHciDestination(body?.link);
    const accessToken = await this.getAccessToken();

    // Verify that the selected board is visible to the connected HCI Pinterest account.
    const board = await this.pinterestGet<any>(`/boards/${encodeURIComponent(boardId)}`, accessToken);

    const created = await this.pinterestRequest<any>('POST', '/pins', accessToken, {
      board_id: boardId,
      link,
      title,
      description,
      alt_text: altText,
      media_source: {
        source_type: 'image_url',
        url: image.toString(),
        is_standard: true,
      },
    });

    const pinId = created?.id ? String(created.id) : null;
    const pinUrl = created?.url || (pinId ? `https://www.pinterest.com/pin/${pinId}/` : null);

    // History is best-effort: a logging failure must not hide a Pin that Pinterest already created.
    try {
      await this.pinLogRepo.save(
        this.pinLogRepo.create({
          pin_id: pinId,
          pin_url: pinUrl ? String(pinUrl).slice(0, 500) : null,
          board_id: boardId,
          board_name: board?.name ? String(board.name).slice(0, 255) : null,
          title,
          description,
          image_url: image.toString().slice(0, 1000),
          link: link.slice(0, 1000),
          pinned_by: pinnedBy ? String(pinnedBy).slice(0, 150) : null,
        }),
      );
    } catch {
      /* ignore */
    }

    return { id: pinId, url: pinUrl, created: true };
  }
}
