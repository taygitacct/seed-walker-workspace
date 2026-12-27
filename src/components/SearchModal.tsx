import { useEffect, useMemo, useRef, useState } from 'react';
import { FileText, Search, X } from 'lucide-react';
import { WORKSPACE_DOCUMENTS } from '../data/documents';
import { searchDocuments } from '../lib/markdownUtils';

interface SearchModalProps {
  isOpen: boolean;
  docContents: Record<string, string>;
  loadedCount: number;
  onClose: () => void;
  onSelectDocument: (docId: string) => void;
}

export function SearchModal({
  isOpen,
  docContents,
  loadedCount,
  onClose,
  onSelectDocument,
}: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      return;
    }
    const timer = window.setTimeout(() => inputRef.current?.focus(), 20);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const searchable = useMemo(
    () =>
      WORKSPACE_DOCUMENTS.map((doc) => ({
        id: doc.id,
        title: doc.title,
        categoryLabel: doc.categoryLabel,
        actLabel: doc.actLabel,
        content: docContents[doc.id] ?? `${doc.title}\n${doc.summary}`,
      })),
    [docContents]
  );

  const results = useMemo(
    () => searchDocuments(searchable, query),
    [searchable, query]
  );

  if (!isOpen) return null;

  const isIndexing = loadedCount < WORKSPACE_DOCUMENTS.length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-900/40 px-4 pt-16 sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-label="Search workspace documents"
    >
      <div className="relative z-10 w-full max-w-2xl overflow-hidden rounded-lg border border-slate-200 bg-white">
        <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3">
          <Search className="h-4 w-4 text-slate-400 shrink-0" aria-hidden="true" />
          <label htmlFor="workspace-search-input" className="sr-only">
            Search all documents
          </label>
          <input
            id="workspace-search-input"
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search across all ${WORKSPACE_DOCUMENTS.length} Seed-Walker documents...`}
            className="flex-1 bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="inline-flex h-8 w-8 items-center justify-center rounded text-slate-500 hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto divide-y divide-slate-100">
          {!query.trim() ? (
            <div className="px-5 py-8 text-center text-sm text-slate-500">
              Try searching for characters, locations, or mechanics such as
              &ldquo;Leviathan-09&rdquo;, &ldquo;Sector 01&rdquo;, &ldquo;Data-Cube&rdquo;, or
              &ldquo;Vespera&rdquo;.
            </div>
          ) : results.length === 0 ? (
            <div className="px-5 py-8 text-center text-sm text-slate-500">
              No documents match &ldquo;{query.trim()}&rdquo;.
            </div>
          ) : (
            results.map((match) => (
              <button
                key={match.docId}
                type="button"
                onClick={() => {
                  onSelectDocument(match.docId);
                  onClose();
                }}
                className="flex w-full items-start gap-3 px-4 py-3.5 text-left hover:bg-slate-50 transition-colors focus-visible:bg-slate-50 focus-visible:outline-none"
              >
                <FileText
                  className="mt-0.5 h-4 w-4 text-slate-400 shrink-0"
                  aria-hidden="true"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-2 text-sm">
                    <span className="font-semibold text-slate-900">
                      {match.title}
                    </span>
                    <span className="text-xs text-slate-500">
                      {match.actLabel} · {match.categoryLabel} ·{' '}
                      <span className="tabular-nums">
                        {match.matchCount} {match.matchCount === 1 ? 'match' : 'matches'}
                      </span>
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {match.snippet}
                  </p>
                </div>
              </button>
            ))
          )}
        </div>

        <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50 px-4 py-2 text-xs text-slate-500">
          <span className="tabular-nums">
            {isIndexing
              ? `Indexing ${loadedCount} of ${WORKSPACE_DOCUMENTS.length} documents`
              : `${WORKSPACE_DOCUMENTS.length} documents indexed`}
          </span>
          <span>Press Esc to close</span>
        </div>
      </div>

      <button
        type="button"
        aria-label="Dismiss search"
        onClick={onClose}
        className="absolute inset-0 z-0"
      />
    </div>
  );
}
