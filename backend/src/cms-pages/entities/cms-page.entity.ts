import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, DeleteDateColumn } from 'typeorm';

@Entity('cms_pages')
export class CmsPage {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: 'varchar', length: 255 , default: ''})
    title: string;

    @Column({ type: 'varchar', length: 255, nullable: true })
    writer_name: string;

    // --- NEW: Toggle to show/hide author and date ---
    @Column({ type: 'boolean', default: false })
    show_author_date: boolean;

    @Column({ type: 'text', nullable: true })
    content: string;

    @Column({ type: 'json', nullable: true })
    faqs: any; 

    @Column({ type: 'json', nullable: true })
    accordions: any; 

    @Column({ type: 'json', nullable: true })
    content_blocks: any; 

    @Column({ type: 'varchar', length: 50, default: 'Draft' })
    status: string;

    // --- NEW: Hero banner fields (previously missing, caused banner data to be silently dropped on save) ---
    @Column({ type: 'varchar', length: 255, nullable: true })
    banner_title: string;

    @Column({ type: 'text', nullable: true })
    banner_subtitle: string;

    @Column({ type: 'varchar', length: 500, nullable: true })
    banner_image: string;

    @Column({ type: 'varchar', length: 255, nullable: true })
banner_image_alt: string;

    @Column({ type: 'json', nullable: true })
    seo_content: any;

    @CreateDateColumn()
    created_at: Date;

    @UpdateDateColumn()
    updated_at: Date;

    @DeleteDateColumn()
    deleted_at: Date | null;

    @Column({ type: 'varchar', length: 255, nullable: true })
    deleted_by: string | null;
}