import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
} from 'typeorm';

export type NotFoundLogStatus = 'open' | 'ignored' | 'redirected';

/**
 * One row per URL that returned 404 (page not found) on the public website.
 * hits = how many times that URL was opened while it was a 404.
 */
@Entity('not_found_logs')
export class NotFoundLog {
  @PrimaryGeneratedColumn()
  id: number;

  // Path + query exactly as first seen, e.g. /old-page or /product/gallery?id=114
  @Column({ type: 'varchar', length: 500 })
  url: string;

  // sha1 of the lower-cased url, so /Old-Page and /old-page count as one row
  @Index('UQ_not_found_logs_url_hash', { unique: true })
  @Column({ type: 'char', length: 40 })
  url_hash: string;

  @Index('IDX_not_found_logs_hits')
  @Column({ type: 'int', unsigned: true, default: 1 })
  hits: number;

  // Page the visitor came from on the latest hit (helps find broken internal links)
  @Column({ type: 'varchar', length: 500, nullable: true })
  last_referrer: string | null;

  // open = still a 404, redirected = an active redirect now exists, ignored = hidden by CMS user
  @Index('IDX_not_found_logs_status')
  @Column({ type: 'varchar', length: 20, default: 'open' })
  status: NotFoundLogStatus;

  @CreateDateColumn({ type: 'datetime' })
  first_seen_at: Date;

  @Index('IDX_not_found_logs_last_seen')
  @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  last_seen_at: Date;
}
