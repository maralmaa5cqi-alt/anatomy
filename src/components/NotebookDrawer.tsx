import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  BookMarked,
  Download,
  Pencil,
  Plus,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { ANATOMY_ITEMS } from '../data/anatomyData';
import { getLocalizedOrgan } from '../data/localizedHelper';
import { UI_STRINGS } from '../data/uiStrings';
import { Language, NoteEntry, OrganEntry } from '../types/anatomy';
import { AppTheme } from '../utils/themes';

interface NotebookDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  notes: NoteEntry[];
  activeOrgan?: OrganEntry;
  lang: Language;
  theme: AppTheme;
  onAddNote: (params: {
    title: string;
    content: string;
    organId?: string;
    organName?: string;
  }) => void;
  onUpdateNote: (id: string, title: string, content: string, organId?: string, organName?: string) => void;
  onDeleteNote: (id: string) => void;
}

export const NotebookDrawer: React.FC<NotebookDrawerProps> = ({
  isOpen,
  onClose,
  notes,
  activeOrgan,
  lang,
  theme,
  onAddNote,
  onUpdateNote,
  onDeleteNote,
}) => {
  const t = UI_STRINGS[lang].notebook;

  const [search, setSearch] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [selectedOrganId, setSelectedOrganId] = useState<string>(activeOrgan?.id ?? '');

  useEffect(() => {
    if (isOpen && !editingId) {
      setSelectedOrganId(activeOrgan?.id ?? '');
    }
  }, [isOpen, activeOrgan?.id, editingId]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const localizedOrgans = useMemo(
    () =>
      ANATOMY_ITEMS.map((item) => ({
        id: item.id,
        name: getLocalizedOrgan(item, lang).name,
      })),
    [lang]
  );

  const filteredNotes = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return notes;
    return notes.filter(
      (n) =>
        n.title.toLowerCase().includes(q) ||
        n.content.toLowerCase().includes(q) ||
        (n.organName?.toLowerCase().includes(q) ?? false)
    );
  }, [notes, search]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanTitle = title.trim();
    const cleanContent = content.trim();
    if (!cleanTitle && !cleanContent) return;

    const linked = localizedOrgans.find((o) => o.id === selectedOrganId);
    const finalTitle =
      cleanTitle ||
      linked?.name ||
      (lang === 'en' ? 'Anatomy Note' : 'Анатомийн тэмдэглэл');

    if (editingId) {
      onUpdateNote(editingId, finalTitle, cleanContent, linked?.id, linked?.name);
      setEditingId(null);
    } else {
      onAddNote({
        title: finalTitle,
        content: cleanContent,
        organId: linked?.id,
        organName: linked?.name,
      });
    }
    setTitle('');
    setContent('');
  };

  const handleStartEdit = (note: NoteEntry) => {
    setEditingId(note.id);
    setTitle(note.title);
    setContent(note.content);
    setSelectedOrganId(note.organId ?? '');
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setTitle('');
    setContent('');
    setSelectedOrganId(activeOrgan?.id ?? '');
  };

  const handleExport = () => {
    if (notes.length === 0) return;
    const text = notes
      .map(
        (n) =>
          `# ${n.title}${n.organName ? ` [${n.organName}]` : ''} (${n.updatedAt})\n${n.content}\n`
      )
      .join('\n---\n\n');
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = lang === 'en' ? 'anatomy-notes.txt' : 'anatomiin-temdeglel.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const drawerContent = (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.title}
      data-testid="notebook-drawer"
      className="fixed inset-0 z-[100] flex justify-end bg-slate-950/65"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`flex h-full w-full max-w-md flex-col border-l shadow-2xl transition-colors ${theme.surfaceClass}`}
      >
        {/* Header */}
        <div
          className={`flex items-center justify-between gap-3 border-b px-5 py-3.5 ${theme.surfaceAltClass} ${theme.borderClass}`}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${theme.accentSoftClass}`}
            >
              <BookMarked className="h-4 w-4" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h2 className={`truncate text-sm font-bold ${theme.textPrimaryClass}`}>
                {t.title}
              </h2>
              <p className={`truncate text-[11px] ${theme.textMutedClass}`}>
                {t.subtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {notes.length > 0 && (
              <button
                type="button"
                onClick={handleExport}
                title={t.exportBtn}
                aria-label={t.exportBtn}
                className={`rounded-lg border p-1.5 cursor-pointer ${theme.surfaceClass}`}
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              data-testid="notebook-close-btn"
              aria-label={t.closeBtn}
              className={`flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${theme.surfaceClass}`}
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.closeBtn}</span>
            </button>
          </div>
        </div>

        {/* New / Edit Note Form */}
        <form
          onSubmit={handleSubmit}
          className={`border-b p-4 space-y-2.5 ${theme.surfaceAltClass} ${theme.borderClass}`}
        >
          <div className="flex items-center justify-between">
            <span className={`text-xs font-bold ${theme.textPrimaryClass}`}>
              {t.newNoteTitle}
            </span>
            <span className={`font-mono-tabular text-[11px] ${theme.textMutedClass}`}>
              {notes.length} {t.countLabel}
            </span>
          </div>

          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={t.titlePlaceholder}
            data-testid="notebook-title-input"
            className={`w-full rounded-lg border px-3 py-1.5 text-xs focus:outline-none ${theme.inputClass}`}
          />

          <select
            value={selectedOrganId}
            onChange={(e) => setSelectedOrganId(e.target.value)}
            aria-label={t.linkedOrganLabel}
            className={`w-full rounded-lg border px-3 py-1.5 text-xs focus:outline-none ${theme.inputClass}`}
          >
            <option value="">{t.noOrganOption}</option>
            {localizedOrgans.map((o) => (
              <option key={o.id} value={o.id}>
                {o.name}
              </option>
            ))}
          </select>

          <textarea
            rows={3}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder={t.bodyPlaceholder}
            data-testid="notebook-body-input"
            className={`w-full rounded-lg border px-3 py-2 text-xs focus:outline-none ${theme.inputClass}`}
          />

          <div className="flex items-center justify-end gap-2">
            {editingId && (
              <button
                type="button"
                onClick={handleCancelEdit}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold cursor-pointer ${theme.surfaceClass}`}
              >
                {t.cancelEditBtn}
              </button>
            )}
            <button
              type="submit"
              disabled={!title.trim() && !content.trim()}
              data-testid="notebook-save-btn"
              className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-1.5 text-xs font-bold transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-default ${theme.accentBtnClass}`}
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{editingId ? t.updateBtn : t.saveBtn}</span>
            </button>
          </div>
        </form>

        {/* Search & Notes List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {notes.length > 0 && (
            <div className="relative">
              <Search
                className={`pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 ${theme.textMutedClass}`}
                aria-hidden="true"
              />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t.searchPlaceholder}
                className={`w-full rounded-lg border py-1.5 pl-8 pr-3 text-xs focus:outline-none ${theme.inputClass}`}
              />
            </div>
          )}

          {filteredNotes.length === 0 ? (
            <div className={`rounded-xl border p-6 text-center ${theme.surfaceAltClass}`}>
              <p className={`text-xs font-bold ${theme.textPrimaryClass}`}>
                {t.emptyTitle}
              </p>
              <p className={`mt-1 text-xs leading-relaxed ${theme.textMutedClass}`}>
                {t.emptyBody}
              </p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {filteredNotes.map((note) => (
                <article
                  key={note.id}
                  data-testid="notebook-note-card"
                  className={`rounded-xl border p-3.5 ${theme.surfaceAltClass}`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className={`truncate text-xs font-bold ${theme.textPrimaryClass}`}>
                        {note.title}
                      </h3>
                      <div className={`mt-0.5 flex flex-wrap items-center gap-2 text-[10px] ${theme.textMutedClass}`}>
                        {note.organName && (
                          <span className={`font-semibold ${theme.accentTextClass}`}>
                            {note.organName}
                          </span>
                        )}
                        <span className="font-mono-tabular">{note.updatedAt}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleStartEdit(note)}
                        aria-label={t.editBtn}
                        className={`rounded p-1 cursor-pointer ${theme.textSecondaryClass} hover:opacity-80`}
                      >
                        <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteNote(note.id)}
                        aria-label={t.deleteBtn}
                        className="rounded p-1 text-rose-500 cursor-pointer hover:opacity-80"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                  {note.content && (
                    <p
                      className={`mt-2 whitespace-pre-line text-xs leading-relaxed ${theme.textSecondaryClass}`}
                    >
                      {note.content}
                    </p>
                  )}
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return typeof document !== 'undefined'
    ? createPortal(drawerContent, document.body)
    : drawerContent;
};
