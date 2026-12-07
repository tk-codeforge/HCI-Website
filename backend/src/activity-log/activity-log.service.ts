import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ActivityLog } from './entities/activity-log.entity';

export interface ActivityLogInput {
  user_id?: number | null;
  user_name?: string | null;
  user_role?: string | null;
  action: string;
  entity_type: string;
  entity_id?: string | number | null;
  entity_name?: string | null;
  method?: string | null;
  path?: string | null;
  details?: any;
  ip_address?: string | null;
}

export interface ActivityLogQuery {
  user?: string;
  entity_type?: string;
  action?: string;
  search?: string;
  from?: string; // YYYY-MM-DD
  to?: string;   // YYYY-MM-DD (inclusive)
  page?: string | number;
  limit?: string | number;
}

@Injectable()
export class ActivityLogService {
  private readonly logger = new Logger('ActivityLog');

  constructor(
    @InjectRepository(ActivityLog)
    private readonly repo: Repository<ActivityLog>,
  ) {}

  /** Never throws: logging must not be able to break a save/delete. */
  async record(input: ActivityLogInput): Promise<void> {
    try {
      await this.repo.insert({
        user_id: input.user_id ?? null,
        user_name: input.user_name ?? null,
        user_role: input.user_role ?? null,
        action: input.action,
        entity_type: input.entity_type,
        entity_id: input.entity_id !== undefined && input.entity_id !== null ? String(input.entity_id).slice(0, 100) : null,
        entity_name: input.entity_name ? String(input.entity_name).slice(0, 255) : null,
        method: input.method ?? null,
        path: input.path ? String(input.path).slice(0, 500) : null,
        details: input.details ?? null,
        ip_address: input.ip_address ? String(input.ip_address).slice(0, 64) : null,
      });
    } catch (error: any) {
      this.logger.warn(`Could not write activity log: ${error?.message}`);
    }
  }

  async findAll(query: ActivityLogQuery) {
    const page = Math.max(1, Number(query.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(query.limit) || 25));

    const qb = this.repo.createQueryBuilder('log').orderBy('log.created_at', 'DESC').addOrderBy('log.id', 'DESC');

    if (query.user) qb.andWhere('log.user_name = :user', { user: query.user });
    if (query.entity_type) qb.andWhere('log.entity_type = :entity_type', { entity_type: query.entity_type });
    if (query.action) qb.andWhere('log.action = :action', { action: query.action });
    if (query.search?.trim()) {
      qb.andWhere('(log.entity_name LIKE :q OR log.entity_id = :exact OR log.path LIKE :q)', {
        q: `%${query.search.trim()}%`,
        exact: query.search.trim(),
      });
    }
    if (query.from && /^\d{4}-\d{2}-\d{2}$/.test(query.from)) {
      qb.andWhere('log.created_at >= :from', { from: `${query.from} 00:00:00` });
    }
    if (query.to && /^\d{4}-\d{2}-\d{2}$/.test(query.to)) {
      qb.andWhere('log.created_at <= :to', { to: `${query.to} 23:59:59.999` });
    }

    const [items, total] = await qb.skip((page - 1) * limit).take(limit).getManyAndCount();
    return { items, total, page, limit, pages: Math.max(1, Math.ceil(total / limit)) };
  }

  /** Values for the filter dropdowns on the Activity Log screen. */
  async getFilterOptions() {
    const users = await this.repo
      .createQueryBuilder('log')
      .select('DISTINCT log.user_name', 'user_name')
      .where('log.user_name IS NOT NULL')
      .orderBy('log.user_name', 'ASC')
      .getRawMany();
    const types = await this.repo
      .createQueryBuilder('log')
      .select('DISTINCT log.entity_type', 'entity_type')
      .orderBy('log.entity_type', 'ASC')
      .getRawMany();
    return {
      users: users.map((u) => u.user_name),
      entity_types: types.map((t) => t.entity_type),
    };
  }
}
