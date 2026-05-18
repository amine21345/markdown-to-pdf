import { chromium } from 'playwright';

export const generatePdfBuffer = async (html) => {
    const browser = await chromium.launch({ headless: true });

    try {
        const page = await browser.newPage();
        await page.setContent(html, { waitUntil: 'networkidle' });
        return await page.pdf({
            format: 'A4',
            printBackground: true,
            margin: {
                top: '24px',
                right: '24px',
                bottom: '24px',
                left: '24px',
            },
        });
    } finally {
        await browser.close();
    }
};