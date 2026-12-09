import { Column, CreateDateColumn, Entity, Index, PrimaryGeneratedColumn } from 'typeorm';

/** One row per Pin created from the CMS (used for the history list on CMS > Pinterest). */
@Entity('pinterest_pin_log')
@Index('idx_pinterest_pin_log_created_at', ['created_at'])
@Index('idx_pinterest_pin_log_board_id', ['board_id'])
export class PinterestPinLog {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 100, nullable: true })
  pin_id: string | null;

  @Column({ type: 'varchar', length: 500, nullable: true })
  pin_url: string | null;

  @Column({ type: 'varchar', length: 100 })
  board_id: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  board_name: string | null;

  @Column({ type: 'varchar', length: 150 })
  title: string;

  @Column({ type: 'text', nullable: true })
  description: string | null;

  @Column({ type: 'varchar', length: 1000 })
  image_url: string;

  @Column({ type: 'varchar', length: 1000 })
  link: string;

  @Column({ type: 'varchar', length: 150, nullable: true })
  pinned_by: string | null;

  @CreateDateColumn({ type: 'datetime' })
  created_at: Date;
}
