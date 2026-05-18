import cors from 'cors';
import express from 'express';
import { pdfRoutes } from './routes/pdf.routes.js';

const app = express();

app.use(cors());
app.use(express.json({ limit: '2mb' }));

app.get('/api/health', (req, res) => {
    res.json({ status: 'ok' });
});

app.use('/api', pdfRoutes);

export { app };
