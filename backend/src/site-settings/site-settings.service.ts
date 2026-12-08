import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SiteSetting } from './entities/site-setting.entity';

@Injectable()
export class SiteSettingsService {
  constructor(
    @InjectRepository(SiteSetting)
    private siteSettingsRepo: Repository<SiteSetting>,
  ) {}

  // Always fetch ID 1 (Since there is only ever one global settings row)
  async getSettings() {
    let settings = await this.siteSettingsRepo.findOne({ where: { id: 1 } });
    if (!settings) {
      settings = this.siteSettingsRepo.create({ 
        id: 1, 
        phone: '+91-9999999999', 
        address: 'Noida, Uttar Pradesh, India',
        email: 'info@hcinterior.in'
      });
      await this.siteSettingsRepo.save(settings);
    }
    return settings;
  }

  async updateSettings(updateData: any) {
    let settings = await this.getSettings();
    Object.assign(settings, updateData);

    if (updateData.typography_scale) {
  const clamp = (v: any, d: number) => { const n = Number(v); return Number.isFinite(n) ? Math.min(120, Math.max(10, n)) : d; };
  const keys = ['h1','h2','h3','h4','h5','h6','body'];
  const pick = (src: any = {}) => Object.fromEntries(keys.map(k => [k, clamp(src[k], 16)]));
  updateData.typography_scale = {
    enabled: updateData.typography_scale.enabled === true,
    desktop: pick(updateData.typography_scale.desktop),
    mobile: pick(updateData.typography_scale.mobile),
  };
}
    return this.siteSettingsRepo.save(settings);
  }
}