// import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
// import { CreateCmsContentDto } from './dto/create-cms_content.dto';
// import { UpdateCmsContentDto, UpdateCmsContentHomepageBannerDto, UpdateJsonContentChildImageDto } from './dto/update-cms_content.dto';
// import { CmsContent, PageType } from './entities/cms_content.entity';
// import { InjectRepository } from '@nestjs/typeorm';
// import { Repository } from 'typeorm';
// import { basename } from 'path';

// @Injectable()
// export class CmsContentService {
//   constructor(
//     @InjectRepository(CmsContent)
//     private readonly cmsContentRepository: Repository<CmsContent>,
//   ) {}

//   // ==========================================
//   // SHARED OPTIMIZATION HELPERS
//   // ==========================================

//   private parseJsonData(data: any, fallback: any = {}): any {
//     if (!data) return fallback;
//     if (typeof data === 'string') {
//       try { return JSON.parse(data); } catch { return fallback; }
//     }
//     return data;
//   }

//   private normalizeImageUrl(image: any, baseUrl: string): string | null {
//     if (!image || typeof image !== 'string' || image.trim() === '') return null;
//     if (image.startsWith('http') || image.startsWith('data:') || image.startsWith('/') || image.includes(' ') || !image.includes('.')) {
//       return image;
//     }
//     return `${baseUrl}${basename(image)}`;
//   }

//   private extractIndices(indicesData: any): number[] {
//     if (!indicesData) return [];
//     if (typeof indicesData === 'string') {
//       try { return JSON.parse(indicesData); } catch { return []; }
//     }
//     return Array.isArray(indicesData) ? indicesData : [];
//   }

//   // ==========================================
//   // HYDRATION FUNCTIONS
//   // ==========================================

//   private hydrateHowItWorksContent(jsonContent: any, baseUrl: string) {
//     const empty = {
//       bannerHeading: '', bannerHeadingColor: '#ffffff',
//       bannerDescription: '', bannerDescriptionColor: '#ffffff',
//       bg_image: null, steps: [],
//     };

//     let parsed = this.parseJsonData(jsonContent, empty);
//     if (Array.isArray(parsed)) parsed = { ...empty, steps: parsed };
//     if (!parsed || typeof parsed !== 'object') return empty;

//     parsed.bg_image = this.normalizeImageUrl(parsed.bg_image, baseUrl);
//     parsed.steps = Array.isArray(parsed.steps)
//       ? parsed.steps.map((step, index) => ({
//           ...step,
//           image: this.normalizeImageUrl(step?.image, baseUrl),
//           align: index % 2 === 0 ? 'left' : 'right',
//         }))
//       : [];

//     return parsed;
//   }

//   private hydrateWhatWeOfferPageContent(jsonContent: any, baseUrl: string) {
//     let parsed = this.parseJsonData(jsonContent, jsonContent);
//     if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return parsed;

//     parsed.bg_image = this.normalizeImageUrl(parsed.bg_image, baseUrl);
//     if (Array.isArray(parsed.sections)) {
//       parsed.sections = parsed.sections.map((section) => ({
//         ...section,
//         image: this.normalizeImageUrl(section?.image, baseUrl),
//       }));
//     }
//     return parsed;
//   }

//   private hydrateCareerPageContent(jsonContent: any, baseUrl: string) {
//   let parsed = this.parseJsonData(jsonContent, jsonContent);
//   if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return parsed;

//   parsed.bg_image = this.normalizeImageUrl(parsed.bg_image, baseUrl);

//   if (Array.isArray(parsed.sections)) {
//     parsed.sections = parsed.sections.map((section) => ({
//       ...section,
//       image: this.normalizeImageUrl(section?.image, baseUrl),
//     }));
//   }
//   return parsed;
// }

//   private cleanFooterContent(input: any): any {
//     if (!input) return { is_empty: true };
//     let parsed = this.parseJsonData(input, { is_empty: true });

//     while (parsed && typeof parsed === 'object' && !Array.isArray(parsed) && parsed.json_content !== undefined) {
//       parsed = this.parseJsonData(parsed.json_content, parsed);
//     }

//     parsed = this.parseJsonData(parsed, { is_empty: true });
//     let finalObj = parsed !== undefined && parsed !== null ? parsed : {};

//     const hasVertical = finalObj.verticalColumns && finalObj.verticalColumns.length > 0;
//     const hasHorizontal = finalObj.horizontalSections && finalObj.horizontalSections.length > 0;
//     finalObj.is_empty = !(hasVertical || hasHorizontal);

//     return finalObj;
//   }

//   private hydrateServicesPageContent(jsonContent: any, baseUrl: string) {
//     let parsed = this.parseJsonData(jsonContent, jsonContent);
//     if (!parsed) return parsed;

//     if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
//       parsed.image = this.normalizeImageUrl(parsed.image, baseUrl);
//       parsed.bg_image = this.normalizeImageUrl(parsed.bg_image, baseUrl);
//       if (parsed.banner?.image) {
//         parsed.banner.image = this.normalizeImageUrl(parsed.banner.image, baseUrl);
//       }

//       if (Array.isArray(parsed.services)) {
//         parsed.services = parsed.services.map((service) => ({
//           ...service,
//           image: this.normalizeImageUrl(service?.image, baseUrl),
//         }));
//       }

//       if (Array.isArray(parsed.blocks)) {
//         parsed.blocks = parsed.blocks.map((block) => ({
//           ...block,
//           image: this.normalizeImageUrl(block?.image, baseUrl),
//         }));
//       }
//     } else if (Array.isArray(parsed)) {
//       return parsed.map((item) => ({
//         ...item,
//         image: this.normalizeImageUrl(item?.image, baseUrl),
//       }));
//     }

//     return parsed;
//   }

//   private hydrateEstimateCardsContent(jsonContent: any, baseUrl: string) {
//     let parsed = this.parseJsonData(jsonContent, jsonContent);
//     if (!parsed) return parsed;

//     if (typeof parsed === 'object' && !Array.isArray(parsed) && parsed.json_content) {
//       parsed = parsed.json_content;
//     }

//     if (Array.isArray(parsed)) {
//       return parsed.map((card) => ({
//         ...card,
//         image: this.normalizeImageUrl(card?.image, baseUrl),
//         icon: this.normalizeImageUrl(card?.icon, baseUrl),
//       }));
//     }

//     if (typeof parsed === 'object' && parsed.image) {
//       parsed.image = this.normalizeImageUrl(parsed.image, baseUrl);
//       if (parsed.icon) parsed.icon = this.normalizeImageUrl(parsed.icon, baseUrl);
//     }

//     return parsed;
//   }

//   private hydrateTheWayWeWorkContent(jsonContent: any, baseUrl: string) {
//     if (!jsonContent || typeof jsonContent !== 'object') return jsonContent;

//     if (jsonContent.bg_image) {
//       jsonContent.bg_image = this.normalizeImageUrl(jsonContent.bg_image, baseUrl);
//     }
//     if (Array.isArray(jsonContent.cards)) {
//       jsonContent.cards = jsonContent.cards.map((card) => ({
//         ...card,
//         icon: this.normalizeImageUrl(card?.icon, baseUrl),
//       }));
//     }
//     return jsonContent;
//   }

//   private hydrateWhatWeOfferContent(jsonContent: any, baseUrl: string) {
//     if (!jsonContent) return jsonContent;

//     if (Array.isArray(jsonContent)) {
//       return jsonContent.map((content) => ({
//         ...content,
//         image: this.normalizeImageUrl(content?.image, baseUrl),
//       }));
//     }

//     if (typeof jsonContent === 'object') {
//       jsonContent.image = this.normalizeImageUrl(jsonContent.image, baseUrl);
//       jsonContent.bg_image = this.normalizeImageUrl(jsonContent.bg_image, baseUrl);
//       if (Array.isArray(jsonContent.cards)) {
//         jsonContent.cards = jsonContent.cards.map((card) => ({
//           ...card,
//           image: this.normalizeImageUrl(card?.image, baseUrl),
//           icon: this.normalizeImageUrl(card?.icon, baseUrl),
//         }));
//       }
//     }

//     return jsonContent;
//   }

//   // ==========================================
//   // CORE DB OPERATIONS
//   // ==========================================

//   create(page_type: PageType, createCmsContentDto: CreateCmsContentDto, imagePath: string) {
//     let payload: any = createCmsContentDto;
//     if (page_type === 'footer_content' as any || page_type === (PageType as any).FOOTER_CONTENT) {
//       payload = this.cleanFooterContent(payload);
//     }

//     // Thank-you page: the CMS sends { json_content: "<json string>" }, so unwrap it before saving
//     if (page_type === PageType.REDIRECT_THANK_YOU) {
//       payload = this.parseJsonData(payload?.json_content, payload);
//     }

//     const newContent = this.cmsContentRepository.create({
//       page_type,
//       json_content: payload,
//     });

//     if (imagePath) {
//       newContent.json_content.image = basename(imagePath);
//     }
//     return this.cmsContentRepository.save(newContent);
//   }

//   findAll() {
//     return this.cmsContentRepository.find();
//   }

//   async updatePageContent(id: number, dto: any, formImagePath: string) {
//     const existing = await this.cmsContentRepository.findOne({ where: { id } });
//     if (!existing) throw new NotFoundException(`Content not found`);

//     let jsonContent = existing.json_content || {};
    
//     // Migrate legacy raw array to an object wrapped under 'cards'
//     if (Array.isArray(jsonContent)) {
//         jsonContent = { cards: jsonContent };
//     }

//     jsonContent.main_heading = dto.main_heading;
//     jsonContent.main_heading_tag = dto.main_heading_tag;
//     jsonContent.main_description = dto.main_description;
//     jsonContent.main_description_font_size = dto.main_description_font_size;
//     jsonContent.form_bg_color = dto.form_bg_color;
//     jsonContent.form_heading_color = dto.form_heading_color;
//     jsonContent.form_heading = dto.form_heading;
//     jsonContent.submit_button_text = dto.submit_button_text;
//     jsonContent.submit_button_bg_color = dto.submit_button_bg_color;
//     jsonContent.submit_button_color = dto.submit_button_color;
//     jsonContent.form_image_alt = dto.form_image_alt ?? jsonContent.form_image_alt ?? '';
    
//     if (dto.form_fields) {
//         jsonContent.form_fields = typeof dto.form_fields === 'string' ? JSON.parse(dto.form_fields) : dto.form_fields;
//     }
    
//     if (formImagePath) {
//         jsonContent.form_image = basename(formImagePath);
//     }

//     return this.cmsContentRepository.update(id, { json_content: jsonContent });
//   }
//   async findOne(page_type: PageType) {
//     const contentDataArray = await this.cmsContentRepository.find({ where: { page_type }, order: { id: 'DESC' } });

//     //   if ((!contentDataArray || contentDataArray.length === 0) && page_type === PageType.WARRANTY) {
//     //   const created = await this.cmsContentRepository.save(
//     //     this.cmsContentRepository.create({ page_type: PageType.WARRANTY, json_content: {} })
//     //   );
//     //   contentDataArray = [created];
//     // }

//     if (!contentDataArray || contentDataArray.length === 0) {
//       return null;
//     }

//     const baseUrl = `${process.env.BASE_URL}/uploads/cms-content/`;

//     // Unified mapping for both multi-row and single-row responses
//     contentDataArray.forEach((contentData) => {
//       let jsonContent = this.parseJsonData(contentData.json_content, {});

//       switch (contentData.page_type) {
//         case PageType.SERVICES_PAGE:
//           contentData.json_content = this.hydrateServicesPageContent(jsonContent, baseUrl);
//           break;
//         case PageType.HOME_PAGE_THE_WAY_WE_WORK:
//           contentData.json_content = this.hydrateTheWayWeWorkContent(jsonContent, baseUrl);
//           break;
//         case PageType.WHAT_WE_OFFER:
//           contentData.json_content = this.hydrateWhatWeOfferContent(jsonContent, baseUrl);
//           break;
//         case PageType.HOW_IT_WORKS:
//           contentData.json_content = this.hydrateHowItWorksContent(jsonContent, baseUrl);
//           break;
//         case PageType.REDIRECT_WHAT_WE_OFFER:
//           contentData.json_content = this.hydrateWhatWeOfferPageContent(jsonContent, baseUrl);
//           break;
//         case PageType.HOME_PAGE_ESTIMATE_CARDS:
//           contentData.json_content = this.hydrateEstimateCardsContent(jsonContent, baseUrl);
//           break;
//         case PageType.ABOUT_US:
//         case PageType.HOME_PAGE_CONTENT_EVERY_SPACE:
//         case PageType.HOME_PAGE_CONTENT_MEET_US:
//         case PageType.CREATING_THE_HOME_OF_YOUR_DREAMS:
//         case PageType.CREATING_THE_HOME_OF_YOUR_DREAMS_2:
//           if (jsonContent) {
//             jsonContent.mid_image = this.normalizeImageUrl(jsonContent.mid_image, baseUrl);
//             if (contentData.page_type === PageType.ABOUT_US) {
//       jsonContent.banner_image = this.normalizeImageUrl(jsonContent.banner_image, baseUrl);
//     }
//           }
//           contentData.json_content = jsonContent;
//           break;
//         case PageType.ABOUT_US_SLIDER:
//         case PageType.HOME_PAGE_CONTENT_WHY_CHOOSE_US:
//           if (Array.isArray(jsonContent)) {
//             jsonContent.forEach((content) => (content.image = this.normalizeImageUrl(content?.image, baseUrl)));
//           } else if (jsonContent?.cards) {
//             jsonContent.cards.forEach((card) => (card.image = this.normalizeImageUrl(card?.image, baseUrl)));
//           }
//           contentData.json_content = jsonContent;
//           break;
//         case PageType.HOMEPAGE_BANNER:
//           if (Array.isArray(jsonContent)) {
//             jsonContent.forEach((content) => {
//               content.top_icon = this.normalizeImageUrl(content?.top_icon, baseUrl);
//               content.banner_image = this.normalizeImageUrl(content?.banner_image, baseUrl);
//               content.mobile_banner_image = this.normalizeImageUrl(content?.mobile_banner_image, baseUrl);
//             });
//           }
//           contentData.json_content = jsonContent;
//           break;
//         case PageType.TEAM:
//         case PageType.HOME_PAGE_CONTENT:
//         case PageType.HOME_PAGE_CONTENT_WHAT_WE_ARE:
//           if (jsonContent && typeof jsonContent === "object" && !Array.isArray(jsonContent)) {
//             jsonContent.image = this.normalizeImageUrl(jsonContent.image, baseUrl);
//           }
//           contentData.json_content = jsonContent;
//           break;
//         case (PageType as any).FOOTER_CONTENT:
//         case 'footer_content' as any:
//           contentData.json_content = this.cleanFooterContent(contentData.json_content);
//           break;

//           case PageType.TEAM_PAGE_MEDIA:
//   if (jsonContent && Array.isArray(jsonContent.items)) {
//     jsonContent.items.forEach((item) => {
//       item.url = this.normalizeImageUrl(item?.url, baseUrl);
//     });
//   }
//   contentData.json_content = jsonContent;
//   break;

//   case PageType.SUSTAINABLE_FURNITURE:
//           if (jsonContent?.cards && Array.isArray(jsonContent.cards)) {
//             jsonContent.cards.forEach((card) => {
//               card.image = this.normalizeImageUrl(card?.image, baseUrl);
//             });
//           }
//           contentData.json_content = jsonContent;
//           break;

//           case PageType.REDIRECT_CAREER:
//   contentData.json_content = this.hydrateCareerPageContent(jsonContent, baseUrl);
//   break;

//   case PageType.REFER_AND_EARN:
//           if (Array.isArray(jsonContent)) {
//             jsonContent.forEach((content) => (content.image = this.normalizeImageUrl(content?.image, baseUrl)));
//           } else if (jsonContent) {
//             if (Array.isArray(jsonContent.cards)) {
//               jsonContent.cards.forEach((card) => (card.image = this.normalizeImageUrl(card?.image, baseUrl)));
//             }
//             if (jsonContent.form_image) {
//               jsonContent.form_image = this.normalizeImageUrl(jsonContent.form_image, baseUrl);
//             }
//           }
//           contentData.json_content = jsonContent;
//           break;

//                 case PageType.HOME_PAGE_CONTENT_FURNITURE_FACTORY:
//           if (jsonContent && typeof jsonContent === 'object') {
//             jsonContent.topImage = this.normalizeImageUrl(jsonContent.topImage, baseUrl);
//             jsonContent.image1 = this.normalizeImageUrl(jsonContent.image1, baseUrl);
//             jsonContent.image2 = this.normalizeImageUrl(jsonContent.image2, baseUrl);
//             jsonContent.video = this.normalizeImageUrl(jsonContent.video, baseUrl);   // 🆕 ADD THIS LINE
//           }
//           contentData.json_content = jsonContent;
//           break;

//           case 'manage_heading_description' as any:
//   if (jsonContent?.sections) {
//     Object.values(jsonContent.sections).forEach((s: any) => {
//       s.bannerImage = this.normalizeImageUrl(s?.bannerImage, baseUrl) || '';
//     });
//   }
//   contentData.json_content = jsonContent;
//   break;

//         default:
//           contentData.json_content = jsonContent;
//       }
//     });

//     // if (contentDataArray.length > 1) {
//     //   return contentDataArray;
//     // } else {
//     //   const contentData = contentDataArray[0];
//     //   if (contentData.page_type === PageType.HOME_PAGE_CONTENT) return [contentData];
//     //   return contentData;
//     // }
//         if (contentDataArray.length > 1) {
//       return contentDataArray;
//     } else {
//       const contentData = contentDataArray[0];
//       if (
//         contentData.page_type === PageType.HOME_PAGE_CONTENT ||
//         contentData.page_type === PageType.CANCELLATION_POLICY
//       ) {
//         return [contentData];
//       }
//       return contentData;
//     }
//     return contentDataArray[0];
//   }

//   async remove(id: number) {
//     if (!Number.isInteger(id) || id <= 0) {
//       throw new BadRequestException(`Invalid content id: ${id}`);
//     }
//     const existing = await this.cmsContentRepository.findOne({ where: { id } });
//     if (!existing) {
//       throw new NotFoundException(`CMS content with id ${id} not found`);
//     }
//     return this.cmsContentRepository.delete(id);
//   }

//   update(id: number, updateCmsContentDto: UpdateCmsContentDto) {
//     return this.cmsContentRepository.findOne({ where: { id } }).then((existingContent) => {
//       let payload: any = updateCmsContentDto?.json_content !== undefined ? updateCmsContentDto.json_content : updateCmsContentDto;
      
//       if (existingContent && (existingContent.page_type === 'footer_content' as any || existingContent.page_type === (PageType as any).FOOTER_CONTENT)) {
//         payload = this.cleanFooterContent(payload);
//       }
      
//       return this.cmsContentRepository.update(id, { json_content: payload });
//     });
//   }

//   async updateWithImage(id: number, updateCmsContentDto: any, imagePath: string, icons: Express.Multer.File[] = [], bannerImagePath?: string) {
//     const exitingContent = await this.cmsContentRepository.findOne({ where: { id } });
//     // if (!exitingContent) return null;
//     if (!exitingContent) {
//       throw new NotFoundException(`CMS content with id ${id} not found`);
//     }

//     if (exitingContent.page_type === 'footer_content' as any || exitingContent.page_type === (PageType as any).FOOTER_CONTENT) {
//       const payload: any = updateCmsContentDto?.json_content !== undefined ? updateCmsContentDto.json_content : updateCmsContentDto;
//       return this.cmsContentRepository.update(id, { json_content: this.cleanFooterContent(payload) });
//     }

//     let jsonContent = this.parseJsonData(updateCmsContentDto.json_content, updateCmsContentDto);
//     let existingJsonContent = this.parseJsonData(exitingContent.json_content, {});

//     switch (exitingContent.page_type) {
//       case PageType.HOW_IT_WORKS: {
//         if (Array.isArray(existingJsonContent)) existingJsonContent = { steps: existingJsonContent }; // legacy rows

//         if (imagePath) {
//           jsonContent.bg_image = basename(imagePath);
//         } else if (typeof jsonContent.bg_image === 'string' && jsonContent.bg_image.startsWith('data:')) {
//           jsonContent.bg_image = "";
//         } else if (jsonContent.bg_image !== undefined && jsonContent.bg_image !== null) {
//           jsonContent.bg_image = jsonContent.bg_image ? basename(jsonContent.bg_image) : "";
//         } else {
//           jsonContent.bg_image = existingJsonContent?.bg_image ? basename(existingJsonContent.bg_image) : "";
//         }

//         if (!jsonContent.steps && existingJsonContent?.steps) {
//           jsonContent.steps = existingJsonContent.steps;
//         }

//         const imageIndices = this.extractIndices(updateCmsContentDto?.image_indices);

//         if (Array.isArray(jsonContent.steps)) {
//           jsonContent.steps.forEach((step, index) => {
//             const fileSlot = imageIndices.indexOf(index);
//             if (fileSlot !== -1 && icons && icons[fileSlot]) {
//               step.image = basename(icons[fileSlot].filename);
//             } else if (step.image === "") {
//               step.image = "";
//             } else if (existingJsonContent?.steps?.[index]?.image) {
//               step.image = basename(existingJsonContent.steps[index].image);
//             } else if (step.image) {
//               step.image = basename(step.image);
//             }
//           });
//         }
//         return this.cmsContentRepository.update(id, { json_content: jsonContent });
//       }

//       case PageType.SERVICES_PAGE: {
//         if (!jsonContent.services && existingJsonContent?.services) jsonContent.services = existingJsonContent.services;
//         if (!jsonContent.blocks && existingJsonContent?.blocks) jsonContent.blocks = existingJsonContent.blocks;

//         if (imagePath) {
//           jsonContent.banner = jsonContent.banner || {};
//           jsonContent.banner.image = basename(imagePath);
//           jsonContent.bg_image = basename(imagePath);
//           jsonContent.image = basename(imagePath); 
//         } else if (updateCmsContentDto?.remove_image === 'true') {
//           jsonContent.bg_image = "";
//           jsonContent.image = "";
//           if (jsonContent.banner) jsonContent.banner.image = "";
//         } else {
//           jsonContent.bg_image = existingJsonContent?.bg_image || jsonContent.bg_image || "";
//           jsonContent.image = existingJsonContent?.image || jsonContent.image || "";
//           if (existingJsonContent?.banner?.image) {
//             jsonContent.banner = jsonContent.banner || {};
//             jsonContent.banner.image = existingJsonContent.banner.image;
//           }
//         }

//         if (typeof jsonContent.bg_image === 'string' && jsonContent.bg_image.startsWith('http')) {
//             jsonContent.bg_image = basename(jsonContent.bg_image);
//         }
//         if (typeof jsonContent.image === 'string' && jsonContent.image.startsWith('http')) {
//             jsonContent.image = basename(jsonContent.image);
//         }
//         if (jsonContent.banner?.image && typeof jsonContent.banner.image === 'string' && jsonContent.banner.image.startsWith('http')) {
//             jsonContent.banner.image = basename(jsonContent.banner.image);
//         }

//         const iconIndices = this.extractIndices(updateCmsContentDto?.icon_indices);

//         // if (Array.isArray(jsonContent.services)) {
//         //   jsonContent.services.forEach((service, index) => {
//         //     const fileSlot = iconIndices.indexOf(index);
//         //     if (fileSlot !== -1 && icons && icons[fileSlot]) {
//         //       service.image = basename(icons[fileSlot].filename);
//         //     } else if (existingJsonContent?.services?.[index]?.image) {
//         //       service.image = basename(existingJsonContent.services[index].image);
//         //     } else if (service.image) {
//         //       service.image = basename(service.image);
//         //     }
//         //   });
//         // }

//         // if (Array.isArray(jsonContent.blocks)) {
//         //   jsonContent.blocks.forEach((block, index) => {
//         //     const fileSlot = iconIndices.indexOf(index);
//         //     if (fileSlot !== -1 && icons && icons[fileSlot]) {
//         //       block.image = basename(icons[fileSlot].filename);
//         //     } else if (existingJsonContent?.blocks?.[index]?.image) {
//         //       block.image = basename(existingJsonContent.blocks[index].image);
//         //     } else if (block.image) {
//         //       block.image = basename(block.image);
//         //     }
//         //   });
//         // }

//         if (Array.isArray(jsonContent.services)) {
//   jsonContent.services.forEach((service, index) => {
//     const fileSlot = iconIndices.indexOf(index);
//     if (fileSlot !== -1 && icons && icons[fileSlot]) {
//       service.image = basename(icons[fileSlot].filename);
//     } else if (service.image) {
//       service.image = basename(service.image);
//     } else if (existingJsonContent?.services?.[index]?.image) {
//       service.image = basename(existingJsonContent.services[index].image);
//     } else {
//       service.image = "";
//     }
//   });
// }

// if (Array.isArray(jsonContent.blocks)) {
//   jsonContent.blocks.forEach((block, index) => {
//     const fileSlot = iconIndices.indexOf(index);
//     if (fileSlot !== -1 && icons && icons[fileSlot]) {
//       block.image = basename(icons[fileSlot].filename);
//     } else if (block.image) {
//       block.image = basename(block.image);
//     } else if (existingJsonContent?.blocks?.[index]?.image) {
//       block.image = basename(existingJsonContent.blocks[index].image);
//     } else {
//       block.image = "";
//     }
//   });
// }

//         return this.cmsContentRepository.update(id, { json_content: jsonContent });
//       }

//       case PageType.ABOUT_US: {
//         return this.cmsContentRepository.update(id, {
//     json_content: {
//       banner_heading: updateCmsContentDto?.json_content?.banner_heading || exitingContent.json_content?.banner_heading || "About Us",
//         banner_heading_tag: updateCmsContentDto?.json_content?.banner_heading_tag || exitingContent.json_content?.banner_heading_tag || "h1",
//         banner_description: updateCmsContentDto?.json_content?.banner_description || exitingContent.json_content?.banner_description || "",
//         banner_description_font_size: updateCmsContentDto?.json_content?.banner_description_font_size || exitingContent.json_content?.banner_description_font_size || "16",
//         banner_image: updateCmsContentDto?.json_content?.banner_image || exitingContent.json_content?.banner_image || "",
//                 banner_image_alt: updateCmsContentDto?.json_content?.banner_image_alt ?? exitingContent.json_content?.banner_image_alt ?? "",

//       top_title: updateCmsContentDto?.json_content?.top_title || "",
//       top_title_tag: updateCmsContentDto?.json_content?.top_title_tag || exitingContent.json_content?.top_title_tag || "h2",
//       top_description: updateCmsContentDto?.json_content?.top_description || "",
//       mid_sub_title: updateCmsContentDto?.json_content?.mid_sub_title || "",
//       mid_sub_title_tag: updateCmsContentDto?.json_content?.mid_sub_title_tag || exitingContent.json_content?.mid_sub_title_tag || "h3",
//       mid_sub_span_title: updateCmsContentDto?.json_content?.mid_sub_span_title || exitingContent.json_content?.mid_sub_span_title || "",
// mid_sub_span_title_tag: updateCmsContentDto?.json_content?.mid_sub_span_title_tag || exitingContent.json_content?.mid_sub_span_title_tag || "h4",
//       mid_sub_description: updateCmsContentDto?.json_content?.mid_sub_description || "",
//       mid_image: imagePath ? basename(imagePath) : exitingContent.json_content.mid_image,
//             mid_image_alt: updateCmsContentDto?.json_content?.mid_image_alt ?? exitingContent.json_content?.mid_image_alt ?? "",
//       mid_image_size: jsonContent?.mid_image_size ?? existingJsonContent?.mid_image_size ?? "100",
//       background_color: updateCmsContentDto?.json_content?.background_color || exitingContent.json_content.background_color || "",
//     },
//   });
// }

//       case PageType.HOME_PAGE_CONTENT_EVERY_SPACE:
//       case PageType.HOME_PAGE_CONTENT_MEET_US:
//       case PageType.CREATING_THE_HOME_OF_YOUR_DREAMS:
//       case PageType.CREATING_THE_HOME_OF_YOUR_DREAMS_2: {
//         return this.cmsContentRepository.update(id, {
//           json_content: {
//             top_title: updateCmsContentDto?.json_content?.top_title || "",
//             top_title_tag: updateCmsContentDto?.json_content?.top_title_tag || "", 
//             top_description: updateCmsContentDto?.json_content?.top_description || "",
//             top_description_tag: updateCmsContentDto?.json_content?.top_description_tag || "",
//             mid_sub_title: updateCmsContentDto?.json_content?.mid_sub_title || "",
//             mid_sub_title_tag: updateCmsContentDto?.json_content?.mid_sub_title_tag || "",
//             mid_sub_description: updateCmsContentDto?.json_content?.mid_sub_description || "",
//             mid_image: imagePath ? basename(imagePath) : exitingContent.json_content.mid_image,
//                         mid_image_alt: updateCmsContentDto?.json_content?.mid_image_alt ?? exitingContent.json_content?.mid_image_alt ?? "",
//             background_color: updateCmsContentDto?.json_content?.background_color || exitingContent.json_content.background_color || "",
//           },
//         });
//       }

//       case PageType.TEAM:
//       case PageType.FAQS:
//       case PageType.HOME_PAGE_CONTENT:
//       case PageType.HOME_PAGE_CONTENT_WHAT_WE_ARE:
//       case PageType.HOME_PAGE_CONTENT_HOW_WE_WORK:
//         return this.cmsContentRepository.update(id, {
//           json_content: {
//             title: updateCmsContentDto?.title || "",
//             description: updateCmsContentDto?.description || "",
//             designation: updateCmsContentDto?.designation || "",
//             image: imagePath ? basename(imagePath) : exitingContent.json_content.image,
//                         image_alt: updateCmsContentDto?.image_alt ?? exitingContent.json_content?.image_alt ?? "",
//             background_color: updateCmsContentDto?.background_color || exitingContent.json_content.background_color || "",
//           },
//         });

//       case PageType.HOME_PAGE_THE_WAY_WE_WORK: {
//         if (imagePath) {
//           jsonContent.bg_image = basename(imagePath);
//         } else if (jsonContent.bg_image !== undefined && jsonContent.bg_image !== null) {
//           jsonContent.bg_image = jsonContent.bg_image ? basename(jsonContent.bg_image) : "";
//         } else {
//           jsonContent.bg_image = existingJsonContent?.bg_image ? basename(existingJsonContent.bg_image) : "";
//         }

//         const iconIndices = this.extractIndices(updateCmsContentDto?.icon_indices);

//         if (Array.isArray(jsonContent.cards)) {
//             jsonContent.cards.forEach((card, index) => {
//                 const fileSlot = iconIndices.indexOf(index);
//                 if (fileSlot !== -1 && icons && icons[fileSlot]) {
//                     card.icon = basename(icons[fileSlot].filename);
//                 } else if (existingJsonContent?.cards?.[index]?.icon) {
//                     card.icon = basename(existingJsonContent.cards[index].icon);
//                 } else if (card.icon) {
//                     card.icon = basename(card.icon);
//                 }
//             });
//         }
//         return this.cmsContentRepository.update(id, { json_content: jsonContent });
//       }

//       case PageType.WHAT_WE_OFFER: {
//         if (!jsonContent.cards && existingJsonContent?.cards) jsonContent.cards = existingJsonContent.cards;

//         if (imagePath) {
//           jsonContent.image = basename(imagePath);
//           jsonContent.bg_image = basename(imagePath);
//         } else if (jsonContent.bg_image !== undefined && jsonContent.bg_image !== null) {
//           jsonContent.bg_image = jsonContent.bg_image ? basename(jsonContent.bg_image) : "";
//           jsonContent.image = jsonContent.image ? basename(jsonContent.image) : "";
//         } else {
//           jsonContent.bg_image = existingJsonContent?.bg_image ? basename(existingJsonContent.bg_image) : "";
//           jsonContent.image = existingJsonContent?.image ? basename(existingJsonContent.image) : "";
//         }
        
//         const iconIndices = this.extractIndices(updateCmsContentDto?.icon_indices);

//         if (Array.isArray(jsonContent.cards)) {
//           jsonContent.cards.forEach((card, index) => {
//             const fileSlot = iconIndices.indexOf(index);
//             if (fileSlot !== -1 && icons && icons[fileSlot]) {
//                 card.icon = basename(icons[fileSlot].filename);
//                 card.image = basename(icons[fileSlot].filename);
//             } else if (existingJsonContent?.cards?.[index]?.icon || existingJsonContent?.cards?.[index]?.image) {
//                 card.icon = basename(existingJsonContent.cards[index].icon || existingJsonContent.cards[index].image);
//                 card.image = card.icon;
//             }
//           });
//         }
//         return this.cmsContentRepository.update(id, { json_content: jsonContent });
//       }

//       case PageType.REDIRECT_WHAT_WE_OFFER: {
//         if (imagePath) {
//           jsonContent.bg_image = basename(imagePath);
//         } else if (jsonContent.bg_image !== undefined && jsonContent.bg_image !== null) {
//           if (typeof jsonContent.bg_image === 'string' && jsonContent.bg_image.startsWith('data:')) {
//             jsonContent.bg_image = "";
//           } else {
//             jsonContent.bg_image = jsonContent.bg_image ? basename(jsonContent.bg_image) : "";
//           }
//         } else {
//           jsonContent.bg_image = existingJsonContent?.bg_image ? basename(existingJsonContent.bg_image) : "";
//         }

//         if (!jsonContent.sections && existingJsonContent?.sections) {
//           jsonContent.sections = existingJsonContent.sections;
//         }

//         const imageIndices = this.extractIndices(updateCmsContentDto?.image_indices);

//         if (Array.isArray(jsonContent.sections)) {
//           jsonContent.sections.forEach((section, index) => {
//             const fileSlot = imageIndices.indexOf(index);
//             if (fileSlot !== -1 && icons && icons[fileSlot]) {
//               section.image = basename(icons[fileSlot].filename);
//             } else if (existingJsonContent?.sections?.[index]?.image) {
//               section.image = basename(existingJsonContent.sections[index].image);
//             } else if (section.image) {
//               section.image = basename(section.image);
//             }
//           });
//         }
//         return this.cmsContentRepository.update(id, { json_content: jsonContent });
//       }

//       case PageType.NAVBAR_SERVING_AREA: {
//         return this.cmsContentRepository.update(id, { json_content: jsonContent });
//       }

//       case PageType.SUSTAINABLE_FURNITURE: {
//         // Prevent wiping out cards if the frontend accidentally sends a missing payload
//         if (!jsonContent.cards && existingJsonContent?.cards) {
//           jsonContent.cards = existingJsonContent.cards;
//         }

//         // Extract the array of indices matching the uploaded files
//         const iconIndices = this.extractIndices(updateCmsContentDto?.icon_indices);

//         if (Array.isArray(jsonContent.cards)) {
//           jsonContent.cards.forEach((card, index) => {
//             const fileSlot = iconIndices.indexOf(index);
            
//             if (fileSlot !== -1 && icons && icons[fileSlot]) {
//                 // If a new image was uploaded for this card, save the new filename
//                 card.image = basename(icons[fileSlot].filename);
//             } else if (existingJsonContent?.cards?.[index]?.image) {
//                 // Otherwise, preserve the existing image filename
//                 card.image = basename(existingJsonContent.cards[index].image);
//             } else if (card.image) {
//                 card.image = basename(card.image);
//             }
//           });
//         }
        
//         return this.cmsContentRepository.update(id, { json_content: jsonContent });
//       }

//       case PageType.REDIRECT_CAREER: {

//         if (imagePath) {
//     jsonContent.bg_image = basename(imagePath);
//   } else if (jsonContent.bg_image !== undefined && jsonContent.bg_image !== null) {
//     jsonContent.bg_image = jsonContent.bg_image ? basename(jsonContent.bg_image) : "";
//   } else {
//     jsonContent.bg_image = existingJsonContent?.bg_image ? basename(existingJsonContent.bg_image) : "";
//   }
//   // Don't wipe sections if the admin form only submits banner fields
//   if (!jsonContent.sections && existingJsonContent?.sections) {
//     jsonContent.sections = existingJsonContent.sections;
//   }

//   // Preserve the CKEditor table HTML if this particular save didn't include it
//   if (jsonContent.tableContent === undefined && existingJsonContent?.tableContent !== undefined) {
//     jsonContent.tableContent = existingJsonContent.tableContent;
//   }

//   const imageIndices = this.extractIndices(updateCmsContentDto?.image_indices);

//   if (Array.isArray(jsonContent.sections)) {
//     jsonContent.sections.forEach((section, index) => {
//       const fileSlot = imageIndices.indexOf(index);
//       if (fileSlot !== -1 && icons && icons[fileSlot]) {
//         section.image = basename(icons[fileSlot].filename);
//       } else if (existingJsonContent?.sections?.[index]?.image) {
//         section.image = basename(existingJsonContent.sections[index].image);
//       } else if (section.image) {
//         section.image = basename(section.image);
//       }
//     });
//   }

//   return this.cmsContentRepository.update(id, { json_content: jsonContent });
// }
//    case PageType.NAVBAR_HEADER_MENU: {
//      return this.cmsContentRepository.update(id, { json_content: jsonContent });
//    }

//          case PageType.REDIRECT_THANK_YOU: {
//         return this.cmsContentRepository.update(id, { json_content: jsonContent });
//       }

//             case PageType.HOME_PAGE_CONTENT_FURNITURE_FACTORY: {
//         const iconIndices = this.extractIndices(updateCmsContentDto?.icon_indices);

//         // image1 = slot 0, image2 = slot 1
//         const file0Slot = iconIndices.indexOf(0);
//   if (file0Slot !== -1 && icons && icons[file0Slot]) {
//     jsonContent.topImage = basename(icons[file0Slot].filename);
//   } else if (jsonContent.topImage !== undefined && jsonContent.topImage !== null) {
//     jsonContent.topImage = jsonContent.topImage ? basename(jsonContent.topImage) : "";
//   } else {
//     jsonContent.topImage = existingJsonContent?.topImage ? basename(existingJsonContent.topImage) : "";
//   }

//   const file1Slot = iconIndices.indexOf(1);
//   if (file1Slot !== -1 && icons && icons[file1Slot]) {
//     jsonContent.image1 = basename(icons[file1Slot].filename);
//   } else if (jsonContent.image1 !== undefined && jsonContent.image1 !== null) {
//     jsonContent.image1 = jsonContent.image1 ? basename(jsonContent.image1) : "";
//   } else {
//     jsonContent.image1 = existingJsonContent?.image1 ? basename(existingJsonContent.image1) : "";
//   }

//   const file2Slot = iconIndices.indexOf(2);
//   if (file2Slot !== -1 && icons && icons[file2Slot]) {
//     jsonContent.image2 = basename(icons[file2Slot].filename);
//   } else if (jsonContent.image2 !== undefined && jsonContent.image2 !== null) {
//     jsonContent.image2 = jsonContent.image2 ? basename(jsonContent.image2) : "";
//   } else {
//     jsonContent.image2 = existingJsonContent?.image2 ? basename(existingJsonContent.image2) : "";
//   }

//         // 🆕 Video is now a real upload. The controller already puts the
//         // uploaded filename onto updateCmsContentDto.video for any page type,
//         // so prefer that; otherwise fall back to whatever the JSON body says
//         // (lets the frontend explicitly clear it by sending "").
//         if (updateCmsContentDto?.video) {
//           jsonContent.video = basename(updateCmsContentDto.video);
//         } else if (jsonContent.video !== undefined && jsonContent.video !== null) {
//           jsonContent.video = jsonContent.video ? basename(jsonContent.video) : "";
//         } else {
//           jsonContent.video = existingJsonContent?.video ? basename(existingJsonContent.video) : "";
//         }

//         jsonContent.heading = jsonContent.heading || existingJsonContent?.heading || "Large Modular Furniture Factories";
//         jsonContent.headingColor = jsonContent.headingColor || existingJsonContent?.headingColor || "#000000";
//         jsonContent.description = jsonContent.description ?? existingJsonContent?.description ?? "";
//         // 🆕 descriptionFontSize, clamped to the 10–30px range regardless of what's sent
//         const rawFontSize = Number(jsonContent.descriptionFontSize ?? existingJsonContent?.descriptionFontSize ?? 16);
//         jsonContent.descriptionFontSize = Number.isFinite(rawFontSize)
//           ? Math.min(30, Math.max(10, rawFontSize))
//           : 16;
//         jsonContent.buttonText = jsonContent.buttonText || existingJsonContent?.buttonText || "View More";
//         jsonContent.buttonLink = jsonContent.buttonLink || existingJsonContent?.buttonLink || "/furniture/";
//         jsonContent.topImageCaption = jsonContent.topImageCaption ?? existingJsonContent?.topImageCaption ?? "";
//         jsonContent.image1Caption = jsonContent.image1Caption ?? existingJsonContent?.image1Caption ?? "";
//         jsonContent.image2Caption = jsonContent.image2Caption ?? existingJsonContent?.image2Caption ?? "";

//         return this.cmsContentRepository.update(id, { json_content: jsonContent });
//       }
      
//       default:
//         return this.update(id, updateCmsContentDto);
//     }
//   }

//   async updateJsonContentChildImage(id: number, updateCmsContentDto: UpdateJsonContentChildImageDto, imagePath: string) {
//     if (!Number.isInteger(id) || id <= 0) {
//       throw new BadRequestException(`Invalid content id: ${id}`);
//     }
//     const existingContent = await this.cmsContentRepository.findOne({ where: { id } });
//     if (!existingContent) return null;

//     const jsonContent = existingContent.json_content;

//     // --- ISOLATED FIX START ---
//     let targetArray = jsonContent;
//     let isWrapped = false;
    
//     if (jsonContent && !Array.isArray(jsonContent) && Array.isArray(jsonContent.cards)) {
//         targetArray = jsonContent.cards;
//         isWrapped = true;
//     }

//     if (!targetArray || !Array.isArray(targetArray)) return null;
//     // --- ISOLATED FIX END ---
//     // if (!jsonContent || !Array.isArray(jsonContent)) return null;

//     const itemIndex = updateCmsContentDto?.item_index;
//     if (itemIndex === undefined || itemIndex < 0 || itemIndex >= targetArray.length) return null;

//     targetArray[itemIndex].title = updateCmsContentDto?.title || '';
//     targetArray[itemIndex].description = updateCmsContentDto?.description || '';
//     if (updateCmsContentDto?.image_alt !== undefined) {
//   targetArray[itemIndex].image_alt = updateCmsContentDto.image_alt;
// }
    
//     if (targetArray[itemIndex].designation) {
//       targetArray[itemIndex].designation = updateCmsContentDto?.designation || '';
//     }

//     if (imagePath) {
//       targetArray[itemIndex].image = basename(imagePath);
//     }

//     if (isWrapped) {
//         jsonContent.cards = targetArray;
//         return this.cmsContentRepository.update(id, { json_content: jsonContent });
//     }
//     return this.cmsContentRepository.update(id, { json_content: targetArray });
//     // try {
//     //   const result = await this.cmsContentRepository.update(id, { json_content: jsonContent });
//     //   if (result.affected === 0) return null;
//     //   return result;
//     // } catch (error) {
//     //   throw error;
//     // }
//   }

//   async updateJsonContentHomepageBanner(id: number, updateCmsContentDto: any, topIconPath: string, bannerImagePath: string, mobileBannerImagePath: string) {
//     let existingContent = await this.cmsContentRepository.findOne({ 
//       where: { page_type: PageType.HOMEPAGE_BANNER } 
//     });

//     if (!existingContent) {
//       existingContent = this.cmsContentRepository.create({
//         page_type: PageType.HOMEPAGE_BANNER,
//         json_content: []
//       });
//       existingContent = await this.cmsContentRepository.save(existingContent);
//     }

//     let jsonContent = this.parseJsonData(existingContent.json_content, []);
//     if (!Array.isArray(jsonContent)) jsonContent = [];

//     const action = updateCmsContentDto?.action || 'update';
//     const itemIndex = parseInt(updateCmsContentDto?.item_index, 10);

//     if (action === 'reorder') {
//       const fromIndex = parseInt(updateCmsContentDto?.from_index, 10);
//       const toIndex = parseInt(updateCmsContentDto?.to_index, 10);
//       if (fromIndex >= 0 && fromIndex < jsonContent.length && toIndex >= 0 && toIndex < jsonContent.length) {
//         const [movedItem] = jsonContent.splice(fromIndex, 1);
//         jsonContent.splice(toIndex, 0, movedItem);
//       }
//     } 
//     else if (action === 'delete') {
//       if (itemIndex >= 0 && itemIndex < jsonContent.length) {
//         jsonContent.splice(itemIndex, 1);
//       }
//     } 
//     else if (action === 'toggle_active') {
//       if (itemIndex >= 0 && itemIndex < jsonContent.length) {
//         jsonContent[itemIndex].is_active = updateCmsContentDto.is_active === 'true';
//       }
//     } 
//     else if (action === 'add' || action === 'update') {
//       const slideData: any = {};
//       // slideData.title = updateCmsContentDto?.title || '';
//       const rawTitle = Array.isArray(updateCmsContentDto?.title)
//   ? updateCmsContentDto.title[updateCmsContentDto.title.length - 1]
//   : updateCmsContentDto?.title;
// slideData.title = typeof rawTitle === 'string' ? rawTitle.replace(/\u00a0/g, ' ').trim() : '';
//       slideData.sub_title = updateCmsContentDto?.sub_title || '';
//       slideData.top_slogan = updateCmsContentDto?.top_slogan || '';
//       slideData.description = updateCmsContentDto?.description || '';
//       slideData.button_text = updateCmsContentDto?.button_text || '';
//       slideData.button_link = updateCmsContentDto?.button_link || '';
//       slideData.text_color = updateCmsContentDto?.text_color || '#ffffff';
//       slideData.is_active = updateCmsContentDto?.is_active !== 'false';

//       const num = (v: any) => { const n = parseFloat(v); return Number.isFinite(n) ? n : ''; };
// // const bool = (v: any) => v === true || v === 'true';

// const bool = (v: any) => {
//   const last = Array.isArray(v) ? v[v.length - 1] : v;
//   return last === true || last === 'true';
// };

// const previousSlide = action === 'update' && itemIndex >= 0 && itemIndex < jsonContent.length
//   ? jsonContent[itemIndex]
//   : undefined;

// // const showOn = (v: any, previousValue: any) =>
// //   v === undefined || v === null || v === ''
// //     ? (previousValue === undefined || previousValue === null ? true : bool(previousValue))
// //     : bool(v);

// const showOn = (v: any, previousValue: any) => {
//   const value = Array.isArray(v) ? v[v.length - 1] : v;
//   return value === undefined || value === null || value === ''
//     ? (previousValue === undefined || previousValue === null ? true : bool(previousValue))
//     : bool(value);
// };

// slideData.show_desktop = showOn(updateCmsContentDto?.show_desktop, previousSlide?.show_desktop);
// slideData.show_tablet = showOn(updateCmsContentDto?.show_tablet, previousSlide?.show_tablet);
// slideData.show_mobile = showOn(updateCmsContentDto?.show_mobile, previousSlide?.show_mobile);

// slideData.button_custom_position = bool(updateCmsContentDto?.button_custom_position);
// slideData.button_pos_x = num(updateCmsContentDto?.button_pos_x);
// slideData.button_pos_y = num(updateCmsContentDto?.button_pos_y);
// slideData.button_pos_x_mobile = num(updateCmsContentDto?.button_pos_x_mobile);
// slideData.button_pos_y_mobile = num(updateCmsContentDto?.button_pos_y_mobile);
// slideData.button_custom_style = bool(updateCmsContentDto?.button_custom_style);
// slideData.button_bg = updateCmsContentDto?.button_bg || '';
// slideData.button_text_color = updateCmsContentDto?.button_text_color || '';
// slideData.button_border_color = updateCmsContentDto?.button_border_color || '';
// slideData.button_hover_bg = updateCmsContentDto?.button_hover_bg || '';
// slideData.button_radius = num(updateCmsContentDto?.button_radius);
// slideData.button_custom_size = bool(updateCmsContentDto?.button_custom_size);
// slideData.button_font_size = num(updateCmsContentDto?.button_font_size);
// slideData.button_pad_y = num(updateCmsContentDto?.button_pad_y);
// slideData.button_pad_x = num(updateCmsContentDto?.button_pad_x);
// slideData.button_font_size_mobile = num(updateCmsContentDto?.button_font_size_mobile);
// slideData.button_pad_y_mobile = num(updateCmsContentDto?.button_pad_y_mobile);
// slideData.button_pad_x_mobile = num(updateCmsContentDto?.button_pad_x_mobile);

//       if (action === 'add') {
//         if (topIconPath) slideData.top_icon = basename(topIconPath);
//         if (bannerImagePath) slideData.banner_image = basename(bannerImagePath);
//         if (mobileBannerImagePath) slideData.mobile_banner_image = basename(mobileBannerImagePath);
//         jsonContent.push(slideData);
//       } 
//       else if (action === 'update') {
//         if (itemIndex >= 0 && itemIndex < jsonContent.length) {
//           jsonContent[itemIndex] = { ...jsonContent[itemIndex], ...slideData };
//           if (topIconPath) jsonContent[itemIndex].top_icon = basename(topIconPath);
//           if (bannerImagePath) jsonContent[itemIndex].banner_image = basename(bannerImagePath);
//           if (mobileBannerImagePath) jsonContent[itemIndex].mobile_banner_image = basename(mobileBannerImagePath);
//         } else {
//           throw new BadRequestException(`Invalid item_index: ${itemIndex}`);
//         }
//       }
//     }

//     try {
//       const result = await this.cmsContentRepository
//         .createQueryBuilder()
//         .update(CmsContent)
//         .set({ json_content: jsonContent })
//         .where("id = :id", { id: existingContent.id })
//         .execute();

//       if (result.affected === 0) {
//         throw new BadRequestException('Update failed, no rows affected');
//       }
//       return { success: true, message: "Banner updated successfully" };
//     } catch (error) {
//       const errorMessage = error instanceof Error ? error.message : String(error);
//       throw new BadRequestException('Error updating content: ' + errorMessage);
//     }
//   }

// //   async updateTeamPageMedia(id: number, dto: any, imagePath: string, videoPath: string) {
// //   const existingContent = await this.cmsContentRepository.findOne({ where: { id } });
// //   if (!existingContent) throw new NotFoundException(`Content with id ${id} not found`);

// //   let jsonContent = this.parseJsonData(existingContent.json_content, { items: [] });
// //   if (!Array.isArray(jsonContent.items)) jsonContent.items = [];

// //   const action = dto?.action || 'add';
// //   const itemIndex = parseInt(dto?.item_index, 10);

// //   if (action === 'add') {
// //     if (imagePath) jsonContent.items.push({ type: 'image', url: basename(imagePath) });
// //   if (videoPath) jsonContent.items.push({ type: 'video', url: basename(videoPath) });
// //   } else if (action === 'delete') {
// //     if (itemIndex >= 0 && itemIndex < jsonContent.items.length) {
// //       jsonContent.items.splice(itemIndex, 1);
// //     } 
// // } else if (action === 'update_description') {
// //     if (itemIndex >= 0 && itemIndex < jsonContent.items.length) {
// //       jsonContent.items[itemIndex].description = dto?.description || '';
// //     } else {
// //       throw new BadRequestException(`Invalid item_index: ${itemIndex}`);
// //     }

// //   } else if (action === 'update') {
// //     if (itemIndex >= 0 && itemIndex < jsonContent.items.length) {
// //       if (imagePath) jsonContent.items[itemIndex].image = basename(imagePath);
// //       if (videoPath) jsonContent.items[itemIndex].video = basename(videoPath);
// //     }
// //   }

// //   return this.cmsContentRepository.update(id, { json_content: jsonContent });
// // }

// async updateTeamPageMedia(
//   id: number | null,
//   dto: any,
//   imagePath: string | null,
//   videoPath: string | null,
// ) {
//   // 1. Find the record by id, or fall back to the page_type; create it if it doesn't exist yet
//   let existingContent = id
//     ? await this.cmsContentRepository.findOne({ where: { id } })
//     : await this.cmsContentRepository.findOne({
//         where: { page_type: PageType.TEAM_PAGE_MEDIA },
//         order: { id: 'DESC' },
//       });

//   if (!existingContent) {
//     if (id) {
//       throw new NotFoundException(`Content with id ${id} not found`);
//     }
//     existingContent = await this.cmsContentRepository.save(
//       this.cmsContentRepository.create({
//         page_type: PageType.TEAM_PAGE_MEDIA,
//         json_content: { items: [] },
//       }),
//     );
//   }

//   // 2. Parse existing JSON safely
//   const jsonContent = this.parseJsonData(existingContent.json_content, { items: [] });
//   if (!jsonContent || typeof jsonContent !== 'object') {
//     throw new BadRequestException('Invalid json_content');
//   }
//   if (!Array.isArray(jsonContent.items)) jsonContent.items = [];

//   const action: string = dto?.action || 'add';
//   const itemIndex = parseInt(dto?.item_index, 10);
//   const hasValidIndex =
//     Number.isInteger(itemIndex) && itemIndex >= 0 && itemIndex < jsonContent.items.length;

//   // 3. Apply the action
//   switch (action) {
//     case 'add': {
//       if (!imagePath && !videoPath) {
//         throw new BadRequestException('No image or video file provided');
//       }
//       if (imagePath) {
//         jsonContent.items.push({ type: 'image', url: basename(imagePath), description: '', image_alt: dto?.image_alt || ''  });
//       }
//       if (videoPath) {
//         jsonContent.items.push({ type: 'video', url: basename(videoPath), description: '' });
//       }
//       break;
//     }

//     case 'delete': {
//       if (!hasValidIndex) {
//         throw new BadRequestException(`Invalid item_index: ${dto?.item_index}`);
//       }
//       jsonContent.items.splice(itemIndex, 1);
//       break;
//     }

//     case 'update_description': {
//       if (!hasValidIndex) {
//         throw new BadRequestException(`Invalid item_index: ${dto?.item_index}`);
//       }
//       jsonContent.items[itemIndex].description = dto?.description || '';
//             if (dto?.image_alt !== undefined) {
//         jsonContent.items[itemIndex].image_alt = String(dto.image_alt).trim();
//       }
//       break;
//     }

//     case 'update': {
//       if (!hasValidIndex) {
//         throw new BadRequestException(`Invalid item_index: ${dto?.item_index}`);
//       }
//       if (!imagePath && !videoPath) {
//         throw new BadRequestException('No file provided for update');
//       }
//       if (imagePath) {
//         jsonContent.items[itemIndex].type = 'image';
//         jsonContent.items[itemIndex].url = basename(imagePath);
//       }
//       if (videoPath) {
//         jsonContent.items[itemIndex].type = 'video';
//         jsonContent.items[itemIndex].url = basename(videoPath);
//       }
//       break;
//     }

//     default:
//       throw new BadRequestException(`Unknown action: ${action}`);
//   }

//   // 4. Save and return the updated record
//   await this.cmsContentRepository.update(existingContent.id, { json_content: jsonContent });
//   return this.cmsContentRepository.findOne({ where: { id: existingContent.id } });
// }

// async updateHeadingDescription(id: number, dto: any, files: Express.Multer.File[]) {
//   const existing = await this.cmsContentRepository.findOne({ where: { id } });
//   if (!existing) throw new NotFoundException(`Content with id ${id} not found`);

//   const sections = this.parseJsonData(dto?.sections, {});

//   Object.keys(sections).forEach((key) => {
//     const section = sections[key] || {};
//     const file = files.find((f) => f.fieldname === `banner_${key}`);

//     if (file) {
//       section.bannerImage = basename(file.filename || file.path);   // new upload
//     } else if (section.bannerImage) {
//       section.bannerImage = basename(section.bannerImage);          // keep old, strip base URL
//     } else {
//       section.bannerImage = '';                                      // removed
//     }
//     sections[key] = section;
//   });

//   return this.cmsContentRepository.update(id, { json_content: { sections } });
// }

//   async updateEstimateCards(id: number, dto: any, imagePath: string) {
//     const existingContent = await this.cmsContentRepository.findOne({ where: { id } });
//     if (!existingContent) throw new BadRequestException(`Content not found`);

//     let jsonContent = this.parseJsonData(existingContent.json_content, []);
//     if (!Array.isArray(jsonContent)) jsonContent = [];

//     const action = dto?.action || 'update';
//     const itemIndex = parseInt(dto?.item_index, 10);

//     if (action === 'add') {
//       jsonContent.push({
//         title: dto?.title || '',
//         link: dto?.link || '/estimator-for-home',
//         description: dto?.description || '', 
//         icon_bg_color: dto?.icon_bg_color || '#ffffff', 
//         font_color: dto?.font_color || '#000000', 
//                 image_alt: dto?.image_alt || '',
//         image: imagePath ? basename(imagePath) : null,
//         icon: dto?.icon ? (dto.icon.includes('.') ? basename(dto.icon) : dto.icon) : null,
//         is_active: dto?.is_active !== 'false'
//       });
//     } else if (action === 'delete') {
//       if (itemIndex >= 0 && itemIndex < jsonContent.length) {
//         jsonContent.splice(itemIndex, 1);
//       }
//     } else if (action === 'reorder') {
//       const fromIndex = parseInt(dto?.from_index, 10);
//       const toIndex = parseInt(dto?.to_index, 10);
//       if (fromIndex >= 0 && fromIndex < jsonContent.length && toIndex >= 0 && toIndex < jsonContent.length) {
//         const [movedItem] = jsonContent.splice(fromIndex, 1);
//         jsonContent.splice(toIndex, 0, movedItem);
//       }
//     } else if (action === 'toggle_active') {
//       if (itemIndex >= 0 && itemIndex < jsonContent.length) {
//         jsonContent[itemIndex].is_active = dto?.is_active === 'true';
//       }
//     } else {
//       if (itemIndex >= 0 && itemIndex < jsonContent.length) {
//         jsonContent[itemIndex].title = dto?.title || '';
//         jsonContent[itemIndex].link = dto?.link || '/estimator-for-home';
//         jsonContent[itemIndex].description = dto?.description || ''; 
//         jsonContent[itemIndex].icon_bg_color = dto?.icon_bg_color || '#ffffff'; 
//         jsonContent[itemIndex].font_color = dto?.font_color || '#000000'; 
//                 jsonContent[itemIndex].image_alt =
//           dto?.image_alt !== undefined ? String(dto.image_alt).trim() : (jsonContent[itemIndex].image_alt || '');
//         jsonContent[itemIndex].is_active = dto?.is_active !== 'false';

//         if (dto?.icon !== undefined) {
//         jsonContent[itemIndex].icon = dto.icon ? (dto.icon.includes('.') ? basename(dto.icon) : dto.icon) : null;
//       }

//         if (imagePath) {
//           jsonContent[itemIndex].image = basename(imagePath);
//         } else if (dto?.image) {
//           jsonContent[itemIndex].image = basename(dto.image);
//         }
//       }
//     }

//     return this.cmsContentRepository.update(id, { json_content: jsonContent });
//   }

//   async updateWhatWeOfferCards(id: number, dto: any, imagePath: string) {
//     const existingContent = await this.cmsContentRepository.findOne({ where: { id } });
//     if (!existingContent) throw new BadRequestException(`Content not found`);

//     let jsonContent = this.parseJsonData(existingContent.json_content, []);
//     if (!Array.isArray(jsonContent)) jsonContent = [];

//     const action = dto?.action || 'update';
//     const itemIndex = parseInt(dto?.item_index, 10);

//     if (action === 'add') {
//       jsonContent.push({
//         title: dto?.title || '',
//         description: dto?.description || '',
//         designation: dto?.designation || '',
//         image: imagePath ? basename(imagePath) : null,
//         is_active: dto?.is_active !== 'false'
//       });
//     } else if (action === 'delete') {
//       if (itemIndex >= 0 && itemIndex < jsonContent.length) {
//         jsonContent.splice(itemIndex, 1);
//       }
//     } else if (action === 'reorder') {
//       const fromIndex = parseInt(dto?.from_index, 10);
//       const toIndex = parseInt(dto?.to_index, 10);
//       if (fromIndex >= 0 && fromIndex < jsonContent.length && toIndex >= 0 && toIndex < jsonContent.length) {
//         const [movedItem] = jsonContent.splice(fromIndex, 1);
//         jsonContent.splice(toIndex, 0, movedItem);
//       }
//     } else if (action === 'toggle_active') {
//       if (itemIndex >= 0 && itemIndex < jsonContent.length) {
//         jsonContent[itemIndex].is_active = dto?.is_active === 'true';
//       }
//     } else {
//       if (jsonContent[itemIndex]) {
//         jsonContent[itemIndex].title = dto?.title || '';
//         jsonContent[itemIndex].description = dto?.description || '';
//         jsonContent[itemIndex].designation = dto?.designation || '';
//         jsonContent[itemIndex].is_active = dto?.is_active !== 'false';
//         if (imagePath) jsonContent[itemIndex].image = basename(imagePath);
//       }
//     }

//     return this.cmsContentRepository.update(id, { json_content: jsonContent });
//   }
// }




import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { CreateCmsContentDto } from './dto/create-cms_content.dto';
import { UpdateCmsContentDto, UpdateCmsContentHomepageBannerDto, UpdateJsonContentChildImageDto } from './dto/update-cms_content.dto';
import { CmsContent, PageType } from './entities/cms_content.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { basename } from 'path';

@Injectable()
export class CmsContentService {
  constructor(
    @InjectRepository(CmsContent)
    private readonly cmsContentRepository: Repository<CmsContent>,
  ) {}

  // ==========================================
  // SHARED OPTIMIZATION HELPERS
  // ==========================================

  private parseJsonData(data: any, fallback: any = {}): any {
    if (!data) return fallback;
    if (typeof data === 'string') {
      try { return JSON.parse(data); } catch { return fallback; }
    }
    return data;
  }

  private normalizeImageUrl(image: any, baseUrl: string): string | null {
    if (!image || typeof image !== 'string' || image.trim() === '') return null;
    if (image.startsWith('http') || image.startsWith('data:') || image.startsWith('/') || image.includes(' ') || !image.includes('.')) {
      return image;
    }
    return `${baseUrl}${basename(image)}`;
  }

  private extractIndices(indicesData: any): number[] {
    if (!indicesData) return [];
    if (typeof indicesData === 'string') {
      try { return JSON.parse(indicesData); } catch { return []; }
    }
    return Array.isArray(indicesData) ? indicesData : [];
  }

  // ==========================================
  // HYDRATION FUNCTIONS
  // ==========================================

  private hydrateHowItWorksContent(jsonContent: any, baseUrl: string) {
    const empty = {
      bannerHeading: '', bannerHeadingColor: '#ffffff',
      bannerDescription: '', bannerDescriptionColor: '#ffffff',
      bg_image: null, steps: [],
    };

    let parsed = this.parseJsonData(jsonContent, empty);
    if (Array.isArray(parsed)) parsed = { ...empty, steps: parsed };
    if (!parsed || typeof parsed !== 'object') return empty;

    parsed.bg_image = this.normalizeImageUrl(parsed.bg_image, baseUrl);
    parsed.steps = Array.isArray(parsed.steps)
      ? parsed.steps.map((step, index) => ({
          ...step,
          image: this.normalizeImageUrl(step?.image, baseUrl),
          align: index % 2 === 0 ? 'left' : 'right',
        }))
      : [];

    return parsed;
  }

  private hydrateWhatWeOfferPageContent(jsonContent: any, baseUrl: string) {
    let parsed = this.parseJsonData(jsonContent, jsonContent);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return parsed;

    parsed.bg_image = this.normalizeImageUrl(parsed.bg_image, baseUrl);
    if (Array.isArray(parsed.sections)) {
      parsed.sections = parsed.sections.map((section) => ({
        ...section,
        image: this.normalizeImageUrl(section?.image, baseUrl),
      }));
    }
    return parsed;
  }

  private hydrateCareerPageContent(jsonContent: any, baseUrl: string) {
  let parsed = this.parseJsonData(jsonContent, jsonContent);
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return parsed;

  parsed.bg_image = this.normalizeImageUrl(parsed.bg_image, baseUrl);

  if (Array.isArray(parsed.sections)) {
    parsed.sections = parsed.sections.map((section) => ({
      ...section,
      image: this.normalizeImageUrl(section?.image, baseUrl),
    }));
  }
  return parsed;
}

  private cleanFooterContent(input: any): any {
    if (!input) return { is_empty: true };
    let parsed = this.parseJsonData(input, { is_empty: true });

    while (parsed && typeof parsed === 'object' && !Array.isArray(parsed) && parsed.json_content !== undefined) {
      parsed = this.parseJsonData(parsed.json_content, parsed);
    }

    parsed = this.parseJsonData(parsed, { is_empty: true });
    let finalObj = parsed !== undefined && parsed !== null ? parsed : {};

    const hasVertical = finalObj.verticalColumns && finalObj.verticalColumns.length > 0;
    const hasHorizontal = finalObj.horizontalSections && finalObj.horizontalSections.length > 0;
    finalObj.is_empty = !(hasVertical || hasHorizontal);

    return finalObj;
  }

  private hydrateServicesPageContent(jsonContent: any, baseUrl: string) {
    let parsed = this.parseJsonData(jsonContent, jsonContent);
    if (!parsed) return parsed;

    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      parsed.image = this.normalizeImageUrl(parsed.image, baseUrl);
      parsed.bg_image = this.normalizeImageUrl(parsed.bg_image, baseUrl);
      if (parsed.banner?.image) {
        parsed.banner.image = this.normalizeImageUrl(parsed.banner.image, baseUrl);
      }

      if (Array.isArray(parsed.services)) {
        parsed.services = parsed.services.map((service) => ({
          ...service,
          image: this.normalizeImageUrl(service?.image, baseUrl),
        }));
      }

      if (Array.isArray(parsed.blocks)) {
        parsed.blocks = parsed.blocks.map((block) => ({
          ...block,
          image: this.normalizeImageUrl(block?.image, baseUrl),
        }));
      }
    } else if (Array.isArray(parsed)) {
      return parsed.map((item) => ({
        ...item,
        image: this.normalizeImageUrl(item?.image, baseUrl),
      }));
    }

    return parsed;
  }

  private hydrateEstimateCardsContent(jsonContent: any, baseUrl: string) {
    let parsed = this.parseJsonData(jsonContent, jsonContent);
    if (!parsed) return parsed;

    if (typeof parsed === 'object' && !Array.isArray(parsed) && parsed.json_content) {
      parsed = parsed.json_content;
    }

    if (Array.isArray(parsed)) {
      return parsed.map((card) => ({
        ...card,
        image: this.normalizeImageUrl(card?.image, baseUrl),
        icon: this.normalizeImageUrl(card?.icon, baseUrl),
      }));
    }

    if (typeof parsed === 'object' && parsed.image) {
      parsed.image = this.normalizeImageUrl(parsed.image, baseUrl);
      if (parsed.icon) parsed.icon = this.normalizeImageUrl(parsed.icon, baseUrl);
    }

    return parsed;
  }

  private hydrateTheWayWeWorkContent(jsonContent: any, baseUrl: string) {
    if (!jsonContent || typeof jsonContent !== 'object') return jsonContent;

    if (jsonContent.bg_image) {
      jsonContent.bg_image = this.normalizeImageUrl(jsonContent.bg_image, baseUrl);
    }
    if (Array.isArray(jsonContent.cards)) {
      jsonContent.cards = jsonContent.cards.map((card) => ({
        ...card,
        icon: this.normalizeImageUrl(card?.icon, baseUrl),
      }));
    }
    return jsonContent;
  }

  private hydrateWhatWeOfferContent(jsonContent: any, baseUrl: string) {
    if (!jsonContent) return jsonContent;

    if (Array.isArray(jsonContent)) {
      return jsonContent.map((content) => ({
        ...content,
        image: this.normalizeImageUrl(content?.image, baseUrl),
      }));
    }

    if (typeof jsonContent === 'object') {
      jsonContent.image = this.normalizeImageUrl(jsonContent.image, baseUrl);
      jsonContent.bg_image = this.normalizeImageUrl(jsonContent.bg_image, baseUrl);
      if (Array.isArray(jsonContent.cards)) {
        jsonContent.cards = jsonContent.cards.map((card) => ({
          ...card,
          image: this.normalizeImageUrl(card?.image, baseUrl),
          icon: this.normalizeImageUrl(card?.icon, baseUrl),
        }));
      }
    }

    return jsonContent;
  }

  // ==========================================
  // CORE DB OPERATIONS
  // ==========================================

  create(page_type: PageType, createCmsContentDto: CreateCmsContentDto, imagePath: string) {
    let payload: any = createCmsContentDto;
    if (page_type === 'footer_content' as any || page_type === (PageType as any).FOOTER_CONTENT) {
      payload = this.cleanFooterContent(payload);
    }

    // Thank-you page: the CMS sends { json_content: "<json string>" }, so unwrap it before saving
    if (page_type === PageType.REDIRECT_THANK_YOU) {
      payload = this.parseJsonData(payload?.json_content, payload);
    }

    const newContent = this.cmsContentRepository.create({
      page_type,
      json_content: payload,
    });

    if (imagePath) {
      newContent.json_content.image = basename(imagePath);
    }
    return this.cmsContentRepository.save(newContent);
  }

  findAll() {
    return this.cmsContentRepository.find();
  }

  async updatePageContent(id: number, dto: any, formImagePath: string) {
    const existing = await this.cmsContentRepository.findOne({ where: { id } });
    if (!existing) throw new NotFoundException(`Content not found`);

    let jsonContent = existing.json_content || {};
    
    // Migrate legacy raw array to an object wrapped under 'cards'
    if (Array.isArray(jsonContent)) {
        jsonContent = { cards: jsonContent };
    }

    jsonContent.main_heading = dto.main_heading;
    jsonContent.main_heading_tag = dto.main_heading_tag;
    jsonContent.main_description = dto.main_description;
    jsonContent.main_description_font_size = dto.main_description_font_size;
    jsonContent.form_bg_color = dto.form_bg_color;
    jsonContent.form_heading_color = dto.form_heading_color;
    jsonContent.form_heading = dto.form_heading;
    jsonContent.submit_button_text = dto.submit_button_text;
    jsonContent.submit_button_bg_color = dto.submit_button_bg_color;
    jsonContent.submit_button_color = dto.submit_button_color;
    jsonContent.form_image_alt = dto.form_image_alt ?? jsonContent.form_image_alt ?? '';
    
    if (dto.form_fields) {
        jsonContent.form_fields = typeof dto.form_fields === 'string' ? JSON.parse(dto.form_fields) : dto.form_fields;
    }
    
    if (formImagePath) {
        jsonContent.form_image = basename(formImagePath);
    }

    return this.cmsContentRepository.update(id, { json_content: jsonContent });
  }
  async findOne(page_type: PageType) {
    const contentDataArray = await this.cmsContentRepository.find({ where: { page_type }, order: { id: 'DESC' } });

    //   if ((!contentDataArray || contentDataArray.length === 0) && page_type === PageType.WARRANTY) {
    //   const created = await this.cmsContentRepository.save(
    //     this.cmsContentRepository.create({ page_type: PageType.WARRANTY, json_content: {} })
    //   );
    //   contentDataArray = [created];
    // }

    if (!contentDataArray || contentDataArray.length === 0) {
      return null;
    }

    const baseUrl = `${process.env.BASE_URL}/uploads/cms-content/`;

    // Unified mapping for both multi-row and single-row responses
    contentDataArray.forEach((contentData) => {
      let jsonContent = this.parseJsonData(contentData.json_content, {});

      switch (contentData.page_type) {
        case PageType.SERVICES_PAGE:
          contentData.json_content = this.hydrateServicesPageContent(jsonContent, baseUrl);
          break;
        case PageType.HOME_PAGE_THE_WAY_WE_WORK:
          contentData.json_content = this.hydrateTheWayWeWorkContent(jsonContent, baseUrl);
          break;
        case PageType.WHAT_WE_OFFER:
          contentData.json_content = this.hydrateWhatWeOfferContent(jsonContent, baseUrl);
          break;
        case PageType.HOW_IT_WORKS:
          contentData.json_content = this.hydrateHowItWorksContent(jsonContent, baseUrl);
          break;
        case PageType.REDIRECT_WHAT_WE_OFFER:
          contentData.json_content = this.hydrateWhatWeOfferPageContent(jsonContent, baseUrl);
          break;
        case PageType.HOME_PAGE_ESTIMATE_CARDS:
          contentData.json_content = this.hydrateEstimateCardsContent(jsonContent, baseUrl);
          break;
        case PageType.ABOUT_US:
        case PageType.HOME_PAGE_CONTENT_EVERY_SPACE:
        case PageType.HOME_PAGE_CONTENT_MEET_US:
        case PageType.CREATING_THE_HOME_OF_YOUR_DREAMS:
        case PageType.CREATING_THE_HOME_OF_YOUR_DREAMS_2:
          if (jsonContent) {
            jsonContent.mid_image = this.normalizeImageUrl(jsonContent.mid_image, baseUrl);
            if (contentData.page_type === PageType.ABOUT_US) {
      jsonContent.banner_image = this.normalizeImageUrl(jsonContent.banner_image, baseUrl);
    }
          }
          contentData.json_content = jsonContent;
          break;
        case PageType.ABOUT_US_SLIDER:
        case PageType.HOME_PAGE_CONTENT_WHY_CHOOSE_US:
          if (Array.isArray(jsonContent)) {
            jsonContent.forEach((content) => (content.image = this.normalizeImageUrl(content?.image, baseUrl)));
          } else if (jsonContent?.cards) {
            jsonContent.cards.forEach((card) => (card.image = this.normalizeImageUrl(card?.image, baseUrl)));
          }
          contentData.json_content = jsonContent;
          break;
        case PageType.HOMEPAGE_BANNER:
          if (Array.isArray(jsonContent)) {
            jsonContent.forEach((content) => {
              content.top_icon = this.normalizeImageUrl(content?.top_icon, baseUrl);
              content.banner_image = this.normalizeImageUrl(content?.banner_image, baseUrl);
              content.mobile_banner_image = this.normalizeImageUrl(content?.mobile_banner_image, baseUrl);
            });
          }
          contentData.json_content = jsonContent;
          break;
        case PageType.TEAM:
        case PageType.HOME_PAGE_CONTENT:
        case PageType.HOME_PAGE_CONTENT_WHAT_WE_ARE:
          if (jsonContent && typeof jsonContent === "object" && !Array.isArray(jsonContent)) {
            jsonContent.image = this.normalizeImageUrl(jsonContent.image, baseUrl);
          }
          contentData.json_content = jsonContent;
          break;
        case (PageType as any).FOOTER_CONTENT:
        case 'footer_content' as any:
          contentData.json_content = this.cleanFooterContent(contentData.json_content);
          break;

          case PageType.TEAM_PAGE_MEDIA:
  if (jsonContent && Array.isArray(jsonContent.items)) {
    jsonContent.items.forEach((item) => {
      item.url = this.normalizeImageUrl(item?.url, baseUrl);
      if (item?.poster) item.poster = this.normalizeImageUrl(item.poster, baseUrl);
    });
  }
  contentData.json_content = jsonContent;
  break;

  case PageType.SUSTAINABLE_FURNITURE:
          if (jsonContent?.cards && Array.isArray(jsonContent.cards)) {
            jsonContent.cards.forEach((card) => {
              card.image = this.normalizeImageUrl(card?.image, baseUrl);
            });
          }
          contentData.json_content = jsonContent;
          break;

          case PageType.REDIRECT_CAREER:
  contentData.json_content = this.hydrateCareerPageContent(jsonContent, baseUrl);
  break;

  case PageType.REFER_AND_EARN:
          if (Array.isArray(jsonContent)) {
            jsonContent.forEach((content) => (content.image = this.normalizeImageUrl(content?.image, baseUrl)));
          } else if (jsonContent) {
            if (Array.isArray(jsonContent.cards)) {
              jsonContent.cards.forEach((card) => (card.image = this.normalizeImageUrl(card?.image, baseUrl)));
            }
            if (jsonContent.form_image) {
              jsonContent.form_image = this.normalizeImageUrl(jsonContent.form_image, baseUrl);
            }
          }
          contentData.json_content = jsonContent;
          break;

                case PageType.HOME_PAGE_CONTENT_FURNITURE_FACTORY:
          if (jsonContent && typeof jsonContent === 'object') {
            jsonContent.topImage = this.normalizeImageUrl(jsonContent.topImage, baseUrl);
            jsonContent.image1 = this.normalizeImageUrl(jsonContent.image1, baseUrl);
            jsonContent.image2 = this.normalizeImageUrl(jsonContent.image2, baseUrl);
            jsonContent.video = this.normalizeImageUrl(jsonContent.video, baseUrl);   // 🆕 ADD THIS LINE
            jsonContent.videoPoster = this.normalizeImageUrl(jsonContent.videoPoster, baseUrl);
          }
          contentData.json_content = jsonContent;
          break;

          case 'manage_heading_description' as any:
  if (jsonContent?.sections) {
    Object.values(jsonContent.sections).forEach((s: any) => {
      s.bannerImage = this.normalizeImageUrl(s?.bannerImage, baseUrl) || '';
    });
  }
  contentData.json_content = jsonContent;
  break;

        default:
          contentData.json_content = jsonContent;
      }
    });

    // if (contentDataArray.length > 1) {
    //   return contentDataArray;
    // } else {
    //   const contentData = contentDataArray[0];
    //   if (contentData.page_type === PageType.HOME_PAGE_CONTENT) return [contentData];
    //   return contentData;
    // }
        if (contentDataArray.length > 1) {
      return contentDataArray;
    } else {
      const contentData = contentDataArray[0];
      if (
        contentData.page_type === PageType.HOME_PAGE_CONTENT ||
        contentData.page_type === PageType.CANCELLATION_POLICY
      ) {
        return [contentData];
      }
      return contentData;
    }
    return contentDataArray[0];
  }

  async remove(id: number) {
    if (!Number.isInteger(id) || id <= 0) {
      throw new BadRequestException(`Invalid content id: ${id}`);
    }
    const existing = await this.cmsContentRepository.findOne({ where: { id } });
    if (!existing) {
      throw new NotFoundException(`CMS content with id ${id} not found`);
    }
    return this.cmsContentRepository.delete(id);
  }

  update(id: number, updateCmsContentDto: UpdateCmsContentDto) {
    return this.cmsContentRepository.findOne({ where: { id } }).then((existingContent) => {
      let payload: any = updateCmsContentDto?.json_content !== undefined ? updateCmsContentDto.json_content : updateCmsContentDto;
      
      if (existingContent && (existingContent.page_type === 'footer_content' as any || existingContent.page_type === (PageType as any).FOOTER_CONTENT)) {
        payload = this.cleanFooterContent(payload);
      }
      
      return this.cmsContentRepository.update(id, { json_content: payload });
    });
  }

  async updateWithImage(id: number, updateCmsContentDto: any, imagePath: string, icons: Express.Multer.File[] = [], bannerImagePath?: string) {
    const exitingContent = await this.cmsContentRepository.findOne({ where: { id } });
    // if (!exitingContent) return null;
    if (!exitingContent) {
      throw new NotFoundException(`CMS content with id ${id} not found`);
    }

    if (exitingContent.page_type === 'footer_content' as any || exitingContent.page_type === (PageType as any).FOOTER_CONTENT) {
      const payload: any = updateCmsContentDto?.json_content !== undefined ? updateCmsContentDto.json_content : updateCmsContentDto;
      return this.cmsContentRepository.update(id, { json_content: this.cleanFooterContent(payload) });
    }

    let jsonContent = this.parseJsonData(updateCmsContentDto.json_content, updateCmsContentDto);
    let existingJsonContent = this.parseJsonData(exitingContent.json_content, {});

    switch (exitingContent.page_type) {
      case PageType.HOW_IT_WORKS: {
        if (Array.isArray(existingJsonContent)) existingJsonContent = { steps: existingJsonContent }; // legacy rows

        if (imagePath) {
          jsonContent.bg_image = basename(imagePath);
        } else if (typeof jsonContent.bg_image === 'string' && jsonContent.bg_image.startsWith('data:')) {
          jsonContent.bg_image = "";
        } else if (jsonContent.bg_image !== undefined && jsonContent.bg_image !== null) {
          jsonContent.bg_image = jsonContent.bg_image ? basename(jsonContent.bg_image) : "";
        } else {
          jsonContent.bg_image = existingJsonContent?.bg_image ? basename(existingJsonContent.bg_image) : "";
        }

        if (!jsonContent.steps && existingJsonContent?.steps) {
          jsonContent.steps = existingJsonContent.steps;
        }

        const imageIndices = this.extractIndices(updateCmsContentDto?.image_indices);

        if (Array.isArray(jsonContent.steps)) {
          jsonContent.steps.forEach((step, index) => {
            const fileSlot = imageIndices.indexOf(index);
            if (fileSlot !== -1 && icons && icons[fileSlot]) {
              step.image = basename(icons[fileSlot].filename);
            } else if (step.image === "") {
              step.image = "";
            } else if (existingJsonContent?.steps?.[index]?.image) {
              step.image = basename(existingJsonContent.steps[index].image);
            } else if (step.image) {
              step.image = basename(step.image);
            }
          });
        }
        return this.cmsContentRepository.update(id, { json_content: jsonContent });
      }

      case PageType.SERVICES_PAGE: {
        if (!jsonContent.services && existingJsonContent?.services) jsonContent.services = existingJsonContent.services;
        if (!jsonContent.blocks && existingJsonContent?.blocks) jsonContent.blocks = existingJsonContent.blocks;

        if (imagePath) {
          jsonContent.banner = jsonContent.banner || {};
          jsonContent.banner.image = basename(imagePath);
          jsonContent.bg_image = basename(imagePath);
          jsonContent.image = basename(imagePath); 
        } else if (updateCmsContentDto?.remove_image === 'true') {
          jsonContent.bg_image = "";
          jsonContent.image = "";
          if (jsonContent.banner) jsonContent.banner.image = "";
        } else {
          jsonContent.bg_image = existingJsonContent?.bg_image || jsonContent.bg_image || "";
          jsonContent.image = existingJsonContent?.image || jsonContent.image || "";
          if (existingJsonContent?.banner?.image) {
            jsonContent.banner = jsonContent.banner || {};
            jsonContent.banner.image = existingJsonContent.banner.image;
          }
        }

        if (typeof jsonContent.bg_image === 'string' && jsonContent.bg_image.startsWith('http')) {
            jsonContent.bg_image = basename(jsonContent.bg_image);
        }
        if (typeof jsonContent.image === 'string' && jsonContent.image.startsWith('http')) {
            jsonContent.image = basename(jsonContent.image);
        }
        if (jsonContent.banner?.image && typeof jsonContent.banner.image === 'string' && jsonContent.banner.image.startsWith('http')) {
            jsonContent.banner.image = basename(jsonContent.banner.image);
        }

        const iconIndices = this.extractIndices(updateCmsContentDto?.icon_indices);

        // if (Array.isArray(jsonContent.services)) {
        //   jsonContent.services.forEach((service, index) => {
        //     const fileSlot = iconIndices.indexOf(index);
        //     if (fileSlot !== -1 && icons && icons[fileSlot]) {
        //       service.image = basename(icons[fileSlot].filename);
        //     } else if (existingJsonContent?.services?.[index]?.image) {
        //       service.image = basename(existingJsonContent.services[index].image);
        //     } else if (service.image) {
        //       service.image = basename(service.image);
        //     }
        //   });
        // }

        // if (Array.isArray(jsonContent.blocks)) {
        //   jsonContent.blocks.forEach((block, index) => {
        //     const fileSlot = iconIndices.indexOf(index);
        //     if (fileSlot !== -1 && icons && icons[fileSlot]) {
        //       block.image = basename(icons[fileSlot].filename);
        //     } else if (existingJsonContent?.blocks?.[index]?.image) {
        //       block.image = basename(existingJsonContent.blocks[index].image);
        //     } else if (block.image) {
        //       block.image = basename(block.image);
        //     }
        //   });
        // }

        if (Array.isArray(jsonContent.services)) {
  jsonContent.services.forEach((service, index) => {
    const fileSlot = iconIndices.indexOf(index);
    if (fileSlot !== -1 && icons && icons[fileSlot]) {
      service.image = basename(icons[fileSlot].filename);
    } else if (service.image) {
      service.image = basename(service.image);
    } else if (existingJsonContent?.services?.[index]?.image) {
      service.image = basename(existingJsonContent.services[index].image);
    } else {
      service.image = "";
    }
  });
}

if (Array.isArray(jsonContent.blocks)) {
  jsonContent.blocks.forEach((block, index) => {
    const fileSlot = iconIndices.indexOf(index);
    if (fileSlot !== -1 && icons && icons[fileSlot]) {
      block.image = basename(icons[fileSlot].filename);
    } else if (block.image) {
      block.image = basename(block.image);
    } else if (existingJsonContent?.blocks?.[index]?.image) {
      block.image = basename(existingJsonContent.blocks[index].image);
    } else {
      block.image = "";
    }
  });
}

        return this.cmsContentRepository.update(id, { json_content: jsonContent });
      }

      case PageType.ABOUT_US: {
        return this.cmsContentRepository.update(id, {
    json_content: {
      banner_heading: updateCmsContentDto?.json_content?.banner_heading || exitingContent.json_content?.banner_heading || "About Us",
        banner_heading_tag: updateCmsContentDto?.json_content?.banner_heading_tag || exitingContent.json_content?.banner_heading_tag || "h1",
        banner_description: updateCmsContentDto?.json_content?.banner_description || exitingContent.json_content?.banner_description || "",
        banner_description_font_size: updateCmsContentDto?.json_content?.banner_description_font_size || exitingContent.json_content?.banner_description_font_size || "16",
        banner_image: updateCmsContentDto?.json_content?.banner_image || exitingContent.json_content?.banner_image || "",
                banner_image_alt: updateCmsContentDto?.json_content?.banner_image_alt ?? exitingContent.json_content?.banner_image_alt ?? "",

      top_title: updateCmsContentDto?.json_content?.top_title || "",
      top_title_tag: updateCmsContentDto?.json_content?.top_title_tag || exitingContent.json_content?.top_title_tag || "h2",
      top_description: updateCmsContentDto?.json_content?.top_description || "",
      mid_sub_title: updateCmsContentDto?.json_content?.mid_sub_title || "",
      mid_sub_title_tag: updateCmsContentDto?.json_content?.mid_sub_title_tag || exitingContent.json_content?.mid_sub_title_tag || "h3",
      mid_sub_span_title: updateCmsContentDto?.json_content?.mid_sub_span_title || exitingContent.json_content?.mid_sub_span_title || "",
mid_sub_span_title_tag: updateCmsContentDto?.json_content?.mid_sub_span_title_tag || exitingContent.json_content?.mid_sub_span_title_tag || "h4",
      mid_sub_description: updateCmsContentDto?.json_content?.mid_sub_description || "",
      mid_image: imagePath ? basename(imagePath) : exitingContent.json_content.mid_image,
            mid_image_alt: updateCmsContentDto?.json_content?.mid_image_alt ?? exitingContent.json_content?.mid_image_alt ?? "",
      mid_image_size: jsonContent?.mid_image_size ?? existingJsonContent?.mid_image_size ?? "100",
      background_color: updateCmsContentDto?.json_content?.background_color || exitingContent.json_content.background_color || "",
    },
  });
}

      case PageType.HOME_PAGE_CONTENT_EVERY_SPACE:
      case PageType.HOME_PAGE_CONTENT_MEET_US:
      case PageType.CREATING_THE_HOME_OF_YOUR_DREAMS:
      case PageType.CREATING_THE_HOME_OF_YOUR_DREAMS_2: {
        return this.cmsContentRepository.update(id, {
          json_content: {
            top_title: updateCmsContentDto?.json_content?.top_title || "",
            top_title_tag: updateCmsContentDto?.json_content?.top_title_tag || "", 
            top_description: updateCmsContentDto?.json_content?.top_description || "",
            top_description_tag: updateCmsContentDto?.json_content?.top_description_tag || "",
            mid_sub_title: updateCmsContentDto?.json_content?.mid_sub_title || "",
            mid_sub_title_tag: updateCmsContentDto?.json_content?.mid_sub_title_tag || "",
            mid_sub_description: updateCmsContentDto?.json_content?.mid_sub_description || "",
            mid_image: imagePath ? basename(imagePath) : exitingContent.json_content.mid_image,
                        mid_image_alt: updateCmsContentDto?.json_content?.mid_image_alt ?? exitingContent.json_content?.mid_image_alt ?? "",
            background_color: updateCmsContentDto?.json_content?.background_color || exitingContent.json_content.background_color || "",
          },
        });
      }

      case PageType.TEAM:
      case PageType.FAQS:
      case PageType.HOME_PAGE_CONTENT:
      case PageType.HOME_PAGE_CONTENT_WHAT_WE_ARE:
      case PageType.HOME_PAGE_CONTENT_HOW_WE_WORK:
        return this.cmsContentRepository.update(id, {
          json_content: {
            title: updateCmsContentDto?.title || "",
            description: updateCmsContentDto?.description || "",
            designation: updateCmsContentDto?.designation || "",
            image: imagePath ? basename(imagePath) : exitingContent.json_content.image,
                        image_alt: updateCmsContentDto?.image_alt ?? exitingContent.json_content?.image_alt ?? "",
            background_color: updateCmsContentDto?.background_color || exitingContent.json_content.background_color || "",
          },
        });

      case PageType.HOME_PAGE_THE_WAY_WE_WORK: {
        if (imagePath) {
          jsonContent.bg_image = basename(imagePath);
        } else if (jsonContent.bg_image !== undefined && jsonContent.bg_image !== null) {
          jsonContent.bg_image = jsonContent.bg_image ? basename(jsonContent.bg_image) : "";
        } else {
          jsonContent.bg_image = existingJsonContent?.bg_image ? basename(existingJsonContent.bg_image) : "";
        }

        const iconIndices = this.extractIndices(updateCmsContentDto?.icon_indices);

        if (Array.isArray(jsonContent.cards)) {
            jsonContent.cards.forEach((card, index) => {
                const fileSlot = iconIndices.indexOf(index);
                if (fileSlot !== -1 && icons && icons[fileSlot]) {
                    card.icon = basename(icons[fileSlot].filename);
                } else if (existingJsonContent?.cards?.[index]?.icon) {
                    card.icon = basename(existingJsonContent.cards[index].icon);
                } else if (card.icon) {
                    card.icon = basename(card.icon);
                }
            });
        }
        return this.cmsContentRepository.update(id, { json_content: jsonContent });
      }

      case PageType.WHAT_WE_OFFER: {
        if (!jsonContent.cards && existingJsonContent?.cards) jsonContent.cards = existingJsonContent.cards;

        if (imagePath) {
          jsonContent.image = basename(imagePath);
          jsonContent.bg_image = basename(imagePath);
        } else if (jsonContent.bg_image !== undefined && jsonContent.bg_image !== null) {
          jsonContent.bg_image = jsonContent.bg_image ? basename(jsonContent.bg_image) : "";
          jsonContent.image = jsonContent.image ? basename(jsonContent.image) : "";
        } else {
          jsonContent.bg_image = existingJsonContent?.bg_image ? basename(existingJsonContent.bg_image) : "";
          jsonContent.image = existingJsonContent?.image ? basename(existingJsonContent.image) : "";
        }
        
        const iconIndices = this.extractIndices(updateCmsContentDto?.icon_indices);

        if (Array.isArray(jsonContent.cards)) {
          jsonContent.cards.forEach((card, index) => {
            const fileSlot = iconIndices.indexOf(index);
            if (fileSlot !== -1 && icons && icons[fileSlot]) {
                card.icon = basename(icons[fileSlot].filename);
                card.image = basename(icons[fileSlot].filename);
            } else if (existingJsonContent?.cards?.[index]?.icon || existingJsonContent?.cards?.[index]?.image) {
                card.icon = basename(existingJsonContent.cards[index].icon || existingJsonContent.cards[index].image);
                card.image = card.icon;
            }
          });
        }
        return this.cmsContentRepository.update(id, { json_content: jsonContent });
      }

      case PageType.REDIRECT_WHAT_WE_OFFER: {
        if (imagePath) {
          jsonContent.bg_image = basename(imagePath);
        } else if (jsonContent.bg_image !== undefined && jsonContent.bg_image !== null) {
          if (typeof jsonContent.bg_image === 'string' && jsonContent.bg_image.startsWith('data:')) {
            jsonContent.bg_image = "";
          } else {
            jsonContent.bg_image = jsonContent.bg_image ? basename(jsonContent.bg_image) : "";
          }
        } else {
          jsonContent.bg_image = existingJsonContent?.bg_image ? basename(existingJsonContent.bg_image) : "";
        }

        if (!jsonContent.sections && existingJsonContent?.sections) {
          jsonContent.sections = existingJsonContent.sections;
        }

        const imageIndices = this.extractIndices(updateCmsContentDto?.image_indices);

        if (Array.isArray(jsonContent.sections)) {
          jsonContent.sections.forEach((section, index) => {
            const fileSlot = imageIndices.indexOf(index);
            if (fileSlot !== -1 && icons && icons[fileSlot]) {
              section.image = basename(icons[fileSlot].filename);
            } else if (existingJsonContent?.sections?.[index]?.image) {
              section.image = basename(existingJsonContent.sections[index].image);
            } else if (section.image) {
              section.image = basename(section.image);
            }
          });
        }
        return this.cmsContentRepository.update(id, { json_content: jsonContent });
      }

      case PageType.NAVBAR_SERVING_AREA: {
        return this.cmsContentRepository.update(id, { json_content: jsonContent });
      }

      case PageType.SUSTAINABLE_FURNITURE: {
        // Prevent wiping out cards if the frontend accidentally sends a missing payload
        if (!jsonContent.cards && existingJsonContent?.cards) {
          jsonContent.cards = existingJsonContent.cards;
        }

        // Extract the array of indices matching the uploaded files
        const iconIndices = this.extractIndices(updateCmsContentDto?.icon_indices);

        if (Array.isArray(jsonContent.cards)) {
          jsonContent.cards.forEach((card, index) => {
            const fileSlot = iconIndices.indexOf(index);
            
            if (fileSlot !== -1 && icons && icons[fileSlot]) {
                // If a new image was uploaded for this card, save the new filename
                card.image = basename(icons[fileSlot].filename);
            } else if (existingJsonContent?.cards?.[index]?.image) {
                // Otherwise, preserve the existing image filename
                card.image = basename(existingJsonContent.cards[index].image);
            } else if (card.image) {
                card.image = basename(card.image);
            }
          });
        }
        
        return this.cmsContentRepository.update(id, { json_content: jsonContent });
      }

      case PageType.REDIRECT_CAREER: {

        if (imagePath) {
    jsonContent.bg_image = basename(imagePath);
  } else if (jsonContent.bg_image !== undefined && jsonContent.bg_image !== null) {
    jsonContent.bg_image = jsonContent.bg_image ? basename(jsonContent.bg_image) : "";
  } else {
    jsonContent.bg_image = existingJsonContent?.bg_image ? basename(existingJsonContent.bg_image) : "";
  }
  // Don't wipe sections if the admin form only submits banner fields
  if (!jsonContent.sections && existingJsonContent?.sections) {
    jsonContent.sections = existingJsonContent.sections;
  }

  // Preserve the CKEditor table HTML if this particular save didn't include it
  if (jsonContent.tableContent === undefined && existingJsonContent?.tableContent !== undefined) {
    jsonContent.tableContent = existingJsonContent.tableContent;
  }

  const imageIndices = this.extractIndices(updateCmsContentDto?.image_indices);

  if (Array.isArray(jsonContent.sections)) {
    jsonContent.sections.forEach((section, index) => {
      const fileSlot = imageIndices.indexOf(index);
      if (fileSlot !== -1 && icons && icons[fileSlot]) {
        section.image = basename(icons[fileSlot].filename);
      } else if (existingJsonContent?.sections?.[index]?.image) {
        section.image = basename(existingJsonContent.sections[index].image);
      } else if (section.image) {
        section.image = basename(section.image);
      }
    });
  }

  return this.cmsContentRepository.update(id, { json_content: jsonContent });
}
   case PageType.NAVBAR_HEADER_MENU: {
     return this.cmsContentRepository.update(id, { json_content: jsonContent });
   }

         case PageType.REDIRECT_THANK_YOU: {
        return this.cmsContentRepository.update(id, { json_content: jsonContent });
      }

            case PageType.HOME_PAGE_CONTENT_FURNITURE_FACTORY: {
        const iconIndices = this.extractIndices(updateCmsContentDto?.icon_indices);

        // image1 = slot 0, image2 = slot 1
        const file0Slot = iconIndices.indexOf(0);
  if (file0Slot !== -1 && icons && icons[file0Slot]) {
    jsonContent.topImage = basename(icons[file0Slot].filename);
  } else if (jsonContent.topImage !== undefined && jsonContent.topImage !== null) {
    jsonContent.topImage = jsonContent.topImage ? basename(jsonContent.topImage) : "";
  } else {
    jsonContent.topImage = existingJsonContent?.topImage ? basename(existingJsonContent.topImage) : "";
  }

  const file1Slot = iconIndices.indexOf(1);
  if (file1Slot !== -1 && icons && icons[file1Slot]) {
    jsonContent.image1 = basename(icons[file1Slot].filename);
  } else if (jsonContent.image1 !== undefined && jsonContent.image1 !== null) {
    jsonContent.image1 = jsonContent.image1 ? basename(jsonContent.image1) : "";
  } else {
    jsonContent.image1 = existingJsonContent?.image1 ? basename(existingJsonContent.image1) : "";
  }

  const file2Slot = iconIndices.indexOf(2);
  if (file2Slot !== -1 && icons && icons[file2Slot]) {
    jsonContent.image2 = basename(icons[file2Slot].filename);
  } else if (jsonContent.image2 !== undefined && jsonContent.image2 !== null) {
    jsonContent.image2 = jsonContent.image2 ? basename(jsonContent.image2) : "";
  } else {
    jsonContent.image2 = existingJsonContent?.image2 ? basename(existingJsonContent.image2) : "";
  }

        // 🆕 Video is now a real upload. The controller already puts the
        // uploaded filename onto updateCmsContentDto.video for any page type,
        // so prefer that; otherwise fall back to whatever the JSON body says
        // (lets the frontend explicitly clear it by sending "").
        if (updateCmsContentDto?.video) {
          jsonContent.video = basename(updateCmsContentDto.video);
        } else if (jsonContent.video !== undefined && jsonContent.video !== null) {
          jsonContent.video = jsonContent.video ? basename(jsonContent.video) : "";
        } else {
          jsonContent.video = existingJsonContent?.video ? basename(existingJsonContent.video) : "";
        }

        // Task 32: poster for the video (shown until the video loads).
        // New upload wins; "" clears it; otherwise keep what is saved.
        if (updateCmsContentDto?.video_poster) {
          jsonContent.videoPoster = basename(updateCmsContentDto.video_poster);
        } else if (jsonContent.videoPoster !== undefined && jsonContent.videoPoster !== null) {
          jsonContent.videoPoster = jsonContent.videoPoster ? basename(jsonContent.videoPoster) : "";
        } else {
          jsonContent.videoPoster = existingJsonContent?.videoPoster ? basename(existingJsonContent.videoPoster) : "";
        }
        // No video -> no poster. A newly uploaded video must have a poster.
        if (!jsonContent.video) {
          jsonContent.videoPoster = "";
        } else if (updateCmsContentDto?.video && !jsonContent.videoPoster) {
          throw new BadRequestException('A poster image is required when uploading a video.');
        }

        jsonContent.heading = jsonContent.heading || existingJsonContent?.heading || "Large Modular Furniture Factories";
        jsonContent.headingColor = jsonContent.headingColor || existingJsonContent?.headingColor || "#000000";
        jsonContent.description = jsonContent.description ?? existingJsonContent?.description ?? "";
        // 🆕 descriptionFontSize, clamped to the 10–30px range regardless of what's sent
        const rawFontSize = Number(jsonContent.descriptionFontSize ?? existingJsonContent?.descriptionFontSize ?? 16);
        jsonContent.descriptionFontSize = Number.isFinite(rawFontSize)
          ? Math.min(30, Math.max(10, rawFontSize))
          : 16;
        jsonContent.buttonText = jsonContent.buttonText || existingJsonContent?.buttonText || "View More";
        jsonContent.buttonLink = jsonContent.buttonLink || existingJsonContent?.buttonLink || "/furniture/";
        jsonContent.topImageCaption = jsonContent.topImageCaption ?? existingJsonContent?.topImageCaption ?? "";
        jsonContent.image1Caption = jsonContent.image1Caption ?? existingJsonContent?.image1Caption ?? "";
        jsonContent.image2Caption = jsonContent.image2Caption ?? existingJsonContent?.image2Caption ?? "";

        return this.cmsContentRepository.update(id, { json_content: jsonContent });
      }
      
      default:
        return this.update(id, updateCmsContentDto);
    }
  }

  async updateJsonContentChildImage(id: number, updateCmsContentDto: UpdateJsonContentChildImageDto, imagePath: string) {
    if (!Number.isInteger(id) || id <= 0) {
      throw new BadRequestException(`Invalid content id: ${id}`);
    }
    const existingContent = await this.cmsContentRepository.findOne({ where: { id } });
    if (!existingContent) return null;

    const jsonContent = existingContent.json_content;

    // --- ISOLATED FIX START ---
    let targetArray = jsonContent;
    let isWrapped = false;
    
    if (jsonContent && !Array.isArray(jsonContent) && Array.isArray(jsonContent.cards)) {
        targetArray = jsonContent.cards;
        isWrapped = true;
    }

    if (!targetArray || !Array.isArray(targetArray)) return null;
    // --- ISOLATED FIX END ---
    // if (!jsonContent || !Array.isArray(jsonContent)) return null;

    const itemIndex = updateCmsContentDto?.item_index;
    if (itemIndex === undefined || itemIndex < 0 || itemIndex >= targetArray.length) return null;

    targetArray[itemIndex].title = updateCmsContentDto?.title || '';
    targetArray[itemIndex].description = updateCmsContentDto?.description || '';
    if (updateCmsContentDto?.image_alt !== undefined) {
  targetArray[itemIndex].image_alt = updateCmsContentDto.image_alt;
}
    
    if (targetArray[itemIndex].designation) {
      targetArray[itemIndex].designation = updateCmsContentDto?.designation || '';
    }

    if (imagePath) {
      targetArray[itemIndex].image = basename(imagePath);
    }

    if (isWrapped) {
        jsonContent.cards = targetArray;
        return this.cmsContentRepository.update(id, { json_content: jsonContent });
    }
    return this.cmsContentRepository.update(id, { json_content: targetArray });
    // try {
    //   const result = await this.cmsContentRepository.update(id, { json_content: jsonContent });
    //   if (result.affected === 0) return null;
    //   return result;
    // } catch (error) {
    //   throw error;
    // }
  }

  async updateJsonContentHomepageBanner(id: number, updateCmsContentDto: any, topIconPath: string, bannerImagePath: string, mobileBannerImagePath: string) {
    let existingContent = await this.cmsContentRepository.findOne({ 
      where: { page_type: PageType.HOMEPAGE_BANNER } 
    });

    if (!existingContent) {
      existingContent = this.cmsContentRepository.create({
        page_type: PageType.HOMEPAGE_BANNER,
        json_content: []
      });
      existingContent = await this.cmsContentRepository.save(existingContent);
    }

    let jsonContent = this.parseJsonData(existingContent.json_content, []);
    if (!Array.isArray(jsonContent)) jsonContent = [];

    const action = updateCmsContentDto?.action || 'update';
    const itemIndex = parseInt(updateCmsContentDto?.item_index, 10);

    if (action === 'reorder') {
      const fromIndex = parseInt(updateCmsContentDto?.from_index, 10);
      const toIndex = parseInt(updateCmsContentDto?.to_index, 10);
      if (fromIndex >= 0 && fromIndex < jsonContent.length && toIndex >= 0 && toIndex < jsonContent.length) {
        const [movedItem] = jsonContent.splice(fromIndex, 1);
        jsonContent.splice(toIndex, 0, movedItem);
      }
    } 
    else if (action === 'delete') {
      if (itemIndex >= 0 && itemIndex < jsonContent.length) {
        jsonContent.splice(itemIndex, 1);
      }
    } 
    else if (action === 'toggle_active') {
      if (itemIndex >= 0 && itemIndex < jsonContent.length) {
        jsonContent[itemIndex].is_active = updateCmsContentDto.is_active === 'true';
      }
    } 
    else if (action === 'add' || action === 'update') {
      const slideData: any = {};
      // slideData.title = updateCmsContentDto?.title || '';
      const rawTitle = Array.isArray(updateCmsContentDto?.title)
  ? updateCmsContentDto.title[updateCmsContentDto.title.length - 1]
  : updateCmsContentDto?.title;
slideData.title = typeof rawTitle === 'string' ? rawTitle.replace(/\u00a0/g, ' ').trim() : '';
      slideData.sub_title = updateCmsContentDto?.sub_title || '';
      slideData.top_slogan = updateCmsContentDto?.top_slogan || '';
      slideData.description = updateCmsContentDto?.description || '';
      slideData.button_text = updateCmsContentDto?.button_text || '';
      slideData.button_link = updateCmsContentDto?.button_link || '';
      slideData.text_color = updateCmsContentDto?.text_color || '#ffffff';
      slideData.is_active = updateCmsContentDto?.is_active !== 'false';

      const num = (v: any) => { const n = parseFloat(v); return Number.isFinite(n) ? n : ''; };
// const bool = (v: any) => v === true || v === 'true';

const bool = (v: any) => {
  const last = Array.isArray(v) ? v[v.length - 1] : v;
  return last === true || last === 'true';
};

const previousSlide = action === 'update' && itemIndex >= 0 && itemIndex < jsonContent.length
  ? jsonContent[itemIndex]
  : undefined;

// const showOn = (v: any, previousValue: any) =>
//   v === undefined || v === null || v === ''
//     ? (previousValue === undefined || previousValue === null ? true : bool(previousValue))
//     : bool(v);

const showOn = (v: any, previousValue: any) => {
  const value = Array.isArray(v) ? v[v.length - 1] : v;
  return value === undefined || value === null || value === ''
    ? (previousValue === undefined || previousValue === null ? true : bool(previousValue))
    : bool(value);
};

slideData.show_desktop = showOn(updateCmsContentDto?.show_desktop, previousSlide?.show_desktop);
slideData.show_tablet = showOn(updateCmsContentDto?.show_tablet, previousSlide?.show_tablet);
slideData.show_mobile = showOn(updateCmsContentDto?.show_mobile, previousSlide?.show_mobile);

slideData.button_custom_position = bool(updateCmsContentDto?.button_custom_position);
slideData.button_pos_x = num(updateCmsContentDto?.button_pos_x);
slideData.button_pos_y = num(updateCmsContentDto?.button_pos_y);
slideData.button_pos_x_mobile = num(updateCmsContentDto?.button_pos_x_mobile);
slideData.button_pos_y_mobile = num(updateCmsContentDto?.button_pos_y_mobile);
slideData.button_custom_style = bool(updateCmsContentDto?.button_custom_style);
slideData.button_bg = updateCmsContentDto?.button_bg || '';
slideData.button_text_color = updateCmsContentDto?.button_text_color || '';
slideData.button_border_color = updateCmsContentDto?.button_border_color || '';
slideData.button_hover_bg = updateCmsContentDto?.button_hover_bg || '';
slideData.button_radius = num(updateCmsContentDto?.button_radius);
slideData.button_custom_size = bool(updateCmsContentDto?.button_custom_size);
slideData.button_font_size = num(updateCmsContentDto?.button_font_size);
slideData.button_pad_y = num(updateCmsContentDto?.button_pad_y);
slideData.button_pad_x = num(updateCmsContentDto?.button_pad_x);
slideData.button_font_size_mobile = num(updateCmsContentDto?.button_font_size_mobile);
slideData.button_pad_y_mobile = num(updateCmsContentDto?.button_pad_y_mobile);
slideData.button_pad_x_mobile = num(updateCmsContentDto?.button_pad_x_mobile);

      if (action === 'add') {
        if (topIconPath) slideData.top_icon = basename(topIconPath);
        if (bannerImagePath) slideData.banner_image = basename(bannerImagePath);
        if (mobileBannerImagePath) slideData.mobile_banner_image = basename(mobileBannerImagePath);
        jsonContent.push(slideData);
      } 
      else if (action === 'update') {
        if (itemIndex >= 0 && itemIndex < jsonContent.length) {
          jsonContent[itemIndex] = { ...jsonContent[itemIndex], ...slideData };
          if (topIconPath) jsonContent[itemIndex].top_icon = basename(topIconPath);
          if (bannerImagePath) jsonContent[itemIndex].banner_image = basename(bannerImagePath);
          if (mobileBannerImagePath) jsonContent[itemIndex].mobile_banner_image = basename(mobileBannerImagePath);
        } else {
          throw new BadRequestException(`Invalid item_index: ${itemIndex}`);
        }
      }
    }

    try {
      const result = await this.cmsContentRepository
        .createQueryBuilder()
        .update(CmsContent)
        .set({ json_content: jsonContent })
        .where("id = :id", { id: existingContent.id })
        .execute();

      if (result.affected === 0) {
        throw new BadRequestException('Update failed, no rows affected');
      }
      return { success: true, message: "Banner updated successfully" };
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      throw new BadRequestException('Error updating content: ' + errorMessage);
    }
  }

//   async updateTeamPageMedia(id: number, dto: any, imagePath: string, videoPath: string) {
//   const existingContent = await this.cmsContentRepository.findOne({ where: { id } });
//   if (!existingContent) throw new NotFoundException(`Content with id ${id} not found`);

//   let jsonContent = this.parseJsonData(existingContent.json_content, { items: [] });
//   if (!Array.isArray(jsonContent.items)) jsonContent.items = [];

//   const action = dto?.action || 'add';
//   const itemIndex = parseInt(dto?.item_index, 10);

//   if (action === 'add') {
//     if (imagePath) jsonContent.items.push({ type: 'image', url: basename(imagePath) });
//   if (videoPath) jsonContent.items.push({ type: 'video', url: basename(videoPath) });
//   } else if (action === 'delete') {
//     if (itemIndex >= 0 && itemIndex < jsonContent.items.length) {
//       jsonContent.items.splice(itemIndex, 1);
//     } 
// } else if (action === 'update_description') {
//     if (itemIndex >= 0 && itemIndex < jsonContent.items.length) {
//       jsonContent.items[itemIndex].description = dto?.description || '';
//     } else {
//       throw new BadRequestException(`Invalid item_index: ${itemIndex}`);
//     }

//   } else if (action === 'update') {
//     if (itemIndex >= 0 && itemIndex < jsonContent.items.length) {
//       if (imagePath) jsonContent.items[itemIndex].image = basename(imagePath);
//       if (videoPath) jsonContent.items[itemIndex].video = basename(videoPath);
//     }
//   }

//   return this.cmsContentRepository.update(id, { json_content: jsonContent });
// }

async updateTeamPageMedia(
  id: number | null,
  dto: any,
  imagePath: string | null,
  videoPath: string | null,
  posterPath: string | null = null,
) {
  // 1. Find the record by id, or fall back to the page_type; create it if it doesn't exist yet
  let existingContent = id
    ? await this.cmsContentRepository.findOne({ where: { id } })
    : await this.cmsContentRepository.findOne({
        where: { page_type: PageType.TEAM_PAGE_MEDIA },
        order: { id: 'DESC' },
      });

  if (!existingContent) {
    if (id) {
      throw new NotFoundException(`Content with id ${id} not found`);
    }
    existingContent = await this.cmsContentRepository.save(
      this.cmsContentRepository.create({
        page_type: PageType.TEAM_PAGE_MEDIA,
        json_content: { items: [] },
      }),
    );
  }

  // 2. Parse existing JSON safely
  const jsonContent = this.parseJsonData(existingContent.json_content, { items: [] });
  if (!jsonContent || typeof jsonContent !== 'object') {
    throw new BadRequestException('Invalid json_content');
  }
  if (!Array.isArray(jsonContent.items)) jsonContent.items = [];

  const action: string = dto?.action || 'add';
  const itemIndex = parseInt(dto?.item_index, 10);
  const hasValidIndex =
    Number.isInteger(itemIndex) && itemIndex >= 0 && itemIndex < jsonContent.items.length;

  // 3. Apply the action
  switch (action) {
    case 'add': {
      if (!imagePath && !videoPath) {
        throw new BadRequestException('No image or video file provided');
      }
      if (imagePath) {
        jsonContent.items.push({ type: 'image', url: basename(imagePath), description: '', image_alt: dto?.image_alt || ''  });
      }
      if (videoPath) {
        // Task 32: every video needs a poster image
        if (!posterPath) {
          throw new BadRequestException('A poster image is required when uploading a video.');
        }
        jsonContent.items.push({ type: 'video', url: basename(videoPath), poster: basename(posterPath), description: '' });
      }
      break;
    }

    case 'delete': {
      if (!hasValidIndex) {
        throw new BadRequestException(`Invalid item_index: ${dto?.item_index}`);
      }
      jsonContent.items.splice(itemIndex, 1);
      break;
    }

    case 'update_description': {
      if (!hasValidIndex) {
        throw new BadRequestException(`Invalid item_index: ${dto?.item_index}`);
      }
      jsonContent.items[itemIndex].description = dto?.description || '';
            if (dto?.image_alt !== undefined) {
        jsonContent.items[itemIndex].image_alt = String(dto.image_alt).trim();
      }
      break;
    }

    case 'update': {
      if (!hasValidIndex) {
        throw new BadRequestException(`Invalid item_index: ${dto?.item_index}`);
      }
      if (!imagePath && !videoPath) {
        throw new BadRequestException('No file provided for update');
      }
      if (imagePath) {
        jsonContent.items[itemIndex].type = 'image';
        jsonContent.items[itemIndex].url = basename(imagePath);
      }
      if (videoPath) {
        // Task 32: a replacement video needs a poster (new upload, or the one already saved)
        if (!posterPath && !jsonContent.items[itemIndex].poster) {
          throw new BadRequestException('A poster image is required when uploading a video.');
        }
        jsonContent.items[itemIndex].type = 'video';
        jsonContent.items[itemIndex].url = basename(videoPath);
        if (posterPath) jsonContent.items[itemIndex].poster = basename(posterPath);
      }
      break;
    }

    default:
      throw new BadRequestException(`Unknown action: ${action}`);
  }

  // 4. Save and return the updated record
  await this.cmsContentRepository.update(existingContent.id, { json_content: jsonContent });
  return this.cmsContentRepository.findOne({ where: { id: existingContent.id } });
}

async updateHeadingDescription(id: number, dto: any, files: Express.Multer.File[]) {
  const existing = await this.cmsContentRepository.findOne({ where: { id } });
  if (!existing) throw new NotFoundException(`Content with id ${id} not found`);

  const sections = this.parseJsonData(dto?.sections, {});

  Object.keys(sections).forEach((key) => {
    const section = sections[key] || {};
    const file = files.find((f) => f.fieldname === `banner_${key}`);

    if (file) {
      section.bannerImage = basename(file.filename || file.path);   // new upload
    } else if (section.bannerImage) {
      section.bannerImage = basename(section.bannerImage);          // keep old, strip base URL
    } else {
      section.bannerImage = '';                                      // removed
    }
    sections[key] = section;
  });

  return this.cmsContentRepository.update(id, { json_content: { sections } });
}

  async updateEstimateCards(id: number, dto: any, imagePath: string) {
    const existingContent = await this.cmsContentRepository.findOne({ where: { id } });
    if (!existingContent) throw new BadRequestException(`Content not found`);

    let jsonContent = this.parseJsonData(existingContent.json_content, []);
    if (!Array.isArray(jsonContent)) jsonContent = [];

    const action = dto?.action || 'update';
    const itemIndex = parseInt(dto?.item_index, 10);

    if (action === 'add') {
      jsonContent.push({
        title: dto?.title || '',
        link: dto?.link || '/estimator-for-home',
        description: dto?.description || '', 
        icon_bg_color: dto?.icon_bg_color || '#ffffff', 
        font_color: dto?.font_color || '#000000', 
                image_alt: dto?.image_alt || '',
        image: imagePath ? basename(imagePath) : null,
        icon: dto?.icon ? (dto.icon.includes('.') ? basename(dto.icon) : dto.icon) : null,
        is_active: dto?.is_active !== 'false'
      });
    } else if (action === 'delete') {
      if (itemIndex >= 0 && itemIndex < jsonContent.length) {
        jsonContent.splice(itemIndex, 1);
      }
    } else if (action === 'reorder') {
      const fromIndex = parseInt(dto?.from_index, 10);
      const toIndex = parseInt(dto?.to_index, 10);
      if (fromIndex >= 0 && fromIndex < jsonContent.length && toIndex >= 0 && toIndex < jsonContent.length) {
        const [movedItem] = jsonContent.splice(fromIndex, 1);
        jsonContent.splice(toIndex, 0, movedItem);
      }
    } else if (action === 'toggle_active') {
      if (itemIndex >= 0 && itemIndex < jsonContent.length) {
        jsonContent[itemIndex].is_active = dto?.is_active === 'true';
      }
    } else {
      if (itemIndex >= 0 && itemIndex < jsonContent.length) {
        jsonContent[itemIndex].title = dto?.title || '';
        jsonContent[itemIndex].link = dto?.link || '/estimator-for-home';
        jsonContent[itemIndex].description = dto?.description || ''; 
        jsonContent[itemIndex].icon_bg_color = dto?.icon_bg_color || '#ffffff'; 
        jsonContent[itemIndex].font_color = dto?.font_color || '#000000'; 
                jsonContent[itemIndex].image_alt =
          dto?.image_alt !== undefined ? String(dto.image_alt).trim() : (jsonContent[itemIndex].image_alt || '');
        jsonContent[itemIndex].is_active = dto?.is_active !== 'false';

        if (dto?.icon !== undefined) {
        jsonContent[itemIndex].icon = dto.icon ? (dto.icon.includes('.') ? basename(dto.icon) : dto.icon) : null;
      }

        if (imagePath) {
          jsonContent[itemIndex].image = basename(imagePath);
        } else if (dto?.image) {
          jsonContent[itemIndex].image = basename(dto.image);
        }
      }
    }

    return this.cmsContentRepository.update(id, { json_content: jsonContent });
  }

  async updateWhatWeOfferCards(id: number, dto: any, imagePath: string) {
    const existingContent = await this.cmsContentRepository.findOne({ where: { id } });
    if (!existingContent) throw new BadRequestException(`Content not found`);

    let jsonContent = this.parseJsonData(existingContent.json_content, []);
    if (!Array.isArray(jsonContent)) jsonContent = [];

    const action = dto?.action || 'update';
    const itemIndex = parseInt(dto?.item_index, 10);

    if (action === 'add') {
      jsonContent.push({
        title: dto?.title || '',
        description: dto?.description || '',
        designation: dto?.designation || '',
        image: imagePath ? basename(imagePath) : null,
        is_active: dto?.is_active !== 'false'
      });
    } else if (action === 'delete') {
      if (itemIndex >= 0 && itemIndex < jsonContent.length) {
        jsonContent.splice(itemIndex, 1);
      }
    } else if (action === 'reorder') {
      const fromIndex = parseInt(dto?.from_index, 10);
      const toIndex = parseInt(dto?.to_index, 10);
      if (fromIndex >= 0 && fromIndex < jsonContent.length && toIndex >= 0 && toIndex < jsonContent.length) {
        const [movedItem] = jsonContent.splice(fromIndex, 1);
        jsonContent.splice(toIndex, 0, movedItem);
      }
    } else if (action === 'toggle_active') {
      if (itemIndex >= 0 && itemIndex < jsonContent.length) {
        jsonContent[itemIndex].is_active = dto?.is_active === 'true';
      }
    } else {
      if (jsonContent[itemIndex]) {
        jsonContent[itemIndex].title = dto?.title || '';
        jsonContent[itemIndex].description = dto?.description || '';
        jsonContent[itemIndex].designation = dto?.designation || '';
        jsonContent[itemIndex].is_active = dto?.is_active !== 'false';
        if (imagePath) jsonContent[itemIndex].image = basename(imagePath);
      }
    }

    return this.cmsContentRepository.update(id, { json_content: jsonContent });
  }
}