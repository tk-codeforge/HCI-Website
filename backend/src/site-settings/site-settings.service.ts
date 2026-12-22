// // import { BadRequestException, Injectable } from '@nestjs/common';
// // import { InjectRepository } from '@nestjs/typeorm';
// // import { Repository } from 'typeorm';
// // import { SiteSetting } from './entities/site-setting.entity';

// // @Injectable()
// // export class SiteSettingsService {
// //   constructor(
// //     @InjectRepository(SiteSetting)
// //     private siteSettingsRepo: Repository<SiteSetting>,
// //   ) {}

// //   // Always fetch ID 1 (Since there is only ever one global settings row)
// //   async getSettings() {
// //     let settings = await this.siteSettingsRepo.findOne({ where: { id: 1 } });
// //     if (!settings) {
// //       settings = this.siteSettingsRepo.create({ 
// //         id: 1, 
// //         phone: '+91-9999999999', 
// //         address: 'Noida, Uttar Pradesh, India',
// //         email: 'info@hcinterior.in'
// //       });
// //       await this.siteSettingsRepo.save(settings);
// //     }
// //     return settings;
// //   }

// //   async updateSettings(updateData: any) {
// //     let settings = await this.getSettings();
// //     // Object.assign(settings, updateData);

// //         if (updateData && 'global_contact' in updateData) {
// //       updateData.global_contact = this.cleanGlobalContact(updateData.global_contact);
// //     }
// //     delete updateData?.id;
// //     Object.assign(settings, updateData);

// //     if (updateData.typography_scale) {
// //   const clamp = (v: any, d: number) => { const n = Number(v); return Number.isFinite(n) ? Math.min(120, Math.max(10, n)) : d; };
// //   const keys = ['h1','h2','h3','h4','h5','h6','body'];
// //   const pick = (src: any = {}) => Object.fromEntries(keys.map(k => [k, clamp(src[k], 16)]));
// //   updateData.typography_scale = {
// //     enabled: updateData.typography_scale.enabled === true,
// //     desktop: pick(updateData.typography_scale.desktop),
// //     mobile: pick(updateData.typography_scale.mobile),
// //   };
// // }
// //     return this.siteSettingsRepo.save(settings);
// //   }

// //     // Task 33: sanitise the Global Contact JSON (text caps, http(s)-only map links, max 20 rows)
// //   private cleanGlobalContact(raw: any) {
// //     const g = raw && typeof raw === 'object' ? raw : {};
// //     const t = (v: any, max = 200) => String(v ?? '').trim().slice(0, max);
// //     const link = (v: any) => { const u = t(v, 1000); return /^https?:\/\/\S+$/i.test(u) ? u : ''; };
// //     const rows = (list: any, map: (r: any) => any) =>
// //       (Array.isArray(list) ? list : []).slice(0, 20).map(map).filter((r) => r.name || r.address);
// //     const stats = g.stats && typeof g.stats === 'object' ? g.stats : {};
// //     const stat = (v: any) => t(v, 20).replace(/[^\d,+]/g, '');
// //     return {
// //       whatsapp_number: t(g.whatsapp_number, 30),
// //       toll_free: t(g.toll_free, 30),
// //       care_email: t(g.care_email, 150),
// //       opening_hours: t(g.opening_hours, 200),
// //       offices: rows(g.offices, (r) => ({ name: t(r?.name, 100), address: t(r?.address, 500), map_link: link(r?.map_link) })),
// //       experience_centers: rows(g.experience_centers, (r) => ({
// //         name: t(r?.name, 100), address: t(r?.address, 500), map_link: link(r?.map_link),
// //         phone: t(r?.phone, 30), opening_hours: t(r?.opening_hours, 200),
// //       })),
// //       stats: { projects: stat(stats.projects), clients: stat(stats.clients), staff: stat(stats.staff), years: stat(stats.years) },
// //       sync: { footer: g.sync?.footer === true, contact_page: g.sync?.contact_page === true },
// //     };
// //   }


// //   private static readonly FORM_KEYS = ['home-contact','contact-page','city-sidebar','city-bottom','blog-sidebar','landing-dream-home','warranty'];
// // private static readonly FIELD_KEYS = ['fullName','contactNo','email','place','query'];
// // private static readonly HEADING_TAGS = ['h1','h2','h3','h4','h5','h6'];

// // private cleanText(v: any, max = 100) { return String(v ?? '').trim().slice(0, max); }

// // private isSafeRedirect(url: string) {
// //   if (!url) return false;
// //   if (url.startsWith('/')) return !url.startsWith('//');
// //   return /^https?:\/\/[^\s]+$/i.test(url);
// // }

// // private async loadFormSettings() {
// //   const settings = await this.getSettings();
// //   let fs: any = settings.form_settings;
// //   if (typeof fs === 'string') { try { fs = JSON.parse(fs); } catch { fs = null; } }
// //   return { settings, fs: fs && typeof fs === 'object' ? fs : {} };
// // }

// // async updateFormCities(cities: any) {
// //   const seen = new Set<string>(); const clean: string[] = [];
// //   (Array.isArray(cities) ? cities : []).forEach((c) => {
// //     const city = this.cleanText(c, 50).replace(/\s+/g, ' ');
// //     if (city && !seen.has(city.toLowerCase())) { seen.add(city.toLowerCase()); clean.push(city); }
// //   });
// //   if (clean.length === 0) throw new BadRequestException('Add at least one city.');
// //   const { settings, fs } = await this.loadFormSettings();
// //   settings.form_settings = { ...fs, cities: clean };
// //   await this.siteSettingsRepo.save(settings);
// //   return settings.form_settings;
// // }

// // async updateFormSetting(key: string, data: any) {
// //   if (!SiteSettingsService.FORM_KEYS.includes(key)) throw new BadRequestException('Unknown form.');

// //   const fields: any = {};
// //   const incoming = data?.fields && typeof data.fields === 'object' ? data.fields : {};
// //   SiteSettingsService.FIELD_KEYS.forEach((fk) => {
// //     const f = incoming[fk];
// //     if (!f || typeof f !== 'object') return;
// //     fields[fk] = {
// //       label: this.cleanText(f.label), placeholder: this.cleanText(f.placeholder),
// //       required: f.required === true, enabled: f.enabled !== false,
// //     };
// //   });
// //   if (fields.contactNo) { fields.contactNo.enabled = true; fields.contactNo.required = true; }

// //   const heading = typeof data?.heading === 'string' ? this.cleanText(data.heading, 150) : undefined;
// //   const headingTag = SiteSettingsService.HEADING_TAGS.includes(data?.headingTag) ? data.headingTag : undefined;
// //   const buttonText = this.cleanText(data?.buttonText, 40);

// //   const redirect = this.cleanText(data?.redirect, 500);
// //   if (redirect && !this.isSafeRedirect(redirect)) throw new BadRequestException('Redirect URL must start with / or be a full http(s) link.');

// //   const { settings, fs } = await this.loadFormSettings();
// //   const redirects = { ...(fs.redirects || {}) };
// //   if (redirect) redirects[key] = redirect; else delete redirects[key];

// //   settings.form_settings = {
// //     ...fs,
// //     redirects,
// //     forms: {
// //       ...(fs.forms || {}),
// //       [key]: {
// //         fields,
// //         ...(heading !== undefined ? { heading } : {}),
// //         ...(headingTag ? { headingTag } : {}),
// //         ...(buttonText ? { buttonText } : {}),
// //       },
// //     },
// //   };
// //   await this.siteSettingsRepo.save(settings);
// //   return settings.form_settings;
// // }
// // }




// import { BadRequestException, Injectable } from '@nestjs/common';
// import { InjectRepository } from '@nestjs/typeorm';
// import { Repository } from 'typeorm';
// import { SiteSetting } from './entities/site-setting.entity';

// @Injectable()
// export class SiteSettingsService {
//   constructor(
//     @InjectRepository(SiteSetting)
//     private siteSettingsRepo: Repository<SiteSetting>,
//   ) {}

//   // Always fetch ID 1 (Since there is only ever one global settings row)
//   async getSettings() {
//     let settings = await this.siteSettingsRepo.findOne({ where: { id: 1 } });
//     if (!settings) {
//       settings = this.siteSettingsRepo.create({ 
//         id: 1, 
//         phone: '+91-9999999999', 
//         address: 'Noida, Uttar Pradesh, India',
//         email: 'info@hcinterior.in'
//       });
//       await this.siteSettingsRepo.save(settings);
//     }
//     return settings;
//   }

//   async updateSettings(updateData: any) {
//     let settings = await this.getSettings();
//     // Object.assign(settings, updateData);

//         if (updateData && 'global_contact' in updateData) {
//       updateData.global_contact = this.cleanGlobalContact(updateData.global_contact);
//     }
//     delete updateData?.id;
//     Object.assign(settings, updateData);

//     if (updateData.typography_scale) {
//   const clamp = (v: any, d: number) => { const n = Number(v); return Number.isFinite(n) ? Math.min(120, Math.max(10, n)) : d; };
//   const keys = ['h1','h2','h3','h4','h5','h6','body'];
//   const pick = (src: any = {}) => Object.fromEntries(keys.map(k => [k, clamp(src[k], 16)]));
//   updateData.typography_scale = {
//     enabled: updateData.typography_scale.enabled === true,
//     desktop: pick(updateData.typography_scale.desktop),
//     mobile: pick(updateData.typography_scale.mobile),
//   };
// }
//     return this.siteSettingsRepo.save(settings);
//   }

//     // Task 33: sanitise the Global Contact JSON (text caps, http(s)-only map links, max 20 rows)
//   private cleanGlobalContact(raw: any) {
//     const g = raw && typeof raw === 'object' ? raw : {};
//     const t = (v: any, max = 200) => String(v ?? '').trim().slice(0, max);
//     const link = (v: any) => { const u = t(v, 1000); return /^https?:\/\/\S+$/i.test(u) ? u : ''; };
//     const rows = (list: any, map: (r: any) => any) =>
//       (Array.isArray(list) ? list : []).slice(0, 20).map(map).filter((r) => r.name || r.address);
//     const stats = g.stats && typeof g.stats === 'object' ? g.stats : {};
//     const stat = (v: any) => t(v, 20).replace(/[^\d,+]/g, '');
//     return {
//       whatsapp_number: t(g.whatsapp_number, 30),
//       toll_free: t(g.toll_free, 30),
//       care_email: t(g.care_email, 150),
//       opening_hours: t(g.opening_hours, 200),
//       offices: rows(g.offices, (r) => ({ name: t(r?.name, 100), address: t(r?.address, 500), map_link: link(r?.map_link) })),
//       experience_centers: rows(g.experience_centers, (r) => ({
//         name: t(r?.name, 100), address: t(r?.address, 500), map_link: link(r?.map_link),
//         phone: t(r?.phone, 30), opening_hours: t(r?.opening_hours, 200),
//       })),
//       stats: { projects: stat(stats.projects), clients: stat(stats.clients), staff: stat(stats.staff), years: stat(stats.years) },
//       sync: { footer: g.sync?.footer === true, contact_page: g.sync?.contact_page === true },
//     };
//   }


//   private static readonly FORM_KEYS = ['home-contact','contact-page','city-sidebar','city-bottom','blog-sidebar','landing-dream-home','warranty'];
// private static readonly FIELD_KEYS = ['fullName','contactNo','email','place','query'];
// private static readonly HEADING_TAGS = ['h1','h2','h3','h4','h5','h6'];

// private cleanText(v: any, max = 100) { return String(v ?? '').trim().slice(0, max); }

// private isSafeRedirect(url: string) {
//   if (!url) return false;
//   if (url.startsWith('/')) return !url.startsWith('//');
//   return /^https?:\/\/[^\s]+$/i.test(url);
// }

// private async loadFormSettings() {
//   const settings = await this.getSettings();
//   let fs: any = settings.form_settings;
//   if (typeof fs === 'string') { try { fs = JSON.parse(fs); } catch { fs = null; } }
//   return { settings, fs: fs && typeof fs === 'object' ? fs : {} };
// }

// async updateFormCities(cities: any) {
//   const seen = new Set<string>(); const clean: string[] = [];
//   (Array.isArray(cities) ? cities : []).forEach((c) => {
//     const city = this.cleanText(c, 50).replace(/\s+/g, ' ');
//     if (city && !seen.has(city.toLowerCase())) { seen.add(city.toLowerCase()); clean.push(city); }
//   });
//   if (clean.length === 0) throw new BadRequestException('Add at least one city.');
//   const { settings, fs } = await this.loadFormSettings();
//   settings.form_settings = { ...fs, cities: clean };
//   await this.siteSettingsRepo.save(settings);
//   return settings.form_settings;
// }

// async updateFormSetting(key: string, data: any) {
//   if (!SiteSettingsService.FORM_KEYS.includes(key)) throw new BadRequestException('Unknown form.');

//   const fields: any = {};
//   const incoming = data?.fields && typeof data.fields === 'object' ? data.fields : {};
//   SiteSettingsService.FIELD_KEYS.forEach((fk) => {
//     const f = incoming[fk];
//     if (!f || typeof f !== 'object') return;
//     fields[fk] = {
//       label: this.cleanText(f.label), placeholder: this.cleanText(f.placeholder),
//       required: f.required === true, enabled: f.enabled !== false,
//     };
//   });
//   if (fields.contactNo) { fields.contactNo.enabled = true; fields.contactNo.required = true; }

//   const heading = typeof data?.heading === 'string' ? this.cleanText(data.heading, 150) : undefined;
//   const headingTag = SiteSettingsService.HEADING_TAGS.includes(data?.headingTag) ? data.headingTag : undefined;
//   const buttonText = this.cleanText(data?.buttonText, 40);

//   const redirect = this.cleanText(data?.redirect, 500);
//   if (redirect && !this.isSafeRedirect(redirect)) throw new BadRequestException('Redirect URL must start with / or be a full http(s) link.');

//   const { settings, fs } = await this.loadFormSettings();
//   const redirects = { ...(fs.redirects || {}) };
//   if (redirect) redirects[key] = redirect; else delete redirects[key];

//   settings.form_settings = {
//     ...fs,
//     redirects,
//     forms: {
//       ...(fs.forms || {}),
//       [key]: {
//         fields,
//         ...(heading !== undefined ? { heading } : {}),
//         ...(headingTag ? { headingTag } : {}),
//         ...(buttonText ? { buttonText } : {}),
//       },
//     },
//   };
//   await this.siteSettingsRepo.save(settings);
//   return settings.form_settings;
// }

//   // Task 39: Tracking Codes in One Place.
//   // One GTM container ID plus optional header / footer code. Saved in its own JSON column,
//   // so no other Global Site Setting is touched. Returns the saved (cleaned) values.
//   async updateTrackingCodes(data: any) {
//     const clean = this.cleanTrackingCodes(data);
//     const settings = await this.getSettings();
//     settings.tracking_codes = clean;
//     await this.siteSettingsRepo.save(settings);
//     return settings.tracking_codes;
//   }

//   private cleanTrackingCodes(raw: any) {
//     const d = raw && typeof raw === 'object' ? raw : {};
//     const MAX_CODE = 20000;

//     // Empty = Google Tag Manager is not loaded at all.
//     const gtmId = String(d.gtm_id ?? '').trim().toUpperCase();
//     if (gtmId && !/^GTM-[A-Z0-9]{4,12}$/.test(gtmId)) {
//       throw new BadRequestException('GTM ID must look like GTM-XXXXXXX (letters and numbers only).');
//     }

//     const headerCode = String(d.header_code ?? '').trim();
//     const footerCode = String(d.footer_code ?? '').trim();

//     // The goal of this setting is "tags only through GTM": the container must not be added a second time.
//     const gtmLoader = /googletagmanager\.com\/(gtm\.js|ns\.html)/i;
//     [
//       { label: 'Header code', code: headerCode },
//       { label: 'Footer code', code: footerCode },
//     ].forEach(({ label, code }) => {
//       if (code.length > MAX_CODE) {
//         throw new BadRequestException(`${label} is too long (maximum ${MAX_CODE} characters).`);
//       }
//       if (gtmLoader.test(code) || (gtmId && code.toUpperCase().includes(gtmId))) {
//         throw new BadRequestException(
//           `${label} already contains the Google Tag Manager snippet. Remove it - the website loads GTM from the GTM ID field.`,
//         );
//       }
//     });

//     return {
//       gtm_id: gtmId,
//       header_code: headerCode,
//       footer_code: footerCode,
//       // true = GA4, Google Ads and Meta Pixel keep loading from the website code exactly as today.
//       legacy_direct_tags: d.legacy_direct_tags !== false,
//     };
//   }
// }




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
    // Object.assign(settings, updateData);

        if (updateData && 'global_contact' in updateData) {
      updateData.global_contact = this.cleanGlobalContact(updateData.global_contact);
    }
    delete updateData?.id;

    // Hero banner speed for phones: empty / invalid = NULL (use the desktop speed), else 3-20 seconds.
    if (updateData && 'carousel_speed_mobile' in updateData) {
      const v = updateData.carousel_speed_mobile;
      const n = Number(v);
      updateData.carousel_speed_mobile =
        v === null || v === '' || !Number.isFinite(n) || n <= 0
          ? null
          : Math.min(20, Math.max(3, Math.round(n)));
    }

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

    // Task 33: sanitise the Global Contact JSON (text caps, http(s)-only map links, max 20 rows)
  private cleanGlobalContact(raw: any) {
    const g = raw && typeof raw === 'object' ? raw : {};
    const t = (v: any, max = 200) => String(v ?? '').trim().slice(0, max);
    const link = (v: any) => { const u = t(v, 1000); return /^https?:\/\/\S+$/i.test(u) ? u : ''; };
    const rows = (list: any, map: (r: any) => any) =>
      (Array.isArray(list) ? list : []).slice(0, 20).map(map).filter((r) => r.name || r.address);
    const stats = g.stats && typeof g.stats === 'object' ? g.stats : {};
    const stat = (v: any) => t(v, 20).replace(/[^\d,+]/g, '');
    return {
      whatsapp_number: t(g.whatsapp_number, 30),
      toll_free: t(g.toll_free, 30),
      care_email: t(g.care_email, 150),
      opening_hours: t(g.opening_hours, 200),
      offices: rows(g.offices, (r) => ({ name: t(r?.name, 100), address: t(r?.address, 500), map_link: link(r?.map_link) })),
      experience_centers: rows(g.experience_centers, (r) => ({
        name: t(r?.name, 100), address: t(r?.address, 500), map_link: link(r?.map_link),
        phone: t(r?.phone, 30), opening_hours: t(r?.opening_hours, 200),
      })),
      stats: { projects: stat(stats.projects), clients: stat(stats.clients), staff: stat(stats.staff), years: stat(stats.years) },
      sync: { footer: g.sync?.footer === true, contact_page: g.sync?.contact_page === true },
    };
  }


  private static readonly FORM_KEYS = ['home-contact','contact-page','city-sidebar','city-bottom','blog-sidebar','landing-dream-home','warranty','popup'];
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

  // Task 39: Tracking Codes in One Place.
  // One GTM container ID plus optional header / footer code. Saved in its own JSON column,
  // so no other Global Site Setting is touched. Returns the saved (cleaned) values.
  async updateTrackingCodes(data: any) {
    const clean = this.cleanTrackingCodes(data);
    const settings = await this.getSettings();
    settings.tracking_codes = clean;
    await this.siteSettingsRepo.save(settings);
    return settings.tracking_codes;
  }

  private cleanTrackingCodes(raw: any) {
    const d = raw && typeof raw === 'object' ? raw : {};
    const MAX_CODE = 20000;

    // Empty = Google Tag Manager is not loaded at all.
    const gtmId = String(d.gtm_id ?? '').trim().toUpperCase();
    if (gtmId && !/^GTM-[A-Z0-9]{4,12}$/.test(gtmId)) {
      throw new BadRequestException('GTM ID must look like GTM-XXXXXXX (letters and numbers only).');
    }

    const headerCode = String(d.header_code ?? '').trim();
    const footerCode = String(d.footer_code ?? '').trim();

    // The goal of this setting is "tags only through GTM": the container must not be added a second time.
    const gtmLoader = /googletagmanager\.com\/(gtm\.js|ns\.html)/i;
    [
      { label: 'Header code', code: headerCode },
      { label: 'Footer code', code: footerCode },
    ].forEach(({ label, code }) => {
      if (code.length > MAX_CODE) {
        throw new BadRequestException(`${label} is too long (maximum ${MAX_CODE} characters).`);
      }
      if (gtmLoader.test(code) || (gtmId && code.toUpperCase().includes(gtmId))) {
        throw new BadRequestException(
          `${label} already contains the Google Tag Manager snippet. Remove it - the website loads GTM from the GTM ID field.`,
        );
      }
    });

    return {
      gtm_id: gtmId,
      header_code: headerCode,
      footer_code: footerCode,
      // true = GA4, Google Ads and Meta Pixel keep loading from the website code exactly as today.
      legacy_direct_tags: d.legacy_direct_tags !== false,
    };
  }
}