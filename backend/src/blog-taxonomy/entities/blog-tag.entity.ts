import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('blog_tags')
export class BlogTag {
  @PrimaryGeneratedColumn() id: number;
  @Column({ type: 'varchar', length: 180, unique: true }) name: string;
  @Column({ type: 'varchar', length: 200, unique: true }) slug: string;
  @CreateDateColumn() created_at: Date;
}
