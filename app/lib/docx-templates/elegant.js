/**
 * Elegant template — two columns with gold-accent contact bar.
 * Also used as the fallback for corporate / creative when no custom
 * variant is defined.
 */
import {
  nameHeading,
  jobTitleLine,
  contactLine,
  personalInfoLine,
  sectionHeading,
  sidebarHeading,
  paragraph,
  accentBullet,
  jobBlock,
  eduBlock,
  interestBlock,
  twoColumnTable,
} from './shared';

export function buildElegant(ctx, data) {
  const { Paragraph, TextRun } = ctx.docx;
  const children = [];

  children.push(nameHeading(ctx, data.firstName, data.lastName));
  if (data.title) children.push(jobTitleLine(ctx, data.title, { topBorder: true }));

  const contact = contactLine(ctx, data, { bordered: true });
  if (contact) children.push(contact);

  const personal = personalInfoLine(ctx, data);
  if (personal) children.push(personal);

  // Left column (main)
  const left = [];
  if (data.description) {
    left.push(sectionHeading(ctx, ctx.labels.sectionDescription));
    left.push(paragraph(ctx, data.description, { justify: true }));
  }
  if (data.experiences?.length) {
    left.push(sectionHeading(ctx, ctx.labels.sectionExperience));
    data.experiences.forEach((exp) => jobBlock(ctx, exp).forEach((p) => left.push(p)));
  }
  if (data.educations?.length) {
    left.push(sectionHeading(ctx, ctx.labels.sectionEducations));
    data.educations.forEach((edu) => eduBlock(ctx, edu).forEach((p) => left.push(p)));
  }

  // Right column (sidebar)
  const right = [];
  if (data.softSkills?.length) {
    right.push(sidebarHeading(ctx, ctx.labels.sectionSoftSkills));
    data.softSkills.filter(Boolean).forEach((s) => right.push(accentBullet(ctx, s, 18)));
  }
  if (data.tools?.length) {
    right.push(sidebarHeading(ctx, ctx.labels.sectionTools));
    data.tools.filter(Boolean).forEach((s) => right.push(accentBullet(ctx, s, 18)));
  }
  if (data.certifications?.length) {
    right.push(sidebarHeading(ctx, ctx.labels.sectionCertifications));
    data.certifications.filter(Boolean).forEach((c) => right.push(accentBullet(ctx, c, 18)));
  }
  if (data.languages?.length) {
    right.push(sidebarHeading(ctx, ctx.labels.sectionLanguages));
    data.languages.forEach((lang) => {
      if (!lang.name && !lang.level) return;
      right.push(
        new Paragraph({
          spacing: { after: 60 },
          children: [
            new TextRun({ text: `${lang.name} : `, size: 18, color: '1A1A1A' }),
            new TextRun({ text: lang.level || '', size: 18, color: ctx.accent, bold: true }),
          ],
        })
      );
    });
  }
  if (data.interests?.length) {
    right.push(sidebarHeading(ctx, ctx.labels.sectionInterests));
    data.interests.forEach((int) => interestBlock(ctx, int).forEach((p) => right.push(p)));
  }

  children.push(twoColumnTable(ctx, left, right, [64, 36]));
  return children;
}