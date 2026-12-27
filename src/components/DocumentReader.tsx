import { useEffect, useMemo, useState, type MutableRefObject } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import {
  Check,
  Clapperboard,
  Copy,
  Download,
  RotateCcw,
} from 'lucide-react';
import { ACT_ACCENT_TEXT, type WorkspaceDocument } from '../data/documents';
import {
  extractHeadings,
  getDocumentStats,
  stripLeadingH1,
  toggleCheckboxAtIndex,
} from '../lib/markdownUtils';

interface DocumentReaderProps {
  doc: WorkspaceDocument;
  content: string | undefined;
  isLoading: boolean;
  error: string | null;
  isEdited: boolean;
  isEditing: boolean;
  note: string;
  onRetry: () => void;
  onSaveContent: (nextContent: string) => void;
  onCancelEdit: () => void;
  onRevertContent: () => void;
  onUpdateNote: (nextNote: string) => void;
  onOpenStoryboard: () => void;
  draftRef: MutableRefObject<string>;
}

export function DocumentReader({
  doc,
  content,
  isLoading,
  error,
  isEdited,
  isEditing,
  note,
  onRetry,
  onSaveContent,
  onCancelEdit,
  onRevertContent,
  onUpdateNote,
  onOpenStoryboard,
  draftRef,
}: DocumentReaderProps) {
  const [draft, setDraft] = useState(content ?? '');
  const [copiedPath, setCopiedPath] = useState(false);

  useEffect(() => {
    setDraft(content ?? '');
    draftRef.current = content ?? '';
  }, [doc.id, isEditing, content, draftRef]);

  const activeText = isEditing ? draft : content ?? '';
  const renderedMarkdown = useMemo(() => stripLeadingH1(activeText), [activeText]);
  const headings = useMemo(() => extractHeadings(renderedMarkdown), [renderedMarkdown]);
  const stats = useMemo(() => getDocumentStats(activeText), [activeText]);
  const tocHeadings = useMemo(
    () => headings.filter((h) => h.level === 2 || h.level === 3),
    [headings]
  );

  const handleDownload = () => {
    const blob = new Blob([activeText], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = doc.canonicalFilename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const handleCopyMarkdown = async () => {
    try {
      await navigator.clipboard.writeText(activeText);
      setCopiedPath(true);
      window.setTimeout(() => setCopiedPath(false), 1800);
    } catch {
      setCopiedPath(false);
    }
  };

  const handleToggleCheckbox = (idx: number) => {
    if (content === undefined) return;
    const next = toggleCheckboxAtIndex(content, idx);
    onSaveContent(next);
  };

  if (isLoading && content === undefined) {
    return (
      <div className="mx-auto max-w-4xl px-6 py-10 space-y-6" aria-busy="true">
        <div className="space-y-3">
          <div className="h-4 w-48 rounded bg-slate-200 animate-pulse" />
          <div className="h-9 w-2/3 rounded bg-slate-200 animate-pulse" />
          <div className="h-4 w-full max-w-xl rounded bg-slate-100 animate-pulse" />
        </div>
        <div className="border-t border-slate-200 pt-6 space-y-3">
          <div className="h-4 w-full rounded bg-slate-100 animate-pulse" />
          <div className="h-4 w-11/12 rounded bg-slate-100 animate-pulse" />
          <div className="h-4 w-4/5 rounded bg-slate-100 animate-pulse" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-16 text-center space-y-4">
        <h1 className="font-display text-2xl font-bold text-slate-900">
          Unable to load document
        </h1>
        <p className="text-sm text-slate-600">{error}</p>
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex items-center rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
        >
          Try again
        </button>
      </div>
    );
  }

  let headingCursor = 0;
  let checkboxCursor = 0;
  const nextHeadingId = () => {
    const id = headings[headingCursor]?.id;
    headingCursor += 1;
    return id;
  };

  return (
    <div className="mx-auto flex w-full max-w-[1320px] items-start gap-10 px-4 py-8 sm:px-6 lg:px-10">
      <article className="min-w-0 flex-1 bg-white border border-slate-200 rounded-lg px-6 py-8 sm:px-10 sm:py-10">
        <header className="border-b border-slate-200 pb-6 mb-8">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
            <span className={`font-semibold ${ACT_ACCENT_TEXT[doc.act]}`}>
              {doc.actLabel}
            </span>
            <span aria-hidden="true">·</span>
            <span>{doc.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{stats.words.toLocaleString()} words</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{stats.readMinutes} min read</span>
            {stats.checkboxesTotal > 0 && (
              <>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">
                  {stats.checkboxesChecked}/{stats.checkboxesTotal} tasks
                </span>
              </>
            )}
            {isEdited && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-amber-700">
                  Unsynced local edit
                </span>
              </>
            )}
          </div>

          <h1 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 headline-balance">
            {doc.title}
          </h1>
          <p className="mt-2 text-sm text-slate-600 max-w-2xl leading-relaxed">
            {doc.summary}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-slate-600">
            <button
              type="button"
              onClick={handleCopyMarkdown}
              className="inline-flex items-center gap-1.5 font-medium text-slate-700 hover:text-slate-900 transition-colors whitespace-nowrap"
            >
              {copiedPath ? (
                <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{copiedPath ? 'Copied markdown' : 'Copy markdown'}</span>
            </button>

            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex items-center gap-1.5 font-medium text-slate-700 hover:text-slate-900 transition-colors whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download .md</span>
            </button>

            {(doc.id === 'master-spec' || doc.id === 'act1-script') && (
              <button
                type="button"
                onClick={onOpenStoryboard}
                className="inline-flex items-center gap-1.5 font-medium text-amber-800 hover:text-amber-950 transition-colors whitespace-nowrap"
              >
                <Clapperboard className="h-3.5 w-3.5" aria-hidden="true" />
                <span>View opening storyboard (6 frames)</span>
              </button>
            )}

            {isEdited && (
              <button
                type="button"
                onClick={onRevertContent}
                className="inline-flex items-center gap-1.5 font-medium text-amber-700 hover:text-amber-900 transition-colors whitespace-nowrap"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Revert to original</span>
              </button>
            )}
          </div>
        </header>

        {isEditing ? (
          <div className="space-y-4">
            <label
              htmlFor="markdown-editor"
              className="block text-xs font-semibold text-slate-600"
            >
              Markdown source ({doc.canonicalFilename})
            </label>
            <textarea
              id="markdown-editor"
              value={draft}
              onChange={(e) => {
                setDraft(e.target.value);
                draftRef.current = e.target.value;
              }}
              rows={28}
              spellCheck={false}
              className="w-full rounded-md border border-slate-300 bg-slate-50 p-4 font-mono text-sm leading-relaxed text-slate-900 focus:border-slate-900 focus:bg-white focus:outline-none"
            />
            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onCancelEdit}
                className="rounded-md border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => onSaveContent(draft)}
                className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 whitespace-nowrap"
              >
                Save changes
              </button>
            </div>
          </div>
        ) : (
          <div className="max-w-[72ch] text-[15px] leading-[1.7] text-slate-800">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                h1: ({ children }) => (
                  <h1
                    id={nextHeadingId()}
                    className="font-display text-2xl font-bold tracking-tight text-slate-900 mt-10 mb-4 first:mt-0 scroll-mt-20 headline-balance"
                  >
                    {children}
                  </h1>
                ),
                h2: ({ children }) => (
                  <h2
                    id={nextHeadingId()}
                    className="font-display text-lg font-bold tracking-tight text-slate-900 mt-10 mb-3 pb-2 border-b border-slate-200 scroll-mt-20 headline-balance"
                  >
                    {children}
                  </h2>
                ),
                h3: ({ children }) => (
                  <h3
                    id={nextHeadingId()}
                    className="font-display text-base font-bold text-slate-900 mt-7 mb-2 scroll-mt-20"
                  >
                    {children}
                  </h3>
                ),
                p: ({ children }) => (
                  <p className="my-3.5 text-slate-700 leading-[1.72]">{children}</p>
                ),
                ul: ({ children }) => (
                  <ul className="my-3.5 list-disc pl-6 space-y-1.5 text-slate-700">
                    {children}
                  </ul>
                ),
                ol: ({ children }) => (
                  <ol className="my-3.5 list-decimal pl-6 space-y-1.5 text-slate-700">
                    {children}
                  </ol>
                ),
                li: ({ children, className }) => {
                  const isTask = className?.includes('task-list-item');
                  return (
                    <li
                      className={
                        isTask
                          ? 'list-none -ml-6 flex items-start gap-2.5 leading-relaxed'
                          : 'leading-relaxed'
                      }
                    >
                      {children}
                    </li>
                  );
                },
                input: ({ type, checked }) => {
                  if (type !== 'checkbox') return null;
                  const idx = checkboxCursor;
                  checkboxCursor += 1;
                  return (
                    <input
                      type="checkbox"
                      checked={Boolean(checked)}
                      onChange={() => handleToggleCheckbox(idx)}
                      aria-label={`Toggle task ${idx + 1}`}
                      className="mt-1 h-4 w-4 rounded border-slate-300 text-slate-900 focus:ring-slate-900 cursor-pointer shrink-0"
                    />
                  );
                },
                blockquote: ({ children }) => (
                  <blockquote className="my-5 rounded-md border border-slate-200 bg-slate-50 px-5 py-3.5 text-sm text-slate-700">
                    {children}
                  </blockquote>
                ),
                hr: () => <hr className="my-8 border-slate-200" />,
                strong: ({ children }) => (
                  <strong className="font-semibold text-slate-900">{children}</strong>
                ),
                em: ({ children }) => (
                  <em className="italic text-slate-700">{children}</em>
                ),
                code: ({ children, className }) => {
                  const isBlock = Boolean(className);
                  if (isBlock) {
                    return (
                      <code className="block font-mono text-[13px] leading-relaxed text-slate-800 whitespace-pre-wrap">
                        {children}
                      </code>
                    );
                  }
                  return (
                    <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[13px] text-slate-800 break-words">
                      {children}
                    </code>
                  );
                },
                pre: ({ children }) => (
                  <pre className="my-4 overflow-x-auto rounded-md border border-slate-200 bg-slate-50 p-4">
                    {children}
                  </pre>
                ),
                table: ({ children }) => (
                  <div className="my-6 overflow-x-auto border border-slate-200 rounded-md">
                    <table className="w-full border-collapse text-left text-sm">
                      {children}
                    </table>
                  </div>
                ),
                thead: ({ children }) => (
                  <thead className="bg-slate-50 border-b border-slate-200">
                    {children}
                  </thead>
                ),
                th: ({ children }) => (
                  <th className="px-3.5 py-2.5 text-xs font-semibold text-slate-700 align-top whitespace-nowrap">
                    {children}
                  </th>
                ),
                td: ({ children }) => (
                  <td className="px-3.5 py-2.5 text-slate-700 align-top border-t border-slate-200 leading-relaxed">
                    {children}
                  </td>
                ),
              }}
            >
              {renderedMarkdown}
            </ReactMarkdown>
          </div>
        )}

        <details className="xl:hidden mt-10 border-t border-slate-200 pt-5">
          <summary className="cursor-pointer text-xs font-semibold text-slate-700 select-none">
            Document notes{note.trim() ? ' (saved)' : ''}
          </summary>
          <div className="mt-3">
            <label htmlFor="doc-scratchpad-mobile" className="sr-only">
              Document notes
            </label>
            <textarea
              id="doc-scratchpad-mobile"
              value={note}
              onChange={(e) => onUpdateNote(e.target.value)}
              placeholder="Add revision notes for this file. Saved locally in your browser."
              rows={4}
              className="w-full rounded-md border border-slate-200 bg-slate-50 p-3 text-xs leading-relaxed text-slate-800 placeholder:text-slate-400 focus:border-slate-900 focus:bg-white focus:outline-none"
            />
          </div>
        </details>
      </article>

      <aside className="hidden xl:block w-[256px] shrink-0 sticky top-20 space-y-6">
        {tocHeadings.length > 0 && (
          <div>
            <h2 className="text-xs font-semibold text-slate-500 mb-2.5">
              On this page
            </h2>
            <nav aria-label="Table of contents" className="max-h-[42vh] overflow-y-auto pr-2">
              <ul className="space-y-1.5 border-t border-slate-200 pt-2.5">
                {tocHeadings.map((h) => (
                  <li key={h.id}>
                    <a
                      href={`#${h.id}`}
                      className={`block text-xs leading-snug text-slate-600 hover:text-slate-900 transition-colors ${
                        h.level === 3 ? 'pl-3 text-slate-500' : 'font-medium'
                      }`}
                    >
                      {h.text}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        )}

        <div className="border-t border-slate-200 pt-5">
          <label
            htmlFor="doc-scratchpad"
            className="block text-xs font-semibold text-slate-500 mb-2"
          >
            Document notes
          </label>
          <textarea
            id="doc-scratchpad"
            value={note}
            onChange={(e) => onUpdateNote(e.target.value)}
            placeholder="Add revision notes for this file. Saved locally in your browser."
            rows={5}
            className="w-full rounded-md border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-800 placeholder:text-slate-400 focus:border-slate-900 focus:outline-none"
          />
        </div>

        <div className="border-t border-slate-200 pt-4 text-xs text-slate-500 space-y-1">
          <div className="font-semibold text-slate-600">Source file</div>
          <div
            title={doc.canonicalFilename}
            className="font-mono text-[11px] leading-relaxed text-slate-500 truncate"
          >
            {doc.canonicalFilename}
          </div>
        </div>
      </aside>
    </div>
  );
}
