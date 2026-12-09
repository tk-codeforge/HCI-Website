import { BadRequestException, Injectable } from '@nestjs/common';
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


  private static readonly FORM_KEYS = ['home-contact','contact-page','city-sidebar','city-bottom','blog-sidebar','landing-dream-home','warranty'];
private static readonly FIELD_KEYS = ['fullName','contactNo','email','place','query'];
private static readonly HEADING_TAGS = ['h1','h2','h3','h4','h5','h6'];

private cleanText(v: any, max = 100) { return String(v ?? '').trim().slice(0, max); }

private isSafeRedirect(url: string) {
  if (!url) return false;
  if (url.startsWith('/')) return !url.startsWith('//');
  return /^https?:\/\/[^\s]+$/i.test(url);
}

private async loadFormSettings() {
  const settings = await this.getSettings();
  let fs: any = settings.form_settings;
  if (typeof fs === 'string') { try { fs = JSON.parse(fs); } catch { fs = null; } }
  return { settings, fs: fs && typeof fs === 'object' ? fs : {} };
}

async updateFormCities(cities: any) {
  const seen = new Set<string>(); const clean: string[] = [];
  (Array.isArray(cities) ? cities : []).forEach((c) => {
    const city = this.cleanText(c, 50).replace(/\s+/g, ' ');
    if (city && !seen.has(city.toLowerCase())) { seen.add(city.toLowerCase()); clean.push(city); }
  });
  if (clean.length === 0) throw new BadRequestException('Add at least one city.');
  const { settings, fs } = await this.loadFormSettings();
  settings.form_settings = { ...fs, cities: clean };
  await this.siteSettingsRepo.save(settings);
  return settings.form_settings;
}

async updateFormSetting(key: string, data: any) {
  if (!SiteSettingsService.FORM_KEYS.includes(key)) throw new BadRequestException('Unknown form.');

  const fields: any = {};
  const incoming = data?.fields && typeof data.fields === 'object' ? data.fields : {};
  SiteSettingsService.FIELD_KEYS.forEach((fk) => {
    const f = incoming[fk];
    if (!f || typeof f !== 'object') return;
    fields[fk] = {
      label: this.cleanText(f.label), placeholder: this.cleanText(f.placeholder),
      required: f.required === true, enabled: f.enabled !== false,
    };
  });
  if (fields.contactNo) { fields.contactNo.enabled = true; fields.contactNo.required = true; }

  const heading = typeof data?.heading === 'string' ? this.cleanText(data.heading, 150) : undefined;
  const headingTag = SiteSettingsService.HEADING_TAGS.includes(data?.headingTag) ? data.headingTag : undefined;
  const buttonText = this.cleanText(data?.buttonText, 40);

  const redirect = this.cleanText(data?.redirect, 500);
  if (redirect && !this.isSafeRedirect(redirect)) throw new BadRequestException('Redirect URL must start with / or be a full http(s) link.');

  const { settings, fs } = await this.loadFormSettings();
  const redirects = { ...(fs.redirects || {}) };
  if (redirect) redirects[key] = redirect; else delete redirects[key];

  settings.form_settings = {
    ...fs,
    redirects,
    forms: {
      ...(fs.forms || {}),
      [key]: {
        fields,
        ...(heading !== undefined ? { heading } : {}),
        ...(headingTag ? { headingTag } : {}),
        ...(buttonText ? { buttonText } : {}),
      },
    },
  };
  await this.siteSettingsRepo.save(settings);
  return settings.form_settings;
}
}