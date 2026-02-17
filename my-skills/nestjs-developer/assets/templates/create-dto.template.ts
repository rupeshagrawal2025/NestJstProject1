import { IsString, IsNotEmpty } from 'class-validator';

export class Create{{EntityName}}Dto {
  @IsString()
  @IsNotEmpty()
  name: string;
}
