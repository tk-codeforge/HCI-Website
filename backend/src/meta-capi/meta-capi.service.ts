import { BadRequestException, Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import type { Request } from 'express';
import { LandingReplica } from '../landing-replica/landing-replica.entity';

const ALLOWED_HOSTS = ['hcinterior.in', 'www.hcinterior.in', 'staging.hcinterior.in', 'localhost'];
const PIXEL_INIT = /fbq\(\s*['"]init['"]\s*,\s*['"](\d{10,20})['"]/;

@Injectable()
export class MetaCapiService {
  private readonly logger = new Logger(MetaCapiService.name);
  private readonly sent = new Set<string>();

  constructor(
    @InjectRepository(LandingReplica) private readonly replicas: Repository<LandingReplica>,
  ) {}

  private clean(value: unknown, max = 500): string {
    return typeof value === 'string' ? value.trim().slice(0, max) : '';
  }

  // The replica's own pixel (from its CMS code) wins; META_CAPI_PIXEL_ID is the fallback.
  private async resolvePixelId(slug: string): Promise<string> {
    if (slug) {
      const row = await this.replicas.findOne({ where: { slug: slug.toLowerCase(), is_active: true } });
      if (row?.meta_pixel_enabled && row.meta_pixel_code) {
        const code = row.meta_pixel_code.replace(/<!--[\s\S]*?-->/g, '');
        const match = code.match(PIXEL_INIT);
        if (match) return match[1];
      }
    }
    return process.env.META_CAPI_PIXEL_ID || '';
  }

  async sendLead(body: any, req: Request) {
    const eventId = this.clean(body?.event_id, 100);
    if (!/^[\w-]{8,100}$/.test(eventId)) throw new BadRequestException('Invalid event_id');

    const sourceUrl = this.clean(body?.event_source_url, 2000);
    let host = '';
    try {
      host = new URL(sourceUrl).hostname;
    } catch {
      throw new BadRequestException('Invalid event_source_url');
    }
    if (!ALLOWED_HOSTS.includes(host)) throw new BadRequestException('Source not allowed');

    if (this.sent.has(eventId)) return { ok: true, duplicate: true };

    const token = process.env.META_CAPI_ACCESS_TOKEN;
    const pixelId = await this.resolvePixelId(this.clean(body?.replica_slug, 200));
    if (!token || !pixelId) {
      this.logger.error('Meta CAPI not configured: set META_CAPI_ACCESS_TOKEN and META_CAPI_PIXEL_ID');
      return { ok: false, reason: 'not_configured' };
    }

    const forwarded = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
    const userData: Record<string, string> = {
      client_ip_address: forwarded || req.socket?.remoteAddress || '',
      client_user_agent: String(req.headers['user-agent'] || ''),
    };
    const fbp = this.clean(body?.fbp, 200);
    const fbc = this.clean(body?.fbc, 400);
    if (fbp) userData.fbp = fbp;
    if (fbc) userData.fbc = fbc;

    const payload: Record<string, unknown> = {
      data: [
        {
          event_name: 'Lead',
          event_time: Math.floor(Date.now() / 1000),
          event_id: eventId,
          action_source: 'website',
          event_source_url: sourceUrl,
          user_data: userData,
        },
      ],
    };
    if (process.env.META_CAPI_TEST_EVENT_CODE) payload.test_event_code = process.env.META_CAPI_TEST_EVENT_CODE;

    const version = process.env.META_CAPI_API_VERSION || 'v25.0';
    const response = await fetch(
      `https://graph.facebook.com/${version}/${pixelId}/events?access_token=${encodeURIComponent(token)}`,
      { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) },
    );
    const result: any = await response.json().catch(() => ({}));

    if (!response.ok) {
      this.logger.error(`Meta CAPI ${response.status} (pixel ${pixelId}): ${JSON.stringify(result)}`);
      return { ok: false, status: response.status };
    }

    this.sent.add(eventId);
    if (this.sent.size > 5000) this.sent.clear();
    this.logger.log(`Lead sent to pixel ${pixelId}, events_received=${result.events_received}, trace=${result.fbtrace_id}`);
    return { ok: true, events_received: result.events_received };
  }
}