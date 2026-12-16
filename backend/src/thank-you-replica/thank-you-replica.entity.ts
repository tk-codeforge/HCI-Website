import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';

// One row per replica of the /thank-you page.
// A replica has its own slug, phone numbers, SEO, tracking codes and content, and it never
// writes to the original thank-you page (cms_content -> redirect_thank_you), so the original
// page stays exactly as it is.
@Entity('thank_you_replica')
export class ThankYouReplica {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 150 })
  name: string;

  // public URL is /<slug>
  @Column({ type: 'varchar', length: 160, unique: true })
  slug: string;

  // 10-digit Indian mobile numbers (without +91)
  @Column({ type: 'varchar', length: 15 })
  phone: string;

  @Column({ type: 'varchar', length: 15, nullable: true })
  whatsapp: string | null;

  @Column({ type: 'varchar', length: 255, nullable: true })
  meta_title: string | null;

  @Column({ type: 'text', nullable: true })
  meta_description: string | null;

  // Thank-you pages should normally stay out of search results.
  @Column({ type: 'tinyint', width: 1, default: 1 })
  noindex: boolean;

  // Optional custom (non-tracking) codes for THIS replica only.
  @Column({ type: 'longtext', nullable: true })
  head_code: string | null;

  @Column({ type: 'longtext', nullable: true })
  body_code: string | null;

  // Page-scoped tracking integrations. Disabled by default on every replica.
  @Column({ type: 'tinyint', width: 1, default: 0 })
  google_analytics_enabled: boolean;

  @Column({ type: 'longtext', nullable: true })
  google_analytics_code: string | null;

  @Column({ type: 'tinyint', width: 1, default: 0 })
  meta_pixel_enabled: boolean;

  @Column({ type: 'longtext', nullable: true })
  meta_pixel_code: string | null;

  @Column({ type: 'tinyint', width: 1, default: 0 })
  conversion_api_enabled: boolean;

  @Column({ type: 'longtext', nullable: true })
  conversion_api_code: string | null;

  // Same shape as the original thank-you page content:
  // { content, buttonText, buttonBgColor, buttonTextColor, buttonFontSize, buttonUrl, buttonNewTab }
  // Copied from the original when the replica is created, then edited independently.
  @Column({ type: 'json', nullable: true })
  content: Record<string, any> | null;

  @Column({ type: 'tinyint', width: 1, default: 1 })
  is_active: boolean;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}
