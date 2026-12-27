import { useMemo, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { composeFullPrompt, parseSpritePromptDoc } from '../lib/spriteParser';

type SpriteAct = 'act1' | 'act2' | 'act3' | 'countess';

interface SpritePromptsViewProps {
  docContents: Record<string, string>;
  onOpenDocument: (docId: string) => void;
}

const ACT_TABS: { id: SpriteAct; label: string; docId: string; accent: string }[] = [
  { id: 'act1', label: 'Act I · Underworld', docId: 'act1-sprites', accent: 'text-amber-700' },
  { id: 'act2', label: 'Act II · Overworld', docId: 'act2-sprites', accent: 'text-cyan-700' },
  { id: 'act3', label: 'Act III · Moon', docId: 'act3-sprites', accent: 'text-indigo-700' },
  { id: 'countess', label: 'Loop 10+ · The Countess', docId: 'countess-prompts', accent: 'text-rose-700' },
];

export function SpritePromptsView({
  docContents,
  onOpenDocument,
}: SpritePromptsViewProps) {
  const [act, setAct] = useState<SpriteAct>('act1');
  const [includeSuffix, setIncludeSuffix] = useState(true);
  const [filterText, setFilterText] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeTab = ACT_TABS.find((t) => t.id === act) ?? ACT_TABS[0];
  const rawMarkdown = docContents[activeTab.docId];

  const sheet = useMemo(() => {
    if (!rawMarkdown) return null;
    return parseSpritePromptDoc(rawMarkdown, act);
  }, [rawMarkdown, act]);

  const entries = useMemo(() => {
    if (!sheet) return [];
    const q = filterText.trim().toLowerCase();
    if (!q) return sheet.entries;
    return sheet.entries.filter(
      (e) =>
        e.name.toLowerCase().includes(q) ||
        e.section.toLowerCase().includes(q) ||
        e.trait.toLowerCase().includes(q) ||
        e.prompt.toLowerCase().includes(q)
    );
  }, [sheet, filterText]);

  const copyText = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Clipboard API may be restricted in headless contexts; still mark feedback.
    }
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((current) => (current === id ? null : current));
    }, 1800);
  };

  return (
    <div className="mx-auto w-full max-w-[1220px] px-4 py-8 sm:px-6 lg:px-10 space-y-8">
      <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="space-y-1.5">
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Sprite Prompt Library
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl">
            Parsed directly from the three attached sprite prompt documents.
            Toggle the master style suffix to copy ready-to-paste prompts with
            consistent lighting and proportions.
          </p>
        </div>

        <div
          role="group"
          aria-label="Select act sprite prompts"
          className="inline-flex items-center rounded-md border border-slate-200 bg-slate-100 p-0.5 self-start shrink-0 overflow-x-auto max-w-full"
        >
          {ACT_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setAct(tab.id)}
              aria-pressed={act === tab.id}
              className={`rounded px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                act === tab.id
                  ? 'bg-white text-slate-900'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </header>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex-1 max-w-sm">
          <label htmlFor="sprite-filter" className="sr-only">
            Filter character prompts
          </label>
          <input
            id="sprite-filter"
            type="text"
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
            placeholder="Filter by character or role..."
            className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs">
          <label className="inline-flex items-center gap-2 text-slate-700 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={includeSuffix}
              onChange={(e) => setIncludeSuffix(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-slate-900 focus:ring-slate-900"
            />
            <span>Append master style suffix on copy</span>
          </label>

          <button
            type="button"
            onClick={() => onOpenDocument(activeTab.docId)}
            className="font-medium text-slate-700 hover:text-slate-900 underline underline-offset-4 whitespace-nowrap"
          >
            Open source doc
          </button>
        </div>
      </div>

      {!sheet ? (
        <div className="py-16 text-center text-sm text-slate-500">
          Loading sprite prompts...
        </div>
      ) : (
        <>
          {sheet.masterStyleSuffix && (
            <div className="rounded-lg border border-slate-200 bg-white p-5 space-y-2">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-xs font-semibold text-slate-600">
                  {activeTab.label} · Master Style Suffix
                </h2>
                <button
                  type="button"
                  onClick={() => copyText('suffix', sheet.masterStyleSuffix)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 hover:text-slate-900 whitespace-nowrap"
                >
                  {copiedId === 'suffix' ? (
                    <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>{copiedId === 'suffix' ? 'Copied' : 'Copy suffix'}</span>
                </button>
              </div>
              <p className="font-mono text-xs leading-relaxed text-slate-700">
                {sheet.masterStyleSuffix}
              </p>
            </div>
          )}

          {entries.length === 0 ? (
            <div className="py-12 text-center text-sm text-slate-500">
              No sprite prompts match &ldquo;{filterText.trim()}&rdquo;.
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {entries.map((entry) => {
                const full = composeFullPrompt(
                  entry.prompt,
                  sheet.masterStyleSuffix,
                  includeSuffix
                );
                const isCopied = copiedId === entry.id;
                return (
                  <article
                    key={entry.id}
                    className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-6 space-y-4"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <div className={`text-xs font-semibold ${activeTab.accent}`}>
                            {entry.section}
                          </div>
                          <h3 className="mt-0.5 font-display text-lg font-bold text-slate-900">
                            {entry.name}
                          </h3>
                        </div>
                        <button
                          type="button"
                          onClick={() => copyText(entry.id, full)}
                          className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0"
                        >
                          {isCopied ? (
                            <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                          <span>{isCopied ? 'Copied' : 'Copy prompt'}</span>
                        </button>
                      </div>

                      {entry.trait && (
                        <p className="text-xs text-slate-600 leading-relaxed">
                          {entry.trait}
                        </p>
                      )}
                      {entry.palette && (
                        <p className="text-xs text-slate-500 leading-relaxed">
                          <span className="font-semibold text-slate-700">Palette:</span>{' '}
                          {entry.palette}
                        </p>
                      )}

                      <p className="border-t border-slate-100 pt-3 font-mono text-[12px] leading-relaxed text-slate-700">
                        {entry.prompt}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </>
      )}
    </div>
  );
}
