// import { Entity, PrimaryGeneratedColumn, Column, UpdateDateColumn } from 'typeorm';

// // Single row (id = 1): section heading + the pages the slider is shown on.
// @Entity('brand_partner_settings')
// export class BrandPartnerSetting {
//   @PrimaryGeneratedColumn()
//   id: number;

//   @Column({ type: 'varchar', length: 150, default: 'Brands We Work With' })
//   heading: string;

//   @Column({ type: 'varchar', length: 255, nullable: true })
//   subheading: string;

//   // master switch for the whole section
//   @Column({ type: 'boolean', default: true })
//   enabled: boolean;

//   // page paths the slider is shown on, e.g. ["/", "/about-us"]
//   @Column({ type: 'json', nullable: true })
//   pages: string[];

//   @UpdateDateColumn()
//   updated_at: Date;
// }




import { Entity, PrimaryGeneratedColumn, Column, UpdateDateColumn } from 'typeorm';

// Single row (id = 1): section heading + the pages the slider is shown on.
@Entity('brand_partner_settings')
export class BrandPartnerSetting {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 150, default: 'Brands We Work With' })
  heading: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  subheading: string;

  // Rich (GrapesJS) versions. null = never edited, so the plain fields above are used.
  @Column({ type: 'text', nullable: true })
  heading_html: string | null;

  @Column({ type: 'text', nullable: true })
  subheading_html: string | null;

  // master switch for the whole section
  @Column({ type: 'boolean', default: true })
  enabled: boolean;

  // page paths the slider is shown on, e.g. ["/", "/about-us"]
  @Column({ type: 'json', nullable: true })
  pages: string[];

  @UpdateDateColumn()
  updated_at: Date;
}
