import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { {{ServiceName}} } from './{{serviceFileBase}}.service';
import { {{ControllerName}} } from './{{controllerFileBase}}.controller';
import { {{EntityName}} } from './entities/{{entityFileBase}}.entity';

@Module({
  imports: [TypeOrmModule.forFeature([{{EntityName}}])],
  controllers: [{{ControllerName}}],
  providers: [{{ServiceName}}],
})
export class {{ModuleName}} {}
