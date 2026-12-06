import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

// Reusable Section Builder layouts (CMS > Pages / Blog > Section Builder > "Layout templates").
// `layout` = { version, sections: [...], sectionOrder: { desktop, mobile } } - built by the CMS frontend.
@Entity('layout_templates')
export class LayoutTemplate {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 120 })
  name: string;

  // 'page' (CMS pages) or 'blog' - a template is only offered where it was made
  @Column({ type: 'varchar', length: 20, default: 'page' })
  scope: string;

  @Column({ type: 'json' })
  layout: any;

  @Column({ type: 'varchar', length: 255, nullable: true })
  created_by: string;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}
