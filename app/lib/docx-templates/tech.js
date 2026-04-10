/**
 * Tech Pro — two columns, monospace feel, impact boxes.
 * Mirrors TechTemplate.jsx.
 */
import {
  sectionHeading,
  sidebarHeading,
  paragraph,
  accentBullet,
  eduBlock,
  twoColumnTable,
  COLOR,
} from './shared';

export function buildTech(ctx, data) {
  const { Paragraph, TextRun, BorderStyle, AlignmentType } = ctx.docx;
  const children = [];

  // Header: name + contact columns — rendered as plain paragraphs + inline table-like row
  children.push(
    new Paragraph({
      spacing: { after: 40 },
      children: [
        new TextRun({
          text: `${data.firstName || ''} ${data.lastName || ''}`.trim(),
          bold: true,
          size: 52,
          color: COLOR.text,
        }),
      ],
    })
  );
  if (data.title) {
    children.push(
      new Paragraph({
        spacing: { after: 80 },
        children: [
          new TextRun({ text: data.title, bold: true, size: 22, color: ctx.accent, font: 'Consolas' }),
        ],
      })
    );
  }
  children.push(
    new Paragraph({
      spacing: { after: 180 },
      border: { bottom: { color: ctx.accent, space: 4, style: BorderStyle.SINGLE, size: 12 } },
      children: [
        new TextRun({
          text: [data.email && `email: ${data.email}`, data.phone && `phone: ${data.phone}`, data.location && `location: ${data.location}`, data.website && `web: ${data.website}`]
            .filter(Boolean)
            .join('   |   '),
          size: 18,
          color: COLOR.muted,
          font: 'Consolas',
        }),
      ],
    })
  );

  const techHeading = (text, bracket) =>
    new Paragraph({
      spacing: { before: 180, after: 100 },
      children: [
        new TextRun({ text: bracket ? `${bracket[0]} ` : '', color: ctx.accent, bold: true, size: 24, font: 'Consolas' }),
        new TextRun({ text: text || '', bold: true, size: 24, color: COLOR.text, font: 'Consolas' }),
        new TextRun({ text: bracket ? ` ${bracket[1]}` : '', color: ctx.accent, bold: true, size: 24, font: 'Consolas' }),
      ],
    });

  // Left column (main)
  const left = [];
  if (data.description) {
    left.push(techHeading(ctx.labels.sectionAbout, ['{', '}']));
    left.push(paragraph(ctx, data.description, { justify: true }));
  }
  if (data.experiences?.length) {
    left.push(techHeading(ctx.labels.sectionExperienceShort, ['<', '/>']));
    data.experiences.forEach((exp) => {
      left.push(
        new Paragraph({
          spacing: { before: 140, after: 40 },
          children: [
            new TextRun({ text: exp.title || '', bold: true, size: 22, color: COLOR.text }),
          ],
        })
      );
      if (exp.company || exp.period) {
        left.push(
          new Paragraph({
            spacing: { after: 80 },
            children: [
              new TextRun({
                text: `@ ${exp.company || ''}${exp.period ? '    ' + exp.period : ''}`,
                size: 18,
                color: ctx.accent,
                italics: true,
                font: 'Consolas',
              }),
            ],
          })
        );
      }
      (exp.bullets || []).filter(Boolean).forEach((b) =>
        left.push(
          new Paragraph({
            indent: { left: 200, hanging: 200 },
            spacing: { after: 50 },
            children: [
              new TextRun({ text: '→  ', color: ctx.accent, bold: true, size: 20 }),
              new TextRun({ text: b, size: 18, color: COLOR.text }),
            ],
          })
        )
      );
      if (exp.result) {
        left.push(
          new Paragraph({
            spacing: { before: 60, after: 100 },
            border: { left: { color: ctx.accent, space: 6, style: BorderStyle.SINGLE, size: 12 } },
            indent: { left: 180 },
            children: [
              new TextRun({ text: `${ctx.labels.impact || 'IMPACT'}: `, bold: true, size: 16, color: ctx.accent, font: 'Consolas' }),
              new TextRun({ text: exp.result, size: 18, color: COLOR.text, bold: true }),
            ],
          })
        );
      }
    });
  }
  if (data.educations?.length) {
    left.push(techHeading(ctx.labels.sectionEducation, ['#', '']));
    data.educations.forEach((edu) => eduBlock(ctx, edu).forEach((p) => left.push(p)));
  }

  // Right column (sidebar)
  const right = [];
  if (data.tools?.length) {
    right.push(sidebarHeading(ctx, ctx.labels.sectionTools));
    data.tools.filter(Boolean).forEach((t) =>
      right.push(
        new Paragraph({
          spacing: { after: 50 },
          border: { left: { color: ctx.accent, space: 6, style: BorderStyle.SINGLE, size: 10 } },
          indent: { left: 140 },
          children: [new TextRun({ text: t, size: 16, color: COLOR.text, font: 'Consolas' })],
        })
      )
    );
  }
  if (data.softSkills?.length) {
    right.push(sidebarHeading(ctx, ctx.labels.sectionSoftSkills));
    data.softSkills.filter(Boolean).forEach((s) => right.push(accentBullet(ctx, s, 16)));
  }
  if (data.certifications?.length) {
    right.push(sidebarHeading(ctx, ctx.labels.sectionCertifications));
    data.certifications.filter(Boolean).forEach((c) =>
      right.push(
        new Paragraph({
          spacing: { after: 50 },
          children: [
            new TextRun({ text: '✓ ', color: ctx.accent, bold: true, size: 16 }),
            new TextRun({ text: c, size: 16, color: COLOR.text }),
          ],
        })
      )
    );
  }
  if (data.languages?.length) {
    right.push(sidebarHeading(ctx, ctx.labels.sectionLanguages));
    data.languages.forEach((l) => {
      if (!l.name && !l.level) return;
      right.push(
        new Paragraph({
          spacing: { after: 40 },
          children: [
            new TextRun({ text: l.name, bold: true, size: 16, color: COLOR.text }),
            new TextRun({ text: ` — ${l.level || ''}`, size: 16, color: ctx.accent, font: 'Consolas' }),
          ],
        })
      );
    });
  }

  children.push(twoColumnTable(ctx, left, right, [65, 35]));
  return children;
}