/**
 * Automation Engineer Resume builder — faithful to the Google Docs
 * "Automation Engineer Resume Sample.docx".
 *
 * The source file uses a 2x2 table:
 *   <w:gridCol w:w="7170"/>  (left column ~68%)
 *   <w:gridCol w:w="3300"/>  (right column ~32%)
 *
 *   Row 0:  [ Name + Job title ]     [ Contact lines ]
 *   Row 1:  [ Experience / Edu /      [ Skills / Awards /
 *             Projects ]                Languages ]
 *
 * We reproduce the same structure using one docx.Table with 2 rows and
 * 2 cells per row. Styles (fonts, sizes, colors) are extracted from the
 * source docx stylesheet:
 *   Title     — Arial 36pt bold black
 *   Subtitle  — Open Sans 13pt #2079c7
 *   Heading1  — Open Sans 14pt bold #2079c7 + bottom border
 *   Heading2  — Arial 12pt bold black
 *   Heading3  — Open Sans 8pt #666666
 *   Body      — Open Sans 11pt black
 *
 * This template ignores the user's accent color: its identity is the
 * Google Docs blue #2079c7.
 */

export function buildAutomation(ctx, data) {
  const {
    Paragraph,
    TextRun,
    BorderStyle,
    Table,
    TableRow,
    TableCell,
    WidthType,
  } = ctx.docx;

  const BLUE = '2079C7';
  const BLACK = '000000';
  const GREY = '666666';

  // ---------- primitives ----------

  const title = (text) =>
    new Paragraph({
      spacing: { after: 40 },
      children: [
        new TextRun({
          text: text || '',
          size: 72, // 36pt
          bold: true,
          color: BLACK,
          font: 'Arial',
        }),
      ],
    });

  const subtitle = (text) =>
    new Paragraph({
      spacing: { after: 0 },
      children: [
        new TextRun({
          text: text || '',
          size: 26, // 13pt
          color: BLUE,
          font: 'Open Sans',
        }),
      ],
    });

  const contactLine = (text) =>
    new Paragraph({
      spacing: { after: 40 },
      children: [
        new TextRun({
          text: text || '',
          size: 22, // 11pt
          color: BLACK,
          font: 'Open Sans',
        }),
      ],
    });

  const heading1 = (text) =>
    new Paragraph({
      spacing: { before: 180, after: 120 },
      border: {
        bottom: { color: BLUE, space: 4, style: BorderStyle.SINGLE, size: 8 },
      },
      children: [
        new TextRun({
          text: (text || '').toUpperCase(),
          bold: true,
          size: 28, // 14pt
          color: BLUE,
          font: 'Open Sans',
        }),
      ],
    });

  const heading2 = (company, role) => {
    const runs = [
      new TextRun({
        text: company || '',
        bold: true,
        size: 24, // 12pt
        color: BLACK,
        font: 'Arial',
      }),
    ];
    if (role) {
      runs.push(
        new TextRun({ text: ' — ', size: 24, color: BLACK, font: 'Arial' }),
        new TextRun({ text: role, size: 24, color: BLACK, font: 'Arial' })
      );
    }
    return new Paragraph({
      spacing: { before: 120, after: 20 },
      children: runs,
    });
  };

  const heading3 = (text) =>
    new Paragraph({
      spacing: { after: 60 },
      children: [
        new TextRun({
          text: (text || '').toUpperCase(),
          size: 16, // 8pt
          color: GREY,
          font: 'Open Sans',
        }),
      ],
    });

  const bodyText = (text) =>
    new Paragraph({
      spacing: { after: 140 },
      children: [
        new TextRun({
          text: text || '',
          size: 22, // 11pt
          color: BLACK,
          font: 'Open Sans',
        }),
      ],
    });

  const plainLine = (text) =>
    new Paragraph({
      spacing: { after: 40 },
      children: [
        new TextRun({
          text: text || '',
          size: 22, // 11pt
          color: BLACK,
          font: 'Open Sans',
        }),
      ],
    });

  const empty = () => new Paragraph({ children: [new TextRun({ text: '', size: 2 })] });

  // ---------- Row 0: header cells ----------

  const headerLeftChildren = [];
  headerLeftChildren.push(title(`${data.firstName || ''} ${data.lastName || ''}`.trim()));
  if (data.title) headerLeftChildren.push(subtitle(data.title));
  if (!headerLeftChildren.length) headerLeftChildren.push(empty());

  const headerRightChildren = [];
  [data.location, data.phone, data.email, data.website]
    .filter(Boolean)
    .forEach((line) => headerRightChildren.push(contactLine(line)));
  if (!headerRightChildren.length) headerRightChildren.push(empty());

  // ---------- Row 1: body cells ----------

  const bodyLeftChildren = [];
  if (data.description) bodyLeftChildren.push(bodyText(data.description));

  if (data.experiences?.length) {
    bodyLeftChildren.push(heading1('EXPERIENCE'));
    data.experiences.forEach((exp) => {
      bodyLeftChildren.push(heading2(exp.company, exp.title));
      if (exp.period) bodyLeftChildren.push(heading3(exp.period));
      if (exp.bullets?.filter(Boolean).length) {
        bodyLeftChildren.push(bodyText(exp.bullets.filter(Boolean).join(' ')));
      }
      if (exp.result) {
        bodyLeftChildren.push(
          new Paragraph({
            spacing: { after: 120 },
            children: [
              new TextRun({
                text: exp.result,
                bold: true,
                size: 22,
                color: BLACK,
                font: 'Open Sans',
              }),
            ],
          })
        );
      }
    });
  }

  if (data.educations?.length) {
    bodyLeftChildren.push(heading1('EDUCATION'));
    data.educations.forEach((edu) => {
      bodyLeftChildren.push(heading2(edu.degree, null));
      if (edu.school) bodyLeftChildren.push(heading3(edu.school));
      if (edu.description) bodyLeftChildren.push(bodyText(edu.description));
    });
  }

  if (!bodyLeftChildren.length) bodyLeftChildren.push(empty());

  const bodyRightChildren = [];

  if (data.tools?.length) {
    bodyRightChildren.push(heading1('SKILLS'));
    data.tools.filter(Boolean).forEach((t) => bodyRightChildren.push(plainLine(t)));
  }

  if (data.certifications?.length) {
    bodyRightChildren.push(heading1('AWARDS'));
    data.certifications.filter(Boolean).forEach((c) => bodyRightChildren.push(plainLine(c)));
  }

  if (data.languages?.length) {
    bodyRightChildren.push(heading1('LANGUAGES'));
    bodyRightChildren.push(
      plainLine(data.languages.map((l) => l.name).filter(Boolean).join(', '))
    );
  }

  if (data.softSkills?.length) {
    bodyRightChildren.push(heading1('SOFT SKILLS'));
    data.softSkills.filter(Boolean).forEach((s) => bodyRightChildren.push(plainLine(s)));
  }

  // PROJECTS placed at the very bottom of the sidebar, below SOFT SKILLS
  if (data.interests?.length) {
    bodyRightChildren.push(heading1('PROJECTS'));
    data.interests.forEach((int) => {
      if (int.title) {
        bodyRightChildren.push(
          new Paragraph({
            spacing: { before: 80, after: 20 },
            children: [
              new TextRun({
                text: int.title,
                bold: true,
                size: 22, // 11pt
                color: BLACK,
                font: 'Arial',
              }),
            ],
          })
        );
      }
      if (int.text) {
        bodyRightChildren.push(
          new Paragraph({
            spacing: { after: 120 },
            children: [
              new TextRun({
                text: int.text,
                size: 21, // ~10.5pt — slightly smaller in the sidebar
                color: BLACK,
                font: 'Open Sans',
              }),
            ],
          })
        );
      }
    });
  }

  if (!bodyRightChildren.length) bodyRightChildren.push(empty());

  // ---------- Build the 2x2 table ----------

  const transparentBorders = {
    top: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
    bottom: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
    left: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
    right: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
    insideHorizontal: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
    insideVertical: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
  };

  const cellMarginsLeft = { top: 120, bottom: 120, left: 0, right: 240 };
  const cellMarginsRight = { top: 120, bottom: 120, left: 240, right: 0 };

  const table = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: transparentBorders,
    columnWidths: [7170, 3300], // exact same column widths as the source
    rows: [
      // Row 0: header
      new TableRow({
        children: [
          new TableCell({
            width: { size: 68, type: WidthType.PERCENTAGE },
            margins: cellMarginsLeft,
            children: headerLeftChildren,
          }),
          new TableCell({
            width: { size: 32, type: WidthType.PERCENTAGE },
            margins: cellMarginsRight,
            children: headerRightChildren,
          }),
        ],
      }),
      // Row 1: body
      new TableRow({
        children: [
          new TableCell({
            width: { size: 68, type: WidthType.PERCENTAGE },
            margins: cellMarginsLeft,
            children: bodyLeftChildren,
          }),
          new TableCell({
            width: { size: 32, type: WidthType.PERCENTAGE },
            margins: cellMarginsRight,
            children: bodyRightChildren,
          }),
        ],
      }),
    ],
  });

  return [table];
}