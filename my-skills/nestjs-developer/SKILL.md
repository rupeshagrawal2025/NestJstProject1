---
name: nestjs-developer
description: Specialized in creating and maintaining NestJS backend APIs. Use for generating resources (Modules, Controllers, Services, DTOs, Entities), implementing CRUD operations with TypeORM, and following NestJS architectural patterns.
---

# NestJS Developer Skill

This skill assists with developing NestJS backend APIs, specifically focusing on generating standard resources and following TypeORM best practices.

## Capabilities

### 1. Generate Resources

To generate a new resource (Controller, Service, Module, Entity, DTOs), use the `generate_resource.cjs` script.

**Usage:**
```bash
node scripts/generate_resource.cjs <resource-name>
```

**Example:**
"Create a resource for users" -> `node scripts/generate_resource.cjs users`

This will create:
- `src/users/users.module.ts`
- `src/users/users.controller.ts`
- `src/users/users.service.ts`
- `src/users/entities/user.entity.ts`
- `src/users/dto/create-user.dto.ts`
- `src/users/dto/update-user.dto.ts`

**After Generation:**
You must manually import the new Module into your root `AppModule` (usually `src/app.module.ts`).

### 2. Architectural Guidelines

- **Modules:** Every feature should be encapsulated in a Module.
- **Services:** Business logic resides in Services, not Controllers.
- **DTOs:** Use DTOs for validation (class-validator) on all inputs.
- **TypeORM:** Use the Repository pattern via `@InjectRepository`.

### 3. TypeORM Patterns

When querying:
- Use `find()` for lists.
- Use `findOneBy({ id })` for single items.
- Always handle `NotFoundException` in `findOne` or `update` methods.

## File Structure

Follow this structure:
```
src/
  resource-name/
    dto/
      create-resource.dto.ts
      update-resource.dto.ts
    entities/
      resource.entity.ts
    resource.module.ts
    resource.controller.ts
    resource.service.ts
```
