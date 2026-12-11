import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';

@Entity('blog_authors')
export class BlogAuthor {
  @PrimaryGeneratedColumn() id: number;
  @Column({ type: 'varchar', length: 180 }) name: string;
  @Column({ type: 'varchar', length: 255, nullable: true }) photo: string | null;
  @Column({ type: 'varchar', length: 255, nullable: true }) photo_alt: string | null;
  @Column({ type: 'varchar', length: 180, nullable: true }) designation: string | null;
  @Column({ type: 'text', nullable: true }) bio: string | null;
  @CreateDateColumn() created_at: Date;
  @UpdateDateColumn() updated_at: Date;
}
