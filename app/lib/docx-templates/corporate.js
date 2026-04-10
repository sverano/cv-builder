/**
 * Corporate template — colored banner header with name,
 * contact row below, two-column body with technical + personal skills.
 */
import {
  sectionHeading,
  paragraph,
  accentBullet,
  jobBlock,
  eduBlock,
  twoColumnTable,
  COLOR,
} from './shared';

export function buildCorporate(ctx, data) {
  const { Paragraph, TextRun, BorderStyle, Table, TableRow, TableCell, WidthType, ShadingType, AlignmentType } =
    ctx.docx;
  const children = [];

  // Banner — simulated with a full-width shaded cell
  const bannerRow = new TableRow({
    children: [
      new TableCell({
        width: { size: 100, type: WidthType.PERCENTAGE },
        shading: { type: ShadingType.CLEAR, color: 'auto', fill: ctx.accent },
        margins: { top: 300, bottom: 300, left: 320, right: 320 },
        children: [
          new Paragraph({
            children: [
              new TextRun({
                text: `${data.firstName || ''} ${data.lastName || ''}`.trim().toUpperCase(),
                bold: true,
                size: 48,
                color: 'FFFFFF',
              }),
            ],
          }),
          data.title &&
            new Paragraph({
              spacing: { before: 60 },
              children: [
                new TextRun({ text: data.title, size: 22, color: 'FFFFFF' }),
              ],
            }),
        ].filter(Boolean),
      }),
    ],
  });

  children.push(
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      borders: {
        top: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
        bottom: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
        left: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
        right: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
      },
      rows: [bannerRow],
    })
  );

  // Contact row in a light strip
  const contactRow = new TableRow({
    children: [
      new TableCell({
        width: { size: 100, type: WidthType.PERCENTAGE },
        shading: { type: ShadingType.CLEAR, color: 'auto', fill: 'F3F4F6' },
        margins: { top: 160, bottom: 160, left: 320, right: 320 },
        children: [
          new Paragraph({
            children: [
              new TextRun({
                text: [
                  data.phone && `${ctx.labels.phone || 'Tel'}: ${data.phone}`,
                  data.email && `${ctx.labels.email || 'Email'}: ${data.email}`,
                  data.location && `${ctx.labels.location || 'Location'}: ${data.location}`,
                  data.website && `Web: ${data.website}`,
                ]
                  .filter(Boolean)
                  .join('     '),
                size: 18,
                color: COLOR.text,
              }),
            ],
          }),
        ],
      }),
    ],
  });

  children.push(
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      borders: {
        top: { style: BorderStyle.SINGLE, size: 12, color: ctx.accent },
        bottom: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
        left: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
        right: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
      },
      rows: [contactRow],
    })
  );

  // Empty spacer
  children.push(new Paragraph({ spacing: { before: 200 }, children: [new TextRun({ text: '', size: 2 })] }));

  const corpHeading = (text) =>
    new Paragraph({
      spacing: { before: 200, after: 100 },
      border: { bottom: { color: ctx.accent, space: 4, style: BorderStyle.SINGLE, size: 12 } },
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
    children.push(corpHeading(ctx.labels.sectionSummary));
    children.push(paragraph(ctx, data.description, { justify: true }));
  }

  if (data.experiences?.length) {
    children.push(corpHeading(ctx.labels.sectionExperience));
    data.experiences.forEach((exp) => jobBlock(ctx, exp).forEach((p) => children.push(p)));
  }

  // Two columns for Education + Languages
  const eduCol = [];
  const langCol = [];
  if (data.educations?.length) {
    eduCol.push(corpHeading(ctx.labels.sectionEducation));
    data.educations.forEach((edu) => eduBlock(ctx, edu).forEach((p) => eduCol.push(p)));
  }
  if (data.languages?.length) {
    langCol.push(corpHeading(ctx.labels.sectionLanguages));
    data.languages.forEach((l) => {
      if (!l.name && !l.level) return;
      langCol.push(
        new Paragraph({
          spacing: { after: 60 },
          children: [
            new TextRun({ text: `${l.name}  `, size: 20, color: COLOR.text }),
            new TextRun({ text: `— ${l.level || ''}`, size: 20, color: ctx.accent, bold: true }),
          ],
        })
      );
    });
  }
  if (eduCol.length || langCol.length) {
    children.push(twoColumnTable(ctx, eduCol, langCol, [50, 50]));
  }

  // Skills row
  const techCol = [];
  const softCol = [];
  if (data.tools?.length) {
    techCol.push(corpHeading(ctx.labels.sectionTechSkills));
    data.tools.filter(Boolean).forEach((t) => techCol.push(accentBullet(ctx, t)));
  }
  if (data.softSkills?.length) {
    softCol.push(corpHeading(ctx.labels.sectionSoftSkills));
    data.softSkills.filter(Boolean).forEach((s) => softCol.push(accentBullet(ctx, s)));
  }
  if (techCol.length || softCol.length) {
    children.push(twoColumnTable(ctx, techCol, softCol, [50, 50]));
  }

  if (data.certifications?.length) {
    children.push(corpHeading(ctx.labels.sectionCertifications));
    data.certifications.filter(Boolean).forEach((c) => children.push(accentBullet(ctx, c)));
  }

  if (data.interests?.length) {
    children.push(corpHeading(ctx.labels.sectionHobbies));
    data.interests.forEach((int) => {
      if (!int.title && !int.text) return;
      children.push(
        new Paragraph({
          spacing: { after: 80 },
          children: [
            new TextRun({ text: `${int.title} `, bold: true, size: 20, color: ctx.accent }),
            new TextRun({ text: int.text || '', size: 20, color: COLOR.muted }),
          ],
        })
      );
    });
  }

  return children;
}