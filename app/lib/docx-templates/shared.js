/**
 * Shared DOCX builders used by every template-specific exporter.
 *
 * All the builders here take `ctx` — an object carrying the docx module,
 * the accent color and the label dictionary — and return Paragraph/Table
 * instances. We keep them pure so template files stay focused on layout.
 */

export const COLOR = {
  text: '1A1A1A',
  muted: '555555',
  light: '888888',
  white: 'FFFFFF',
};

export function normalizeAccent(accentColor) {
  return (accentColor || '#E8C170')
    .replace('#', '')
    .toUpperCase()
    .padEnd(6, '0')
    .slice(0, 6);
}

export function empty(ctx) {
  const { Paragraph, TextRun } = ctx.docx;
  return new Paragraph({ children: [new TextRun({ text: '', size: 2 })] });
}

/** Large centered/left name heading. */
export function nameHeading(ctx, firstName, lastName, opts = {}) {
  const { Paragraph, TextRun, AlignmentType } = ctx.docx;
  return new Paragraph({
    alignment: opts.center ? AlignmentType.CENTER : AlignmentType.LEFT,
    spacing: { after: opts.after ?? 80 },
    children: [
      new TextRun({
        text: `${firstName || ''} ${lastName || ''}`.trim(),
        bold: true,
        size: opts.size ?? 56,
        color: opts.color ?? COLOR.text,
      }),
    ],
  });
}

/** Job title under the name. */
export function jobTitleLine(ctx, title, opts = {}) {
  const { Paragraph, TextRun, AlignmentType, BorderStyle } = ctx.docx;
  return new Paragraph({
    alignment: opts.center ? AlignmentType.CENTER : AlignmentType.LEFT,
    spacing: { after: opts.after ?? 160 },
    border: opts.topBorder
      ? { top: { color: ctx.accent, space: 4, style: BorderStyle.SINGLE, size: 6 } }
      : undefined,
    children: [
      new TextRun({
        text: title || '',
        size: opts.size ?? 26,
        color: opts.color ?? COLOR.muted,
        italics: opts.italics ?? true,
      }),
    ],
  });
}

/** Inline contact bar with bullet separators, optionally bordered. */
export function contactLine(ctx, data, opts = {}) {
  const { Paragraph, TextRun, AlignmentType, BorderStyle } = ctx.docx;
  const bits = [data.phone, data.email, data.location, data.website].filter(Boolean);
  if (!bits.length) return null;

  const runs = [];
  bits.forEach((bit, i) => {
    if (i > 0) {
      runs.push(new TextRun({ text: '   •   ', color: ctx.accent, bold: true, size: 20 }));
    }
    runs.push(new TextRun({ text: bit, size: 20, color: COLOR.text }));
  });

  return new Paragraph({
    alignment: opts.center ? AlignmentType.CENTER : AlignmentType.LEFT,
    spacing: { before: 80, after: 120 },
    border: opts.bordered
      ? {
          top: { color: ctx.accent, space: 4, style: BorderStyle.SINGLE, size: 8 },
          bottom: { color: ctx.accent, space: 4, style: BorderStyle.SINGLE, size: 8 },
        }
      : undefined,
    children: runs,
  });
}

/** Optional personal info line (birth date, nationality, etc.). */
export function personalInfoLine(ctx, data) {
  const { Paragraph, TextRun } = ctx.docx;
  const bits = [];
  if (data.birthDate) bits.push(data.birthDate);
  if (data.nationality) bits.push(data.nationality);
  if (data.maritalStatus) bits.push(data.maritalStatus);
  if (data.drivingLicense) bits.push(data.drivingLicense);
  if (!bits.length) return null;

  return new Paragraph({
    spacing: { before: 80, after: 160 },
    children: [
      new TextRun({
        text: bits.join('  •  '),
        size: 18,
        color: COLOR.light,
        italics: true,
      }),
    ],
  });
}

/** Primary section heading — big bold + bottom border. */
export function sectionHeading(ctx, text, opts = {}) {
  const { Paragraph, TextRun, BorderStyle } = ctx.docx;
  return new Paragraph({
    spacing: { before: opts.before ?? 240, after: opts.after ?? 120 },
    border: {
      bottom: {
        color: opts.borderColor ?? COLOR.text,
        space: 2,
        style: BorderStyle.SINGLE,
        size: 8,
      },
    },
    children: [
      new TextRun({
        text: (text || '').toUpperCase(),
        bold: true,
        size: opts.size ?? 22,
        color: opts.color ?? COLOR.text,
      }),
      opts.plus !== false &&
        new TextRun({ text: '   +', bold: true, size: 24, color: ctx.accent }),
    ].filter(Boolean),
  });
}

/** Smaller heading used in sidebar columns. */
export function sidebarHeading(ctx, text) {
  const { Paragraph, TextRun, BorderStyle } = ctx.docx;
  return new Paragraph({
    spacing: { before: 140, after: 80 },
    border: {
      bottom: { color: ctx.accent, space: 2, style: BorderStyle.SINGLE, size: 6 },
    },
    children: [
      new TextRun({
        text: (text || '').toUpperCase(),
        bold: true,
        size: 20,
        color: COLOR.text,
      }),
    ],
  });
}

/** Simple text paragraph, optionally justified. */
export function paragraph(ctx, text, opts = {}) {
  const { Paragraph, TextRun, AlignmentType } = ctx.docx;
  return new Paragraph({
    spacing: { after: opts.after ?? 80 },
    alignment: opts.justify
      ? AlignmentType.JUSTIFIED
      : opts.center
      ? AlignmentType.CENTER
      : AlignmentType.LEFT,
    children: [
      new TextRun({
        text: text || '',
        size: opts.size ?? 20,
        color: opts.color ?? COLOR.text,
        italics: opts.italics,
        bold: opts.bold,
      }),
    ],
  });
}

/** Accent bullet (•) for lists. */
export function accentBullet(ctx, text, size = 20) {
  const { Paragraph, TextRun } = ctx.docx;
  return new Paragraph({
    indent: { left: 180, hanging: 180 },
    spacing: { after: 60 },
    children: [
      new TextRun({ text: '•  ', color: ctx.accent, bold: true, size }),
      new TextRun({ text: text || '', size, color: COLOR.text }),
    ],
  });
}

/** Build the paragraphs for one experience entry. */
export function jobBlock(ctx, exp, opts = {}) {
  const { Paragraph, TextRun } = ctx.docx;
  const blocks = [];

  blocks.push(
    new Paragraph({
      spacing: { before: 160, after: 40 },
      children: [
        new TextRun({
          text: (exp.title || '').toUpperCase(),
          bold: true,
          size: opts.titleSize ?? 22,
          color: COLOR.text,
        }),
      ],
    })
  );

  if (exp.company || exp.period) {
    blocks.push(
      new Paragraph({
        spacing: { after: 100 },
        children: [
          new TextRun({
            text: `${exp.company || ''}${exp.period ? ' | ' + exp.period : ''}`,
            size: 18,
            color: COLOR.muted,
            italics: true,
          }),
        ],
      })
    );
  }

  (exp.bullets || []).filter(Boolean).forEach((b) => blocks.push(accentBullet(ctx, b)));

  if (exp.result) {
    blocks.push(
      new Paragraph({
        spacing: { before: 80, after: 80 },
        children: [
          new TextRun({
            text: `${ctx.labels.keyResult || 'Result'}: `,
            bold: true,
            size: 18,
            color: ctx.accent,
          }),
          new TextRun({ text: exp.result, size: 18, color: COLOR.text, bold: true }),
        ],
      })
    );
  }

  return blocks;
}

/** Build the paragraphs for one education entry. */
export function eduBlock(ctx, edu) {
  const { Paragraph, TextRun } = ctx.docx;
  const blocks = [
    new Paragraph({
      spacing: { before: 100, after: 20 },
      children: [
        new TextRun({ text: edu.degree || '', bold: true, size: 20, color: COLOR.text }),
      ],
    }),
    new Paragraph({
      spacing: { after: edu.description ? 40 : 100 },
      children: [
        new TextRun({ text: edu.school || '', size: 18, color: COLOR.muted, italics: true }),
      ],
    }),
  ];
  if (edu.description) {
    blocks.push(
      new Paragraph({
        spacing: { after: 100 },
        children: [
          new TextRun({ text: edu.description, size: 18, color: COLOR.text }),
        ],
      })
    );
  }
  return blocks;
}

/** Build the paragraphs for one interest entry. */
export function interestBlock(ctx, int) {
  const { Paragraph, TextRun } = ctx.docx;
  return [
    new Paragraph({
      spacing: { before: 80, after: 20 },
      children: [
        new TextRun({ text: `${int.title || ''} :`, bold: true, size: 18, color: COLOR.text }),
      ],
    }),
    new Paragraph({
      spacing: { after: 60 },
      children: [new TextRun({ text: int.text || '', size: 18, color: COLOR.muted })],
    }),
  ];
}

/** Table borders helper — fully transparent so the layout feels native. */
export function noBorders(ctx) {
  const { BorderStyle } = ctx.docx;
  return {
    top: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
    bottom: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
    left: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
    right: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
    insideHorizontal: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
    insideVertical: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
  };
}

/** Two-column layout table — left = main content, right = sidebar. */
export function twoColumnTable(ctx, leftChildren, rightChildren, split = [64, 36]) {
  const { Table, TableRow, TableCell, WidthType } = ctx.docx;
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: noBorders(ctx),
    rows: [
      new TableRow({
        children: [
          new TableCell({
            width: { size: split[0], type: WidthType.PERCENTAGE },
            margins: { top: 100, bottom: 100, left: 0, right: 240 },
            children: leftChildren.length ? leftChildren : [empty(ctx)],
          }),
          new TableCell({
            width: { size: split[1], type: WidthType.PERCENTAGE },
            margins: { top: 100, bottom: 100, left: 240, right: 0 },
            children: rightChildren.length ? rightChildren : [empty(ctx)],
          }),
        ],
      }),
    ],
  });
}

/** Sidebar with dark background — used by the Modern template. */
export function darkSidebarTable(ctx, leftChildren, rightChildren, bgHex = '1E293B') {
  const { Table, TableRow, TableCell, WidthType, ShadingType } = ctx.docx;
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: noBorders(ctx),
    rows: [
      new TableRow({
        children: [
          new TableCell({
            width: { size: 35, type: WidthType.PERCENTAGE },
            margins: { top: 300, bottom: 300, left: 280, right: 280 },
            shading: { type: ShadingType.CLEAR, color: 'auto', fill: bgHex },
            children: leftChildren.length ? leftChildren : [empty(ctx)],
          }),
          new TableCell({
            width: { size: 65, type: WidthType.PERCENTAGE },
            margins: { top: 300, bottom: 300, left: 360, right: 200 },
            children: rightChildren.length ? rightChildren : [empty(ctx)],
          }),
        ],
      }),
    ],
  });
}