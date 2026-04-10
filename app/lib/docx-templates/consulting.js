/**
 * Consulting template (McKinsey/BCG style).
 * Numbered sections, thin elegant typography, impact boxes.
 */
import { paragraph, eduBlock, COLOR } from './shared';

export function buildConsulting(ctx, data) {
  const { Paragraph, TextRun, AlignmentType, BorderStyle } = ctx.docx;
  const children = [];

  // Header — name + accent line + title + contact on right
  children.push(
    new Paragraph({
      spacing: { after: 40 },
      children: [
        new TextRun({
          text: `${data.firstName || ''} ${data.lastName || ''}`.trim().toUpperCase(),
          size: 52,
          color: COLOR.text,
        }),
      ],
    })
  );
  children.push(
    new Paragraph({
      spacing: { after: 80 },
      border: { bottom: { color: ctx.accent, space: 4, style: BorderStyle.SINGLE, size: 18 } },
      children: [
        new TextRun({
          text: (data.title || '').toUpperCase(),
          size: 20,
          color: COLOR.muted,
          bold: true,
        }),
      ],
    })
  );
  children.push(
    new Paragraph({
      spacing: { after: 180 },
      alignment: AlignmentType.RIGHT,
      children: [
        new TextRun({
          text: [data.phone, data.email, data.location, data.website].filter(Boolean).join('  |  '),
          size: 18,
          color: COLOR.muted,
        }),
      ],
    })
  );

  const numberedHeading = (num, text) =>
    new Paragraph({
      spacing: { before: 220, after: 120 },
      children: [
        new TextRun({ text: `${num} / `, bold: true, size: 22, color: ctx.accent }),
        new TextRun({
          text: (text || '').toUpperCase(),
          bold: true,
          size: 22,
          color: ctx.accent,
        }),
      ],
    });

  let num = 0;
  const nextNum = () => String(++num).padStart(2, '0');

  if (data.description) {
    children.push(numberedHeading(nextNum(), ctx.labels.sectionProfile));
    children.push(
      new Paragraph({
        spacing: { after: 120 },
        border: { left: { color: ctx.accent, space: 6, style: BorderStyle.SINGLE, size: 12 } },
        indent: { left: 200 },
        alignment: AlignmentType.JUSTIFIED,
        children: [new TextRun({ text: data.description, size: 20, color: COLOR.muted })],
      })
    );
  }

  if (data.experiences?.length) {
    children.push(numberedHeading(nextNum(), ctx.labels.sectionExperience));
    data.experiences.forEach((exp, idx) => {
      children.push(
        new Paragraph({
          spacing: { before: 160, after: 20 },
          children: [
            new TextRun({
              text: `0${idx + 1}   `,
              size: 22,
              color: ctx.accent,
            }),
            new TextRun({ text: exp.title || '', bold: true, size: 22, color: COLOR.text }),
          ],
        })
      );
      children.push(
        new Paragraph({
          spacing: { after: 80 },
          children: [
            new TextRun({ text: exp.company || '', size: 20, color: ctx.accent, italics: true }),
            new TextRun({
              text: exp.period ? `    ${exp.period.toUpperCase()}` : '',
              size: 16,
              color: COLOR.light,
            }),
          ],
        })
      );
      (exp.bullets || []).filter(Boolean).forEach((b) =>
        children.push(
          new Paragraph({
            indent: { left: 200, hanging: 200 },
            spacing: { after: 60 },
            children: [
              new TextRun({ text: '—  ', color: ctx.accent, bold: true, size: 20 }),
              new TextRun({ text: b, size: 20, color: COLOR.muted }),
            ],
          })
        )
      );
      if (exp.result) {
        children.push(
          new Paragraph({
            spacing: { before: 80, after: 100 },
            border: { left: { color: ctx.accent, space: 8, style: BorderStyle.SINGLE, size: 18 } },
            indent: { left: 220 },
            children: [
              new TextRun({ text: `${ctx.labels.keyResult || 'Key Result'}  |  `, bold: true, size: 16, color: ctx.accent }),
              new TextRun({ text: exp.result, size: 20, color: COLOR.text, bold: true }),
            ],
          })
        );
      }
    });
  }

  if (data.educations?.length) {
    children.push(numberedHeading(nextNum(), ctx.labels.sectionEducation));
    data.educations.forEach((edu) => eduBlock(ctx, edu).forEach((p) => children.push(p)));
  }

  if (data.certifications?.length) {
    children.push(numberedHeading(nextNum(), ctx.labels.sectionCertifications));
    data.certifications.filter(Boolean).forEach((c) =>
      children.push(
        new Paragraph({
          spacing: { after: 60 },
          children: [new TextRun({ text: `— ${c}`, size: 20, color: COLOR.muted })],
        })
      )
    );
  }

  if (data.tools?.length) {
    children.push(numberedHeading(nextNum(), ctx.labels.sectionExpertise));
    data.tools.filter(Boolean).forEach((t) =>
      children.push(
        new Paragraph({
          spacing: { after: 60 },
          border: { bottom: { color: 'E7E5E4', space: 2, style: BorderStyle.DOTTED, size: 4 } },
          children: [new TextRun({ text: t, size: 20, color: COLOR.muted })],
        })
      )
    );
  }

  if (data.languages?.length) {
    children.push(numberedHeading(nextNum(), ctx.labels.sectionLanguages));
    data.languages.forEach((l) => {
      if (!l.name && !l.level) return;
      children.push(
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

  return children;
}