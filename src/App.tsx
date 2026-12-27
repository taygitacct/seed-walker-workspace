import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Pencil, Save } from 'lucide-react';
import { WORKSPACE_DOCUMENTS } from './data/documents';
import { getDocumentStats } from './lib/markdownUtils';
import { Sidebar, type WorkspaceSection } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { DocumentReader } from './components/DocumentReader';
import { OverviewView } from './components/OverviewView';
import { StoryboardView } from './components/StoryboardView';
import { ConceptArtView } from './components/ConceptArtView';
import { CastLineageView } from './components/CastLineageView';
import { SystemsView } from './components/SystemsView';
import { SpritePromptsView } from './components/SpritePromptsView';
import { SearchModal } from './components/SearchModal';

const EDITS_STORAGE_KEY = 'seed-walker-doc-edits-v1';
const NOTES_STORAGE_KEY = 'seed-walker-doc-notes-v1';

function readStoredMap(key: string): Record<string, string> {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function App() {
  const [activeSection, setActiveSection] = useState<WorkspaceSection>('concepts');
  const [activeDocId, setActiveDocId] = useState<string>('master-spec');
  const [storyboardIndex, setStoryboardIndex] = useState<number>(0);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const [originals, setOriginals] = useState<Record<string, string>>({});
  const [edits, setEdits] = useState<Record<string, string>>(() =>
    readStoredMap(EDITS_STORAGE_KEY)
  );
  const [notes, setNotes] = useState<Record<string, string>>(() =>
    readStoredMap(NOTES_STORAGE_KEY)
  );
  const [docErrors, setDocErrors] = useState<Record<string, string>>({});
  const [loadingIds, setLoadingIds] = useState<Set<string>>(() => new Set());
  const draftRef = useRef<string>('');

  const activeDoc = useMemo(
    () =>
      WORKSPACE_DOCUMENTS.find((d) => d.id === activeDocId) ??
      WORKSPACE_DOCUMENTS[0],
    [activeDocId]
  );

  const fetchDocument = useCallback(async (docId: string) => {
    const meta = WORKSPACE_DOCUMENTS.find((d) => d.id === docId);
    if (!meta) return;

    setLoadingIds((prev) => {
      const next = new Set(prev);
      next.add(docId);
      return next;
    });

    try {
      const response = await fetch(meta.assetPath);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const text = await response.text();
      setOriginals((prev) => ({ ...prev, [docId]: text }));
      setDocErrors((prev) => {
        if (!(docId in prev)) return prev;
        const next = { ...prev };
        delete next[docId];
        return next;
      });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Failed to fetch markdown file.';
      setDocErrors((prev) => ({
        ...prev,
        [docId]: `Could not load ${meta.canonicalFilename} (${message}).`,
      }));
    } finally {
      setLoadingIds((prev) => {
        const next = new Set(prev);
        next.delete(docId);
        return next;
      });
    }
  }, []);

  // Load the active document immediately, then prefetch the remaining 15 in the background.
  useEffect(() => {
    let cancelled = false;
    const loadAll = async () => {
      await fetchDocument('master-spec');
      if (cancelled) return;
      const rest = WORKSPACE_DOCUMENTS.filter((d) => d.id !== 'master-spec');
      await Promise.all(rest.map((d) => fetchDocument(d.id)));
    };
    loadAll();
    return () => {
      cancelled = true;
    };
  }, [fetchDocument]);

  // Global Cmd/Ctrl+K shortcut for search.
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const effectiveContents = useMemo(() => {
    const merged: Record<string, string> = { ...originals };
    for (const [id, text] of Object.entries(edits)) {
      merged[id] = text;
    }
    return merged;
  }, [originals, edits]);

  const editedDocIds = useMemo(() => {
    const set = new Set<string>();
    for (const [id, text] of Object.entries(edits)) {
      if (originals[id] === undefined || originals[id] !== text) {
        set.add(id);
      }
    }
    return set;
  }, [edits, originals]);

  const totalWords = useMemo(() => {
    return Object.values(effectiveContents).reduce(
      (sum, text) => sum + getDocumentStats(text).words,
      0
    );
  }, [effectiveContents]);

  const persistEdits = (next: Record<string, string>) => {
    setEdits(next);
    try {
      window.localStorage.setItem(EDITS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors cleanly.
    }
  };

  const handleSaveContent = (nextContent: string) => {
    const original = originals[activeDoc.id];
    const nextEdits = { ...edits };
    if (original !== undefined && nextContent === original) {
      delete nextEdits[activeDoc.id];
    } else {
      nextEdits[activeDoc.id] = nextContent;
    }
    persistEdits(nextEdits);
    setIsEditing(false);
  };

  const handleRevertContent = () => {
    const nextEdits = { ...edits };
    delete nextEdits[activeDoc.id];
    persistEdits(nextEdits);
    setIsEditing(false);
  };

  const handleUpdateNote = (nextNote: string) => {
    const next = { ...notes, [activeDoc.id]: nextNote };
    if (!nextNote) delete next[activeDoc.id];
    setNotes(next);
    try {
      window.localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors cleanly.
    }
  };

  const openDocument = (docId: string) => {
    setActiveDocId(docId);
    setActiveSection('documents');
    setIsEditing(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const selectSection = (section: WorkspaceSection) => {
    setActiveSection(section);
    setIsEditing(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const openStoryboard = (frameIndex = 0) => {
    setStoryboardIndex(frameIndex);
    setActiveSection('storyboard');
    setIsEditing(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const breadcrumbs = useMemo(() => {
    if (activeSection === 'documents') {
      return ['Seed-Walker', activeDoc.categoryLabel, activeDoc.shortTitle];
    }
    const labels: Record<Exclude<WorkspaceSection, 'documents'>, string> = {
      overview: 'Overview',
      storyboard: 'Storyboard',
      concepts: 'Concept Art',
      cast: 'Cast Lineage',
      systems: 'Systems & Gear',
      sprites: 'Sprite Prompts',
    };
    return ['Seed-Walker', labels[activeSection]];
  }, [activeSection, activeDoc]);

  const primaryAction =
    activeSection === 'documents' && effectiveContents[activeDoc.id] !== undefined ? (
      isEditing ? (
        <button
          type="button"
          onClick={() => handleSaveContent(draftRef.current)}
          className="inline-flex h-10 sm:h-9 items-center gap-1.5 rounded-md bg-slate-900 px-3.5 text-sm font-medium text-white hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
        >
          <Save className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Save</span>
        </button>
      ) : (
        <button
          type="button"
          onClick={() => setIsEditing(true)}
          className="inline-flex h-10 sm:h-9 items-center gap-1.5 rounded-md bg-slate-900 px-3.5 text-sm font-medium text-white hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
        >
          <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Edit</span>
        </button>
      )
    ) : null;

  return (
    <div className="flex min-h-screen w-full bg-slate-50 text-slate-900">
      <Sidebar
        activeSection={activeSection}
        activeDocId={activeDocId}
        editedDocIds={editedDocIds}
        mobileOpen={mobileNavOpen}
        onCloseMobile={() => setMobileNavOpen(false)}
        onSelectSection={selectSection}
        onSelectDocument={openDocument}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar
          breadcrumbs={breadcrumbs}
          onOpenMobileNav={() => setMobileNavOpen(true)}
          onOpenSearch={() => setSearchOpen(true)}
          primaryAction={primaryAction}
        />

        <main className="flex-1 min-w-0">
          {activeSection === 'documents' && (
            <DocumentReader
              doc={activeDoc}
              content={effectiveContents[activeDoc.id]}
              isLoading={loadingIds.has(activeDoc.id)}
              error={docErrors[activeDoc.id] ?? null}
              isEdited={editedDocIds.has(activeDoc.id)}
              isEditing={isEditing}
              note={notes[activeDoc.id] ?? ''}
              onRetry={() => fetchDocument(activeDoc.id)}
              onSaveContent={handleSaveContent}
              onCancelEdit={() => setIsEditing(false)}
              onRevertContent={handleRevertContent}
              onUpdateNote={handleUpdateNote}
              onOpenStoryboard={() => openStoryboard(0)}
              draftRef={draftRef}
            />
          )}

          {activeSection === 'overview' && (
            <OverviewView
              totalWords={totalWords}
              editedCount={editedDocIds.size}
              onOpenDocument={openDocument}
              onOpenStoryboard={openStoryboard}
            />
          )}

          {activeSection === 'storyboard' && (
            <StoryboardView
              selectedIndex={storyboardIndex}
              onSelectIndex={setStoryboardIndex}
              onOpenDocument={openDocument}
            />
          )}

          {activeSection === 'concepts' && (
            <ConceptArtView onOpenDocument={openDocument} />
          )}

          {activeSection === 'cast' && (
            <CastLineageView onOpenDocument={openDocument} />
          )}

          {activeSection === 'systems' && (
            <SystemsView onOpenDocument={openDocument} />
          )}

          {activeSection === 'sprites' && (
            <SpritePromptsView
              docContents={effectiveContents}
              onOpenDocument={openDocument}
            />
          )}
        </main>
      </div>

      <SearchModal
        isOpen={searchOpen}
        docContents={effectiveContents}
        loadedCount={Object.keys(originals).length}
        onClose={() => setSearchOpen(false)}
        onSelectDocument={openDocument}
      />
    </div>
  );
}

export default App;
