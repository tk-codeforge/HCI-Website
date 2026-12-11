export class CreateCmsBlogDto {
  title?: string;
  description?: string;
  writer_name?: string;
  published_on?: Date;
  image_alt?: string;
  status?: string;

  category_id?: number | null;
author_id?: number | null;
tags?: string[] | string;
}
