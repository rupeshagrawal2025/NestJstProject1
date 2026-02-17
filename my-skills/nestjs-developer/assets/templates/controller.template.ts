import { Controller, Get, Post, Body, Param, Delete, Put } from '@nestjs/common';
import { {{ServiceName}} } from './{{serviceFileBase}}.service';
import { Create{{EntityName}}Dto } from './dto/create-{{entityFileBase}}.dto';
import { Update{{EntityName}}Dto } from './dto/update-{{entityFileBase}}.dto';

@Controller('{{resourceName}}')
export class {{ControllerName}} {
  constructor(private readonly {{servicePropertyName}}: {{ServiceName}}) {}

  @Post()
  create(@Body() create{{EntityName}}Dto: Create{{EntityName}}Dto) {
    return this.{{servicePropertyName}}.create(create{{EntityName}}Dto);
  }

  @Get()
  findAll() {
    return this.{{servicePropertyName}}.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.{{servicePropertyName}}.findOne(+id);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() update{{EntityName}}Dto: Update{{EntityName}}Dto) {
    return this.{{servicePropertyName}}.update(+id, update{{EntityName}}Dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.{{servicePropertyName}}.remove(+id);
  }
}
