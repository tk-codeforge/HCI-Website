import * as fs from 'node:fs';
import * as path from 'node:path';
import type { NextFunction, Request, Response } from 'express';

/**
 * Path-preserving WebP delivery for Express/NestJS.
 *
 * Mount it at /uploads BEFORE the existing static-file handler.
 * Normal JPEG/PNG URLs can resolve to an optimized sibling .webp file when
 * the browser supports WebP. Legacy uploads whose bytes are WebP but whose
 * filename still ends in .jpg/.png are served with the correct MIME type,
 * without changing their stored URL.
 */

function explicitlyAcceptsWebp(acceptHeader: string | undefined): boolean {
  if (!acceptHeader) return false;

  return acceptHeader.split(',').some((part) => {
    const [mediaType, ...parameters] = part.trim().split(';');

    if (mediaType.trim().toLowerCase() !== 'image/webp') return false;

    const qParameter = parameters.find((parameter) => /^\s*q\s*=/i.test(parameter));
    if (!qParameter) return true;

    const quality = Number(qParameter.split('=')[1]?.trim());
    return Number.isFinite(quality) && quality > 0;
  });
}

function isWithinDirectory(root: string, candidate: string): boolean {
  const relative = path.relative(root, candidate);
  return relative !== '..'
    && !relative.startsWith(`..${path.sep}`)
    && !path.isAbsolute(relative);
}

function hasWebpSignature(filePath: string): boolean {
  let descriptor: number | undefined;

  try {
    descriptor = fs.openSync(filePath, 'r');
    const header = Buffer.alloc(12);
    const bytesRead = fs.readSync(descriptor, header, 0, header.length, 0);

    return (
      bytesRead === 12 &&
      header.toString('ascii', 0, 4) === 'RIFF' &&
      header.toString('ascii', 8, 12) === 'WEBP'
    );
  } catch {
    return false;
  } finally {
    if (descriptor !== undefined) {
      fs.closeSync(descriptor);
    }
  }
}

function forwardFileError(
  error: NodeJS.ErrnoException | null,
  response: Response,
  next: NextFunction,
): void {
  if (!error) return;

  if (response.headersSent) {
    next(error);
    return;
  }

  if (error.code === 'ENOENT' || error.code === 'ENOTDIR') {
    next();
    return;
  }

  next(error);
}

export function webpNegotiationMiddleware(uploadsDirectory: string) {
  const uploadsRoot = path.resolve(uploadsDirectory);

  return function serveWebpWhenSupported(
    req: Request,
    res: Response,
    next: NextFunction,
  ): void {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      next();
      return;
    }

    // req.path is relative to /uploads when this middleware is mounted there.
    let decodedPath: string;
    try {
      decodedPath = decodeURIComponent(req.path);
    } catch {
      next();
      return;
    }

    if (!/\.(jpe?g|png|gif|avif)$/i.test(decodedPath)) {
      next();
      return;
    }

    res.vary('Accept');

    const relativePath = decodedPath.replace(/^[/\\]+/, '');
    const originalPath = path.resolve(uploadsRoot, relativePath);

    if (!isWithinDirectory(uploadsRoot, originalPath)) {
      next();
      return;
    }

    // Older CKEditor uploads may contain WebP bytes with a .jpg/.png filename.
    // Preserve the URL but correct Content-Type so browsers decode the image.
    if (hasWebpSignature(originalPath)) {
      res.sendFile(
        originalPath,
        { headers: { 'Content-Type': 'image/webp' } },
        (error) => forwardFileError(error as NodeJS.ErrnoException | null, res, next),
      );
      return;
    }

    // Existing sibling WebP negotiation is only used for JPEG/PNG originals.
    if (
      !explicitlyAcceptsWebp(req.headers.accept) ||
      !/\.(jpe?g|png)$/i.test(decodedPath)
    ) {
      next();
      return;
    }

    const webpPath = originalPath.replace(/\.(jpe?g|png)$/i, '.webp');

    if (!isWithinDirectory(uploadsRoot, webpPath)) {
      next();
      return;
    }

    res.sendFile(
      webpPath,
      (error) => forwardFileError(error as NodeJS.ErrnoException | null, res, next),
    );
  };
}
