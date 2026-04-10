'use client';

/**
 * Export the CV preview to a PDF.
 *
 * Why we clone the element before capture:
 * - In the UI, the preview is wrapped in `transform: scale(0.75)` for display.
 *   html2canvas does NOT see through CSS transforms correctly and can produce
 *   blurry, overlapping, or truncated output.
 * - Flex/grid layouts sometimes reflow under capture — cloning to an off-screen
 *   container at the real A4 width (794px) forces a clean layout pass.
 *
 * Why we tile per-page manually:
 * - The previous implementation fed a single tall image to jsPDF and let it
 *   addPage with a negative Y offset. When the content height was just over
 *   one page, this produced a blank second page. We now slice the canvas
 *   into page-sized tiles using a temporary canvas, so we only emit pages
 *   that actually contain content.
 */
export async function exportPDF(element, filename = 'cv') {
  if (!element) throw new Error('Element not found');

  const [{ default: html2canvas }, { default: jsPDF }] = await Promise.all([
    import('html2canvas'),
    import('jspdf'),
  ]);

  // --- 1. Clone the element into an off-screen, un-scaled wrapper ---
  const A4_WIDTH_PX = 794;   // A4 width at 96dpi
  const A4_HEIGHT_PX = 1123; // A4 height at 96dpi

  const wrapper = document.createElement('div');
  wrapper.style.position = 'fixed';
  wrapper.style.left = '-10000px';
  wrapper.style.top = '0';
  wrapper.style.width = `${A4_WIDTH_PX}px`;
  wrapper.style.background = '#ffffff';
  wrapper.style.transform = 'none';
  wrapper.style.zIndex = '-1';
  wrapper.style.pointerEvents = 'none';

  const clone = element.cloneNode(true);
  // Clear any inherited transforms/scale from parents
  clone.style.transform = 'none';
  clone.style.margin = '0';
  clone.style.boxShadow = 'none';
  wrapper.appendChild(clone);
  document.body.appendChild(wrapper);

  // Give the browser one frame to lay out the clone
  await new Promise((r) => requestAnimationFrame(r));

  try {
    // --- 2. Capture the clone at 2x for crisp output ---
    const canvas = await html2canvas(clone, {
      scale: 2,
      useCORS: true,
      backgroundColor: '#ffffff',
      logging: false,
      windowWidth: A4_WIDTH_PX,
      width: A4_WIDTH_PX,
      // Let html2canvas measure the actual rendered height of the clone.
      height: clone.scrollHeight,
    });

    // --- 3. Build the PDF by tiling the captured canvas into A4 pages ---
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
      compress: true,
    });

    const pdfWidthMm = pdf.internal.pageSize.getWidth();   // 210
    const pdfHeightMm = pdf.internal.pageSize.getHeight(); // 297

    // Map between canvas pixels and PDF millimeters.
    // canvas.width corresponds to pdfWidthMm (full page width).
    const pxPerMm = canvas.width / pdfWidthMm;
    const pageHeightPx = Math.floor(pdfHeightMm * pxPerMm);

    // Trim trailing whitespace so we don't emit a near-empty page.
    const contentEndPx = findContentBottom(canvas);
    const totalPx = Math.min(contentEndPx, canvas.height);

    let pageIndex = 0;
    let offsetPx = 0;

    while (offsetPx < totalPx - 2 /* 2px safety slack */) {
      const sliceHeightPx = Math.min(pageHeightPx, totalPx - offsetPx);

      // Build a per-page canvas so jsPDF receives exactly what we want.
      const pageCanvas = document.createElement('canvas');
      pageCanvas.width = canvas.width;
      pageCanvas.height = sliceHeightPx;
      const pageCtx = pageCanvas.getContext('2d');
      pageCtx.fillStyle = '#ffffff';
      pageCtx.fillRect(0, 0, pageCanvas.width, pageCanvas.height);
      pageCtx.drawImage(
        canvas,
        0,                // sx
        offsetPx,         // sy
        canvas.width,     // sWidth
        sliceHeightPx,    // sHeight
        0,                // dx
        0,                // dy
        canvas.width,     // dWidth
        sliceHeightPx     // dHeight
      );

      const imgData = pageCanvas.toDataURL('image/jpeg', 0.95);
      const sliceHeightMm = sliceHeightPx / pxPerMm;

      if (pageIndex > 0) pdf.addPage();
      pdf.addImage(imgData, 'JPEG', 0, 0, pdfWidthMm, sliceHeightMm);

      offsetPx += sliceHeightPx;
      pageIndex += 1;
    }

    pdf.save(`${filename}.pdf`);
  } finally {
    // Always clean up the off-screen clone
    document.body.removeChild(wrapper);
  }
}

/**
 * Scan the captured canvas from the bottom up and return the Y coordinate
 * of the first row that still contains non-white pixels.
 *
 * This lets us crop trailing whitespace so a 1.02-page CV stays on a single
 * page instead of spilling a sliver onto page 2.
 */
function findContentBottom(canvas) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  // Sample a narrow strip for speed; good enough for text-based CVs.
  const sampleWidth = Math.min(w, 400);
  const startX = Math.floor((w - sampleWidth) / 2);

  try {
    const data = ctx.getImageData(startX, 0, sampleWidth, h).data;
    for (let y = h - 1; y >= 0; y--) {
      const rowStart = y * sampleWidth * 4;
      for (let x = 0; x < sampleWidth; x++) {
        const i = rowStart + x * 4;
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        // Any pixel noticeably darker than pure white counts as content.
        if (r < 245 || g < 245 || b < 245) {
          // +8px padding so we don't cut descenders
          return Math.min(h, y + 8);
        }
      }
    }
    return h;
  } catch {
    // getImageData can throw on tainted canvases; fall back to full height.
    return h;
  }
}