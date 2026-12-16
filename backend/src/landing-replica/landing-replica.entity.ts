// import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';

// // One row per replica of /design-your-dream-space or /estimator-for-home.
// // A replica has its own slug, phone numbers, SEO, header/body codes and content, and it never
// // writes to the original page's tables, so the originals stay exactly as they are.
// @Entity('landing_replica')
// export class LandingReplica {
//   @PrimaryGeneratedColumn()
//   id: number;

//   // 'design-your-dream-space' | 'estimator-for-home'
//   @Column({ type: 'varchar', length: 40 })
//   source_page: string;

//   @Column({ type: 'varchar', length: 150 })
//   name: string;

//   // public URL is /<slug>
//   @Column({ type: 'varchar', length: 160, unique: true })
//   slug: string;

//   // 10-digit Indian mobile numbers (without +91)
//   @Column({ type: 'varchar', length: 15 })
//   phone: string;

//   @Column({ type: 'varchar', length: 15, nullable: true })
//   whatsapp: string | null;

//   @Column({ type: 'varchar', length: 255, nullable: true })
//   meta_title: string | null;

//   @Column({ type: 'text', nullable: true })
//   meta_description: string | null;

//   @Column({ type: 'tinyint', width: 1, default: 0 })
//   noindex: boolean;

//   // Optional custom codes for THIS replica only (empty by default = no pixel / no analytics).
//   @Column({ type: 'longtext', nullable: true })
//   head_code: string | null;

//   @Column({ type: 'longtext', nullable: true })
//   body_code: string | null;

//   // design-your-dream-space: key of this replica's row in cms_landing_page (e.g. "replica-3").
//   @Column({ type: 'varchar', length: 120, nullable: true })
//   content_key: string | null;

//   // estimator-for-home: this replica's own copy of the estimator page content.
//   @Column({ type: 'json', nullable: true })
//   content: Record<string, any> | null;

//   @Column({ type: 'tinyint', width: 1, default: 1 })
//   is_active: boolean;

//   @CreateDateColumn()
//   created_at: Date;

//   @UpdateDateColumn()
//   updated_at: Date;
// }




import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';

// One row per replica of /design-your-dream-space or /estimator-for-home.
// A replica has its own slug, phone numbers, SEO, header/body codes and content, and it never
// writes to the original page's tables, so the originals stay exactly as they are.
@Entity('landing_replica')
export class LandingReplica {
  @PrimaryGeneratedColumn()
  id: number;

  // 'design-your-dream-space' | 'estimator-for-home'
  @Column({ type: 'varchar', length: 40 })
  source_page: string;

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

  @Column({ type: 'tinyint', width: 1, default: 0 })
  noindex: boolean;

  // Optional custom codes for THIS replica only. These are independent of the
  // individual tracking integrations below and remain empty on newly-created replicas.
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

  // design-your-dream-space: key of this replica's row in cms_landing_page (e.g. "replica-3").
  @Column({ type: 'varchar', length: 120, nullable: true })
  content_key: string | null;

  // estimator-for-home: this replica's own copy of the estimator page content.
  @Column({ type: 'json', nullable: true })
  content: Record<string, any> | null;

@Column({ type: 'varchar', length: 500, nullable: true })
  thank_you_redirect_url: string | null;


  @Column({ type: 'tinyint', width: 1, default: 1 })
  is_active: boolean;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}
