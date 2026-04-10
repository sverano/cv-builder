export const templates = [
  // ========== PRO / RECOMMANDÉS RECRUTEURS ==========
  {
    id: 'ats',
    name: 'ATS Optimized',
    description: 'Recommandé recruteurs — 100% compatible robots ATS',
    category: 'pro',
    recommended: true,
    thumb: { bg: '#ffffff', accent: '#000000' },
  },
  {
    id: 'executive',
    name: 'Executive',
    description: 'Haut de gamme, senior / leadership — ATS-friendly',
    category: 'pro',
    recommended: true,
    thumb: { bg: '#ffffff', accent: '#0f172a' },
  },
  {
    id: 'tech',
    name: 'Tech Pro',
    description: 'Ingénieurs / devs — impact quantifié, tech stack',
    category: 'pro',
    recommended: true,
    thumb: { bg: '#ffffff', accent: '#2563eb' },
  },
  {
    id: 'consulting',
    name: 'Consulting',
    description: 'McKinsey/BCG style — orienté résultats chiffrés',
    category: 'pro',
    recommended: true,
    thumb: { bg: '#ffffff', accent: '#7c2d12' },
  },
  {
    id: 'automation',
    name: 'Automation Engineer',
    description: 'Google Docs sample — sobre, centré, ATS-friendly US',
    category: 'pro',
    recommended: true,
    thumb: { bg: '#ffffff', accent: '#1e40af' },
  },
  {
    id: 'corporate',
    name: 'Corporate',
    description: 'Professionnel, header coloré, 2 colonnes',
    category: 'pro',
    thumb: { bg: '#ffffff', accent: '#1e40af' },
  },

  // ========== MODERNES ==========
  {
    id: 'modern',
    name: 'Moderne',
    description: 'Sidebar sombre avec photo large',
    category: 'modern',
    thumb: { bg: '#1e293b', accent: '#0ea5e9' },
  },
  {
    id: 'elegant',
    name: 'Élégant',
    description: 'Accent doré, photo ronde, 2 colonnes',
    category: 'modern',
    thumb: { bg: '#ffffff', accent: '#e8c170' },
  },
  {
    id: 'minimal',
    name: 'Minimaliste',
    description: 'Épuré, typographie serif, style editorial',
    category: 'modern',
    thumb: { bg: '#ffffff', accent: '#111827' },
  },

  // ========== CRÉATIFS ==========
  {
    id: 'creative',
    name: 'Créatif',
    description: 'Coloré avec formes organiques',
    category: 'creative',
    thumb: { bg: '#fdf2f8', accent: '#db2777' },
  },
  {
    id: 'classic',
    name: 'Classic',
    description: 'Style Google Docs, serif, une colonne',
    category: 'classic',
    thumb: { bg: '#ffffff', accent: '#0f766e' },
  },
];

export const categories = [
  { id: 'all', label: 'Tous' },
  { id: 'pro', label: 'Pro / Recommandés' },
  { id: 'modern', label: 'Modernes' },
  { id: 'creative', label: 'Créatifs' },
  { id: 'classic', label: 'Classiques' },
];

export const defaultTemplateId = 'ats';