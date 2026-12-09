import { Column, Entity, PrimaryColumn, UpdateDateColumn } from 'typeorm';

/**
 * HCI uses one Pinterest account for the CMS integration. The Pinterest tokens
 * are AES-256-GCM encrypted before they are written to these columns.
 */
@Entity('pinterest_connection')
export class PinterestConnection {
  @PrimaryColumn({ type: 'int' })
  id: number;

  @Column({ type: 'text' })
  access_token_encrypted: string;

  @Column({ type: 'text', nullable: true })
  refresh_token_encrypted: string | null;

  @Column({ type: 'datetime', nullable: true })
  access_token_expires_at: Date | null;

  @Column({ type: 'datetime', nullable: true })
  refresh_token_expires_at: Date | null;

  @Column({ type: 'varchar', length: 150, nullable: true })
  account_name: string | null;

  @Column({ type: 'text', nullable: true })
  granted_scopes: string | null;

  @Column({ type: 'varchar', length: 150, nullable: true })
  connected_by: string | null;

  @Column({ type: 'datetime', nullable: true })
  connected_at: Date | null;

  @UpdateDateColumn({ type: 'datetime' })
  updated_at: Date;
}
