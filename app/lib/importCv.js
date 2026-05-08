'use client';

/**
 * Local CV importer — extracts text from PDF via pdfjs-dist, then applies
 * heuristics to populate the editor data. Result is best-effort: the user
 * is expected to verify and fix fields after import.
 */

const SECTION_KEYWORDS = {
  experience: [
    'experiences', 'experience', 'expériences', 'expérience',
    'professional experience', 'work experience', 'employment', 'parcours professionnel',
    'expériences professionnelles',
  ],
  education: [
    'formation', 'formations', 'education', 'études', 'parcours académique',
    'academic background', 'diplomes', 'diplômes',
  ],
  skills: ['compétences', 'competences', 'skills', 'savoir-faire', 'hard skills', 'technical skills'],
  softSkills: ['soft skills', 'qualités', 'qualites', 'savoir-être', 'savoir etre'],
  tools: ['outils', 'tools', 'langages', 'technologies', 'stack', 'tools & technologies', 'langages & outils'],
  certifications: ['certifications', 'certificats', 'awards', 'distinctions'],
  languages: ['langues', 'languages', 'language'],
  interests: ['intérêts', 'interets', 'centres d\'intérêt', 'centres d\'interet', 'hobbies', 'interests', 'loisirs'],
  description: ['profil', 'profile', 'about', 'à propos', 'a propos', 'résumé', 'resume', 'summary', 'description'],
};

const ALL_SECTIONS = Object.entries(SECTION_KEYWORDS)
  .flatMap(([key, kws]) => kws.map((kw) => ({ key, kw })));

const EMAIL_RE = /[\w.+-]+@[\w-]+\.[\w.-]+/;
// International phone: optional +, optional country code, allows spaces/dots/dashes/parentheses, ≥7 digits total
const PHONE_RE = /(\+?\d[\d\s().-]{7,}\d)/;
const URL_RE = /((?:https?:\/\/)?(?:www\.)?(?:linkedin\.com|github\.com|gitlab\.com|[\w-]+\.[\w-]+)\/[\w./?=&%-]+)/i;
// Date ranges like "Sept. 2019 - Nov. 2023" / "2020 - aujourd'hui" / "Jan 2021 – Present"
const DATE_RANGE_RE = /((?:janv?\.?|févr?\.?|mars|avr\.?|mai|juin|juil\.?|août|aout|sept\.?|oct\.?|nov\.?|déc\.?|dec\.?|jan\.?|feb\.?|apr\.?|jul\.?|aug\.?)?\s*\d{4})\s*[-–—]\s*((?:janv?\.?|févr?\.?|mars|avr\.?|mai|juin|juil\.?|août|aout|sept\.?|oct\.?|nov\.?|déc\.?|dec\.?|jan\.?|feb\.?|apr\.?|jul\.?|aug\.?)?\s*\d{4}|aujourd['’]?hui|present|en cours|actuel|actuellement|now)/i;

export async function importCvFromFile(file) {
  if (!file) throw new Error('Aucun fichier fourni');
  const lower = file.name.toLowerCase();
  let rawText = '';
  if (lower.endsWith('.pdf')) {
    rawText = await extractPdfText(file);
  } else if (lower.endsWith('.txt')) {
    rawText = await file.text();
  } else {
    throw new Error('Format non supporté. Importe un PDF ou un TXT.');
  }
  return parseCvText(rawText);
}

async function extractPdfText(file) {
  const pdfjs = await import('pdfjs-dist/build/pdf.mjs');
  pdfjs.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';
  const buf = await file.arrayBuffer();
  const doc = await pdfjs.getDocument({ data: buf }).promise;
  let out = '';
  for (let i = 1; i <= doc.numPages; i++) {
    const page = await doc.getPage(i);
    const content = await page.getTextContent();
    // Group text items by their Y position (rounded) to reconstruct lines.
    const byLine = new Map();
    for (const item of content.items) {
      const y = Math.round(item.transform[5]);
      if (!byLine.has(y)) byLine.set(y, []);
      byLine.get(y).push({ x: item.transform[4], str: item.str });
    }
    const sortedLines = [...byLine.entries()]
      .sort((a, b) => b[0] - a[0]) // top of page first (PDF Y axis grows upward)
      .map(([, items]) =>
        items.sort((a, b) => a.x - b.x).map((it) => it.str).join(' ').replace(/\s+/g, ' ').trim()
      )
      .filter(Boolean);
    out += sortedLines.join('\n') + '\n';
  }
  return out;
}

export function parseCvText(text) {
  const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);

  const result = {
    firstName: '',
    lastName: '',
    title: '',
    photo: '',
    phone: '',
    email: '',
    location: '',
    website: '',
    birthDate: '',
    nationality: '',
    maritalStatus: '',
    drivingLicense: '',
    description: '',
    experiences: [],
    educations: [],
    softSkills: [],
    tools: [],
    certifications: [],
    languages: [],
    interests: [],
  };

  // --- 1. Identity & contact (top of CV) ---
  const headerLines = lines.slice(0, Math.min(15, lines.length));
  for (const line of headerLines) {
    if (!result.email) {
      const m = line.match(EMAIL_RE);
      if (m) result.email = m[0];
    }
    if (!result.phone) {
      const m = line.match(PHONE_RE);
      if (m) result.phone = m[0].trim();
    }
    if (!result.website) {
      const m = line.match(URL_RE);
      if (m) result.website = m[0];
    }
  }

  // First non-contact line that looks like a name (2-4 words, mostly capitalized)
  for (const line of headerLines) {
    if (line.match(EMAIL_RE) || line.match(PHONE_RE) || line.match(URL_RE)) continue;
    const words = line.split(/\s+/);
    if (words.length >= 2 && words.length <= 4 && words.every((w) => /^[A-ZÀ-ÖØ-Ý][\wÀ-ÿ'-]+$/.test(w))) {
      result.firstName = words[0];
      result.lastName = words.slice(1).join(' ');
      break;
    }
  }

  // Job title: first line after the name that doesn't look like contact info
  if (result.firstName) {
    const nameIdx = lines.findIndex((l) => l.includes(result.firstName) && l.includes(result.lastName));
    if (nameIdx !== -1) {
      for (let i = nameIdx + 1; i < Math.min(nameIdx + 4, lines.length); i++) {
        const l = lines[i];
        if (l.match(EMAIL_RE) || l.match(PHONE_RE) || l.match(URL_RE)) continue;
        if (l.length > 5 && l.length < 80 && !findSection(l)) {
          result.title = l;
          break;
        }
      }
    }
  }

  // Location: line containing common city-comma-country pattern (best-effort)
  for (const line of headerLines) {
    if (line.match(EMAIL_RE) || line.match(PHONE_RE) || line.match(URL_RE)) continue;
    if (/^[A-ZÀ-ÿ][\wÀ-ÿ\s'-]+,\s*[A-ZÀ-ÿ][\wÀ-ÿ\s'-]+$/.test(line) && line.length < 60) {
      result.location = line;
      break;
    }
  }

  // --- 2. Section detection — split lines into blocks ---
  const blocks = {};
  let currentKey = null;
  let buffer = [];
  for (const line of lines) {
    const sec = findSection(line);
    if (sec) {
      if (currentKey) blocks[currentKey] = (blocks[currentKey] || []).concat(buffer);
      currentKey = sec;
      buffer = [];
    } else if (currentKey) {
      buffer.push(line);
    }
  }
  if (currentKey) blocks[currentKey] = (blocks[currentKey] || []).concat(buffer);

  // --- 3. Description ---
  if (blocks.description) {
    result.description = blocks.description.join(' ').trim();
  }

  // --- 4. Experiences ---
  if (blocks.experience) {
    result.experiences = parseExperienceBlock(blocks.experience);
  }

  // --- 5. Education ---
  if (blocks.education) {
    result.educations = parseEducationBlock(blocks.education);
  }

  // --- 6. Lists (skills/tools/certs/interests) ---
  if (blocks.softSkills) result.softSkills = splitList(blocks.softSkills);
  if (blocks.tools) result.tools = splitList(blocks.tools);
  if (blocks.skills && !result.tools.length) result.tools = splitList(blocks.skills);
  if (blocks.certifications) result.certifications = splitList(blocks.certifications);
  if (blocks.interests) {
    result.interests = splitList(blocks.interests).map((text) => ({ title: text, text: '' }));
  }

  // --- 7. Languages ---
  if (blocks.languages) {
    result.languages = parseLanguages(blocks.languages);
  }

  return result;
}

function findSection(line) {
  const norm = line.toLowerCase().trim().replace(/[:.]+$/, '');
  // A heading is short and mostly matches a known keyword
  if (norm.length > 60) return null;
  for (const { key, kw } of ALL_SECTIONS) {
    if (norm === kw || norm.startsWith(kw + ' ') || norm === kw + 's') {
      return key;
    }
  }
  return null;
}

function parseExperienceBlock(lines) {
  // Each experience starts at a line with a date range or strong title pattern.
  const exps = [];
  let current = null;
  let id = 1;
  for (const line of lines) {
    const dateMatch = line.match(DATE_RANGE_RE);
    if (dateMatch) {
      // New experience boundary: previous block becomes a "header" we still need
      // to peel into title/company. Start fresh.
      if (current) exps.push(current);
      current = { id: id++, title: '', company: '', period: dateMatch[0], bullets: [], result: '' };
      // Strip the date from the line; remaining text is title/company on same line
      const rest = line.replace(DATE_RANGE_RE, '').replace(/[|–—-]+/g, ' ').trim();
      if (rest) assignTitleCompany(current, rest);
      continue;
    }
    if (!current) {
      // Lines before the first dated experience: assume they are part of the
      // first experience's header. Start a placeholder.
      current = { id: id++, title: '', company: '', period: '', bullets: [], result: '' };
      assignTitleCompany(current, line);
      continue;
    }
    // Bullet vs continuation
    const bulletMatch = line.match(/^[•·●▪►▶▸-]\s*(.+)/);
    if (bulletMatch) {
      current.bullets.push(bulletMatch[1].trim());
      continue;
    }
    // No title yet: this line is title or company
    if (!current.title || !current.company) {
      assignTitleCompany(current, line);
      continue;
    }
    // Otherwise treat as bullet (some CVs don't use bullet glyphs)
    current.bullets.push(line);
  }
  if (current) exps.push(current);
  return exps.filter((e) => e.title || e.company || e.bullets.length);
}

function assignTitleCompany(exp, line) {
  if (!exp.title) {
    exp.title = line;
  } else if (!exp.company) {
    exp.company = line;
  }
}

function parseEducationBlock(lines) {
  const edus = [];
  let current = null;
  let id = 1;
  for (const line of lines) {
    const dateMatch = line.match(DATE_RANGE_RE) || line.match(/\b(19|20)\d{2}\b/);
    if (!current) {
      current = { id: id++, degree: line.replace(DATE_RANGE_RE, '').trim(), school: '', description: '' };
      if (dateMatch) current.school = dateMatch[0];
      continue;
    }
    if (dateMatch && current.degree && current.school) {
      // Looks like a new education block
      edus.push(current);
      current = { id: id++, degree: line.replace(DATE_RANGE_RE, '').trim(), school: dateMatch[0], description: '' };
      continue;
    }
    if (!current.school) {
      current.school = line;
    } else {
      current.description = (current.description ? current.description + ' ' : '') + line;
    }
  }
  if (current) edus.push(current);
  return edus.filter((e) => e.degree || e.school);
}

function splitList(lines) {
  // Split by bullet glyphs, commas, semicolons, slashes when a single line
  // looks like a comma-separated list. Otherwise use line-by-line.
  const items = [];
  for (const line of lines) {
    const cleaned = line.replace(/^[•·●▪►▶▸-]\s*/, '').trim();
    if (!cleaned) continue;
    if (cleaned.length > 80 && /[,;]/.test(cleaned)) {
      items.push(...cleaned.split(/[;,]/).map((s) => s.trim()).filter(Boolean));
    } else {
      items.push(cleaned);
    }
  }
  return items;
}

function parseLanguages(lines) {
  const out = [];
  for (const line of lines) {
    const cleaned = line.replace(/^[•·●▪►▶▸-]\s*/, '').trim();
    if (!cleaned) continue;
    // Patterns: "Français : Courant" / "English - Fluent" / "Anglais (B2)"
    const m = cleaned.match(/^([\wÀ-ÿ\s]+?)\s*[:\-–—(]\s*(.+?)\)?$/);
    if (m) {
      out.push({ name: m[1].trim(), level: m[2].trim() });
    } else {
      out.push({ name: cleaned, level: '' });
    }
  }
  return out;
}