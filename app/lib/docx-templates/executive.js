/**
 * Executive — single column, centered name, Core Competencies grid,
 * "Executive Summary" headline. Serif-styled (Garamond if available).
 */
import { paragraph, jobBlock, eduBlock, COLOR } from './shared';

export function buildExecutive(ctx, data) {
  const { Paragraph, TextRun, AlignmentType, BorderStyle, Table, TableRow, TableCell, WidthType } =
    ctx.docx;
  const children = [];

  // Centered name with double-bottom border effect via two paragraphs
  children.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 40 },
      children: [
        new TextRun({
          text: `${data.firstName || ''} ${data.lastName || ''}`.trim().toUpperCase(),
          bold: true,
          size: 48,
          color: ctx.accent,
          font: 'Garamond',
        }),
      ],
    })
  );
  if (data.title) {
    children.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 80 },
        children: [
          new TextRun({
            text: data.title,
            italics: true,
            size: 24,
            color: COLOR.muted,
            font: 'Garamond',
          }),
        ],
      })
    );
  }
  children.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 200 },
      border: {
        top: { color: ctx.accent, space: 2, style: BorderStyle.DOUBLE, size: 8 },
        bottom: { color: ctx.accent, space: 2, style: BorderStyle.DOUBLE, size: 8 },
      },
      children: [
        new TextRun({
          text: [data.phone, data.email, data.location, data.website].filter(Boolean).join('  •  '),
          size: 20,
          color: COLOR.muted,
        }),
      ],
    })
  );

  const execHeading = (text) =>
    new Paragraph({
      spacing: { before: 200, after: 100 },
      border: { bottom: { color: ctx.accent, space: 2, style: BorderStyle.SINGLE, size: 8 } },
      children: [
        new TextRun({
          text: (text || '').toUpperCase(),
          bold: true,
          size: 22,
          color: ctx.accent,
        }),
      ],
    });

  if (data.description) {
    children.push(execHeading(ctx.labels.sectionExecutive));
    children.push(
      paragraph(ctx, data.description, {
        justify: true,
        italics: true,
        color: COLOR.muted,
      })
    );
  }

  // Core competencies as a 3-column table
  const allComp = [...(data.tools || []), ...(data.softSkills || [])].filter(Boolean);
  if (allComp.length) {
    children.push(execHeading(ctx.labels.sectionCoreCompetencies));
    const rowsCount = Math.ceil(allComp.length / 3);
    const rows = [];
    for (let r = 0; r < rowsCount; r++) {
      const cells = [];
      for (let col = 0; col < 3; col++) {
        const item = allComp[r * 3 + col];
        cells.push(
          new TableCell({
            width: { size: 33, type: WidthType.PERCENTAGE },
            margins: { top: 40, bottom: 40, left: 0, right: 100 },
            children: [
              new Paragraph({
                children: item
                  ? [
                      new TextRun({ text: '▪ ', color: ctx.accent, bold: true, size: 18 }),
                      new TextRun({ text: item, size: 18, color: COLOR.text }),
                    ]
                  : [new TextRun({ text: '', size: 2 })],
              }),
            ],
            borders: {
              top: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
              bottom: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
              left: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
              right: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
            },
          })
        );
      }
      rows.push(new TableRow({ children: cells }));
    }
    children.push(
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        borders: {
          top: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
          bottom: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
          left: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
          right: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
          insideHorizontal: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
          insideVertical: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
        },
        rows,
      })
    );
  }

  if (data.experiences?.length) {
    children.push(execHeading(ctx.labels.sectionExperience));
    data.experiences.forEach((exp) => jobBlock(ctx, exp).forEach((p) => children.push(p)));
  }

  if (data.educations?.length) {
    children.push(execHeading(ctx.labels.sectionEducation));
    data.educations.forEach((edu) => eduBlock(ctx, edu).forEach((p) => children.push(p)));
  }

  if (data.certifications?.length) {
    children.push(execHeading(ctx.labels.sectionCertifications));
    data.certifications.filter(Boolean).forEach((c) =>
      children.push(
        new Paragraph({
          spacing: { after: 60 },
          children: [
            new TextRun({ text: '◆  ', color: ctx.accent, bold: true, size: 18 }),
            new TextRun({ text: c, size: 20, color: COLOR.text }),
          ],
        })
      )
    );
  }

  if (data.languages?.length) {
    children.push(execHeading(ctx.labels.sectionLanguages));
    children.push(
      new Paragraph({
        spacing: { after: 60 },
        children: data.languages.flatMap((l, i) => {
          const runs = [
            new TextRun({ text: `${l.name}: `, bold: true, color: ctx.accent, size: 20 }),
            new TextRun({ text: l.level || '', size: 20, color: COLOR.text }),
          ];
          if (i < data.languages.length - 1) {
            runs.push(new TextRun({ text: '   •   ', color: ctx.accent, bold: true, size: 20 }));
          }
          return runs;
        }),
      })
    );
  }

  return children;
}