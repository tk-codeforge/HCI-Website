import { Column, CreateDateColumn, Entity, Index, PrimaryGeneratedColumn } from 'typeorm';

/** One-time OAuth state. Only the SHA-256 hash is persisted. */
@Entity('pinterest_oauth_states')
@Index('uq_pinterest_oauth_states_state_hash', ['state_hash'], { unique: true })
@Index('idx_pinterest_oauth_states_expires_at', ['expires_at'])
export class PinterestOAuthState {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'char', length: 64 })
  state_hash: string;

  @Column({ type: 'varchar', length: 500 })
  return_to: string;

  @Column({ type: 'varchar', length: 150, nullable: true })
  requested_by: string | null;

  @Column({ type: 'datetime' })
  expires_at: Date;

  @CreateDateColumn({ type: 'datetime' })
  created_at: Date;
}
