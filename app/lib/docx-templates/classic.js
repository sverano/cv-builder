/**
 * Classic — single column, serif, Google Docs feel.
 */
import { eduBlock, COLOR } from './shared';

export function buildClassic(ctx, data) {
  const { Paragraph, TextRun, BorderStyle, AlignmentType } = ctx.docx;
  const children = [];

  children.push(
    new Paragraph({
      spacing: { after: 20 },
      children: [
        new TextRun({
          text: `${data.firstName || ''} ${data.lastName || ''}`.trim(),
          bold: true,
          size: 44,
          color: COLOR.text,
          font: 'Cambria',
        }),
      ],
    })
  );
  if (data.title) {
    children.push(
      new Paragraph({
        spacing: { after: 60 },
        children: [
          new TextRun({
            text: data.title,
            size: 22,
            bold: true,
            color: ctx.accent,
            font: 'Cambria',
          }),
        ],
      })
    );
  }
  children.push(
    new Paragraph({
      spacing: { after: 180 },
      border: { bottom: { color: '000000', space: 4, style: BorderStyle.SINGLE, size: 6 } },
      children: [
        new TextRun({
          text: [data.location, data.phone, data.email, data.website].filter(Boolean).join('  ·  '),
          size: 18,
          color: COLOR.muted,
        }),
      ],
    })
  );

  const classicHeading = (text) =>
    new Paragraph({
      spacing: { before: 200, after: 80 },
      border: { bottom: { color: ctx.accent, space: 2, style: BorderStyle.SINGLE, size: 8 } },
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
        spacing: { after: 120 },
        alignment: AlignmentType.JUSTIFIED,
        children: [
          new TextRun({
            text: data.description,
            italics: true,
            size: 20,
            color: COLOR.muted,
            font: 'Cambria',
          }),
        ],
      })
    );
  }

  if (data.experiences?.length) {
    children.push(classicHeading(ctx.labels.sectionExperience));
    data.experiences.forEach((exp) => {
      children.push(
        new Paragraph({
          spacing: { before: 140, after: 20 },
          children: [
            new TextRun({ text: exp.company || '', bold: true, size: 22, color: COLOR.text, font: 'Cambria' }),
            exp.title && new TextRun({ text: ' — ', size: 22, color: COLOR.muted }),
            exp.title && new TextRun({ text: exp.title, size: 22, color: ctx.accent, font: 'Cambria' }),
          ].filter(Boolean),
        })
      );
      if (exp.period) {
        children.push(
          new Paragraph({
            spacing: { after: 60 },
            children: [
              new TextRun({ text: exp.period.toUpperCase(), size: 16, color: COLOR.muted, bold: true }),
            ],
          })
        );
      }
      if (exp.bullets?.filter(Boolean).length) {
        children.push(
          new Paragraph({
            spacing: { after: 80 },
            alignment: AlignmentType.JUSTIFIED,
            children: [
              new TextRun({
                text: exp.bullets.filter(Boolean).join(' '),
                size: 20,
                color: COLOR.muted,
              }),
            ],
          })
        );
      }
      if (exp.result) {
        children.push(
          new Paragraph({
            spacing: { after: 80 },
            children: [
              new TextRun({ text: exp.result, bold: true, size: 20, color: COLOR.text }),
            ],
          })
        );
      }
    });
  }

  if (data.educations?.length) {
    children.push(classicHeading(ctx.labels.sectionEducation));
    data.educations.forEach((edu) => {
      eduBlock(ctx, edu).forEach((p) => children.push(p));
    });
  }

  const simpleList = (title, items) => {
    if (!items?.length) return;
    children.push(classicHeading(title));
    items.filter(Boolean).forEach((item) =>
      children.push(
        new Paragraph({
          indent: { left: 200, hanging: 200 },
          spacing: { after: 40 },
          children: [
            new TextRun({ text: '• ', color: ctx.accent, bold: true, size: 20 }),
            new TextRun({ text: item, size: 20, color: COLOR.muted }),
          ],
        })
      )
    );
  };

  simpleList(ctx.labels.sectionSkills, data.tools);
  simpleList(ctx.labels.sectionSoftSkills, data.softSkills);
  simpleList(ctx.labels.sectionAwards, data.certifications);

  if (data.languages?.length) {
    children.push(classicHeading(ctx.labels.sectionLanguages));
    children.push(
      new Paragraph({
        spacing: { after: 100 },
        children: [
          new TextRun({
            text: data.languages.map((l) => `${l.name} (${l.level})`).join(', '),
            size: 20,
            color: COLOR.muted,
          }),
        ],
      })
    );
  }

  return children;
}