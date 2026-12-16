import { IsBoolean, IsObject, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateThankYouReplicaDto {
  @IsOptional() @IsString() @MaxLength(150)
  name?: string;

  // default: thank-you-delhi-ncr
  @IsOptional() @IsString() @MaxLength(160)
  slug?: string;

  // default: 7303860818
  @IsOptional() @IsString() @MaxLength(20)
  phone?: string;
}

export class UpdateThankYouReplicaDto {
  @IsOptional() @IsString() @MaxLength(150)
  name?: string;

  @IsOptional() @IsString() @MaxLength(160)
  slug?: string;

  @IsOptional() @IsString() @MaxLength(20)
  phone?: string;

  @IsOptional() @IsString() @MaxLength(20)
  whatsapp?: string;

  @IsOptional() @IsString() @MaxLength(255)
  meta_title?: string;

  @IsOptional() @IsString() @MaxLength(1000)
  meta_description?: string;

  @IsOptional() @IsBoolean()
  noindex?: boolean;

  @IsOptional() @IsBoolean()
  is_active?: boolean;

  @IsOptional() @IsString() @MaxLength(200000)
  head_code?: string;

  @IsOptional() @IsString() @MaxLength(200000)
  body_code?: string;

  @IsOptional() @IsBoolean()
  google_analytics_enabled?: boolean;

  @IsOptional() @IsString() @MaxLength(200000)
  google_analytics_code?: string;

  @IsOptional() @IsBoolean()
  meta_pixel_enabled?: boolean;

  @IsOptional() @IsString() @MaxLength(200000)
  meta_pixel_code?: string;

  @IsOptional() @IsBoolean()
  conversion_api_enabled?: boolean;

  @IsOptional() @IsString() @MaxLength(200000)
  conversion_api_code?: string;

  // thank-you page content (HTML + button settings)
  @IsOptional() @IsObject()
  content?: Record<string, any>;
}
