import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, Index } from 'typeorm';

/**
 * One row = one successful change made by a logged-in CMS user.
 * Only the NAMES of changed fields are stored (never their values), so no passwords,
 * tokens or page content ever end up in this table.
 */
@Entity('activity_logs')
export class ActivityLog {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int', nullable: true })
  user_id: number | null;

  @Index()
  @Column({ type: 'varchar', length: 255, nullable: true })
  user_name: string | null;

  @Column({ type: 'varchar', length: 50, nullable: true })
  user_role: string | null;

  // created | edited | published | deleted | restored | permanently_deleted
  @Index()
  @Column({ type: 'varchar', length: 40 })
  action: string;

  // Page | Blog | Image | Form | Setting | Redirect | ...
  @Index()
  @Column({ type: 'varchar', length: 60 })
  entity_type: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  entity_id: string | null;

  @Column({ type: 'varchar', length: 255, nullable: true })
  entity_name: string | null;

  @Column({ type: 'varchar', length: 10, nullable: true })
  method: string | null;

  @Column({ type: 'varchar', length: 500, nullable: true })
  path: string | null;

  @Column({ type: 'json', nullable: true })
  details: any;

  @Column({ type: 'varchar', length: 64, nullable: true })
  ip_address: string | null;

  @Index()
  @CreateDateColumn()
  created_at: Date;
}
