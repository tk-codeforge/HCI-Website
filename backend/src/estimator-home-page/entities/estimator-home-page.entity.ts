// import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';

// /**
//  * Single-row table that holds the CMS-managed parts of /estimator-for-home
//  * (step 1 "Choose Your Home"): heading, heading tag, GrapesJS content and the
//  * three home-type card images.
//  */
// @Entity('estimator_home_page')
// export class EstimatorHomePage {
//   @PrimaryGeneratedColumn()
//   id: number;

//   @Column({ type: 'varchar', length: 255, nullable: true })
//   heading: string;

//   @Column({ type: 'varchar', length: 2, default: 'h3' })
//   heading_tag: string;

//   @Column({ type: 'longtext', nullable: true })
//   content: string;

//   @Column({ type: 'varchar', length: 255, nullable: true })
//   apartment_image: string;

//   @Column({ type: 'varchar', length: 255, nullable: true })
//   apartment_image_alt: string;

//   @Column({ type: 'varchar', length: 255, nullable: true })
//   villa_image: string;

//   @Column({ type: 'varchar', length: 255, nullable: true })
//   villa_image_alt: string;

//   @Column({ type: 'varchar', length: 255, nullable: true })
//   flat_image: string;

//   @Column({ type: 'varchar', length: 255, nullable: true })
//   flat_image_alt: string;

//   @CreateDateColumn()
//   created_at: Date;

//   @UpdateDateColumn()
//   updated_at: Date;
// }

import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';

/**
 * Single-row table that holds the CMS-managed parts of /estimator-for-home
 * (step 1 "Choose Your Home"): page heading + tag, GrapesJS content, and for each
 * home-type card its heading + tag, size controls (px, null = website default) and image.
 */
@Entity('estimator_home_page')
export class EstimatorHomePage {
  @PrimaryGeneratedColumn()
  id: number;

  // ---- page heading + content ----
  @Column({ type: 'varchar', length: 255, nullable: true })
  heading: string;

  @Column({ type: 'varchar', length: 2, default: 'h3' })
  heading_tag: string;

  @Column({ type: 'longtext', nullable: true })
  content: string;

  // ---- apartment card ----
  @Column({ type: 'varchar', length: 255, nullable: true })
  apartment_heading: string;

  @Column({ type: 'varchar', length: 2, default: 'h5' })
  apartment_heading_tag: string;

  @Column({ type: 'int', nullable: true })
  apartment_bhk_label_size: number | null;

  @Column({ type: 'int', nullable: true })
  apartment_bhk_radio_size: number | null;

  @Column({ type: 'int', nullable: true })
  apartment_check_size: number | null;

  @Column({ type: 'int', nullable: true })
  apartment_image_size: number | null;

  @Column({ type: 'varchar', length: 255, nullable: true })
  apartment_image: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  apartment_image_alt: string;

  // ---- villa card ----
  @Column({ type: 'varchar', length: 255, nullable: true })
  villa_heading: string;

  @Column({ type: 'varchar', length: 2, default: 'h5' })
  villa_heading_tag: string;

  @Column({ type: 'int', nullable: true })
  villa_bhk_label_size: number | null;

  @Column({ type: 'int', nullable: true })
  villa_bhk_radio_size: number | null;

  @Column({ type: 'int', nullable: true })
  villa_check_size: number | null;

  @Column({ type: 'int', nullable: true })
  villa_image_size: number | null;

  @Column({ type: 'varchar', length: 255, nullable: true })
  villa_image: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  villa_image_alt: string;

  // ---- flat card ----
  @Column({ type: 'varchar', length: 255, nullable: true })
  flat_heading: string;

  @Column({ type: 'varchar', length: 2, default: 'h5' })
  flat_heading_tag: string;

  @Column({ type: 'int', nullable: true })
  flat_bhk_label_size: number | null;

  @Column({ type: 'int', nullable: true })
  flat_bhk_radio_size: number | null;

  @Column({ type: 'int', nullable: true })
  flat_check_size: number | null;

  @Column({ type: 'int', nullable: true })
  flat_image_size: number | null;

  @Column({ type: 'varchar', length: 255, nullable: true })
  flat_image: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  flat_image_alt: string;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}