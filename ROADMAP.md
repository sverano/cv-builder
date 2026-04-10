# 🗺️ CV Builder — Roadmap & Plan produit

> Plan d'évolution pour passer de l'outil actuel (éditeur client + export PDF/DOCX)
> à une vraie plateforme SaaS de création de CV.

---

## 📍 État actuel (v1.0 — déployé sur Vercel)

- ✅ 11 templates de CV avec aperçu dynamique
- ✅ Éditeur temps réel (identité, contact, expériences, formations, compétences, langues, intérêts)
- ✅ Export PDF haute résolution + DOCX fidèle au template
- ✅ Conventions pays (8 pays) + traduction FR/EN
- ✅ Color picker & photo upload
- ✅ Description optionnelle sur les formations
- ✅ 100 % client-side, pas de base de données, pas d'auth

---

## 🎯 Vision v2 — Plateforme SaaS complète

Passer de **"un éditeur localStorage"** à **"un compte utilisateur avec plusieurs CVs sauvegardés, versions, templates premium et abonnement"**.

---

## 🚀 Phase 1 — Fondations (1-2 semaines)

### 1.1 Landing Page publique
**Pourquoi** : convertir les visiteurs en utilisateurs. Aujourd'hui `/` ouvre directement l'éditeur, il faut un sas d'accueil.

**À livrer**
- Route `/` = landing page marketing
- Route `/editor` = l'éditeur actuel
- Sections landing :
  - **Hero** : titre accrocheur + screenshot animé de l'éditeur + CTA "Créer mon CV gratuitement"
  - **Feature grid** : 11 templates, multi-pays, export PDF/Word, traduction FR/EN
  - **Aperçu des templates** : carousel cliquable des 11 modèles (image + nom + catégorie)
  - **Comparatif** : Gratuit vs Pro (tableau)
  - **Testimonials** / logos entreprises
  - **FAQ** (5-7 questions : ATS, pays, export, confidentialité…)
  - **CTA final** : inscription gratuite
  - **Footer** : liens légaux, contact, LinkedIn
- Design responsive mobile-first
- **SEO** : meta tags, Open Graph, sitemap, robots.txt, page `/templates`, `/template/[slug]` pour chaque modèle
- Copy FR + EN (i18n déjà en place)

**Fichiers**
```
app/
├── page.jsx                   ← devient la landing
├── editor/
│   └── page.jsx               ← l'éditeur actuel déplacé ici
├── templates/
│   └── page.jsx               ← galerie publique SEO
├── components/
│   ├── landing/
│   │   ├── Hero.jsx
│   │   ├── FeatureGrid.jsx
│   │   ├── TemplateCarousel.jsx
│   │   ├── PricingTable.jsx
│   │   ├── FAQ.jsx
│   │   └── Footer.jsx
```

### 1.2 Authentification
**Pourquoi** : pré-requis pour sauvegarder des CVs, souscrire un plan, avoir un historique.

**Stack recommandée**
- **NextAuth.js (Auth.js v5)** — standard Next.js, supporte magic link, OAuth, JWT
- Providers : **Google**, **LinkedIn**, **Email magic link**
- Session stockée en JWT (pas de serveur session nécessaire)

**À livrer**
- Pages `/login`, `/signup`, `/forgot-password`
- Middleware de protection sur `/editor`, `/dashboard`, `/pricing/checkout`
- Composant `<UserMenu>` dans le header (avatar + menu déroulant)
- Callback OAuth sécurisés
- Flag de vérification email obligatoire
- **Politique de confidentialité** & **CGU** (obligatoire si on stocke des données RGPD)

**Fichiers**
```
app/
├── (auth)/
│   ├── login/page.jsx
│   ├── signup/page.jsx
│   └── forgot-password/page.jsx
├── api/auth/[...nextauth]/route.js
├── lib/auth.js
└── middleware.js                ← protège les routes privées
```

### 1.3 Base de données & modèle de données
**Pourquoi** : stocker les CVs, comptes utilisateurs, abonnements.

**Stack recommandée**
- **PostgreSQL** via **Vercel Postgres** (intégration native, 1 clic) ou **Supabase**
- ORM : **Prisma** — typed, migrations automatiques, compatible Vercel edge
- Alternative simple : **Vercel KV** (Redis) pour du prototype

**Schéma Prisma initial**
```prisma
model User {
  id            String   @id @default(cuid())
  email         String   @unique
  name          String?
  image         String?
  plan          Plan     @default(FREE)
  planExpiresAt DateTime?
  createdAt     DateTime @default(now())
  resumes       Resume[]
  accounts      Account[]
  sessions      Session[]
}

model Resume {
  id         String   @id @default(cuid())
  userId     String
  user       User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  title      String   // "CV Java Senior", "CV Fintech EN"
  templateId String   // elegant, modern, ats...
  lang       String   @default("fr")
  country    String   @default("FR")
  accentColor String  @default("#e8c170")
  data       Json     // tout l'objet `data` du front
  createdAt  DateTime @default(now())
  updatedAt  DateTime @updatedAt
  versions   ResumeVersion[]
}

model ResumeVersion {
  id        String   @id @default(cuid())
  resumeId  String
  resume    Resume   @relation(fields: [resumeId], references: [id], onDelete: Cascade)
  snapshot  Json     // diff ou snapshot complet
  createdAt DateTime @default(now())
}

enum Plan {
  FREE
  PRO
  LIFETIME
}
```

---

## 💾 Phase 2 — Espace utilisateur (1-2 semaines)

### 2.1 Dashboard personnel (`/dashboard`)
**Pourquoi** : aujourd'hui les données sont dans React state, perdues au refresh. Il faut une vraie sauvegarde.

**Features**
- **Liste des CVs** de l'utilisateur (grid avec mini-aperçu live)
- Bouton **"Nouveau CV"** → wizard : choisir template → choisir pays → entrer infos de base
- Actions par CV : ouvrir, dupliquer, renommer, supprimer, exporter PDF, exporter Word
- **Sauvegarde automatique** (debounce 1s) via `PATCH /api/resumes/:id`
- **Historique de versions** : "Restaurer version du 12 mars"
- **Statistiques d'usage** pour les pros : nombre de téléchargements, temps passé

### 2.2 Espace pro (`/dashboard/pro`)
**Pourquoi** : offrir plus de valeur aux utilisateurs payants.

**Features dédiées pros**
- **CVs illimités** (le free plan est limité à 2)
- **Lettre de motivation** : générateur intégré lié au CV actif
- **Suivi de candidatures** : mini-Kanban (À postuler / Postulé / Entretien / Réponse / Refusé)
- **Analytics** : taux d'ouverture si on génère un lien public de partage
- **Export multi-format batch** (PDF + Word + JSON backup en 1 clic)

### 2.3 Espace personnel (`/dashboard/me`)
**Features**
- Modifier email, nom, mot de passe, photo
- Langue de l'interface (FR/EN)
- **Zone de danger** : supprimer le compte (RGPD — export de toutes les données avant suppression)
- Gestion des sessions actives (liste des devices)
- Historique de facturation (si plan payant)

### 2.4 API backend
```
POST   /api/resumes              → créer
GET    /api/resumes              → lister (user)
GET    /api/resumes/:id          → détail
PATCH  /api/resumes/:id          → update (auto-save)
DELETE /api/resumes/:id          → suppression
POST   /api/resumes/:id/versions → snapshot manuel
POST   /api/resumes/:id/duplicate
GET    /api/resumes/:id/export?format=pdf|docx  → génération côté serveur
```

---

## 💎 Phase 3 — Upload de CV existant (1 semaine)

### 3.1 Importer un CV PDF ou DOCX
**Pourquoi** : énorme conversion point — "J'ai déjà un CV mais je veux juste le rendre plus joli". C'est LA feature qui transforme les utilisateurs existants en clients.

**Flow UX**
1. Bouton "**Importer un CV existant**" sur le dashboard
2. Dropzone drag-and-drop (accepte .pdf et .docx, max 5 MB)
3. Upload côté serveur
4. **Parsing structuré** → retourne un objet `data` pré-rempli
5. Redirection vers l'éditeur avec toutes les sections pré-remplies
6. Utilisateur choisit son template → télécharge la version moderne

**Stack technique**

| Format | Librairie | Méthode |
|---|---|---|
| **PDF** | `pdf-parse` | extraction texte brut → regex + découpage par mots-clés |
| **DOCX** | `mammoth` | conversion → HTML structuré → parser DOM |
| **Parsing intelligent** | **Claude API** (Sonnet) | LLM pour extraire structured data |

**Approche recommandée** : hybride
1. Extraire le texte brut avec `pdf-parse` / `mammoth`
2. Envoyer à Claude avec un prompt structuré :
   ```
   Extrait de ce CV les champs au format JSON exact :
   { firstName, lastName, title, email, phone, location,
     description, experiences: [...], educations: [...],
     tools: [...], softSkills: [...], languages: [...] }
   ```
3. Valider le JSON contre un schéma Zod
4. Pré-remplir l'éditeur

**Pourquoi Claude plutôt qu'un regex** : les CVs ont des structures variables, Claude gère les formats exotiques, multi-colonnes, les sections nommées différemment, et la traduction automatique si le CV est dans une autre langue.

**Endpoint**
```
POST /api/import
Content-Type: multipart/form-data
Body: file
Response: { data: {...}, suggestedTemplate: "tech", confidence: 0.92 }
```

**Limites par plan**
- Free : 1 import par mois
- Pro : illimité
- Quota tracking dans `User.importsThisMonth`

---

## 💳 Phase 4 — Plans d'abonnement & paiement (1-2 semaines)

### 4.1 Pricing page (`/pricing`)

**3 plans**

| Plan | Prix | Cible | Limites |
|---|---|---|---|
| **Free** | 0 € | Étudiants, testeurs | 2 CVs max, 3 templates de base, 1 import/mois, watermark discret sur PDF |
| **Pro** | **4,99 €/mois** ou **39 €/an** | Candidats actifs | CVs illimités, **tous les templates**, imports illimités, sans watermark, lettre de motivation, suivi candidatures |
| **Lifetime** | **79 € paiement unique** | Power users | Tout le Pro à vie, support prioritaire, accès aux nouveaux templates en beta |

### 4.2 Stripe integration
**Pourquoi Stripe** : standard du marché, intégration Next.js trivial, gestion webhooks, gestion TVA UE automatique.

**Flow**
1. User clique "Passer Pro" sur `/pricing`
2. Redirect vers **Stripe Checkout** (hosted page, pas besoin de PCI compliance)
3. Webhook `checkout.session.completed` → update `User.plan` en DB
4. Redirect vers `/dashboard?upgraded=true` avec confetti 🎉
5. Customer Portal Stripe pour gérer la résiliation, les factures, les moyens de paiement

**Fichiers**
```
app/
├── pricing/page.jsx
├── api/
│   ├── stripe/
│   │   ├── checkout/route.js       ← crée la session
│   │   ├── portal/route.js         ← Customer Portal
│   │   └── webhook/route.js        ← reçoit les events Stripe
```

**Variables d'env requises**
```
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_...
STRIPE_PRO_MONTHLY_PRICE_ID=price_...
STRIPE_PRO_YEARLY_PRICE_ID=price_...
STRIPE_LIFETIME_PRICE_ID=price_...
```

### 4.3 Feature gating
Middleware qui check le plan avant d'autoriser :
```js
if (resume.templateId not in FREE_TEMPLATES && user.plan === 'FREE') {
  return 402 Payment Required
}
```

Templates Free : `elegant`, `classic`, `minimal`
Templates Pro : tous les autres (8 templates dont Tech, Executive, Consulting, Automation...)

---

## 🎨 Phase 5 — Personnalisation avancée (1 semaine)

### 5.1 Sélecteur de police
**Pourquoi** : aujourd'hui chaque template a sa police hardcodée. Permettre à l'utilisateur de choisir donne un sentiment de contrôle et de personnalisation.

**Polices disponibles** (Google Fonts, gratuites, toutes bien lisibles)

| Catégorie | Polices |
|---|---|
| **Sans-serif modernes** | Inter, Open Sans, Roboto, Montserrat, Poppins, Lato |
| **Sans-serif pro** | Helvetica Neue, Arial, Calibri, Work Sans |
| **Serif élégantes** | Playfair Display, Merriweather, EB Garamond, Lora |
| **Serif traditionnelles** | Georgia, Times New Roman, Cambria |
| **Monospace** | JetBrains Mono, Fira Code, IBM Plex Mono |

**Implémentation**
- Sélecteur `<select>` dans le header à côté du color picker
- CSS variable `--cv-font-family` appliquée au root `.page` de chaque template
- Chargement dynamique via Next.js `next/font/google` avec `display: swap`
- **Polices différentes pour headings vs body** (option avancée pour les pros)
- Sauvegarde dans `Resume.fontFamily` en DB

**Fichier**
```
app/lib/fonts.js       ← catalogue + loader Next font
app/components/FontPicker.jsx
```

### 5.2 Réorganisation des sections (drag & drop)
**Pourquoi** : aujourd'hui l'ordre des sections est fixe dans le code. Certains users veulent mettre Éducation avant Expérience (juniors), ou Compétences en premier (reconversion).

**Stack**
- **dnd-kit** (React moderne, accessible, mobile-friendly) — pas react-beautiful-dnd (deprecated)
- Drag dans le panneau éditeur à gauche
- L'ordre est stocké dans `data.sectionsOrder: ['summary', 'experience', 'education', 'skills', ...]`
- Les templates respectent cet ordre au rendu

**Drop zones aussi pour :**
- Réordonner les expériences dans une section
- Réordonner les bullets d'une mission
- Réordonner les formations

**Fichier**
```
app/components/
├── SortableSectionList.jsx
├── SortableExperience.jsx
└── SortableBullet.jsx
```

### 5.3 Autres personnalisations
- **Espacement global** : compact / normal / aéré (modifie les paddings/margins du template)
- **Taille de base** : petit / normal / grand (80% / 100% / 115%)
- **Photo ronde / carrée / forme libre**
- **Bordure d'accent** personnalisée (fine / épaisse / pointillée / aucune)

---

## 🤖 Phase 6 — IA & valeur ajoutée (1-2 semaines)

### 6.1 Assistant IA (Claude API)
**Pourquoi** : différenciateur majeur vs les concurrents basiques. Les CV Builders payants premium comme Teal, Rezi, Kickresume ont tous des features IA.

**Features IA**
- **"Améliore ma description"** → Claude récrit un bullet vague en bullet impactant avec chiffres
  > *Avant : "Développement d'applications mobiles"*
  > *Après : "Développé 5 applications mobiles iOS/Android, servant 50K+ utilisateurs mensuels"*
- **"Génère ma description"** à partir du titre du poste
- **"Adapte mon CV à cette offre d'emploi"** : upload offre → Claude réordonne les sections, reformule les bullets, suggère des mots-clés manquants
- **"Vérifie la cohérence"** : pointage des dates qui se chevauchent, fautes, formulations passives
- **"Traduction professionnelle"** : FR → EN (ou inverse) avec terminologie métier correcte

**Implémentation**
```
app/api/ai/
├── improve-bullet/route.js
├── generate-description/route.js
├── match-job/route.js
├── check-consistency/route.js
└── translate/route.js
```

Chaque endpoint appelle l'API Claude avec un prompt spécialisé, limité en tokens, et avec rate limiting par user.plan.

### 6.2 Score de compatibilité ATS
**Feature "ATS Score"** : un badge qui donne une note /100 au CV
- Longueur appropriée (pas trop court, pas trop long)
- Mots-clés techniques présents
- Verbes d'action (Développer, Conçu, Livré, Optimisé…)
- Pas d'images ni tableaux complexes dans un template ATS
- Cohérence des formats de dates
- Score par section + suggestions d'amélioration

### 6.3 Optimisation pour une offre spécifique
- Coller l'URL d'une offre LinkedIn/Indeed → parsing → suggestions
- Highlight des compétences manquantes vs celles présentes
- Score de matching

---

## 🔗 Phase 7 — Partage & collaboration (1 semaine)

### 7.1 Lien public partageable
- Générer un slug court : `cvbuilder.app/s/abc123`
- Page publique qui affiche le CV (pas l'éditeur)
- Option "expire après 30 jours"
- Analytics : nombre de vues, IP/pays des visiteurs, temps passé
- **Watermark si plan Free**

### 7.2 Export PNG / JPG
Pour partager sur LinkedIn, dans un email, sur un portfolio.

### 7.3 QR code
- Générer un QR code qui renvoie vers le lien public
- À imprimer sur la version papier du CV
- Le recruteur scanne → arrive sur la version digitale interactive

### 7.4 Collaboration (Pro+)
- Inviter quelqu'un à commenter son CV (mentor, coach, RH)
- Commentaires par section (comme Google Docs)
- Mode "suggestions" avec validation

---

## 📊 Phase 8 — Analytics & croissance (continue)

### 8.1 Analytics produit
- **Plausible** ou **PostHog** (open-source, RGPD-friendly)
- Events à tracker :
  - `landing_cta_clicked`
  - `signup_completed`
  - `template_selected { id }`
  - `resume_created`
  - `export_pdf { template }`
  - `export_docx { template }`
  - `upgrade_clicked`
  - `checkout_started`
  - `subscription_created { plan, amount }`

### 8.2 Tracking des conversions
- Landing → Signup : taux cible 8%
- Signup → Premier CV : taux cible 80%
- Free → Pro : taux cible 3-5%
- Churn mensuel Pro : cible < 10%

### 8.3 Onboarding
- Checklist "Premier CV en 5 étapes"
- Emails d'activation (Resend / Postmark)
- Email "Votre CV est-il à jour ?" tous les 3 mois

---

## 🔒 Phase 9 — Conformité & sécurité

- **RGPD** : politique de confidentialité, bouton export de toutes les données, droit à l'oubli
- **Chiffrement** : données sensibles (téléphone, email) chiffrées au repos
- **Stockage des photos** : via **Cloudinary** ou **Vercel Blob** (pas en base64 en DB)
- **Rate limiting** : Upstash Redis sur les endpoints sensibles (import, AI, export)
- **Backup automatique** quotidien de la DB
- **Audit log** : qui a modifié quoi, quand (pour les plans pros qui veulent la trace)
- **2FA** pour les comptes Pro+

---

## 🌍 Phase 10 — Internationalisation & expansion

### 10.1 Plus de langues
Aujourd'hui : FR / EN.
À ajouter : ES, DE, IT, PT, NL (marché européen), puis AR, ZH pour monde.

### 10.2 Plus de pays & conventions
Aujourd'hui : 8 pays.
À ajouter : ES, IT, PT, NL, JP (photo obligatoire au Japon), IN, AU, NZ, BR, MX.

### 10.3 Templates régionaux
- **Template "Europass"** (standard européen officiel)
- **Template "Rirekisho"** (Japon — très codifié)
- **Template "India"** (avec section "Objective" et "Declaration")

---

## 💡 Idées bonus (quick wins)

- **Dark mode** pour l'éditeur (pas pour le CV qui reste toujours blanc)
- **Mode hors-ligne** : PWA avec service worker, l'éditeur marche sans connexion
- **Shortcuts clavier** : Cmd+S pour sauvegarder, Cmd+K pour recherche globale
- **Templates "à la Stack Overflow"** : formulaire rapide de 10 questions → CV auto-généré
- **Extension Chrome** : "Importer cette offre LinkedIn vers CV Builder"
- **App mobile** (React Native + shared types) pour éditer son CV depuis le métro
- **Intégration LinkedIn** : importer son profil LinkedIn en 1 clic
- **Intégration GitHub** : auto-remplir la section projets depuis les repos publics
- **Gamification** : badges "Profil complet", "10 candidatures envoyées", "Premier entretien"
- **Mode anonyme** : génère une version du CV sans nom/photo pour candidatures anti-discrimination
- **Générateur d'avatars** : si l'user n'a pas de photo pro, générer un avatar stylisé
- **Bibliothèque d'icônes** pour la contact bar (pas juste SVG hardcodés)

---

## 📅 Priorité & ordre d'exécution recommandé

### 🔥 Sprint 1 (semaine 1-2) — **Le plus critique pour convertir**
1. Landing page (1.1)
2. Authentification (1.2)
3. Base de données + sauvegarde CV (1.3 + 2.1 dashboard basique)

### 💰 Sprint 2 (semaine 3-4) — **Monétisation**
4. Pricing page (4.1)
5. Stripe integration (4.2 + 4.3 feature gating)
6. Espace personnel (2.3)

### 🎨 Sprint 3 (semaine 5-6) — **Différenciation**
7. Upload CV PDF/DOCX (3.1) — **feature killer**
8. Sélecteur de police (5.1)
9. Drag & drop sections (5.2)

### 🤖 Sprint 4 (semaine 7-8) — **Valeur Pro**
10. Assistant IA Claude (6.1)
11. ATS Score (6.2)
12. Partage & QR code (7.1-7.3)

### 📈 Sprint 5 (continue) — **Croissance**
13. Analytics & optimisation conversion
14. Nouvelles langues & pays
15. Intégrations (LinkedIn, GitHub)

---

## 💰 Modèle économique prévisionnel

**Hypothèses conservatrices** sur 12 mois :
- 1000 signups/mois (via SEO + contenu)
- 3% conversion Free → Pro = 30 Pro/mois
- Panier moyen : 4,99€/mois
- **MRR après 12 mois** : ~1 500 €/mois
- **Coûts** : Vercel (~40€), Stripe fees (3%), Claude API (~50€), DB (~20€), domaine (~15€/an)
- **Marge nette** : ~1 300 €/mois en rythme de croisière

**Potentiel d'accélération** :
- SEO sur "modele cv [métier]" : trafic organique gratuit
- Affiliation avec écoles / bootcamps
- Partenariats avec coachs emploi
- Version "white label" pour écoles (B2B)

---

## 🛠 Stack technique complète envisagée

| Couche | Techno |
|---|---|
| **Framework** | Next.js 14 (App Router) |
| **Hosting** | Vercel |
| **DB** | Vercel Postgres ou Supabase + Prisma |
| **Auth** | NextAuth v5 (Google, LinkedIn, Magic Link) |
| **Paiement** | Stripe + Stripe Customer Portal |
| **Storage** | Vercel Blob (photos) |
| **Cache / Rate limit** | Upstash Redis |
| **Emails transac.** | Resend ou Postmark |
| **IA** | Anthropic Claude API (Sonnet pour speed, Opus pour qualité) |
| **PDF parsing** | pdf-parse + Claude |
| **DOCX parsing** | mammoth + Claude |
| **DnD** | dnd-kit |
| **Fonts** | next/font/google |
| **Analytics** | Plausible ou PostHog |
| **Errors** | Sentry |
| **Monitoring** | Vercel Analytics natif |

---

## 🎯 Vision 24 mois

Devenir **la référence francophone du CV moderne**, avec :
- 50 000 utilisateurs enregistrés
- 2 000 abonnés Pro actifs
- MRR > 10 000 €
- Templates reconnus par les ATS des grands comptes
- Intégrations avec les plateformes d'emploi (LinkedIn, Welcome to the Jungle, Indeed)
- API publique pour les écoles et coachs

---

*Document vivant — à mettre à jour au fil des sprints.*
*Dernière mise à jour : Sprint 0 — v1.0 déployée sur Vercel.*