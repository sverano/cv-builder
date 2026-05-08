'use client';

/**
 * Export the CV as a native, ATS-friendly PDF (selectable text, parsable
 * by LinkedIn / ATS) using @react-pdf/renderer.
 *
 * The on-screen template is kept for visual preview; this exporter produces
 * a single ATS-safe layout shared across all templates, while preserving
 * the chosen accent color and photo.
 */
export async function exportPDF({ data, accentColor, lang, country, filename = 'cv' }) {
  if (!data) throw new Error('Missing data');

  const [{ pdf }, { AtsPdfDocument }] = await Promise.all([
    import('@react-pdf/renderer'),
    import('./AtsPdfDocument.jsx'),
  ]);

  const blob = await pdf(
    <AtsPdfDocument
      data={data}
      accentColor={accentColor}
      lang={lang}
      country={country}
    />
  ).toBlob();

  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${filename}.pdf`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}