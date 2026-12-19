// import { Entity, Column, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';

// @Entity('site_settings')
// export class SiteSetting {
//   @PrimaryGeneratedColumn()
//   id: number;

//   @Column({ type: 'varchar', length: 255, nullable: true })
//   phone: string;

//   @Column({ type: 'varchar', length: 255, nullable: true })
//   email: string;

//   @Column({ type: 'text', nullable: true })
//   address: string;

//   @Column({ type: 'varchar', length: 255, nullable: true })
//   facebook_url: string;

//   @Column({ type: 'varchar', length: 255, nullable: true })
//   instagram_url: string;

//   // --- NEW SOCIAL LINKS ---
//   @Column({ type: 'varchar', length: 255, nullable: true })
//   twitter_url: string; // Used for X

//   @Column({ type: 'varchar', length: 255, nullable: true })
//   linkedin_url: string;

//   @Column({ type: 'varchar', length: 255, nullable: true })
//   pinterest_url: string;

//   @Column({ type: 'varchar', length: 255, nullable: true })
//   youtube_url: string;

//   @Column({ type: 'varchar', nullable: true, default: 'Poppins' })
//   heading_font: string;

//   @Column({ type: 'varchar', nullable: true, default: 'Poppins' })
//   paragraph_font: string;

//   @Column({ type: 'int', nullable: true, default: 7 })
//   carousel_speed: number;

//     @Column({ type: 'json', nullable: true })
//   button_style: any;

//     @Column({ type: 'json', nullable: true })
//   typography_scale: any;

//   @Column({ type: 'json', nullable: true })
//   form_settings: any;

//   @UpdateDateColumn()
//   updated_at: Date;
// }


import { Entity, Column, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';

@Entity('site_settings')
export class SiteSetting {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 255, nullable: true })
  phone: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  email: string;

  @Column({ type: 'text', nullable: true })
  address: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  facebook_url: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  instagram_url: string;

  // --- NEW SOCIAL LINKS ---
  @Column({ type: 'varchar', length: 255, nullable: true })
  twitter_url: string; // Used for X

  @Column({ type: 'varchar', length: 255, nullable: true })
  linkedin_url: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  pinterest_url: string;

  // Task 22: show a "Save" (Pinterest) button on hover over gallery & blog images on the public site
  @Column({ type: 'boolean', default: false })
  pinterest_save_enabled: boolean;

  @Column({ type: 'varchar', length: 255, nullable: true })
  youtube_url: string;

  @Column({ type: 'varchar', nullable: true, default: 'Poppins' })
  heading_font: string;

  @Column({ type: 'varchar', nullable: true, default: 'Poppins' })
  paragraph_font: string;

  @Column({ type: 'int', nullable: true, default: 7 })
  carousel_speed: number;

  @Column({ type: 'int', nullable: true, default: null })
carousel_speed_mobile: number | null;

    @Column({ type: 'json', nullable: true })
  button_style: any;

    @Column({ type: 'json', nullable: true })
  typography_scale: any;

  @Column({ type: 'json', nullable: true })
  form_settings: any;

  @UpdateDateColumn()
  updated_at: Date;

  @Column({ type: 'json', nullable: true })
  global_contact: any;

  @Column({ type: 'json', nullable: true })
  tracking_codes: any;
}