import { markdownToHtml } from '../services/markdown.service.js';
import { generatePdfBuffer } from '../services/pdf.service.js';
import { renderPdfHtml } from '../services/template.service.js';

export const createPdfFromMarkdown = async (req, res) => {
    try {
        const { title = 'Document', markdown = '', orientation = 'portrait' } = req.body ?? {};

        if (!markdown.trim()) {
            return res.status(400).json({ message: 'Markdown content is required.' });
        }

        const contentHtml = markdownToHtml(markdown);
        const renderedHtml = await renderPdfHtml({ title, contentHtml });
        const pdfBuffer = await generatePdfBuffer(renderedHtml, { orientation });

        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', `attachment; filename="${sanitizeFileName(title)}.pdf"`);
        return res.send(pdfBuffer);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Failed to generate PDF.' });
    }
};

function sanitizeFileName(name) {
    return String(name)
        .trim()
        .replace(/[^a-z0-9-_]+/gi, '-')
        .replace(/-+/g, '-')
        .replace(/^-|-$/g, '') || 'document';
}