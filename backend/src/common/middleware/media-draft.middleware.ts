// import type { NextFunction, Request, Response } from 'express';
// import * as fs from 'node:fs';
// import * as path from 'node:path';
// import * as zlib from 'node:zlib';
// import { DataSource } from 'typeorm';
// import { MediaAsset } from '../../cms_parent_child/entities/media-asset.entity';

// const CACHE_TTL_MS = 60_000;
// const MAX_CACHE_ENTRIES = 20_000;

// interface DraftCacheEntry {
//   isDraft: boolean;
//   expiresAt: number;
// }

// const draftStatusCache = new Map<string, DraftCacheEntry>();
// const inFlightLookups = new Map<string, Promise<boolean>>();
// const imageDimensionsCache = new Map<string, {
//   width: number;
//   height: number;
//   size: number;
//   modifiedAt: number;
// }>();

// function cacheKey(folder: string, filename: string): string {
//   return `${folder}/${filename}`;
// }

// // The site's existing WebP negotiation can serve a sibling .webp file for a
// // .jpg/.png URL. Treat those same-basename files as one public image so Draft
// // cannot be bypassed by requesting the optimized sibling URL directly.
// function relatedFilenames(filename: string): string[] {
//   const extension = filename.match(/\.[^.]+$/)?.[0]?.toLowerCase();
//   const stem = extension ? filename.slice(0, -extension.length) : filename;
//   if (extension === '.webp') {
//     return [filename, `${stem}.jpg`, `${stem}.jpeg`, `${stem}.png`];
//   }
//   if (extension === '.jpg' || extension === '.jpeg' || extension === '.png') {
//     return [filename, `${stem}.webp`];
//   }
//   return [filename];
// }

// /** Remove cached status after a Draft/Publish action or permanent deletion. */
// export function invalidateMediaDraftCache(
//   folder: string,
//   filename: string,
// ): void {
//   for (const relatedFilename of relatedFilenames(filename)) {
//     const relatedKey = cacheKey(folder, relatedFilename);
//     draftStatusCache.delete(relatedKey);
//     imageDimensionsCache.delete(relatedKey);
//   }
// }

// function trimCache(): void {
//   while (draftStatusCache.size > MAX_CACHE_ENTRIES) {
//     const oldestKey = draftStatusCache.keys().next().value;
//     if (!oldestKey) break;
//     draftStatusCache.delete(oldestKey);
//   }
// }

// function parseMediaPath(requestPath: string): { folder: string; filename: string } | null {
//   let decodedPath: string;
//   try {
//     decodedPath = decodeURIComponent(requestPath);
//   } catch {
//     return null;
//   }

//   const segments = decodedPath.split('/').filter(Boolean);
//   if (segments.length !== 2) return null;

//   const [folder, filename] = segments;
//   if (
//     !folder ||
//     !/^[a-zA-Z0-9_-]+$/.test(folder) ||
//     !filename ||
//     filename !== filename.split(/[\\/]/).pop() ||
//     filename === '.' ||
//     filename === '..' ||
//     filename.startsWith('.')
//   ) {
//     return null;
//   }

//   if (!/\.(?:jpe?g|png|webp|gif|avif|svg)$/i.test(filename)) {
//     return null;
//   }

//   return { folder, filename };
// }

// function parseImageDimensions(filePath: string): { width: number; height: number } {
//   // Only a small header is needed for common image formats; never load the full
//   // source image into memory while hiding a Draft asset.
//   const header = Buffer.alloc(512 * 1024);
//   let descriptor: number | undefined;
//   let bytesRead = 0;

//   try {
//     descriptor = fs.openSync(filePath, 'r');
//     bytesRead = fs.readSync(descriptor, header, 0, header.length, 0);
//   } catch {
//     return { width: 300, height: 150 };
//   } finally {
//     if (descriptor !== undefined) fs.closeSync(descriptor);
//   }

//   // PNG
//   if (bytesRead >= 24 && header.toString('ascii', 1, 4) === 'PNG') {
//     return {
//       width: Math.max(1, header.readUInt32BE(16)),
//       height: Math.max(1, header.readUInt32BE(20)),
//     };
//   }

//   // GIF
//   if (bytesRead >= 10 && /^GIF8[79]a$/.test(header.toString('ascii', 0, 6))) {
//     return {
//       width: Math.max(1, header.readUInt16LE(6)),
//       height: Math.max(1, header.readUInt16LE(8)),
//     };
//   }

//   // JPEG: find a Start Of Frame marker containing the dimensions.
//   if (bytesRead >= 4 && header[0] === 0xff && header[1] === 0xd8) {
//     const sofMarkers = new Set([0xc0, 0xc1, 0xc2, 0xc3, 0xc5, 0xc6, 0xc7, 0xc9, 0xca, 0xcb, 0xcd, 0xce, 0xcf]);
//     let offset = 2;
//     while (offset + 9 < bytesRead) {
//       if (header[offset] !== 0xff) {
//         offset++;
//         continue;
//       }
//       while (offset < bytesRead && header[offset] === 0xff) offset++;
//       if (offset >= bytesRead) break;
//       const marker = header[offset++];
//       if (marker === 0xd8 || marker === 0xd9 || (marker >= 0xd0 && marker <= 0xd7)) continue;
//       if (offset + 2 > bytesRead) break;
//       const segmentLength = header.readUInt16BE(offset);
//       if (segmentLength < 2 || offset + segmentLength > bytesRead) break;
//       if (sofMarkers.has(marker) && segmentLength >= 7) {
//         return {
//           height: Math.max(1, header.readUInt16BE(offset + 3)),
//           width: Math.max(1, header.readUInt16BE(offset + 5)),
//         };
//       }
//       offset += segmentLength;
//     }
//   }

//   // WebP (VP8X, VP8, and VP8L bitstream headers).
//   if (bytesRead >= 30 && header.toString('ascii', 0, 4) === 'RIFF' && header.toString('ascii', 8, 12) === 'WEBP') {
//     const chunk = header.toString('ascii', 12, 16);
//     if (chunk === 'VP8X' && bytesRead >= 30) {
//       return {
//         width: 1 + header[24] + (header[25] << 8) + (header[26] << 16),
//         height: 1 + header[27] + (header[28] << 8) + (header[29] << 16),
//       };
//     }
//     if (chunk === 'VP8 ' && bytesRead >= 30 && header[23] === 0x9d && header[24] === 0x01 && header[25] === 0x2a) {
//       return {
//         width: Math.max(1, header.readUInt16LE(26) & 0x3fff),
//         height: Math.max(1, header.readUInt16LE(28) & 0x3fff),
//       };
//     }
//     if (chunk === 'VP8L' && bytesRead >= 25 && header[20] === 0x2f) {
//       const b1 = header[21];
//       const b2 = header[22];
//       const b3 = header[23];
//       const b4 = header[24];
//       return {
//         width: 1 + (b1 & 0x3f) + ((b2 & 0x0f) << 6),
//         height: 1 + ((b2 & 0xf0) >> 4) + (b3 << 4) + ((b4 & 0x03) << 12),
//       };
//     }
//   }

//   // AVIF: the image spatial-extents property (ispe) stores width/height.
//   if (bytesRead >= 24 && header.toString('ascii', 4, 8) === 'ftyp') {
//     const ispeIndex = header.indexOf('ispe', 8, 'ascii');
//     if (ispeIndex >= 0 && ispeIndex + 16 <= bytesRead) {
//       return {
//         width: Math.max(1, header.readUInt32BE(ispeIndex + 8)),
//         height: Math.max(1, header.readUInt32BE(ispeIndex + 12)),
//       };
//     }
//   }

//   // SVG and less common formats: respect explicit dimensions or the viewBox.
//   const textHeader = header.toString('utf8', 0, bytesRead);
//   const svgTag = textHeader.match(/<svg\b[^>]*>/i)?.[0];
//   if (svgTag) {
//     const width = svgTag.match(/\bwidth=["']([0-9.]+)/i);
//     const height = svgTag.match(/\bheight=["']([0-9.]+)/i);
//     if (width && height) {
//       return { width: Math.max(1, Math.round(Number(width[1]))), height: Math.max(1, Math.round(Number(height[1]))) };
//     }
//     const viewBox = svgTag.match(/\bviewBox=["']\s*[-0-9.]+[ ,]+[-0-9.]+[ ,]+([0-9.]+)[ ,]+([0-9.]+)/i);
//     if (viewBox) {
//       return { width: Math.max(1, Math.round(Number(viewBox[1]))), height: Math.max(1, Math.round(Number(viewBox[2]))) };
//     }
//   }

//   // A conservative fallback retains a normal image slot rather than a 1x1
//   // intrinsic image when a format's dimensions cannot be read from its header.
//   return { width: 300, height: 150 };
// }

// function readImageDimensions(
//   folder: string,
//   filename: string,
//   filePath: string,
// ): { width: number; height: number } {
//   const key = cacheKey(folder, filename);
//   try {
//     const stats = fs.statSync(filePath);
//     const cached = imageDimensionsCache.get(key);
//     if (cached && cached.size === stats.size && cached.modifiedAt === stats.mtimeMs) {
//       return { width: cached.width, height: cached.height };
//     }

//     const dimensions = parseImageDimensions(filePath);
//     imageDimensionsCache.set(key, {
//       ...dimensions,
//       size: stats.size,
//       modifiedAt: stats.mtimeMs,
//     });
//     if (imageDimensionsCache.size > MAX_CACHE_ENTRIES) {
//       const oldestKey = imageDimensionsCache.keys().next().value;
//       if (oldestKey) imageDimensionsCache.delete(oldestKey);
//     }
//     return dimensions;
//   } catch {
//     return { width: 300, height: 150 };
//   }
// }

// // --- Transparent PNG placeholder -------------------------------------------
// // A PNG (not SVG) is returned for Draft images because Next.js' /_next/image
// // optimizer rejects SVG sources and then keeps serving its old cached copy of
// // the real image. A PNG is accepted and replaces that cached copy.
// const MAX_PLACEHOLDER_SIDE = 1600;
// const transparentPngCache = new Map<string, Buffer>();

// const crcTable = (() => {
//   const table = new Uint32Array(256);
//   for (let n = 0; n < 256; n++) {
//     let c = n;
//     for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
//     table[n] = c >>> 0;
//   }
//   return table;
// })();

// function crc32(buffer: Buffer): number {
//   let c = 0xffffffff;
//   for (let i = 0; i < buffer.length; i++) c = crcTable[(c ^ buffer[i]) & 0xff] ^ (c >>> 8);
//   return (c ^ 0xffffffff) >>> 0;
// }

// function pngChunk(type: string, data: Buffer): Buffer {
//   const length = Buffer.alloc(4);
//   length.writeUInt32BE(data.length);
//   const typeAndData = Buffer.concat([Buffer.from(type, 'ascii'), data]);
//   const crc = Buffer.alloc(4);
//   crc.writeUInt32BE(crc32(typeAndData));
//   return Buffer.concat([length, typeAndData, crc]);
// }

// // 1-bit palette PNG whose only colour is fully transparent (a few hundred bytes).
// function buildTransparentPng(width: number, height: number): Buffer {
//   const header = Buffer.alloc(13);
//   header.writeUInt32BE(width, 0);
//   header.writeUInt32BE(height, 4);
//   header[8] = 1; // bit depth
//   header[9] = 3; // colour type: palette
//   const rowBytes = 1 + Math.ceil(width / 8);
//   const pixels = zlib.deflateSync(Buffer.alloc(rowBytes * height), { level: 9 });

//   return Buffer.concat([
//     Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
//     pngChunk('IHDR', header),
//     pngChunk('PLTE', Buffer.from([0, 0, 0])),
//     pngChunk('tRNS', Buffer.from([0])),
//     pngChunk('IDAT', pixels),
//     pngChunk('IEND', Buffer.alloc(0)),
//   ]);
// }

// function sendTransparentImage(
//   req: Request,
//   res: Response,
//   folder: string,
//   filename: string,
//   sourceFilePath: string,
// ): void {
//   // Keep the original aspect ratio so layouts without fixed sizes do not collapse.
//   const source = readImageDimensions(folder, filename, sourceFilePath);
//   const scale = Math.min(1, MAX_PLACEHOLDER_SIDE / Math.max(source.width, source.height));
//   const width = Math.max(1, Math.round(source.width * scale));
//   const height = Math.max(1, Math.round(source.height * scale));

//   const key = `${width}x${height}`;
//   let body = transparentPngCache.get(key);
//   if (!body) {
//     body = buildTransparentPng(width, height);
//     if (transparentPngCache.size >= 200) transparentPngCache.clear();
//     transparentPngCache.set(key, body);
//   }

//   res.status(200);
//   res.setHeader('Content-Type', 'image/png');
//   res.setHeader('Content-Length', String(body.length));
//   res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
//   res.setHeader('Pragma', 'no-cache');
//   res.setHeader('Expires', '0');
//   res.end(req.method === 'HEAD' ? undefined : body);
// }

// /**
//  * Blocks public delivery of images marked Draft in media_assets.
//  * Files with no MediaAsset row are treated as Published for backward
//  * compatibility, so existing uploads remain visible until explicitly drafted.
//  * Mount this before WebP negotiation and the existing /uploads static handler.
//  */
// export function mediaDraftGuardMiddleware(dataSource: DataSource, uploadsDirectory: string) {
//   const repository = dataSource.getRepository(MediaAsset);
//   const uploadsRoot = path.resolve(uploadsDirectory);

//   async function readDraftStatus(folder: string, filename: string): Promise<boolean> {
//     const related = relatedFilenames(filename);
//     const rows = await repository.find({
//       where: related.map((relatedFilename) => ({
//         folder,
//         filename: relatedFilename,
//       })),
//       select: ['id', 'is_draft'],
//     });
//     return rows.some((row) => Boolean(row.is_draft));
//   }

//   return async function guardDraftMedia(
//     req: Request,
//     res: Response,
//     next: NextFunction,
//   ): Promise<void> {
//     if (req.method !== 'GET' && req.method !== 'HEAD') {
//       next();
//       return;
//     }

//     const parsed = parseMediaPath(req.path);
//     if (!parsed) {
//       next();
//       return;
//     }

//     const { folder, filename } = parsed;
//     const key = cacheKey(folder, filename);
//     const now = Date.now();
//     const cached = draftStatusCache.get(key);

//     if (cached) {
//       // Refresh LRU ordering while keeping the original expiry timestamp.
//       draftStatusCache.delete(key);
//       draftStatusCache.set(key, cached);
//       if (cached.expiresAt > now) {
//         if (cached.isDraft) sendTransparentImage(req, res, folder, filename, path.resolve(uploadsRoot, folder, filename));
//         else next();
//         return;
//       }
//     }

//     try {
//       let lookup = inFlightLookups.get(key);
//       if (!lookup) {
//         lookup = readDraftStatus(folder, filename);
//         inFlightLookups.set(key, lookup);
//       }

//       const isDraft = await lookup;
//       draftStatusCache.set(key, {
//         isDraft,
//         expiresAt: Date.now() + CACHE_TTL_MS,
//       });
//       trimCache();

//       if (isDraft) sendTransparentImage(req, res, folder, filename, path.resolve(uploadsRoot, folder, filename));
//       else next();
//     } catch (error) {
//       // Fail open for unknown/untracked media to protect existing page delivery.
//       // A previously-known Draft stays blocked even during a temporary DB error.
//       console.error('[Media Draft Guard] Could not read media status:', error);
//       if (cached?.isDraft) sendTransparentImage(req, res, folder, filename, path.resolve(uploadsRoot, folder, filename));
//       else next();
//     } finally {
//       inFlightLookups.delete(key);
//     }
//   };
// }




import type { NextFunction, Request, Response } from 'express';
import * as fs from 'node:fs';
import * as path from 'node:path';
import * as zlib from 'node:zlib';
import { DataSource } from 'typeorm';
import { MediaAsset } from '../../cms_parent_child/entities/media-asset.entity';

const CACHE_TTL_MS = 60_000;
const MAX_CACHE_ENTRIES = 20_000;

interface DraftCacheEntry {
  isDraft: boolean;
  expiresAt: number;
}

const draftStatusCache = new Map<string, DraftCacheEntry>();
const inFlightLookups = new Map<string, Promise<boolean>>();
const imageDimensionsCache = new Map<string, {
  width: number;
  height: number;
  size: number;
  modifiedAt: number;
}>();

function cacheKey(folder: string, filename: string): string {
  return `${folder}/${filename}`;
}

// The site's existing WebP negotiation can serve a sibling .webp file for a
// .jpg/.png URL. Treat those same-basename files as one public image so Draft
// cannot be bypassed by requesting the optimized sibling URL directly.
function relatedFilenames(filename: string): string[] {
  const extension = filename.match(/\.[^.]+$/)?.[0]?.toLowerCase();
  const stem = extension ? filename.slice(0, -extension.length) : filename;
  if (extension === '.webp') {
    return [filename, `${stem}.jpg`, `${stem}.jpeg`, `${stem}.png`];
  }
  if (extension === '.jpg' || extension === '.jpeg' || extension === '.png') {
    return [filename, `${stem}.webp`];
  }
  return [filename];
}

/** Remove cached status after a Draft/Publish action or permanent deletion. */
export function invalidateMediaDraftCache(
  folder: string,
  filename: string,
): void {
  for (const relatedFilename of relatedFilenames(filename)) {
    const relatedKey = cacheKey(folder, relatedFilename);
    draftStatusCache.delete(relatedKey);
    imageDimensionsCache.delete(relatedKey);
  }
}

function trimCache(): void {
  while (draftStatusCache.size > MAX_CACHE_ENTRIES) {
    const oldestKey = draftStatusCache.keys().next().value;
    if (!oldestKey) break;
    draftStatusCache.delete(oldestKey);
  }
}

function parseMediaPath(requestPath: string): { folder: string; filename: string } | null {
  let decodedPath: string;
  try {
    decodedPath = decodeURIComponent(requestPath);
  } catch {
    return null;
  }

  const segments = decodedPath.split('/').filter(Boolean);
  if (segments.length !== 2) return null;

  const [folder, filename] = segments;
  if (
    !folder ||
    !/^[a-zA-Z0-9_-]+$/.test(folder) ||
    !filename ||
    filename !== filename.split(/[\\/]/).pop() ||
    filename === '.' ||
    filename === '..' ||
    filename.startsWith('.')
  ) {
    return null;
  }

  if (!/\.(?:jpe?g|png|webp|gif|avif|svg|mp4|webm|mov|m4v)$/i.test(filename)) {
    return null;
  }

  return { folder, filename };
}

function parseImageDimensions(filePath: string): { width: number; height: number } {
  // Only a small header is needed for common image formats; never load the full
  // source image into memory while hiding a Draft asset.
  const header = Buffer.alloc(512 * 1024);
  let descriptor: number | undefined;
  let bytesRead = 0;

  try {
    descriptor = fs.openSync(filePath, 'r');
    bytesRead = fs.readSync(descriptor, header, 0, header.length, 0);
  } catch {
    return { width: 300, height: 150 };
  } finally {
    if (descriptor !== undefined) fs.closeSync(descriptor);
  }

  // PNG
  if (bytesRead >= 24 && header.toString('ascii', 1, 4) === 'PNG') {
    return {
      width: Math.max(1, header.readUInt32BE(16)),
      height: Math.max(1, header.readUInt32BE(20)),
    };
  }

  // GIF
  if (bytesRead >= 10 && /^GIF8[79]a$/.test(header.toString('ascii', 0, 6))) {
    return {
      width: Math.max(1, header.readUInt16LE(6)),
      height: Math.max(1, header.readUInt16LE(8)),
    };
  }

  // JPEG: find a Start Of Frame marker containing the dimensions.
  if (bytesRead >= 4 && header[0] === 0xff && header[1] === 0xd8) {
    const sofMarkers = new Set([0xc0, 0xc1, 0xc2, 0xc3, 0xc5, 0xc6, 0xc7, 0xc9, 0xca, 0xcb, 0xcd, 0xce, 0xcf]);
    let offset = 2;
    while (offset + 9 < bytesRead) {
      if (header[offset] !== 0xff) {
        offset++;
        continue;
      }
      while (offset < bytesRead && header[offset] === 0xff) offset++;
      if (offset >= bytesRead) break;
      const marker = header[offset++];
      if (marker === 0xd8 || marker === 0xd9 || (marker >= 0xd0 && marker <= 0xd7)) continue;
      if (offset + 2 > bytesRead) break;
      const segmentLength = header.readUInt16BE(offset);
      if (segmentLength < 2 || offset + segmentLength > bytesRead) break;
      if (sofMarkers.has(marker) && segmentLength >= 7) {
        return {
          height: Math.max(1, header.readUInt16BE(offset + 3)),
          width: Math.max(1, header.readUInt16BE(offset + 5)),
        };
      }
      offset += segmentLength;
    }
  }

  // WebP (VP8X, VP8, and VP8L bitstream headers).
  if (bytesRead >= 30 && header.toString('ascii', 0, 4) === 'RIFF' && header.toString('ascii', 8, 12) === 'WEBP') {
    const chunk = header.toString('ascii', 12, 16);
    if (chunk === 'VP8X' && bytesRead >= 30) {
      return {
        width: 1 + header[24] + (header[25] << 8) + (header[26] << 16),
        height: 1 + header[27] + (header[28] << 8) + (header[29] << 16),
      };
    }
    if (chunk === 'VP8 ' && bytesRead >= 30 && header[23] === 0x9d && header[24] === 0x01 && header[25] === 0x2a) {
      return {
        width: Math.max(1, header.readUInt16LE(26) & 0x3fff),
        height: Math.max(1, header.readUInt16LE(28) & 0x3fff),
      };
    }
    if (chunk === 'VP8L' && bytesRead >= 25 && header[20] === 0x2f) {
      const b1 = header[21];
      const b2 = header[22];
      const b3 = header[23];
      const b4 = header[24];
      return {
        width: 1 + (b1 & 0x3f) + ((b2 & 0x0f) << 6),
        height: 1 + ((b2 & 0xf0) >> 4) + (b3 << 4) + ((b4 & 0x03) << 12),
      };
    }
  }

  // AVIF: the image spatial-extents property (ispe) stores width/height.
  if (bytesRead >= 24 && header.toString('ascii', 4, 8) === 'ftyp') {
    const ispeIndex = header.indexOf('ispe', 8, 'ascii');
    if (ispeIndex >= 0 && ispeIndex + 16 <= bytesRead) {
      return {
        width: Math.max(1, header.readUInt32BE(ispeIndex + 8)),
        height: Math.max(1, header.readUInt32BE(ispeIndex + 12)),
      };
    }
  }

  // SVG and less common formats: respect explicit dimensions or the viewBox.
  const textHeader = header.toString('utf8', 0, bytesRead);
  const svgTag = textHeader.match(/<svg\b[^>]*>/i)?.[0];
  if (svgTag) {
    const width = svgTag.match(/\bwidth=["']([0-9.]+)/i);
    const height = svgTag.match(/\bheight=["']([0-9.]+)/i);
    if (width && height) {
      return { width: Math.max(1, Math.round(Number(width[1]))), height: Math.max(1, Math.round(Number(height[1]))) };
    }
    const viewBox = svgTag.match(/\bviewBox=["']\s*[-0-9.]+[ ,]+[-0-9.]+[ ,]+([0-9.]+)[ ,]+([0-9.]+)/i);
    if (viewBox) {
      return { width: Math.max(1, Math.round(Number(viewBox[1]))), height: Math.max(1, Math.round(Number(viewBox[2]))) };
    }
  }

  // A conservative fallback retains a normal image slot rather than a 1x1
  // intrinsic image when a format's dimensions cannot be read from its header.
  return { width: 300, height: 150 };
}

function readImageDimensions(
  folder: string,
  filename: string,
  filePath: string,
): { width: number; height: number } {
  const key = cacheKey(folder, filename);
  try {
    const stats = fs.statSync(filePath);
    const cached = imageDimensionsCache.get(key);
    if (cached && cached.size === stats.size && cached.modifiedAt === stats.mtimeMs) {
      return { width: cached.width, height: cached.height };
    }

    const dimensions = parseImageDimensions(filePath);
    imageDimensionsCache.set(key, {
      ...dimensions,
      size: stats.size,
      modifiedAt: stats.mtimeMs,
    });
    if (imageDimensionsCache.size > MAX_CACHE_ENTRIES) {
      const oldestKey = imageDimensionsCache.keys().next().value;
      if (oldestKey) imageDimensionsCache.delete(oldestKey);
    }
    return dimensions;
  } catch {
    return { width: 300, height: 150 };
  }
}

// --- Transparent PNG placeholder -------------------------------------------
// A PNG (not SVG) is returned for Draft images because Next.js' /_next/image
// optimizer rejects SVG sources and then keeps serving its old cached copy of
// the real image. A PNG is accepted and replaces that cached copy.
const MAX_PLACEHOLDER_SIDE = 1600;
const transparentPngCache = new Map<string, Buffer>();

const crcTable = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(buffer: Buffer): number {
  let c = 0xffffffff;
  for (let i = 0; i < buffer.length; i++) c = crcTable[(c ^ buffer[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function pngChunk(type: string, data: Buffer): Buffer {
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length);
  const typeAndData = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(typeAndData));
  return Buffer.concat([length, typeAndData, crc]);
}

// 1-bit palette PNG whose only colour is fully transparent (a few hundred bytes).
function buildTransparentPng(width: number, height: number): Buffer {
  const header = Buffer.alloc(13);
  header.writeUInt32BE(width, 0);
  header.writeUInt32BE(height, 4);
  header[8] = 1; // bit depth
  header[9] = 3; // colour type: palette
  const rowBytes = 1 + Math.ceil(width / 8);
  const pixels = zlib.deflateSync(Buffer.alloc(rowBytes * height), { level: 9 });

  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    pngChunk('IHDR', header),
    pngChunk('PLTE', Buffer.from([0, 0, 0])),
    pngChunk('tRNS', Buffer.from([0])),
    pngChunk('IDAT', pixels),
    pngChunk('IEND', Buffer.alloc(0)),
  ]);
}

function sendTransparentImage(
  req: Request,
  res: Response,
  folder: string,
  filename: string,
  sourceFilePath: string,
): void {
  // Keep the original aspect ratio so layouts without fixed sizes do not collapse.

  if (/\.(?:mp4|webm|mov|m4v)$/i.test(filename)) {
    res.status(404).end();
    return;
  }
  const source = readImageDimensions(folder, filename, sourceFilePath);
  const scale = Math.min(1, MAX_PLACEHOLDER_SIDE / Math.max(source.width, source.height));
  const width = Math.max(1, Math.round(source.width * scale));
  const height = Math.max(1, Math.round(source.height * scale));

  const key = `${width}x${height}`;
  let body = transparentPngCache.get(key);
  if (!body) {
    body = buildTransparentPng(width, height);
    if (transparentPngCache.size >= 200) transparentPngCache.clear();
    transparentPngCache.set(key, body);
  }

  res.status(200);
  res.setHeader('Content-Type', 'image/png');
  res.setHeader('Content-Length', String(body.length));
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Expires', '0');
  res.end(req.method === 'HEAD' ? undefined : body);
}

/**
 * Blocks public delivery of images marked Draft in media_assets.
 * Files with no MediaAsset row are treated as Published for backward
 * compatibility, so existing uploads remain visible until explicitly drafted.
 * Mount this before WebP negotiation and the existing /uploads static handler.
 */
export function mediaDraftGuardMiddleware(dataSource: DataSource, uploadsDirectory: string) {
  const repository = dataSource.getRepository(MediaAsset);
  const uploadsRoot = path.resolve(uploadsDirectory);

  async function readDraftStatus(folder: string, filename: string): Promise<boolean> {
    const related = relatedFilenames(filename);
    const rows = await repository.find({
      where: related.map((relatedFilename) => ({
        folder,
        filename: relatedFilename,
      })),
      select: ['id', 'is_draft', 'is_trashed'],
    });
    return rows.some((row) => Boolean(row.is_draft || row.is_trashed));
  }

  return async function guardDraftMedia(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      next();
      return;
    }

    const parsed = parseMediaPath(req.path);
    if (!parsed) {
      next();
      return;
    }

    const { folder, filename } = parsed;
    const key = cacheKey(folder, filename);
    const now = Date.now();
    const cached = draftStatusCache.get(key);

    if (cached) {
      // Refresh LRU ordering while keeping the original expiry timestamp.
      draftStatusCache.delete(key);
      draftStatusCache.set(key, cached);
      if (cached.expiresAt > now) {
        if (cached.isDraft) sendTransparentImage(req, res, folder, filename, path.resolve(uploadsRoot, folder, filename));
        else next();
        return;
      }
    }

    try {
      let lookup = inFlightLookups.get(key);
      if (!lookup) {
        lookup = readDraftStatus(folder, filename);
        inFlightLookups.set(key, lookup);
      }

      const isDraft = await lookup;
      draftStatusCache.set(key, {
        isDraft,
        expiresAt: Date.now() + CACHE_TTL_MS,
      });
      trimCache();

      if (isDraft) sendTransparentImage(req, res, folder, filename, path.resolve(uploadsRoot, folder, filename));
      else next();
    } catch (error) {
      // Fail open for unknown/untracked media to protect existing page delivery.
      // A previously-known Draft stays blocked even during a temporary DB error.
      console.error('[Media Draft Guard] Could not read media status:', error);
      if (cached?.isDraft) sendTransparentImage(req, res, folder, filename, path.resolve(uploadsRoot, folder, filename));
      else next();
    } finally {
      inFlightLookups.delete(key);
    }
  };
}