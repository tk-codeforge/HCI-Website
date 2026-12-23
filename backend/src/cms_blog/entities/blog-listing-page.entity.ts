import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';

/**
 * One row per /blog?page=N page that the admin has created in the CMS.
 * Only page numbers that exist in this table are served on the public site;
 * every other page number returns 404.
 */
@Entity('blog_listing_pages')
export class BlogListingPage {
  @PrimaryGeneratedColumn() id: number;

  @Column({ type: 'int', unique: true }) page_number: number;

  /** When true the page lists every published blog (post_ids is ignored). */
  @Column({ type: 'boolean', default: false }) show_all: boolean;

  /** Ordered blog ids shown on this page when show_all is false. */
  @Column({ type: 'simple-json', nullable: true }) post_ids: number[] | null;

   @Column({ type: 'simple-json', nullable: true }) known_ids: number[] | null;

  @CreateDateColumn() created_at: Date;
  @UpdateDateColumn() updated_at: Date;
}
