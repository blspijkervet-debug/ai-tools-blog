# AI Tools Blog NL — Jouw Weg naar €50/dag

Een geautomatiseerde affiliate blog over AI tools voor Nederlandstaligen.

---

## STAP 1: Site Online Zetten (30 minuten, gratis)

### 1a. GitHub account aanmaken
Ga naar [github.com](https://github.com) → klik "Sign up" → volg de stappen.

### 1b. Repository aanmaken op GitHub
1. Klik op "New repository" (groene knop)
2. Naam: `ai-tools-blog`
3. Kies "Private" (je kiest zelf)
4. Klik "Create repository"

### 1c. Code uploaden naar GitHub
Open Terminal in de map `ai-tools-blog` en voer uit:
```bash
git remote add origin https://github.com/JOUW_GEBRUIKERSNAAM/ai-tools-blog.git
git branch -M main
git push -u origin main
```

### 1d. Vercel account aanmaken
1. Ga naar [vercel.com](https://vercel.com)
2. Klik "Sign Up" → kies "Continue with GitHub"
3. Autoriseer Vercel

### 1e. Site deployen op Vercel
1. Klik "Add New → Project"
2. Selecteer je `ai-tools-blog` repository
3. Alles staat al goed ingesteld → klik "Deploy"
4. Na 2 minuten is je site live op een vercel.app URL!

### 1f. Eigen domeinnaam (optioneel, ~€10/jaar)
In Vercel: Settings → Domains → voeg jouw domeinnaam toe.

---

## STAP 2: Affiliate Programma's Aanmelden (15 minuten)

Meld je aan bij 2-3 programma's:

| Programma | Aanmelden via | Commissie |
|---|---|---|
| Bol.com | partnernetwork.bol.com | 4-8% |
| Jasper AI | jasper.ai/affiliates | 30% recurring |
| Writesonic | writesonic.com/affiliates | 30% recurring |
| Semrush | semrush.com/kb/partner | $200 per sale |

---

## STAP 3: Affiliate IDs Invullen

Nadat je bent goedgekeurd, bewerk `affiliate.config.ts`:

```typescript
jasper: {
  affiliateParam: "?via=JOUW_ECHTE_ID", // ← verander dit
},
```

Doe een nieuwe push naar GitHub — Vercel deployt automatisch.

---

## Nieuwe Artikelen Toevoegen

```bash
npm run new-article
```

Volg de prompts en bewerk daarna het aangemaakte `.md` bestand.

Of maak handmatig een bestand in `content/blog/` met deze structuur:

```markdown
---
title: "Jouw Titel"
description: "Korte beschrijving voor Google"
date: "2025-01-01"
category: "ai-schrijftools"
tags: ["jasper", "review"]
featured: false
---

Jouw artikel tekst hier...
```

---

## Tijdlijn naar €50/dag

| Periode | Verwachting |
|---|---|
| Week 1 | Site live, 24 artikelen gepubliceerd |
| Maand 1-2 | Google begint te indexeren, eerste kleine inkomsten |
| Maand 3-4 | 100-200 bezoekers/dag, €5-15/dag |
| Maand 5-6 | 300-500 bezoekers/dag, €30-60/dag |

**Tip:** Publiceer elke week 2-3 nieuwe artikelen voor snellere groei.

---

## Lokaal Testen

```bash
npm run dev
```

Open http://localhost:3000

## Bouwen

```bash
npm run build
```
