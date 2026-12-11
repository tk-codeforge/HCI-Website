import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';

@Entity('blog_categories')
export class BlogCategory {
  @PrimaryGeneratedColumn() id: number;
  @Column({ type: 'varchar', length: 180 }) name: string;
  @Column({ type: 'varchar', length: 200, unique: true }) slug: string;
  @Column({ type: 'varchar', length: 255, nullable: true }) h1: string | null;
  @Column({ type: 'text', nullable: true }) intro: string | null;
  @Column({ type: 'varchar', length: 255, nullable: true }) meta_title: string | null;
  @Column({ type: 'text', nullable: true }) meta_description: string | null;
  @Column({ type: 'int', default: 0 }) sort_order: number;
  @CreateDateColumn() created_at: Date;
  @UpdateDateColumn() updated_at: Date;
}
