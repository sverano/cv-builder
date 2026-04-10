/**
 * Country-specific CV conventions.
 * Each country has different hiring norms: some expect a photo,
 * date of birth, marital status (EU), while others explicitly forbid
 * them to avoid discrimination (US, UK, Canada).
 *
 * Sources: official recruiter guidelines, Europass, US EEOC, UK GOV.
 */

export const countries = [
  {
    id: 'FR',
    name: 'France',
    flag: '🇫🇷',
    defaultLang: 'fr',
    conventions: {
      showPhoto: true,
      showBirthDate: true,
      showNationality: true,
      showMaritalStatus: true,
      showDrivingLicense: true,
      pageLength: 1, // max 1 page
      dateFormat: 'DD/MM/YYYY',
      sectionOrder: ['profile', 'experience', 'education', 'skills', 'languages', 'interests'],
      recommendedTemplates: ['elegant', 'minimal', 'corporate', 'consulting'],
      advice: 'En France : CV d\'1 page, photo acceptée, mention "Permis B" appréciée.',
    },
  },
  {
    id: 'US',
    name: 'United States',
    flag: '🇺🇸',
    defaultLang: 'en',
    conventions: {
      showPhoto: false,          // forbidden to avoid discrimination
      showBirthDate: false,      // forbidden
      showNationality: false,    // forbidden
      showMaritalStatus: false,  // forbidden
      showDrivingLicense: false,
      pageLength: 1,
      dateFormat: 'MM/YYYY',
      sectionOrder: ['summary', 'experience', 'education', 'skills', 'certifications'],
      recommendedTemplates: ['ats', 'automation', 'executive', 'tech'],
      advice: 'USA: NEVER include photo, age, marital status, or nationality. Use ATS-friendly template.',
    },
  },
  {
    id: 'UK',
    name: 'United Kingdom',
    flag: '🇬🇧',
    defaultLang: 'en',
    conventions: {
      showPhoto: false,
      showBirthDate: false,
      showNationality: false,
      showMaritalStatus: false,
      showDrivingLicense: true,
      pageLength: 2,
      dateFormat: 'MMM YYYY',
      sectionOrder: ['profile', 'experience', 'education', 'skills', 'references'],
      recommendedTemplates: ['ats', 'automation', 'executive', 'consulting'],
      advice: 'UK: CV up to 2 pages, no photo, "References available on request" often expected.',
    },
  },
  {
    id: 'DE',
    name: 'Germany',
    flag: '🇩🇪',
    defaultLang: 'en',
    conventions: {
      showPhoto: true,           // standard in Germany
      showBirthDate: true,
      showNationality: true,
      showMaritalStatus: false,
      showDrivingLicense: true,
      pageLength: 2,
      dateFormat: 'MM/YYYY',
      sectionOrder: ['personal', 'profile', 'experience', 'education', 'skills', 'languages'],
      recommendedTemplates: ['corporate', 'executive', 'classic', 'elegant'],
      advice: 'Deutschland: "Lebenslauf" mit Foto, Geburtsdatum, chronologische Reihenfolge (neueste zuerst).',
    },
  },
  {
    id: 'CA',
    name: 'Canada',
    flag: '🇨🇦',
    defaultLang: 'en',
    conventions: {
      showPhoto: false,
      showBirthDate: false,
      showNationality: false,
      showMaritalStatus: false,
      showDrivingLicense: false,
      pageLength: 2,
      dateFormat: 'MMM YYYY',
      sectionOrder: ['summary', 'experience', 'education', 'skills', 'certifications'],
      recommendedTemplates: ['ats', 'automation', 'tech', 'executive'],
      advice: 'Canada: Same as US — no photo, no personal info. Focus on achievements and keywords.',
    },
  },
  {
    id: 'CI',
    name: "Côte d'Ivoire",
    flag: '🇨🇮',
    defaultLang: 'fr',
    conventions: {
      showPhoto: true,
      showBirthDate: true,
      showNationality: true,
      showMaritalStatus: true,
      showDrivingLicense: true,
      pageLength: 2,
      dateFormat: 'DD/MM/YYYY',
      sectionOrder: ['personal', 'profile', 'experience', 'education', 'skills', 'languages', 'interests'],
      recommendedTemplates: ['elegant', 'corporate', 'modern', 'classic'],
      advice: 'Côte d\'Ivoire : photo, état civil complet, nationalité. 2 pages max.',
    },
  },
  {
    id: 'CH',
    name: 'Switzerland',
    flag: '🇨🇭',
    defaultLang: 'en',
    conventions: {
      showPhoto: true,
      showBirthDate: true,
      showNationality: true,
      showMaritalStatus: true,
      showDrivingLicense: true,
      pageLength: 3,
      dateFormat: 'MM/YYYY',
      sectionOrder: ['personal', 'profile', 'experience', 'education', 'skills', 'languages'],
      recommendedTemplates: ['corporate', 'executive', 'classic', 'elegant'],
      advice: 'Schweiz: CV mit Foto, détaillé jusqu\'à 3 pages, avec état civil complet.',
    },
  },
  {
    id: 'BE',
    name: 'Belgium',
    flag: '🇧🇪',
    defaultLang: 'fr',
    conventions: {
      showPhoto: true,
      showBirthDate: true,
      showNationality: true,
      showMaritalStatus: false,
      showDrivingLicense: true,
      pageLength: 2,
      dateFormat: 'DD/MM/YYYY',
      sectionOrder: ['personal', 'profile', 'experience', 'education', 'skills', 'languages'],
      recommendedTemplates: ['elegant', 'corporate', 'minimal', 'classic'],
      advice: 'Belgique : photo acceptée, bilingue FR/NL apprécié, 2 pages max.',
    },
  },
];

export const defaultCountryId = 'FR';

export function getCountry(id) {
  return countries.find((c) => c.id === id) || countries[0];
}