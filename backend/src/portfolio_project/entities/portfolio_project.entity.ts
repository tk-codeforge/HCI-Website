import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';


export enum PortfolioPageType {
    RESIDENTIAL_PROJECTS = 'residential_projects',
    LUXURY_PROJECTS = 'luxury_projects',
}

@Entity('portfolio_projects')
export class PortfolioProject {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    image: string;

    @Column()
    title: string;

        @Column({ type: 'varchar', length: 10, nullable: true, default: null })
    title_tag: string | null;

        @Column({ type: 'varchar', length: 255, nullable: true })
    image_alt: string | null;

    @Column()
    description: string;

    
    @Column({
        type: 'enum',
        enum: PortfolioPageType,
    })
    type: PortfolioPageType;

    @Column('json')
    child_images: any;

        @Column({ type: 'longtext', nullable: true })
    child_html: string | null;
    
    @Column({ default: true })
    status: boolean;

    @CreateDateColumn()
    created_at: Date;

    @UpdateDateColumn()
    updated_at: Date;
}