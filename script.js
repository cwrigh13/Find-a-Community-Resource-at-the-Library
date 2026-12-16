/**
 * QR code helper for Find a Community Resource at the Library.
 *
 * The rest of the app (data, map, filters and translations) is in the inline
 * script in index.html, which calls generateQrCode() for each organisation card
 * and map popup. Uses the qrcode-generator library in lib/qrcode.js.
 */

/**
 * Returns an <img> QR code for a website address, or a plain link if the
 * address is not valid or the QR library did not load.
 * @param {string} url
 * @returns {HTMLElement}
 */
function generateQrCode(url) {
    try {
        const parsed = new URL(url);
        if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
            throw new Error('Unsupported URL');
        }
        if (typeof qrcode === 'undefined') {
            throw new Error('QR code library not loaded');
        }

        const qr = qrcode(0, 'L');
        qr.addData(parsed.href);
        qr.make();

        const moduleCount = qr.getModuleCount();
        const cellSize = 4;
        const margin = 8;
        const size = moduleCount * cellSize + margin * 2;

        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, size, size);
        ctx.fillStyle = '#000000';
        for (let row = 0; row < moduleCount; row++) {
            for (let col = 0; col < moduleCount; col++) {
                if (qr.isDark(row, col)) {
                    ctx.fillRect(col * cellSize + margin, row * cellSize + margin, cellSize, cellSize);
                }
            }
        }

        const img = document.createElement('img');
        img.src = canvas.toDataURL('image/png');
        img.alt = `QR code for ${parsed.hostname}`;
        img.width = 80;
        img.height = 80;
        return img;
    } catch (e) {
        console.error('QR code generation failed:', e);
        const link = document.createElement('a');
        link.href = url;
        link.textContent = url;
        link.rel = 'noopener';
        return link;
    }
}
