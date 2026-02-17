import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { {{EntityName}} } from './entities/{{entityFileBase}}.entity';
import { Create{{EntityName}}Dto } from './dto/create-{{entityFileBase}}.dto';
import { Update{{EntityName}}Dto } from './dto/update-{{entityFileBase}}.dto';

@Injectable()
export class {{ServiceName}} {
  constructor(
    @InjectRepository({{EntityName}})
    private readonly {{repositoryPropertyName}}: Repository<{{EntityName}}>,
  ) {}

  async create(create{{EntityName}}Dto: Create{{EntityName}}Dto): Promise<{{EntityName}}> {
    const entity = this.{{repositoryPropertyName}}.create(create{{EntityName}}Dto);
    return await this.{{repositoryPropertyName}}.save(entity);
  }

  async findAll(): Promise<{{EntityName}}[]> {
    return await this.{{repositoryPropertyName}}.find();
  }

  async findOne(id: number): Promise<{{EntityName}}> {
    const entity = await this.{{repositoryPropertyName}}.findOneBy({ id });
    if (!entity) {
      throw new NotFoundException(`{{EntityName}} with ID ${id} not found`);
    }
    return entity;
  }

  async update(id: number, update{{EntityName}}Dto: Update{{EntityName}}Dto): Promise<{{EntityName}}> {
    const entity = await this.findOne(id);
    Object.assign(entity, update{{EntityName}}Dto);
    return await this.{{repositoryPropertyName}}.save(entity);
  }

  async remove(id: number): Promise<void> {
    const result = await this.{{repositoryPropertyName}}.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`{{EntityName}} with ID ${id} not found`);
    }
  }
}
