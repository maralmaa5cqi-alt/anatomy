import React, { useState } from 'react';
import { CheckCircle2, Search, X } from 'lucide-react';
import { filterLocalizedItems, getLocalizedOrgan } from '../data/localizedHelper';
import { UI_STRINGS } from '../data/uiStrings';
import { AtlasId, Language, OrganEntry } from '../types/anatomy';
import { AppTheme } from '../utils/themes';

interface OrganCatalogViewProps {
  items: OrganEntry[];
  studiedIds: string[];
  lang: Language;
  theme: AppTheme;
  onSelectFromCatalog: (organ: OrganEntry) => void;
  onClose: () => void;
}

export const OrganCatalogView: React.FC<OrganCatalogViewProps> = ({
  items,
  studiedIds,
  lang,
  theme,
  onSelectFromCatalog,
  onClose,
}) => {
  const t = UI_STRINGS[lang].catalog;
  const tAtlas = UI_STRINGS[lang].atlas;
  const tDetail = UI_STRINGS[lang].detail;

  const [query, setQuery] = useState('');
  const [atlasFilter, setAtlasFilter] = useState<'all' | AtlasId>('all');

  const studiedSet = new Set(studiedIds);
  const filtered = filterLocalizedItems(
    items,
    query,
    atlasFilter === 'all' ? undefined : atlasFilter
  );

  return (
    <section
      data-testid="catalog-view"
      aria-label={t.title}
      className={`rounded-xl border overflow-hidden transition-colors ${theme.surfaceClass}`}
    >
      {/* Header & Search Controls */}
      <div
        className={`flex flex-wrap items-center justify-between gap-4 border-b px-6 py-4 ${theme.surfaceAltClass} ${theme.borderClass}`}
      >
        <div>
          <h1 className={`font-display text-base sm:text-lg font-bold ${theme.textPrimaryClass}`}>
            {t.title} ({filtered.length})
          </h1>
          <p className={`text-xs ${theme.textSecondaryClass}`}>{t.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search
              className={`pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 ${theme.textMutedClass}`}
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              aria-label={t.searchPlaceholder}
              className={`w-64 rounded-lg border py-2 pl-9 pr-3 text-xs focus:outline-none ${theme.inputClass}`}
            />
          </div>

          <div
            role="group"
            aria-label={t.title}
            className={`flex items-center gap-1 rounded-lg p-1 ${theme.tabContainerClass}`}
          >
            <button
              type="button"
              onClick={() => setAtlasFilter('all')}
              className={`rounded-md px-3 py-1 text-xs font-medium cursor-pointer ${
                atlasFilter === 'all' ? theme.tabActiveClass : theme.tabInactiveClass
              }`}
            >
              {t.allFilter} ({items.length})
            </button>
            <button
              type="button"
              onClick={() => setAtlasFilter('exploded')}
              className={`rounded-md px-3 py-1 text-xs font-medium cursor-pointer ${
                atlasFilter === 'exploded'
                  ? theme.tabActiveClass
                  : theme.tabInactiveClass
              }`}
            >
              {t.explodedFilter}
            </button>
            <button
              type="button"
              onClick={() => setAtlasFilter('lineup')}
              className={`rounded-md px-3 py-1 text-xs font-medium cursor-pointer ${
                atlasFilter === 'lineup'
                  ? theme.tabActiveClass
                  : theme.tabInactiveClass
              }`}
            >
              {t.lineupFilter}
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.backBtn}
            className={`flex items-center gap-1 rounded-lg border px-3 py-1.5 text-xs font-semibold cursor-pointer ${theme.surfaceClass}`}
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.backBtn}</span>
          </button>
        </div>
      </div>

      {/* Results Grid or Empty State */}
      {filtered.length === 0 ? (
        <div className="p-12 text-center">
          <p className={`text-sm font-semibold ${theme.textPrimaryClass}`}>
            {t.emptyTitle}
          </p>
          <p className={`mt-1 text-xs ${theme.textMutedClass}`}>{t.emptyHint}</p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setAtlasFilter('all');
            }}
            className={`mt-4 rounded-lg px-4 py-2 text-xs font-semibold cursor-pointer ${theme.accentBtnClass}`}
          >
            {t.resetFilter}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => {
            const loc = getLocalizedOrgan(item, lang);
            const isStudied = studiedSet.has(item.id);
            const atlasTitle =
              item.atlasId === 'exploded'
                ? tAtlas.explodedTitle
                : tAtlas.lineupTitle;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectFromCatalog(item)}
                className={`flex flex-col items-start justify-between rounded-xl border p-4 text-left transition-colors cursor-pointer ${theme.surfaceAltClass} hover:opacity-95`}
              >
                <div className="w-full">
                  <div className={`flex items-center justify-between gap-2 text-[11px] ${theme.textMutedClass}`}>
                    <span className="truncate">{atlasTitle}</span>
                    {isStudied && (
                      <span
                        className={`flex items-center gap-1 font-semibold shrink-0 ${
                          theme.isDark ? 'text-emerald-400' : 'text-emerald-700'
                        }`}
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{tDetail.studiedBadge}</span>
                      </span>
                    )}
                  </div>
                  <h2 className={`font-display mt-1.5 text-sm sm:text-[15px] font-bold ${theme.textPrimaryClass}`}>
                    {loc.name}
                  </h2>
                  <div className={`mt-0.5 text-xs font-medium ${theme.textSecondaryClass}`}>
                    {loc.system}
                  </div>
                  <p className={`mt-2 line-clamp-2 text-xs leading-relaxed ${theme.textMutedClass}`}>
                    {loc.simpleText}
                  </p>
                </div>

                <div className={`mt-3 text-xs font-semibold ${theme.accentTextClass}`}>
                  {t.viewOnAtlas}
                </div>
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
};
