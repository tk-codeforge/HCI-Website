import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, Index } from 'typeorm';

/**
 * Extra images for ANY page of the website, keyed by its URL path (the same key the SEO Tag screen uses),
 * e.g. '/', '/about-us', '/faq', '/blog/my-post'.
 *  - featured_image      : thumbnail + the picture shown when the page link is shared
 *  - banner_desktop      : optional wide banner (replaces the page's own banner on tablet/desktop)
 *  - banner_mobile       : optional portrait banner for phones
 *  - banner_visible_on   : devices that show the banner. null = all devices
 */
@Entity('page_media')
export class PageMedia {
  @PrimaryGeneratedColumn()
  id: number;

  @Index({ unique: true })
  @Column({ type: 'varchar', length: 255 })
  page_path: string;

  @Column({ type: 'varchar', length: 500, nullable: true })
  featured_image: string | null;

  @Column({ type: 'varchar', length: 255, nullable: true })
  featured_image_alt: string | null;

  @Column({ type: 'varchar', length: 500, nullable: true })
  banner_desktop: string | null;

  @Column({ type: 'varchar', length: 500, nullable: true })
  banner_mobile: string | null;

  @Column({ type: 'varchar', length: 255, nullable: true })
  banner_alt: string | null;

  @Column({ type: 'json', nullable: true })
  banner_visible_on: string[] | null;

  @Column({ type: 'varchar', length: 255, nullable: true })
  updated_by: string | null;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}
