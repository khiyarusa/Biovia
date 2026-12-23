import { ATLAS_ITEMS } from '@/content/atlas';
import { ORGANELLES } from '@/content/cells';
import { SPECIES } from '@/content/ecology';
import { GLOSSARY } from '@/content/glossary';
import { MISSIONS } from '@/content/missions';

export type SearchType = 'part' | 'organelle' | 'species' | 'term' | 'mission';

export interface SearchRecord {
  id: string;
  type: SearchType;
  title: { en: string; fa: string };
  subtitle: { en: string; fa: string };
  keywords: string[];
  href: string;
}

export interface SearchResult extends SearchRecord {
  score: number;
}

export function normalizeSearch(text: string): string {
  return text
    .toLowerCase()
    .replace(/[\u064A\u0649]/g, 'ی')
    .replace(/[\u0643]/g, 'ک')
    .replace(/[\u200C\u200F\u200E]/g, ' ')
    .replace(/[\u064B-\u065F]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

let cachedIndex: SearchRecord[] | null = null;

export function buildSearchIndex(): SearchRecord[] {
  if (cachedIndex) return cachedIndex;
  const records: SearchRecord[] = [];
  for (const item of ATLAS_ITEMS) {
    records.push({
      id: `part-${item.id}`,
      type: 'part',
      title: item.plainName,
      subtitle: {
        en: `${item.scientificName} — ${item.function.en}`,
        fa: `${item.scientificName} — ${item.function.fa}`,
      },
      keywords: [item.scientificName, item.function.en, item.function.fa],
      href: '#/explore/body',
    });
  }
  for (const o of ORGANELLES) {
    records.push({
      id: `organelle-${o.id}`,
      type: 'organelle',
      title: o.plainName,
      subtitle: o.function,
      keywords: [o.scientificName, o.funFact.en, o.funFact.fa, o.note?.en ?? '', o.note?.fa ?? ''],
      href: '#/explore/cell',
    });
  }
  for (const s of SPECIES) {
    records.push({
      id: `species-${s.id}`,
      type: 'species',
      title: s.name,
      subtitle: s.note,
      keywords: [s.role, ...s.habitats],
      href: '#/explore/ecology',
    });
  }
  for (const g of GLOSSARY) {
    records.push({
      id: `term-${g.id}`,
      type: 'term',
      title: g.term,
      subtitle: g.definition,
      keywords: [g.example.en, g.example.fa],
      href: '#/library',
    });
  }
  for (const m of MISSIONS) {
    records.push({
      id: `mission-${m.id}`,
      type: 'mission',
      title: m.title,
      subtitle: m.goal,
      keywords: [m.topic, m.path, ...m.hints.flatMap((h) => [h.en, h.fa])],
      href: '#/missions',
    });
  }
  cachedIndex = records;
  return records;
}

function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  const dp = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let prev = dp[0]!;
    dp[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const temp = dp[j]!;
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[j] = Math.min(dp[j]! + 1, dp[j - 1]! + 1, prev + cost);
      prev = temp;
    }
  }
  return dp[b.length]!;
}

function isSubsequence(query: string, text: string): boolean {
  let qi = 0;
  for (let i = 0; i < text.length && qi < query.length; i++) {
    if (text[i] === query[qi]) qi++;
  }
  return qi === query.length;
}

function fieldScore(query: string, text: string): number {
  if (!text) return 0;
  const norm = normalizeSearch(text);
  if (norm === query) return 100;
  if (norm.startsWith(query)) return 80;
  if (norm.split(' ').some((word) => word.startsWith(query))) return 70;
  if (norm.includes(query)) return 55;
  if (query.length >= 3) {
    for (const word of norm.split(' ')) {
      if (Math.abs(word.length - query.length) <= 2) {
        const dist = levenshtein(query, word);
        if (dist <= 2) return 40 - dist * 8;
      }
    }
    if (isSubsequence(query, norm)) return 18;
  }
  return 0;
}

export function searchContent(
  rawQuery: string,
  records: SearchRecord[] = buildSearchIndex(),
  limit = 20,
): SearchResult[] {
  const query = normalizeSearch(rawQuery);
  if (query.length < 1) return [];
  const results: SearchResult[] = [];
  for (const rec of records) {
    const score = Math.max(
      fieldScore(query, rec.title.en) * 1.2,
      fieldScore(query, rec.title.fa) * 1.2,
      fieldScore(query, rec.subtitle.en),
      fieldScore(query, rec.subtitle.fa),
      ...rec.keywords.map((k) => fieldScore(query, k) * 0.8),
    );
    if (score > 0) results.push({ ...rec, score: Number(score.toFixed(1)) });
  }
  return results
    .sort((a, b) => b.score - a.score || a.title.en.localeCompare(b.title.en))
    .slice(0, limit);
}
