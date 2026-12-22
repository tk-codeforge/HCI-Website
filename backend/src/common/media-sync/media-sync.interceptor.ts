import { CallHandler, ExecutionContext, Injectable, Logger, NestInterceptor } from '@nestjs/common';
import { Observable } from 'rxjs';
import { mergeMap } from 'rxjs/operators';
import { MediaMetaService } from './media-meta.service';
import { applyMeta, collectPairs, collectStrings } from './media-meta.util';

/** These have their own media handling, or must be returned untouched. */
const SKIP = /media-library|media-sync|upload-image|replace-image|\/auth|\/trash|activity-log|cms-users/i;

@Injectable()
export class MediaSyncInterceptor implements NestInterceptor {
  private readonly logger = new Logger(MediaSyncInterceptor.name);

  constructor(private readonly meta: MediaMetaService) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest();
    const url = String(request.originalUrl || request.url);
    const method = String(request.method).toUpperCase();

    return next.handle().pipe(
      mergeMap(async (body) => {
        try {
          if (SKIP.test(url)) {
            if (method !== 'GET') this.meta.invalidate();
            return body;
          }
          if (method === 'GET') return applyMeta(body, await this.meta.getMap());
          if (['POST', 'PUT', 'PATCH'].includes(method)) {
            // page -> library: only alt texts that were part of this save
            const typed = collectStrings(request.body);
            const fromResponse = collectPairs(body).filter((pair) => typed.has(pair.alt));
            await this.meta.saveAlts([...collectPairs(request.body), ...fromResponse], true);
          }
        } catch (error) {
          this.logger.warn(`Media sync skipped for ${url}: ${error.message}`);
        }
        return body;
      }),
    );
  }
}
