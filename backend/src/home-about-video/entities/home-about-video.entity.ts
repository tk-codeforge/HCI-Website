import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('home_about_video')
export class HomeAboutVideo {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ default: "Let''s build your dream space." }) // Added an extra apostrophe here
title: string;

@Column({ type: 'varchar', length: 2, default: 'h1' })
title_tag: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ nullable: true })
  image: string; // Fallback image

    @Column({ type: 'varchar', length: 255, nullable: true })
  image_alt: string;

  @Column({ nullable: true })
  video: string; // 3D MP4 Video

  @Column({ default: true })
  show_video_desktop: boolean;

  @Column({ default: true })
  show_video_mobile: boolean;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @Column({ type: 'varchar', length: 255, nullable: true })
poster: string;
}