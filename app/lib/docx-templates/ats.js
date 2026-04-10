/**
 * ATS Optimized — single column, no colors, no graphics.
 * Mirrors the ATSTemplate.jsx preview: dense keyword text, plain bullets,
 * strict section names. This is what Applicant Tracking Systems can parse.
 */
import { nameHeading, paragraph, accentBullet, COLOR } from './shared';

export function buildATS(ctx, data) {
  const { Paragraph, TextRun, AlignmentType, BorderStyle } = ctx.docx;
  const children = [];

  // Name centered, simpler
  children.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 40 },
      children: [
        new TextRun({
          text: `${data.firstName || ''} ${data.lastName || ''}`.trim().toUpperCase(),
          bold: true,
          size: 44,
          color: COLOR.text,
        }),
      ],
    })
  );
  if (data.title) {
    children.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 80 },
        children: [new TextRun({ text: data.title, size: 22, bold: true, color: COLOR.text })],
      })
    );
  }
  children.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 160 },
      border: {
        bottom: { color: '000000', space: 4, style: BorderStyle.SINGLE, size: 8 },
      },
      children: [
        new TextRun({
          text: [data.phone, data.email, data.location, data.website].filter(Boolean).join(' | '),
          size: 20,
          color: COLOR.text,
        }),
      ],
    })
  );

  const atsHeading = (text) =>
    new Paragraph({
      spacing: { before: 240, after: 100 },
      border: { bottom: { color: '000000', space: 2, style: BorderStyle.SINGLE, size: 6 } },
      children: [
        new TextRun({ text: (text || '').toUpperCase(), bold: true, size: 22, color: COLOR.text }),
      ],
    });

  const atsBullet = (text) =>
    new Paragraph({
      indent: { left: 200, hanging: 200 },
      spacing: { after: 60 },
      children: [
        new TextRun({ text: '•  ', size: 20, color: COLOR.text, bold: true }),
        new TextRun({ text: text || '', size: 20, color: COLOR.text }),
      ],
    });

  if (data.description) {
    children.push(atsHeading(ctx.labels.sectionSummary));
    children.push(paragraph(ctx, data.description, { justify: true, color: COLOR.text }));
  }

  if (data.tools?.length || data.softSkills?.length) {
    children.push(atsHeading(ctx.labels.sectionSkills));
    children.push(
      paragraph(
        ctx,
        [...(data.tools || []), ...(data.softSkills || [])].filter(Boolean).join(' • '),
        { color: COLOR.text }
      )
    );
  }

  if (data.experiences?.length) {
    children.push(atsHeading(ctx.labels.sectionExperience));
    data.experiences.forEach((exp) => {
      children.push(
        new Paragraph({
          spacing: { before: 160, after: 20 },
          children: [
            new TextRun({ text: exp.title || '', bold: true, size: 22, color: COLOR.text }),
            new TextRun({
              text: `    ${exp.period || ''}`,
              size: 20,
              color: COLOR.text,
              bold: true,
            }),
          ],
        })
      );
      if (exp.company) {
        children.push(
          new Paragraph({
            spacing: { after: 80 },
            children: [
              new TextRun({ text: exp.company, italics: true, size: 20, color: COLOR.text }),
            ],
          })
        );
      }
      (exp.bullets || []).filter(Boolean).forEach((b) => children.push(atsBullet(b)));
      if (exp.result) {
        children.push(
          new Paragraph({
            spacing: { after: 80 },
            children: [
              new TextRun({
                text: `${ctx.labels.keyAchievement || 'Key Achievement'}: `,
                bold: true,
                size: 20,
                color: COLOR.text,
              }),
              new TextRun({ text: exp.result, size: 20, color: COLOR.text }),
            ],
          })
        );
      }
    });
  }

  if (data.educations?.length) {
    children.push(atsHeading(ctx.labels.sectionEducation));
    data.educations.forEach((edu) => {
      children.push(
        new Paragraph({
          spacing: { before: 100, after: 20 },
          children: [
            new TextRun({ text: edu.degree || '', bold: true, size: 22, color: COLOR.text }),
          ],
        })
      );
      children.push(
        new Paragraph({
          spacing: { after: edu.description ? 40 : 80 },
          children: [
            new TextRun({ text: edu.school || '', italics: true, size: 20, color: COLOR.text }),
          ],
        })
      );
      if (edu.description) {
        children.push(
          new Paragraph({
            spacing: { after: 80 },
            children: [
              new TextRun({ text: edu.description, size: 20, color: COLOR.text }),
            ],
          })
        );
      }
    });
  }

  if (data.certifications?.length) {
    children.push(atsHeading(ctx.labels.sectionCertifications));
    data.certifications.filter(Boolean).forEach((c) => children.push(atsBullet(c)));
  }

  if (data.languages?.length) {
    children.push(atsHeading(ctx.labels.sectionLanguages));
    children.push(
      paragraph(ctx, data.languages.map((l) => `${l.name} (${l.level})`).join(' • '), {
        color: COLOR.text,
      })
    );
  }

  if (data.interests?.length) {
    children.push(atsHeading(ctx.labels.sectionInterests));
    children.push(
      paragraph(ctx, data.interests.map((i) => i.title).join(' • '), { color: COLOR.text })
    );
  }

  return children;
}