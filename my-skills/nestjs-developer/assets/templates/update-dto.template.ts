import { PartialType } from '@nestjs/mapped-types';
import { Create{{EntityName}}Dto } from './create-{{entityFileBase}}.dto';

export class Update{{EntityName}}Dto extends PartialType(Create{{EntityName}}Dto) {}
