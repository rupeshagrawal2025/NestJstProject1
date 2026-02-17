const fs = require('fs');
const path = require('path');

const resourceNameInput = process.argv[2];

if (!resourceNameInput) {
  console.error('Please provide a resource name (e.g., "users").');
  process.exit(1);
}

// Helper functions for casing
function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function toKebabCase(str) {
  return str.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase();
}

function pluralize(str) {
    if (str.endsWith('s')) return str;
    return str + 's';
}
function singularize(str) {
    if (str.endsWith('s')) return str.slice(0, -1);
    return str;
}
function toCamelCase(str) {
    return str.charAt(0).toLowerCase() + str.slice(1);
}

const baseName = toKebabCase(resourceNameInput);
const singularBaseName = singularize(baseName);
const pluralBaseName = pluralize(baseName);

// Entity: User
const EntityName = capitalize(singularBaseName);
// Service: UsersService
const ServiceName = capitalize(pluralBaseName) + 'Service';
// Controller: UsersController
const ControllerName = capitalize(pluralBaseName) + 'Controller';
// Module: UsersModule
const ModuleName = capitalize(pluralBaseName) + 'Module';

// Properties
const servicePropertyName = toCamelCase(ServiceName); // usersService
const repositoryPropertyName = toCamelCase(EntityName) + 'Repository'; // userRepository

// File Bases
const entityFileBase = singularBaseName; // user
const serviceFileBase = pluralBaseName; // users
const controllerFileBase = pluralBaseName; // users
const dtoFileBase = singularBaseName; // user (create-user.dto.ts)

// File Names
const moduleFileName = `${pluralBaseName}.module.ts`;
const controllerFileName = `${pluralBaseName}.controller.ts`;
const serviceFileName = `${pluralBaseName}.service.ts`;
const entityFileName = `${singularBaseName}.entity.ts`;
const createDtoFileName = `create-${singularBaseName}.dto.ts`;
const updateDtoFileName = `update-${singularBaseName}.dto.ts`;

// Paths
// We assume we are running from project root, so we target src/
// If src doesn't exist, we fallback to current dir (though standard nest is src)
const rootDir = process.cwd();
const srcDir = fs.existsSync(path.join(rootDir, 'src')) ? path.join(rootDir, 'src') : rootDir;

const targetDir = path.join(srcDir, pluralBaseName);
const dtoDir = path.join(targetDir, 'dto');
const entitiesDir = path.join(targetDir, 'entities');
const templatesDir = path.resolve(__dirname, '../assets/templates');

// Ensure directories
if (!fs.existsSync(dtoDir)) fs.mkdirSync(dtoDir, { recursive: true });
if (!fs.existsSync(entitiesDir)) fs.mkdirSync(entitiesDir, { recursive: true });

function processTemplate(templateName, outputName, outputDir) {
    const templatePath = path.join(templatesDir, templateName);
    if (!fs.existsSync(templatePath)) {
        console.error(`Template not found: ${templatePath}`);
        return;
    }
    let content = fs.readFileSync(templatePath, 'utf8');

    const replacements = {
        '{{EntityName}}': EntityName,
        '{{ServiceName}}': ServiceName,
        '{{ControllerName}}': ControllerName,
        '{{ModuleName}}': ModuleName,
        '{{resourceName}}': pluralBaseName,
        '{{servicePropertyName}}': servicePropertyName,
        '{{repositoryPropertyName}}': repositoryPropertyName,
        '{{entityFileBase}}': entityFileBase,
        '{{serviceFileBase}}': serviceFileBase,
        '{{controllerFileBase}}': controllerFileBase,
    };

    for (const [key, value] of Object.entries(replacements)) {
        content = content.replace(new RegExp(key, 'g'), value);
    }

    const outputPath = path.join(outputDir, outputName);
    fs.writeFileSync(outputPath, content);
    console.log(`Created: ${outputPath}`);
}

processTemplate('controller.template.ts', controllerFileName, targetDir);
processTemplate('service.template.ts', serviceFileName, targetDir);
processTemplate('module.template.ts', moduleFileName, targetDir);
processTemplate('entity.template.ts', entityFileName, entitiesDir);
processTemplate('create-dto.template.ts', createDtoFileName, dtoDir);
processTemplate('update-dto.template.ts', updateDtoFileName, dtoDir);

console.log(`
Successfully generated resource: ${pluralBaseName}`);
console.log(`Don't forget to register ${ModuleName} in your root AppModule!`);
