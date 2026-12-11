import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
} from 'typeorm';

export type BrokenLinkSourceType = 'page' | 'basic_page' | 'blog';
export type BrokenLinkResult = 'broken' | 'redirect' | 'error';
export type BrokenLinkStatus = 'open' | 'ignored';

/**
 * One row per problem link found inside a published page or blog.
 * The same link used on 3 pages = 3 rows (so the editor sees every page to fix).
 * Rows are rebuilt by every scan: a link that is fixed (or removed) disappears on the next scan.
 */
@Entity('broken_links')
@Index('UQ_broken_links_source_link', ['source_type', 'source_id', 'link_hash'], { unique: true })
export class BrokenLink {
  @PrimaryGeneratedColumn()
  id: number;

  // page = cms_pages (/<slug>), basic_page = cms_basic_pages (/p/<slug>), blog = cms_blog (/blog/<slug>)
  @Index('IDX_broken_links_source_type')
  @Column({ type: 'varchar', length: 20 })
  source_type: BrokenLinkSourceType;

  @Column({ type: 'int' })
  source_id: number;

  @Column({ type: 'varchar', length: 255, default: '' })
  source_title: string;

  // Public URL of the page the link sits on, e.g. /blog/my-post
  @Column({ type: 'varchar', length: 500, nullable: true })
  source_path: string | null;

  // CMS screen where this page/blog is edited, e.g. /cms/blog
  @Column({ type: 'varchar', length: 200 })
  edit_path: string;

  // The link exactly as the editor typed it
  @Column({ type: 'varchar', length: 1000 })
  link_url: string;

  // What is really requested: "/path?query" for internal links, the full URL for external links
  @Column({ type: 'varchar', length: 1000 })
  target: string;

  @Column({ type: 'char', length: 40 })
  link_hash: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  link_text: string | null;

  @Column({ type: 'varchar', length: 10 })
  link_kind: 'internal' | 'external';

  // broken = 404/410, redirect = link redirects somewhere else, error = server error / could not connect
  @Index('IDX_broken_links_result')
  @Column({ type: 'varchar', length: 10 })
  result: BrokenLinkResult;

  @Column({ type: 'int', nullable: true })
  http_status: number | null;

  // Where the link ends up after redirects
  @Column({ type: 'varchar', length: 1000, nullable: true })
  redirect_to: string | null;

  @Column({ type: 'varchar', length: 255, nullable: true })
  error_message: string | null;

  // open = needs fixing, ignored = hidden by a CMS user
  @Index('IDX_broken_links_status')
  @Column({ type: 'varchar', length: 10, default: 'open' })
  status: BrokenLinkStatus;

  // Id of the scan that last saw this row (rows of older scans are cleaned up)
  @Column({ type: 'int', default: 0 })
  scan_run_id: number;

  @CreateDateColumn({ type: 'datetime' })
  first_found_at: Date;

  @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  last_checked_at: Date;
}
