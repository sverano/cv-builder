/**
 * Minimal — centered serif name, single column, editorial feel.
 */
import { eduBlock, COLOR } from './shared';

export function buildMinimal(ctx, data) {
  const { Paragraph, TextRun, AlignmentType, BorderStyle } = ctx.docx;
  const children = [];

  children.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 40 },
      children: [
        new TextRun({
          text: `${data.firstName || ''} ${data.lastName || ''}`.trim().toUpperCase(),
          size: 50,
          color: ctx.accent,
          font: 'Georgia',
        }),
      ],
    })
  );
  if (data.title) {
    children.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 40 },
        children: [
          new TextRun({
            text: (data.title || '').toUpperCase(),
            italics: true,
            size: 18,
            color: COLOR.muted,
            font: 'Georgia',
          }),
        ],
      })
    );
  }
  children.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 200 },
      border: { bottom: { color: 'D1D5DB', space: 6, style: BorderStyle.SINGLE, size: 4 } },
      children: [
        new TextRun({
          text: [data.phone, data.email, data.location, data.website].filter(Boolean).join('  ·  '),
          size: 18,
          color: COLOR.muted,
        }),
      ],
    })
  );

  const minHeading = (text) =>
    new Paragraph({
      spacing: { before: 200, after: 80 },
      border: { bottom: { color: 'E5E7EB', space: 2, style: BorderStyle.SINGLE, size: 4 } },
      children: [
        new TextRun({
          text: (text || '').toUpperCase(),
          bold: true,
          size: 20,
          color: ctx.accent,
        }),
      ],
    });

  if (data.description) {
    children.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 160 },
        children: [
          new TextRun({
            text: data.description,
            italics: true,
            size: 22,
            color: COLOR.muted,
            font: 'Georgia',
          }),
        ],
      })
    );
  }

  if (data.experiences?.length) {
    children.push(minHeading(ctx.labels.sectionExperienceShort));
    data.experiences.forEach((exp) => {
      children.push(
        new Paragraph({
          spacing: { before: 120, after: 20 },
          children: [
            new TextRun({ text: exp.title || '', bold: true, size: 22, color: COLOR.text, font: 'Georgia' }),
            new TextRun({
              text: exp.period ? `    ${exp.period}` : '',
              size: 18,
              color: COLOR.muted,
              italics: true,
            }),
          ],
        })
      );
      if (exp.company) {
        children.push(
          new Paragraph({
            spacing: { after: 80 },
            children: [
              new TextRun({ text: exp.company, italics: true, size: 20, color: COLOR.muted, font: 'Georgia' }),
            ],
          })
        );
      }
      (exp.bullets || []).filter(Boolean).forEach((b) =>
        children.push(
          new Paragraph({
            indent: { left: 200, hanging: 200 },
            spacing: { after: 50 },
            children: [
              new TextRun({ text: '—  ', color: ctx.accent, bold: true, size: 20 }),
              new TextRun({ text: b, size: 18, color: COLOR.muted }),
            ],
          })
        )
      );
      if (exp.result) {
        children.push(
          new Paragraph({
            spacing: { before: 60, after: 100 },
            children: [
              new TextRun({ text: exp.result, italics: true, bold: true, size: 18, color: ctx.accent }),
            ],
          })
        );
      }
    });
  }

  if (data.educations?.length) {
    children.push(minHeading(ctx.labels.sectionEducation));
    data.educations.forEach((edu) => eduBlock(ctx, edu).forEach((p) => children.push(p)));
  }

  // Tags rendered as comma-separated inline text
  const tagLine = (label, items) => {
    if (!items?.length) return;
    children.push(minHeading(label));
    children.push(
      new Paragraph({
        spacing: { after: 100 },
        children: [
          new TextRun({ text: items.filter(Boolean).join('   ·   '), size: 18, color: COLOR.muted }),
        ],
      })
    );
  };

  tagLine(ctx.labels.sectionSkills, data.tools);
  tagLine(ctx.labels.sectionSoftSkills, data.softSkills);
  tagLine(ctx.labels.sectionCertifications, data.certifications);

  if (data.languages?.length) {
    children.push(minHeading(ctx.labels.sectionLanguages));
    children.push(
      new Paragraph({
        spacing: { after: 100 },
        children: [
          new TextRun({
            text: data.languages.map((l) => `${l.name} — ${l.level}`).join('   ·   '),
            size: 18,
            color: COLOR.muted,
          }),
        ],
      })
    );
  }

  return children;
}