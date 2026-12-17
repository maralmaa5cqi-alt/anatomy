import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  BookOpen,
  Bot,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  HeartPulse,
  Image as ImageIcon,
  Layers,
  Sparkles,
} from 'lucide-react';
import {
  getLocalizedDiagram,
  getLocalizedOrgan,
} from '../data/localizedHelper';
import { getDiagramById } from '../data/organDiagrams';
import { UI_STRINGS } from '../data/uiStrings';
import {
  ExplanationDepth,
  Language,
  OrganDiagram,
  OrganEntry,
} from '../types/anatomy';
import { AppTheme } from '../utils/themes';
import { OrganDetailImageViewer } from './OrganDetailImageViewer';

interface OrganDetailPanelProps {
  organ: OrganEntry | undefined;
  allItems: OrganEntry[];
  atlasItems: OrganEntry[];
  studiedIds: string[];
  lang: Language;
  theme: AppTheme;
  onSelectOrgan: (organId: string) => void;
  onToggleStudied: (organId: string) => void;
  onStepOrgan: (direction: 'prev' | 'next') => void;
  onAskTutor: () => void;
  onOpenNotebook: () => void;
}

export const OrganDetailPanel: React.FC<OrganDetailPanelProps> = ({
  organ,
  allItems,
  atlasItems,
  studiedIds,
  lang,
  theme,
  onSelectOrgan,
  onToggleStudied,
  onStepOrgan,
  onAskTutor,
  onOpenNotebook,
}) => {
  const t = UI_STRINGS[lang].detail;
  const [depth, setDepth] = useState<ExplanationDepth>('simple');
  const [activeDiagramIdx, setActiveDiagramIdx] = useState<number>(0);
  const [isDiagramExpanded, setIsDiagramExpanded] = useState<boolean>(false);
  const [showLineupDiagrams, setShowLineupDiagrams] = useState<boolean>(false);

  useEffect(() => {
    setActiveDiagramIdx(0);
    setIsDiagramExpanded(false);
    setShowLineupDiagrams(false);
  }, [organ?.id]);

  if (!organ) {
    return (
      <aside
        className={`flex flex-col justify-center rounded-xl border p-6 text-center ${theme.surfaceClass}`}
      >
        <div
          className={`mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-lg border ${theme.accentSoftClass}`}
        >
          <BookOpen className="h-5 w-5" aria-hidden="true" />
        </div>
        <h2 className={`text-base font-bold ${theme.textPrimaryClass}`}>
          {t.emptyTitle}
        </h2>
        <p className={`mt-1.5 text-sm leading-relaxed ${theme.textSecondaryClass}`}>
          {t.emptyBody}
        </p>
      </aside>
    );
  }

  const localized = getLocalizedOrgan(organ, lang);
  const isLineupSystem = organ.atlasId === 'lineup';
  const isStudied = studiedIds.includes(organ.id);
  const currentIndex = atlasItems.findIndex((i) => i.id === organ.id) + 1;

  const connectedOrgans = organ.connectedIds
    .map((id) => allItems.find((item) => item.id === id))
    .filter((item): item is OrganEntry => Boolean(item));

  const diagrams: OrganDiagram[] = organ.detailDiagramIds
    .map((id) => getDiagramById(id))
    .filter((d): d is OrganDiagram => Boolean(d));

  const activeDiagram = diagrams[activeDiagramIdx] ?? diagrams[0];

  const displayedFunctions =
    depth === 'simple'
      ? localized.functions.slice(0, 2)
      : localized.functions;

  return (
    <>
      <aside
        aria-label={localized.name}
        data-testid="organ-detail-panel"
        className={`flex flex-col rounded-xl border overflow-hidden transition-colors ${theme.surfaceClass}`}
      >
        {/* Top Header */}
        <div
          className={`border-b px-5 py-3 ${theme.surfaceAltClass} ${theme.borderClass}`}
        >
          <div className="flex items-center justify-between gap-2">
            <div className={`flex items-center gap-2 text-xs ${theme.textMutedClass}`}>
              <span className={`font-mono-tabular font-semibold ${theme.textPrimaryClass}`}>
                {String(currentIndex).padStart(2, '0')} /{' '}
                {String(atlasItems.length).padStart(2, '0')}
              </span>
              <span aria-hidden="true">|</span>
              <span className="truncate">{localized.system}</span>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() => onStepOrgan('prev')}
                aria-label={t.prevOrgan}
                className={`rounded-md border p-1.5 cursor-pointer transition-colors ${theme.surfaceClass} hover:opacity-90`}
              >
                <ArrowLeft className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onStepOrgan('next')}
                aria-label={t.nextOrgan}
                className={`rounded-md border p-1.5 cursor-pointer transition-colors ${theme.surfaceClass} hover:opacity-90`}
              >
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <h2 className={`font-display mt-1.5 text-base sm:text-lg font-bold tracking-tight ${theme.textPrimaryClass}`}>
            {localized.name}
          </h2>
          <div className={`mt-0.5 flex flex-wrap items-center gap-2 text-xs ${theme.textMutedClass}`}>
            <span className={`font-medium ${theme.textSecondaryClass}`}>
              {localized.system}
            </span>
            {isStudied && (
              <>
                <span aria-hidden="true">|</span>
                <span
                  className={`font-semibold ${
                    theme.isDark ? 'text-emerald-400' : 'text-emerald-700'
                  }`}
                >
                  {t.studiedBadge}
                </span>
              </>
            )}
          </div>
        </div>

        {/* Metrics Row */}
        <div
          className={`grid grid-cols-2 divide-x border-b ${theme.borderClass}`}
        >
          {localized.metrics.map((metric) => (
            <div key={metric.label} className={`px-5 py-2.5 ${theme.borderClass}`}>
              <div className={`text-[11px] font-medium ${theme.textMutedClass}`}>
                {metric.label}
              </div>
              <div className={`font-mono-tabular mt-0.5 text-xs font-semibold ${theme.textPrimaryClass}`}>
                {metric.value}
              </div>
            </div>
          ))}
        </div>

        {/* Simple vs Detailed Explanation Depth Switcher */}
        <div className={`border-b px-5 py-2.5 ${theme.borderClass}`}>
          <div
            role="tablist"
            aria-label={t.simpleTab}
            className={`grid grid-cols-2 gap-1 rounded-lg p-1 ${theme.tabContainerClass}`}
          >
            <button
              type="button"
              role="tab"
              aria-selected={depth === 'simple'}
              data-testid="depth-simple-btn"
              onClick={() => setDepth('simple')}
              className={`rounded-md px-2.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                depth === 'simple' ? theme.tabActiveClass : theme.tabInactiveClass
              }`}
            >
              {t.simpleTab}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={depth === 'detailed'}
              data-testid="depth-detailed-btn"
              onClick={() => setDepth('detailed')}
              className={`rounded-md px-2.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                depth === 'detailed' ? theme.tabActiveClass : theme.tabInactiveClass
              }`}
            >
              {t.detailedTab}
            </button>
          </div>
        </div>

        {/* Body Content */}
        <div className={`flex-1 space-y-4 overflow-y-auto px-5 py-4 text-[13px] leading-relaxed ${theme.textSecondaryClass}`}>
          {/* Dedicated System Overview Banner for 9 Body Systems (fixes unrelated organ photo issue) */}
          {isLineupSystem && (
            <div
              data-testid="system-overview-card"
              className={`rounded-xl border p-3.5 ${theme.accentSoftClass}`}
            >
              <div className={`flex items-center gap-1.5 text-[11px] font-bold ${theme.accentTextClass}`}>
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.systemOverviewBadge}</span>
              </div>
              <p
                data-testid="organ-explanation-text"
                className={`mt-1.5 text-[13px] font-medium leading-relaxed ${theme.textPrimaryClass}`}
              >
                {depth === 'simple' ? localized.simpleText : localized.detailedText}
              </p>
            </div>
          )}

          {/* For Exploded Organs: Clear Explanation Text right at top + Diagram cleanly below */}
          {!isLineupSystem && (
            <div className={`rounded-xl border p-3.5 ${theme.surfaceAltClass}`}>
              <div className={`text-[11px] font-bold ${theme.accentTextClass}`}>
                {depth === 'simple' ? t.simpleLabel : t.detailedLabel}
              </div>
              <p
                data-testid="organ-explanation-text"
                className={`mt-1 text-[13px] leading-relaxed ${theme.textPrimaryClass}`}
              >
                {depth === 'simple' ? localized.simpleText : localized.detailedText}
              </p>
            </div>
          )}

          {/* Primary Interactive Organ Diagram for Exploded View */}
          {!isLineupSystem && activeDiagram && (
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <h3 className={`flex items-center gap-1.5 text-xs font-bold tracking-wide ${theme.textPrimaryClass}`}>
                  <ImageIcon className={`h-3.5 w-3.5 ${theme.accentTextClass}`} aria-hidden="true" />
                  <span>{t.diagramsTitle}</span>
                </h3>
                {diagrams.length > 1 && (
                  <div className="flex items-center gap-1">
                    {diagrams.map((d, idx) => {
                      const dLoc = getLocalizedDiagram(d, lang);
                      return (
                        <button
                          key={d.id}
                          type="button"
                          onClick={() => setActiveDiagramIdx(idx)}
                          className={`rounded px-2 py-0.5 text-[10px] font-semibold transition-colors cursor-pointer ${
                            activeDiagramIdx === idx
                              ? theme.accentBtnClass
                              : theme.surfaceAltClass
                          }`}
                        >
                          {idx + 1}. {dLoc.titleMn.split(' ')[0]}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <OrganDetailImageViewer
                diagram={activeDiagram}
                lang={lang}
                theme={theme}
                compact
                onExpand={() => setIsDiagramExpanded(true)}
              />
            </div>
          )}

          {/* Key Functions (2 bullets in Simple mode, full list in Detailed mode) */}
          <div className={`border-t pt-3 ${theme.borderClass}`}>
            <h3 className={`text-xs font-bold tracking-wide ${theme.textPrimaryClass}`}>
              {t.functionsTitle}
            </h3>
            <ol className="mt-2 space-y-1.5">
              {displayedFunctions.map((fn, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className={`font-mono-tabular mt-0.5 text-xs font-semibold ${theme.accentTextClass}`}>
                    0{idx + 1}.
                  </span>
                  <span>{fn}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Did You Know? (Shown in Detailed mode) */}
          {depth === 'detailed' && (
            <div className={`border-t pt-3 ${theme.borderClass}`}>
              <h3 className={`flex items-center gap-1.5 text-xs font-bold tracking-wide ${theme.textPrimaryClass}`}>
                <Sparkles className="h-3.5 w-3.5 text-amber-500" aria-hidden="true" />
                <span>{t.factsTitle}</span>
              </h3>
              <ul className="mt-2 space-y-1.5">
                {localized.facts.map((fact, idx) => (
                  <li key={idx} className={theme.textSecondaryClass}>
                    • {fact}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Health Tip */}
          <div className={`border-t pt-3 ${theme.borderClass}`}>
            <h3 className={`flex items-center gap-1.5 text-xs font-bold tracking-wide ${theme.textPrimaryClass}`}>
              <HeartPulse
                className={`h-3.5 w-3.5 ${
                  theme.isDark ? 'text-emerald-400' : 'text-emerald-700'
                }`}
                aria-hidden="true"
              />
              <span>{t.healthTipTitle}</span>
            </h3>
            <p className={`mt-1.5 ${theme.textSecondaryClass}`}>
              {localized.healthTip}
            </p>
          </div>

          {/* Related Organ Diagrams for 9 Body Systems (tucked cleanly in Detailed mode) */}
          {isLineupSystem && depth === 'detailed' && activeDiagram && (
            <div
              data-testid="lineup-related-diagrams"
              className={`border-t pt-3 ${theme.borderClass}`}
            >
              <button
                type="button"
                onClick={() => setShowLineupDiagrams((v) => !v)}
                className={`flex w-full items-center justify-between rounded-lg border px-3 py-2 text-xs font-bold transition-colors cursor-pointer ${theme.surfaceAltClass}`}
              >
                <span className="flex items-center gap-1.5">
                  <ImageIcon className={`h-3.5 w-3.5 ${theme.accentTextClass}`} aria-hidden="true" />
                  <span>
                    {t.diagramsLineupHint} ({diagrams.length})
                  </span>
                </span>
                {showLineupDiagrams ? (
                  <ChevronUp className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                )}
              </button>

              {showLineupDiagrams && (
                <div className="mt-2.5 space-y-2">
                  {diagrams.length > 1 && (
                    <div className="flex flex-wrap gap-1">
                      {diagrams.map((d, idx) => {
                        const dLoc = getLocalizedDiagram(d, lang);
                        return (
                          <button
                            key={d.id}
                            type="button"
                            onClick={() => setActiveDiagramIdx(idx)}
                            className={`rounded px-2 py-0.5 text-[10px] font-semibold transition-colors cursor-pointer ${
                              activeDiagramIdx === idx
                                ? theme.accentBtnClass
                                : theme.surfaceAltClass
                            }`}
                          >
                            {idx + 1}. {dLoc.titleMn}
                          </button>
                        );
                      })}
                    </div>
                  )}
                  <OrganDetailImageViewer
                    diagram={activeDiagram}
                    lang={lang}
                    theme={theme}
                    compact
                    onExpand={() => setIsDiagramExpanded(true)}
                  />
                </div>
              )}
            </div>
          )}

          {/* Connected Organs / Systems */}
          {connectedOrgans.length > 0 && (
            <div className={`border-t pt-3 ${theme.borderClass}`}>
              <h3 className={`text-xs font-bold tracking-wide ${theme.textPrimaryClass}`}>
                {t.connectedTitle}
              </h3>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {connectedOrgans.map((rel) => {
                  const relLoc = getLocalizedOrgan(rel, lang);
                  return (
                    <button
                      key={rel.id}
                      type="button"
                      onClick={() => onSelectOrgan(rel.id)}
                      className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${theme.surfaceAltClass} hover:opacity-90`}
                    >
                      {relLoc.name} →
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Study Mastery + AI Tutor / Notebook Quick Actions */}
        <div
          className={`space-y-2 border-t px-5 py-3 ${theme.surfaceAltClass} ${theme.borderClass}`}
        >
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              data-testid="detail-ask-tutor-btn"
              onClick={onAskTutor}
              className={`flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${theme.surfaceClass} hover:opacity-90`}
            >
              <Bot className={`h-3.5 w-3.5 ${theme.accentTextClass}`} aria-hidden="true" />
              <span className="truncate">{t.askTutorBtn}</span>
            </button>
            <button
              type="button"
              data-testid="detail-add-note-btn"
              onClick={onOpenNotebook}
              className={`flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${theme.surfaceClass} hover:opacity-90`}
            >
              <BookMarked className={`h-3.5 w-3.5 ${theme.accentTextClass}`} aria-hidden="true" />
              <span className="truncate">{t.addNoteBtn}</span>
            </button>
          </div>

          <button
            type="button"
            data-testid="toggle-studied-btn"
            onClick={() => onToggleStudied(organ.id)}
            className={`flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
              isStudied
                ? theme.isDark
                  ? 'border border-emerald-500/70 bg-emerald-950/70 text-emerald-200 hover:bg-emerald-900/70'
                  : 'border border-emerald-600 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                : theme.accentBtnClass
            }`}
          >
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            <span>{isStudied ? t.unmarkStudied : t.markStudied}</span>
          </button>
        </div>
      </aside>

      {isDiagramExpanded && activeDiagram && (
        <OrganDetailImageViewer
          diagram={activeDiagram}
          lang={lang}
          theme={theme}
          compact={false}
          expanded
          onCloseExpand={() => setIsDiagramExpanded(false)}
        />
      )}
    </>
  );
};
