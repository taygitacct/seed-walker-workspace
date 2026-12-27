import { useState } from 'react';
import {
  BookOpen,
  ChevronDown,
  ChevronRight,
  Clapperboard,
  Compass,
  FileText,
  Images,
  Layers,
  Palette,
  Users,
  X,
} from 'lucide-react';
import {
  CATEGORY_ORDER,
  WORKSPACE_DOCUMENTS,
  type DocCategory,
} from '../data/documents';

export type WorkspaceSection =
  | 'documents'
  | 'overview'
  | 'storyboard'
  | 'concepts'
  | 'cast'
  | 'systems'
  | 'sprites';

interface SidebarProps {
  activeSection: WorkspaceSection;
  activeDocId: string;
  editedDocIds: Set<string>;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onSelectSection: (section: WorkspaceSection) => void;
  onSelectDocument: (docId: string) => void;
}

const NAV_ITEMS: {
  id: WorkspaceSection;
  label: string;
  icon: typeof BookOpen;
}[] = [
  { id: 'documents', label: 'Documents', icon: BookOpen },
  { id: 'overview', label: 'Overview', icon: Compass },
  { id: 'storyboard', label: 'Storyboard', icon: Clapperboard },
  { id: 'concepts', label: 'Concept Art', icon: Images },
  { id: 'cast', label: 'Cast Lineage', icon: Users },
  { id: 'systems', label: 'Systems & Gear', icon: Layers },
  { id: 'sprites', label: 'Sprite Prompts', icon: Palette },
];

export function Sidebar({
  activeSection,
  activeDocId,
  editedDocIds,
  mobileOpen,
  onCloseMobile,
  onSelectSection,
  onSelectDocument,
}: SidebarProps) {
  const [collapsed, setCollapsed] = useState<Record<DocCategory, boolean>>({
    master: false,
    novel: false,
    scripts: false,
    expansions: false,
    systems: false,
    sprites: false,
  });

  const toggleGroup = (id: DocCategory) => {
    setCollapsed((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleNav = (section: WorkspaceSection) => {
    onSelectSection(section);
    onCloseMobile();
  };

  const handleDoc = (docId: string) => {
    onSelectDocument(docId);
    onCloseMobile();
  };

  const sidebarContent = (
    <div className="flex h-full flex-col bg-slate-50 border-r border-slate-200">
      <div className="flex h-14 items-center justify-between px-4 border-b border-slate-200 shrink-0">
        <button
          type="button"
          onClick={() => handleDoc('master-spec')}
          className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 rounded"
        >
          Seed-Walker
        </button>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close navigation"
          className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-md text-slate-600 hover:bg-slate-200/70 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-slate-900"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
        <nav aria-label="Workspace sections" className="space-y-0.5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex w-full items-center gap-2.5 rounded-md px-2.5 py-2 text-sm transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-slate-900 ${
                  isActive
                    ? 'bg-slate-900 text-white font-medium'
                    : 'text-slate-700 hover:bg-slate-200/70 hover:text-slate-900 font-normal'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="border-t border-slate-200 pt-4">
          <div className="flex items-center justify-between px-2.5 pb-2">
            <span className="text-xs font-semibold text-slate-500">
              Library
            </span>
            <span className="text-xs text-slate-500 tabular-nums">
              {WORKSPACE_DOCUMENTS.length} files
            </span>
          </div>

          <nav aria-label="Workspace documents" className="space-y-3">
            {CATEGORY_ORDER.map((group) => {
              const docs = WORKSPACE_DOCUMENTS.filter(
                (d) => d.category === group.id
              );
              const isCollapsed = collapsed[group.id];
              return (
                <div key={group.id}>
                  <button
                    type="button"
                    onClick={() => toggleGroup(group.id)}
                    aria-expanded={!isCollapsed}
                    className="flex w-full items-center justify-between rounded px-2 py-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-slate-900"
                  >
                    <span className="flex items-center gap-1.5 truncate">
                      {isCollapsed ? (
                        <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      )}
                      <span className="truncate">{group.label}</span>
                    </span>
                    <span className="text-slate-400 font-normal tabular-nums ml-2">
                      {docs.length}
                    </span>
                  </button>

                  {!isCollapsed && (
                    <ul className="mt-0.5 space-y-0.5">
                      {docs.map((doc) => {
                        const isSelected =
                          activeSection === 'documents' &&
                          activeDocId === doc.id;
                        const isEdited = editedDocIds.has(doc.id);
                        return (
                          <li key={doc.id}>
                            <button
                              type="button"
                              onClick={() => handleDoc(doc.id)}
                              aria-current={isSelected ? 'page' : undefined}
                              className={`flex w-full items-center justify-between gap-2 rounded-md px-2.5 py-1.5 text-left text-[13px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-slate-900 ${
                                isSelected
                                  ? 'bg-white text-slate-900 font-semibold border border-slate-200'
                                  : 'text-slate-600 hover:bg-slate-200/60 hover:text-slate-900 border border-transparent'
                              }`}
                            >
                              <span className="flex items-center gap-2 min-w-0">
                                <FileText
                                  className="h-3.5 w-3.5 shrink-0 text-slate-400"
                                  aria-hidden="true"
                                />
                                <span className="truncate">{doc.shortTitle}</span>
                              </span>
                              {isEdited && (
                                <span className="text-[11px] font-medium text-amber-700 shrink-0">
                                  Edited
                                </span>
                              )}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              );
            })}
          </nav>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block lg:w-[272px] lg:shrink-0 lg:sticky lg:top-0 lg:h-screen">
        {sidebarContent}
      </aside>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Workspace navigation"
        >
          <div className="relative z-10 w-[288px] max-w-[85vw] h-full">
            {sidebarContent}
          </div>
          <button
            type="button"
            aria-label="Dismiss navigation"
            onClick={onCloseMobile}
            className="flex-1 bg-slate-900/40"
          />
        </div>
      )}
    </>
  );
}
