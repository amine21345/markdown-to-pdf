import Handlebars from 'handlebars';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const templatePath = path.resolve(__dirname, '../views/pdf.hbs');

export const renderPdfHtml = async ({ title, contentHtml }) => {
    const templateSource = await readFile(templatePath, 'utf8');
    const template = Handlebars.compile(templateSource);

    return template({
        title,
        contentHtml,
        generatedAt: new Date().toLocaleString(),
    });
};