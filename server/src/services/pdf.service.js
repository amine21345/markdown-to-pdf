import { chromium } from 'playwright';

const PAGE_DIMENSIONS = {
    portrait: { width: 794, height: 1123 },
    landscape: { width: 1123, height: 794 },
};

export const generatePdfBuffer = async (html, options = {}) => {
    const orientation = options.orientation === 'landscape' ? 'landscape' : 'portrait';
    const viewport = PAGE_DIMENSIONS[orientation];
    const browser = await chromium.launch({ headless: true });

    try {
        const context = await browser.newContext({ viewport });
        const page = await context.newPage();
        await page.setContent(html, { waitUntil: 'networkidle' });

        await page.emulateMedia({ media: 'print' });
        await page.evaluate(() => {
            const pageWidth = document.documentElement.clientWidth;
            const pageHeight = document.documentElement.clientHeight;
            const maxTableWidth = pageWidth - 64;
            const maxTableHeight = pageHeight - 260;

            document.querySelectorAll('.content table').forEach((table) => {
                const rect = table.getBoundingClientRect();
                const scale = Math.min(1, maxTableWidth / rect.width, maxTableHeight / rect.height);

                if (scale < 1) {
                    table.style.zoom = String(scale);
                }
            });
        });

        return await page.pdf({
            format: 'A4',
            landscape: orientation === 'landscape',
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