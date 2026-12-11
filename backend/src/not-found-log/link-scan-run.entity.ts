import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

export type LinkScanStatus = 'running' | 'done' | 'failed';

/** One row per broken-link scan, so the CMS can show "last checked" and progress. */
@Entity('link_scan_runs')
export class LinkScanRun {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 10, default: 'running' })
  status: LinkScanStatus;

  // auto = started by the schedule, manual = "Scan now" button
  @Column({ type: 'varchar', length: 10, default: 'auto' })
  trigger_type: 'auto' | 'manual';

  @Column({ type: 'varchar', length: 255, nullable: true })
  started_by: string | null;

  @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  started_at: Date;

  @Column({ type: 'datetime', nullable: true })
  finished_at: Date | null;

  @Column({ type: 'int', default: 0 })
  pages_scanned: number;

  @Column({ type: 'int', default: 0 })
  links_checked: number;

  @Column({ type: 'int', default: 0 })
  broken_count: number;

  @Column({ type: 'int', default: 0 })
  redirect_count: number;

  @Column({ type: 'int', default: 0 })
  error_count: number;

  @Column({ type: 'varchar', length: 500, nullable: true })
  error: string | null;
}
