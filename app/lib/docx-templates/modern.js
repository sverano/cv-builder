/**
 * Modern template — dark sidebar on the left, main content on the right.
 * Mirrors the ModernTemplate.jsx preview.
 */
import {
  nameHeading,
  jobTitleLine,
  sectionHeading,
  sidebarHeading,
  paragraph,
  accentBullet,
  jobBlock,
  eduBlock,
  interestBlock,
  darkSidebarTable,
  COLOR,
} from './shared';

export function buildModern(ctx, data) {
  const { Paragraph, TextRun, AlignmentType } = ctx.docx;

  // --- Left cell (dark sidebar) ---
  const sidebar = [];

  // Contact block
  sidebar.push(
    new Paragraph({
      spacing: { before: 80, after: 80 },
      children: [
        new TextRun({
          text: (ctx.labels.contact || 'CONTACT').toUpperCase(),
          bold: true,
          size: 20,
          color: ctx.accent,
        }),
      ],
    })
  );
  [data.phone, data.email, data.location, data.website].filter(Boolean).forEach((bit) => {
    sidebar.push(
      new Paragraph({
        spacing: { after: 40 },
        children: [new TextRun({ text: bit, size: 16, color: 'CBD5E1' })],
      })
    );
  });

  const sidebarDarkHeading = (text) =>
    new Paragraph({
      spacing: { before: 200, after: 80 },
      children: [
        new TextRun({
          text: (text || '').toUpperCase(),
          bold: true,
          size: 20,
          color: ctx.accent,
        }),
      ],
    });

  const sidebarDarkBullet = (text) =>
    new Paragraph({
      indent: { left: 180, hanging: 180 },
      spacing: { after: 40 },
      children: [
        new TextRun({ text: '•  ', color: ctx.accent, bold: true, size: 16 }),
        new TextRun({ text: text || '', size: 16, color: 'CBD5E1' }),
      ],
    });

  if (data.softSkills?.length) {
    sidebar.push(sidebarDarkHeading(ctx.labels.sectionSoftSkills));
    data.softSkills.filter(Boolean).forEach((s) => sidebar.push(sidebarDarkBullet(s)));
  }
  if (data.tools?.length) {
    sidebar.push(sidebarDarkHeading(ctx.labels.sectionSkills));
    data.tools.filter(Boolean).forEach((s) => sidebar.push(sidebarDarkBullet(s)));
  }
  if (data.languages?.length) {
    sidebar.push(sidebarDarkHeading(ctx.labels.sectionLanguages));
    data.languages.forEach((lang) => {
      if (!lang.name && !lang.level) return;
      sidebar.push(
        new Paragraph({
          spacing: { after: 40 },
          children: [
            new TextRun({ text: `${lang.name} `, bold: true, size: 16, color: 'FFFFFF' }),
            new TextRun({ text: `— ${lang.level || ''}`, size: 16, color: 'CBD5E1' }),
          ],
        })
      );
    });
  }
  if (data.certifications?.length) {
    sidebar.push(sidebarDarkHeading(ctx.labels.sectionCertifications));
    data.certifications.filter(Boolean).forEach((c) => sidebar.push(sidebarDarkBullet(c)));
  }

  // --- Right cell (main content) ---
  const main = [];
  main.push(nameHeading(ctx, data.firstName, data.lastName, { size: 52 }));
  if (data.title) {
    main.push(
      new Paragraph({
        spacing: { after: 200 },
        children: [
          new TextRun({
            text: (data.title || '').toUpperCase(),
            bold: true,
            size: 22,
            color: ctx.accent,
          }),
        ],
      })
    );
  }

  const mainHeading = (text) => sectionHeading(ctx, text, { plus: false, borderColor: ctx.accent });

  if (data.description) {
    main.push(mainHeading(ctx.labels.sectionProfile));
    main.push(paragraph(ctx, data.description, { justify: true }));
  }

  if (data.experiences?.length) {
    main.push(mainHeading(ctx.labels.sectionExperienceShort));
    data.experiences.forEach((exp) => jobBlock(ctx, exp).forEach((p) => main.push(p)));
  }

  if (data.educations?.length) {
    main.push(mainHeading(ctx.labels.sectionEducations));
    data.educations.forEach((edu) => eduBlock(ctx, edu).forEach((p) => main.push(p)));
  }

  if (data.interests?.length) {
    main.push(mainHeading(ctx.labels.sectionInterests));
    data.interests.forEach((int) => interestBlock(ctx, int).forEach((p) => main.push(p)));
  }

  return [darkSidebarTable(ctx, sidebar, main, '1E293B')];
}