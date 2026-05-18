import { Router } from 'express';
import { createPdfFromMarkdown } from '../controllers/pdf.controller.js';

const pdfRoutes = Router();

pdfRoutes.post('/pdf', createPdfFromMarkdown);

export { pdfRoutes };
