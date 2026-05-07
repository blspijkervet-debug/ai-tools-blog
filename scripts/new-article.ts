#!/usr/bin/env tsx
/**
 * Gebruik: npx tsx scripts/new-article.ts
 *
 * Dit script maakt een nieuw leeg artikel-bestand aan
 * in de juiste format voor de blog.
 */

import fs from "fs";
import path from "path";
import readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function ask(question: string): Promise<string> {
  return new Promise((resolve) => {
    rl.question(question, (answer) => resolve(answer.trim()));
  });
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

const CATEGORIES = [
  "ai-schrijftools",
  "ai-beeldgenerators",
  "ai-chatbots",
  "seo-tools",
  "productiviteit",
  "algemeen",
];

async function main() {
  console.log("\n=== Nieuw artikel aanmaken ===\n");

  const title = await ask("Titel van het artikel: ");
  const description = await ask("Korte beschrijving (meta description): ");

  console.log("\nCategorieën:");
  CATEGORIES.forEach((c, i) => console.log(`  ${i + 1}. ${c}`));
  const catNum = parseInt(await ask("Kies categorie (1-6): ")) - 1;
  const category = CATEGORIES[catNum] ?? "algemeen";

  const tagsInput = await ask('Tags (kommagescheiden, bijv. "jasper, review"): ');
  const tags = tagsInput.split(",").map((t) => t.trim()).filter(Boolean);

  const featured = (await ask("Uitgelicht artikel? (j/n): ")).toLowerCase() === "j";

  const slug = slugify(title);
  const date = new Date().toISOString().split("T")[0];
  const filePath = path.join(process.cwd(), "content/blog", `${slug}.md`);

  const content = `---
title: "${title}"
description: "${description}"
date: "${date}"
category: "${category}"
tags: [${tags.map((t) => `"${t}"`).join(", ")}]
featured: ${featured}
---

Schrijf hier je artikel...

## Eerste Sectie

Tekst hier.

## Tweede Sectie

Tekst hier.

## Conclusie

Slotwoord hier.
`;

  fs.writeFileSync(filePath, content, "utf8");

  console.log(`\n✓ Artikel aangemaakt: content/blog/${slug}.md`);
  console.log(`  URL wordt: /blog/${slug}/`);
  console.log("\nBewerk het bestand en voer dan 'npm run build' uit.\n");

  rl.close();
}

main().catch(console.error);
