'use client';

/**
 * DOCX exporter that dispatches to a template-specific builder so the
 * downloaded Word file matches the selected template's visual style.
 *
 * Each builder lives in `./docx-templates/<name>.js` and returns an array
 * of docx Paragraph/Table instances. We assemble them here into a single
 * Document and trigger a download.
 *
 * `file-saver` has inconsistent ESM/CJS exports depending on version, so
 * we try every known export shape and fall back to a native <a download>
 * — the "Download Word" button always produces a file.
 */

import { translations } from './i18n';
import { buildElegant } from './docx-templates/elegant';
import { buildModern } from './docx-templates/modern';
import { buildATS } from './docx-templates/ats';
import { buildExecutive } from './docx-templates/executive';
import { buildTech } from './docx-templates/tech';
import { buildConsulting } from './docx-templates/consulting';
import { buildMinimal } from './docx-templates/minimal';
import { buildClassic } from './docx-templates/classic';
import { buildCorporate } from './docx-templates/corporate';
import { buildAutomation } from './docx-templates/automation';
import { normalizeAccent } from './docx-templates/shared';

const BUILDERS = {
  elegant: buildElegant,
  modern: buildModern,
  ats: buildATS,
  executive: buildExecutive,
  tech: buildTech,
  consulting: buildConsulting,
  minimal: buildMinimal,
  classic: buildClassic,
  corporate: buildCorporate,
  automation: buildAutomation,
  // Creative reuses elegant — same 2-col structure, just bolder accent colors
  creative: buildElegant,
};

async function downloadBlob(blob, filename) {
  try {
    const mod = await import('file-saver');
    const saveAs = mod.saveAs || mod.default?.saveAs || mod.default;
    if (typeof saveAs === 'function') {
      saveAs(blob, filename);
      return;
    }
  } catch {
    // fall through to native fallback
  }
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 0);
}

export async function exportDocx(data, accentColor = '#E8C170', templateId = 'elegant', lang = 'fr') {
  const docx = await import('docx');
  const { Document, Packer, convertInchesToTwip } = docx;

  const accent = normalizeAccent(accentColor);
  const labels = translations[lang] || translations.fr;
  const ctx = { docx, accent, labels, templateId };

  const builder = BUILDERS[templateId] || buildElegant;
  const children = builder(ctx, data);

  const doc = new Document({
    creator: 'CV Builder',
    title: `CV ${data.firstName || ''} ${data.lastName || ''}`.trim(),
    styles: {
      default: {
        document: {
          run: { font: 'Calibri', size: 20 },
        },
      },
    },
    sections: [
      {
        properties: {
          page: {
            margin: {
              top: convertInchesToTwip(0.7),
              right: convertInchesToTwip(0.7),
              bottom: convertInchesToTwip(0.7),
              left: convertInchesToTwip(0.7),
            },
          },
        },
        children,
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  await downloadBlob(blob, `CV_${data.firstName || 'CV'}_${data.lastName || ''}_${templateId}.docx`);
}