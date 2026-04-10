# CV Builder — Next.js

Éditeur de CV personnalisable en React/Next.js avec export PDF et Word, prêt à déployer sur Vercel.

## Fonctionnalités

- **🌍 8 pays supportés** avec conventions spécifiques et conseils recruteur
  - 🇫🇷 France, 🇺🇸 USA, 🇬🇧 UK, 🇩🇪 Germany, 🇨🇦 Canada, 🇨🇭 Suisse, 🇧🇪 Belgique, 🇨🇮 Côte d'Ivoire
  - Chaque pays configure automatiquement : photo (oui/non), date de naissance, nationalité, état civil, permis de conduire
  - Exemple : USA/UK/Canada = PAS de photo (règles anti-discrimination), France/Allemagne/CH = photo OK
  - Encadré de conseils recruteur par pays en haut de l'éditeur
  - Badge vert "🇫🇷 RECOMMANDÉ" sur les templates conseillés pour le pays sélectionné
- **🌐 Traduction FR / EN complète**
  - Changement de langue à la volée (UI + titres de sections + labels CV)
  - Auto-switch de langue quand le pays change (FR pour FR/BE/CI, EN pour US/UK/CA/DE/CH)
- **10 modèles de CV** au choix avec **aperçu dynamique** (vraies miniatures live qui se mettent à jour selon tes données), **filtrables par catégorie** avec badges "Recommandé recruteurs" :

  **Pro / Recommandés recruteurs** ★
  - **ATS Optimized** — 100% compatible robots de tri ATS, une colonne, mots-clés denses, police Arial, recommandé pour candidatures corporate
  - **Executive** — haut de gamme senior/leadership, serif Garamond, summary + core competencies + achievements
  - **Tech Pro** — optimisé devs/ingénieurs, monospace tech, stack list, badges impact quantifié
  - **Consulting** — style McKinsey/BCG/Bain, sections numérotées, impact boxes chiffrés
  - **Corporate** — bannière colorée, 2 colonnes, style business professionnel

  **Modernes**
  - **Moderne** — sidebar sombre bleu marine, photo large, timeline
  - **Élégant** — style Emma Larzac, accent doré, photo ronde
  - **Minimaliste** — serif éditorial, tags, style épuré

  **Créatifs & Classiques**
  - **Créatif** — formes organiques, pilules colorées, rose/magenta
  - **Classic** — style Google Docs, serif une colonne, inspiré Automation Engineer Resume
- Éditeur temps réel (identité, contact, description, expériences, formations, compétences, langues, intérêts)
- Upload photo de profil
- Couleur d'accent personnalisable (fonctionne sur tous les modèles)
- Export PDF haute résolution (via `html2canvas` + `jspdf`)
- Export Word `.docx` (via `docx` + `file-saver`)
- 100% côté client — compatible Vercel sans config

## Installation

```bash
cd ~/Desktop/cv-builder
npm install
npm run dev
```

Ouvre http://localhost:3000

## Déploiement sur Vercel

### Option 1 — En une commande (CLI Vercel)

```bash
npm install -g vercel
cd ~/Desktop/cv-builder
vercel
```

Suis les instructions — Vercel détecte automatiquement Next.js.

### Option 2 — Via GitHub

```bash
cd ~/Desktop/cv-builder
git init
git add .
git commit -m "Initial CV builder"
git remote add origin <ton-repo-github>
git push -u origin main
```

Puis sur [vercel.com](https://vercel.com) : **New Project** → importe ton repo → **Deploy**.

Aucune variable d'environnement n'est requise.

## Structure

```
cv-builder/
├── app/
│   ├── layout.jsx          # Layout racine
│   ├── page.jsx            # Page principale (éditeur + preview)
│   ├── page.module.css
│   ├── globals.css
│   ├── components/
│   │   ├── Editor.jsx      # Formulaires d'édition
│   │   ├── Editor.module.css
│   │   ├── CVPreview.jsx   # Rendu visuel du CV
│   │   └── CVPreview.module.css
│   └── lib/
│       ├── defaultData.js  # Données par défaut (à personnaliser)
│       ├── exportPdf.js    # Export PDF
│       └── exportDocx.js   # Export Word
├── package.json
├── next.config.js
└── README.md
```

## Personnalisation

- **Données par défaut** : modifier `app/lib/defaultData.js`
- **Style du CV** : modifier `app/components/CVPreview.module.css`
- **Couleur d'accent** : sélecteur dans la barre d'actions, ou valeur par défaut dans `app/page.jsx`