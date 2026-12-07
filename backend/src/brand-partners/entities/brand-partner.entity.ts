import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

// One material brand logo (CMS > Brand Partners).
@Entity('brand_partners')
export class BrandPartner {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 120 })
  name: string;

  // file name only, inside uploads/brand-partners/
  @Column({ type: 'varchar', length: 255 })
  logo: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  logo_alt: string;

  // brand website, opened in a new tab when the logo is clicked
  @Column({ type: 'varchar', length: 500, nullable: true })
  website_url: string;

  @Column({ type: 'int', default: 0 })
  sort_order: number;

  @Column({ type: 'boolean', default: true })
  is_active: boolean;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}
