import * as fs from 'node:fs';
import * as path from 'node:path';

let cachedRoot: string | undefined;

/**
 * Single source of truth for the uploads folder.
 * Multer writes to ./uploads (process.cwd()), so that location is checked first.
 */
export function getUploadsRoot(): string {
  if (cachedRoot) return cachedRoot;

  const candidates = [
    path.resolve(process.cwd(), 'uploads'),
    path.resolve(process.cwd(), 'backend', 'uploads'),
    path.resolve(__dirname, '..', '..', '..', 'uploads'),
    path.resolve(__dirname, '..', '..', '..', '..', 'uploads'),
  ];

  cachedRoot = candidates.find((dir) => fs.existsSync(dir)) ?? candidates[0];
  return cachedRoot;
}