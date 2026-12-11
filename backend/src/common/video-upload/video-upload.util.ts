// import { BadRequestException } from '@nestjs/common';
// import { existsSync, unlinkSync } from 'fs';
// import { extname } from 'path';

// export const VIDEO_MAX_BYTES = 10 * 1024 * 1024; // 10 MB
// const ALLOWED_VIDEO_MIME = ['video/mp4', 'video/webm'];
// const ALLOWED_VIDEO_EXT = ['.mp4', '.webm'];

// function removeFile(file?: Express.Multer.File) {
//   try {
//     if (file?.path && existsSync(file.path)) unlinkSync(file.path);
//   } catch {
//     /* ignore clean-up errors */
//   }
// }

// /**
//  * Task 32: only MP4 / WebM videos, max 10 MB.
//  * On failure the uploaded video (and any other files from the same request,
//  * e.g. the poster) are deleted from disk and a 400 is thrown.
//  * Does nothing when no video was uploaded.
//  */
// export function assertValidVideoUpload(
//   video?: Express.Multer.File,
//   otherFiles: Array<Express.Multer.File | undefined> = [],
// ) {
//   if (!video) return;

//   const ext = extname(video.originalname || '').toLowerCase();
//   const typeOk = ALLOWED_VIDEO_MIME.includes(video.mimetype) && ALLOWED_VIDEO_EXT.includes(ext);
//   const sizeOk = video.size <= VIDEO_MAX_BYTES;

//   if (typeOk && sizeOk) return;

//   removeFile(video);
//   otherFiles.forEach(removeFile);

//   throw new BadRequestException(
//     !typeOk
//       ? 'Only MP4 and WebM videos are allowed.'
//       : `Video must be ${VIDEO_MAX_BYTES / 1024 / 1024} MB or smaller.`,
//   );
// }



import { BadRequestException } from '@nestjs/common';
import { existsSync, unlinkSync } from 'fs';
import { extname } from 'path';

export const VIDEO_MAX_BYTES = 10 * 1024 * 1024; // 10 MB
const ALLOWED_VIDEO_MIME = ['video/mp4', 'video/webm'];
const ALLOWED_VIDEO_EXT = ['.mp4', '.webm'];

function removeFile(file?: Express.Multer.File) {
  try {
    if (file?.path && existsSync(file.path)) unlinkSync(file.path);
  } catch {
    /* ignore clean-up errors */
  }
}

/**
 * Task 32: only MP4 / WebM videos, max 10 MB.
 * On failure the uploaded video (and any other files from the same request,
 * e.g. the poster) are deleted from disk and a 400 is thrown.
 * Does nothing when no video was uploaded.
 */
export function assertValidVideoUpload(
  video?: Express.Multer.File,
  otherFiles: Array<Express.Multer.File | undefined> = [],
) {
  if (!video) return;

  const ext = extname(video.originalname || '').toLowerCase();
  const typeOk = ALLOWED_VIDEO_MIME.includes(video.mimetype) && ALLOWED_VIDEO_EXT.includes(ext);
  const sizeOk = video.size <= VIDEO_MAX_BYTES;

  if (typeOk && sizeOk) return;

  removeFile(video);
  otherFiles.forEach(removeFile);

  throw new BadRequestException(
    !typeOk
      ? 'Only MP4 and WebM videos are allowed.'
      : `Video must be ${VIDEO_MAX_BYTES / 1024 / 1024} MB or smaller.`,
  );
}
