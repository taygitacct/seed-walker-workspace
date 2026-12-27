export interface HeadingItem {
  id: string;
  text: string;
  level: number;
}

export interface DocumentStats {
  words: number;
  readMinutes: number;
  lines: number;
  checkboxesTotal: number;
  checkboxesChecked: number;
}

export interface SearchMatch {
  docId: string;
  title: string;
  categoryLabel: string;
  actLabel: string;
  snippet: string;
  matchCount: number;
}

export function stripLeadingH1(markdown: string): string {
  return markdown.replace(/^\s*#\s+[^\r\n]+(?:\r?\n)+/, '');
}

export function stripInlineMarkdown(text: string): string {
  return text
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/_([^_]+)_/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .trim();
}

export function slugify(text: string): string {
  const clean = stripInlineMarkdown(text)
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
  return clean || 'section';
}

export function extractHeadings(markdown: string): HeadingItem[] {
  const lines = markdown.split(/\r?\n/);
  const headings: HeadingItem[] = [];
  const seen = new Map<string, number>();
  let inFence = false;

  for (const line of lines) {
    if (/^\s*```/.test(line)) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;

    const match = /^(#{1,3})\s+(.+?)\s*#*\s*$/.exec(line);
    if (!match) continue;

    const level = match[1].length;
    const text = stripInlineMarkdown(match[2]);
    if (!text) continue;

    const base = slugify(text);
    const count = seen.get(base) ?? 0;
    seen.set(base, count + 1);
    const id = count === 0 ? base : `${base}-${count}`;

    headings.push({ id, text, level });
  }

  return headings;
}

export function getDocumentStats(markdown: string): DocumentStats {
  const trimmed = markdown.trim();
  if (!trimmed) {
    return {
      words: 0,
      readMinutes: 0,
      lines: 0,
      checkboxesTotal: 0,
      checkboxesChecked: 0,
    };
  }

  const lines = trimmed.split(/\r?\n/);
  const words = trimmed
    .replace(/[#*`_>|[\]()-]/g, ' ')
    .split(/\s+/)
    .filter(Boolean).length;

  let checkboxesTotal = 0;
  let checkboxesChecked = 0;
  for (const line of lines) {
    const cb = /^\s*[-*]\s+\[([ xX])\]\s+/.exec(line);
    if (cb) {
      checkboxesTotal += 1;
      if (cb[1].toLowerCase() === 'x') checkboxesChecked += 1;
    }
  }

  return {
    words,
    readMinutes: Math.max(1, Math.ceil(words / 220)),
    lines: lines.length,
    checkboxesTotal,
    checkboxesChecked,
  };
}

export function toggleCheckboxAtIndex(markdown: string, targetIndex: number): string {
  if (targetIndex < 0) return markdown;
  const lines = markdown.split(/\r?\n/);
  let current = 0;

  const updated = lines.map((line) => {
    const match = /^(\s*[-*]\s+\[)([ xX])(\]\s+.*)$/.exec(line);
    if (!match) return line;
    if (current === targetIndex) {
      current += 1;
      const nextMark = match[2].toLowerCase() === 'x' ? ' ' : 'x';
      return `${match[1]}${nextMark}${match[3]}`;
    }
    current += 1;
    return line;
  });

  return updated.join('\n');
}

export interface SearchableDoc {
  id: string;
  title: string;
  categoryLabel: string;
  actLabel: string;
  content: string;
}

export function searchDocuments(docs: SearchableDoc[], rawQuery: string): SearchMatch[] {
  const query = rawQuery.trim().toLowerCase();
  if (!query) return [];

  const results: SearchMatch[] = [];

  for (const doc of docs) {
    const haystack = doc.content.toLowerCase();
    const titleMatch = doc.title.toLowerCase().includes(query);
    let idx = haystack.indexOf(query);
    if (idx === -1 && !titleMatch) continue;

    let matchCount = titleMatch ? 1 : 0;
    let firstIdx = idx;
    while (idx !== -1) {
      matchCount += 1;
      idx = haystack.indexOf(query, idx + query.length);
    }

    let snippet = '';
    if (firstIdx !== -1) {
      const start = Math.max(0, firstIdx - 70);
      const end = Math.min(doc.content.length, firstIdx + query.length + 110);
      const rawSlice = doc.content.slice(start, end).replace(/\s+/g, ' ').trim();
      snippet = `${start > 0 ? '…' : ''}${stripInlineMarkdown(rawSlice)}${end < doc.content.length ? '…' : ''}`;
    } else {
      snippet = stripInlineMarkdown(doc.content.slice(0, 140).replace(/\s+/g, ' ').trim()) + '…';
    }

    results.push({
      docId: doc.id,
      title: doc.title,
      categoryLabel: doc.categoryLabel,
      actLabel: doc.actLabel,
      snippet,
      matchCount,
    });
  }

  return results.sort((a, b) => {
    const aTitle = a.title.toLowerCase().includes(query) ? 1 : 0;
    const bTitle = b.title.toLowerCase().includes(query) ? 1 : 0;
    if (aTitle !== bTitle) return bTitle - aTitle;
    return b.matchCount - a.matchCount;
  });
}
