import type { ActScope } from '../data/documents';
import { slugify, stripInlineMarkdown } from './markdownUtils';

export type SpritePromptScope = Exclude<ActScope, 'all'> | 'countess';

export interface ParsedSpritePrompt {
  id: string;
  act: SpritePromptScope;
  actLabel: string;
  section: string;
  name: string;
  trait: string;
  palette: string;
  prompt: string;
}

export interface ParsedSpriteSheet {
  act: SpritePromptScope;
  masterStyleSuffix: string;
  entries: ParsedSpritePrompt[];
}

const ACT_LABELS: Record<SpritePromptScope, string> = {
  act1: 'Act I',
  act2: 'Act II',
  act3: 'Act III',
  countess: 'Loop 10+',
};

export function parseSpritePromptDoc(
  markdown: string,
  act: SpritePromptScope
): ParsedSpriteSheet {
  const lines = markdown.split(/\r?\n/);
  let masterStyleSuffix = '';
  let currentSection = '';
  let currentName = '';
  let currentTrait = '';
  let currentPalette = '';
  let currentPromptLines: string[] = [];
  let inPromptBlock = false;
  const entries: ParsedSpritePrompt[] = [];

  const flush = () => {
    if (!currentName || currentPromptLines.length === 0) return;
    const joined = currentPromptLines
      .join(' ')
      .replace(/^>\s*/g, '')
      .replace(/`/g, '')
      .replace(/\s+/g, ' ')
      .trim();
    if (joined) {
      entries.push({
        id: `${act}-${slugify(currentName)}`,
        act,
        actLabel: ACT_LABELS[act],
        section: currentSection || 'Characters',
        name: stripInlineMarkdown(currentName),
        trait: stripInlineMarkdown(currentTrait),
        palette: stripInlineMarkdown(currentPalette),
        prompt: joined,
      });
    }
    currentName = '';
    currentTrait = '';
    currentPalette = '';
    currentPromptLines = [];
    inPromptBlock = false;
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();

    if (/^>\s*\*\*Style Suffix:\*\*/i.test(line)) {
      const codeMatch = /`([^`]+)`/.exec(line);
      if (codeMatch) {
        masterStyleSuffix = codeMatch[1].trim();
      } else {
        masterStyleSuffix = line.replace(/^>\s*\*\*Style Suffix:\*\*/i, '').trim();
      }
      continue;
    }

    const h2 = /^##\s+(.+)$/.exec(line);
    if (h2) {
      flush();
      const label = stripInlineMarkdown(h2[1]).replace(/^\d+\.\s*/, '');
      currentSection = label
        .toLowerCase()
        .replace(/\b\w/g, (c) => c.toUpperCase())
        .replace(/\bNpc(s)?\b/g, 'NPC$1')
        .replace(/\bAi\b/g, 'AI')
        .replace(/\bP\.I\.P\.\b/g, 'P.I.P.');
      continue;
    }

    const h3 = /^###\s+(.+)$/.exec(line);
    if (h3) {
      flush();
      currentName = h3[1].trim();
      continue;
    }

    if (!currentName) continue;

    if (/^\*\s+\*\*(Visual Role|Soul-Thread Trait):\*\*/i.test(line)) {
      inPromptBlock = false;
      currentTrait = line.replace(/^\*\s+\*\*(Visual Role|Soul-Thread Trait):\*\*/i, '').trim();
      continue;
    }

    if (/^\*\s+\*\*Color Palette:\*\*/i.test(line)) {
      inPromptBlock = false;
      currentPalette = line.replace(/^\*\s+\*\*Color Palette:\*\*/i, '').trim();
      continue;
    }

    if (/^\*\s+\*\*Prompt:\*\*/i.test(line)) {
      inPromptBlock = true;
      const inline = line.replace(/^\*\s+\*\*Prompt:\*\*/i, '').trim();
      if (inline) currentPromptLines.push(inline);
      continue;
    }

    if (inPromptBlock) {
      if (line.startsWith('>')) {
        currentPromptLines.push(line.replace(/^>\s*/, ''));
      } else if (line === '' && currentPromptLines.length > 0) {
        inPromptBlock = false;
      }
    }
  }

  flush();

  return { act, masterStyleSuffix, entries };
}

export function composeFullPrompt(
  prompt: string,
  suffix: string,
  includeSuffix: boolean
): string {
  const cleanPrompt = prompt.trim();
  const cleanSuffix = suffix.trim();
  if (!includeSuffix || !cleanSuffix) return cleanPrompt;
  return `${cleanPrompt}, ${cleanSuffix}`;
}
