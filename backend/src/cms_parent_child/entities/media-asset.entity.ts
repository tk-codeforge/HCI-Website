import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';

@Entity('media_assets')
export class MediaAsset {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 255 })
  filename: string;

  @Column({ type: 'varchar', length: 100, default: 'parent-child' })
  folder: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  original_name: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  alt_text: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  mime_type: string;

  @Column({ type: 'bigint', default: 0 })
  size_bytes: number;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @Column({ type: 'varchar', length: 255, nullable: true })
title: string;

@Column({ type: 'text', nullable: true })
description: string;

@Column({ type: 'boolean', default: false })
is_draft: boolean;

@Column({ type: 'int', nullable: true })
width: number;

@Column({ type: 'int', nullable: true })
height: number;

@Column({ type: 'boolean', default: false })
  is_trashed: boolean;

  @Column({ type: 'boolean', nullable: true })
  draft_before_trash: boolean | null;

  @Column({ type: 'timestamp', nullable: true })
  trashed_at: Date | null;

  @Column({ type: 'varchar', length: 255, nullable: true })
  trashed_by: string | null;
}
