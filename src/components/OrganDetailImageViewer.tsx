import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Maximize2, Minimize2, MousePointerClick, X } from 'lucide-react';
import { getLocalizedDiagram } from '../data/localizedHelper';
import { UI_STRINGS } from '../data/uiStrings';
import { DiagramLabelPlate, Language, OrganDiagram } from '../types/anatomy';
import { AppTheme } from '../utils/themes';

interface OrganDetailImageViewerProps {
  diagram: OrganDiagram;
  lang: Language;
  theme: AppTheme;
  compact?: boolean;
  onExpand?: () => void;
  expanded?: boolean;
  onCloseExpand?: () => void;
}

export const OrganDetailImageViewer: React.FC<OrganDetailImageViewerProps> = ({
  diagram: rawDiagram,
  lang,
  theme,
  compact = true,
  onExpand,
  expanded = false,
  onCloseExpand,
}) => {
  const diagram = getLocalizedDiagram(rawDiagram, lang);
  const t = UI_STRINGS[lang].detail;

  const [selectedLabelId, setSelectedLabelId] = useState<string>(
    diagram.labels[0]?.id ?? ''
  );

  // Reset selected part whenever diagram changes
  useEffect(() => {
    setSelectedLabelId(diagram.labels[0]?.id ?? '');
  }, [diagram.id, diagram.labels.length]);

  // Close expanded modal on Escape
  useEffect(() => {
    if (!expanded || !onCloseExpand) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCloseExpand();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [expanded, onCloseExpand]);

  const selectedLabel: DiagramLabelPlate | undefined =
    diagram.labels.find((l) => l.id === selectedLabelId) ?? diagram.labels[0];

  const isDarkDiagram = diagram.theme === 'dark';

  const getMaskSurfaceStyle = (tone?: 'auto' | 'skin'): React.CSSProperties => {
    if (tone === 'skin') {
      return {
        backgroundColor: '#D99E7E',
        color: '#2B160C',
        borderColor: 'rgba(92, 46, 20, 0.25)',
      };
    }
    if (isDarkDiagram) {
      return {
        backgroundColor: '#0A0E16',
        color: '#F8FAFC',
        borderColor: 'rgba(148, 163, 184, 0.22)',
      };
    }
    if (diagram.theme === 'paper') {
      return {
        backgroundColor: '#F7F4EA',
        color: '#0F172A',
        borderColor: 'rgba(148, 163, 184, 0.35)',
      };
    }
    return {
      backgroundColor: '#FFFFFF',
      color: '#0F172A',
      borderColor: 'rgba(203, 213, 225, 0.85)',
    };
  };

  const renderInteractiveCanvas = (isLarge: boolean) => (
    <div
      className={`relative w-full overflow-hidden rounded-lg border ${
        isDarkDiagram
          ? 'border-slate-800 bg-[#0A0E16]'
          : diagram.theme === 'paper'
          ? 'border-stone-300 bg-[#F7F4EA]'
          : 'border-slate-200 bg-white'
      } ${diagram.aspectRatioClass} select-none`}
    >
      <img
        src={diagram.imagePath}
        alt={diagram.titleMn}
        decoding="async"
        className="block h-full w-full object-contain"
        draggable={false}
      />

      {/* Clean SVG Anatomical Leader Lines & Target Dots */}
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 h-full w-full"
      >
        {diagram.labels.map((lbl) => {
          if (lbl.targetX === undefined || lbl.targetY === undefined) return null;
          const active = selectedLabel?.id === lbl.id;
          const cx = lbl.x + lbl.w / 2;
          const cy = lbl.y + lbl.h / 2;
          let sx = cx;
          let sy = cy;
          if (lbl.targetX > lbl.x + lbl.w + 1.5) {
            sx = lbl.x + lbl.w;
            sy = cy;
          } else if (lbl.targetX < lbl.x - 1.5) {
            sx = lbl.x;
            sy = cy;
          } else {
            sx = cx;
            sy = lbl.targetY >= cy ? lbl.y + lbl.h : lbl.y;
          }
          const haloColor = isDarkDiagram
            ? 'rgba(10, 14, 22, 0.85)'
            : 'rgba(255, 255, 255, 0.88)';
          const lineColor = active
            ? isDarkDiagram
              ? '#38BDF8'
              : '#0284C7'
            : isDarkDiagram
            ? 'rgba(226, 232, 240, 0.45)'
            : 'rgba(15, 23, 42, 0.34)';

          return (
            <g key={`${diagram.id}-line-${lbl.id}`}>
              <line
                x1={sx}
                y1={sy}
                x2={lbl.targetX}
                y2={lbl.targetY}
                stroke={haloColor}
                strokeWidth={active ? 0.95 : 0.65}
                strokeLinecap="round"
              />
              <line
                x1={sx}
                y1={sy}
                x2={lbl.targetX}
                y2={lbl.targetY}
                stroke={lineColor}
                strokeWidth={active ? 0.55 : 0.32}
                strokeLinecap="round"
              />
              <circle
                cx={lbl.targetX}
                cy={lbl.targetY}
                r={active ? 1.45 : 0.95}
                fill={active ? (isDarkDiagram ? '#38BDF8' : '#0284C7') : lineColor}
                stroke={haloColor}
                strokeWidth={0.45}
              />
            </g>
          );
        })}
      </svg>

      {/* Opaque localized masks if any */}
      {diagram.masks.map((mask, idx) => (
        <div
          key={`${diagram.id}-mask-${idx}`}
          style={{
            left: `${mask.x}%`,
            top: `${mask.y}%`,
            width: `${mask.w}%`,
            height: `${mask.h}%`,
            ...getMaskSurfaceStyle(mask.tone),
          }}
          className="pointer-events-none absolute z-10 flex flex-col items-center justify-center overflow-hidden rounded px-1 py-0.5 text-center border"
        >
          {mask.titleMn && (
            <span
              className={`font-bold leading-[1.1] tracking-tight break-words ${
                isLarge ? 'text-[10px] sm:text-xs' : 'text-[7px] sm:text-[8.5px]'
              }`}
            >
              {mask.titleMn}
            </span>
          )}
          {mask.subtitleMn && (
            <span
              className={`mt-0.5 leading-tight opacity-85 ${
                isLarge ? 'text-[9px] sm:text-[11px]' : 'text-[6.5px] sm:text-[8px]'
              }`}
            >
              {mask.subtitleMn}
            </span>
          )}
        </div>
      ))}

      {/* Clickable localized label plates */}
      {diagram.labels.map((lbl) => {
        const active = selectedLabel?.id === lbl.id;
        return (
          <button
            key={lbl.id}
            type="button"
            data-testid={`diagram-label-${lbl.id}`}
            aria-pressed={active}
            onClick={() => setSelectedLabelId(lbl.id)}
            style={{
              left: `${lbl.x}%`,
              top: `${lbl.y}%`,
              width: `${lbl.w}%`,
              height: `${lbl.h}%`,
            }}
            className={`absolute z-20 flex items-center justify-center overflow-hidden rounded px-1 py-0.5 text-center font-semibold leading-[1.08] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-500 ${
              isLarge
                ? lbl.fontSize === 'xs'
                  ? 'text-[8.5px] sm:text-[10px]'
                  : 'text-[10px] sm:text-[11.5px]'
                : lbl.fontSize === 'xs'
                ? 'text-[6px] sm:text-[7.2px]'
                : 'text-[6.5px] sm:text-[8px]'
            } ${
              active
                ? 'bg-sky-700 text-white border border-sky-300 shadow-sm ring-1 ring-sky-400 z-30'
                : isDarkDiagram
                ? 'bg-[#0D131F]/95 text-slate-100 border border-slate-600/80 hover:border-amber-300 hover:bg-slate-800'
                : diagram.theme === 'paper'
                ? 'bg-[#F7F4EA]/95 text-slate-900 border border-stone-400/75 hover:border-sky-600 hover:bg-sky-50'
                : 'bg-white/95 text-slate-900 border border-slate-300 hover:border-sky-600 hover:bg-sky-50 shadow-2xs'
            }`}
          >
            <span className="break-words">{lbl.labelMn}</span>
          </button>
        );
      })}
    </div>
  );

  if (expanded) {
    const modalContent = (
      <div
        role="dialog"
        aria-modal="true"
        aria-label={diagram.titleMn}
        data-testid="organ-diagram-modal"
        className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/75 p-3 sm:p-6"
        onClick={(e) => {
          if (e.target === e.currentTarget && onCloseExpand) {
            onCloseExpand();
          }
        }}
      >
        <div
          className={`flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border shadow-2xl ${theme.surfaceClass}`}
        >
          <div
            className={`flex items-center justify-between gap-4 border-b px-5 py-3 ${theme.surfaceAltClass} ${theme.borderClass}`}
          >
            <div className="min-w-0">
              <h3 className={`font-display truncate text-sm sm:text-base font-bold ${theme.textPrimaryClass}`}>
                {diagram.titleMn}
              </h3>
              <p className={`truncate text-xs ${theme.textMutedClass}`}>
                {diagram.subtitleMn}
              </p>
            </div>
            <button
              type="button"
              onClick={onCloseExpand}
              aria-label={t.closeBtn}
              className={`flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold cursor-pointer shrink-0 ${theme.surfaceClass}`}
            >
              <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.closeBtn}</span>
              <X className="h-3.5 w-3.5 sm:hidden" aria-hidden="true" />
            </button>
          </div>

          <div className="grid flex-1 grid-cols-1 gap-4 overflow-y-auto p-4 sm:p-5 md:grid-cols-12">
            <div className="md:col-span-7 flex items-center justify-center">
              <div
                className={`w-full ${
                  diagram.aspectRatioClass.includes('9/16')
                    ? 'max-w-[385px]'
                    : diagram.aspectRatioClass.includes('2/3')
                    ? 'max-w-[435px]'
                    : diagram.aspectRatioClass.includes('3/4')
                    ? 'max-w-[480px]'
                    : 'max-w-[530px]'
                }`}
              >
                {renderInteractiveCanvas(true)}
              </div>
            </div>

            <div className="md:col-span-5 flex flex-col gap-3">
              {selectedLabel && (
                <div
                  data-testid="diagram-selected-info-modal"
                  className={`rounded-lg border p-4 ${theme.accentSoftClass}`}
                >
                  <div className={`text-[11px] font-semibold ${theme.accentTextClass}`}>
                    {t.selectedPartLabel}
                  </div>
                  <h4 className={`font-display mt-1 text-sm sm:text-base font-bold ${theme.textPrimaryClass}`}>
                    {selectedLabel.labelMn}
                  </h4>
                  <p className={`mt-1.5 text-xs leading-relaxed ${theme.textSecondaryClass}`}>
                    {selectedLabel.descriptionMn}
                  </p>
                </div>
              )}

              <div className={`flex-1 rounded-lg border p-3 ${theme.surfaceAltClass}`}>
                <div className={`mb-2 text-xs font-bold ${theme.textPrimaryClass}`}>
                  {t.allPartsLabel} ({diagram.labels.length})
                </div>
                <div className="grid grid-cols-1 gap-1.5 max-h-[340px] overflow-y-auto pr-1">
                  {diagram.labels.map((lbl) => {
                    const active = selectedLabel?.id === lbl.id;
                    return (
                      <button
                        key={lbl.id}
                        type="button"
                        onClick={() => setSelectedLabelId(lbl.id)}
                        className={`rounded-md border px-3 py-2 text-left text-xs transition-colors cursor-pointer ${
                          active
                            ? `${theme.accentBtnClass} border-transparent font-semibold`
                            : `${theme.surfaceClass} hover:opacity-90`
                        }`}
                      >
                        {lbl.labelMn}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
    return typeof document !== 'undefined'
      ? createPortal(modalContent, document.body)
      : modalContent;
  }

  return (
    <div
      data-testid="organ-detail-diagram"
      className={`rounded-lg border p-3 ${theme.surfaceAltClass}`}
    >
      <div className="mb-2 flex items-center justify-between gap-2">
        <div className="min-w-0">
          <div className={`truncate text-xs font-bold ${theme.textPrimaryClass}`}>
            {diagram.titleMn}
          </div>
          <div className={`flex items-center gap-1 text-[11px] ${theme.textMutedClass}`}>
            <MousePointerClick
              className={`h-3 w-3 shrink-0 ${theme.accentTextClass}`}
              aria-hidden="true"
            />
            <span className="truncate">{t.clickTagHint}</span>
          </div>
        </div>

        {onExpand && (
          <button
            type="button"
            onClick={onExpand}
            data-testid="expand-diagram-btn"
            aria-label={t.expandBtn}
            className={`flex items-center gap-1 whitespace-nowrap shrink-0 rounded-md border px-2.5 py-1 text-[11px] font-semibold cursor-pointer transition-colors ${theme.surfaceClass} hover:opacity-90`}
          >
            <Maximize2 className="h-3 w-3" aria-hidden="true" />
            <span>{t.expandBtn}</span>
          </button>
        )}
      </div>

      {renderInteractiveCanvas(!compact)}

      {/* Selected sub-part explanation */}
      {selectedLabel && (
        <div
          data-testid="diagram-selected-info"
          className={`mt-2.5 rounded-md border px-3 py-2.5 ${theme.surfaceClass}`}
        >
          <div className={`text-[11px] font-bold ${theme.accentTextClass}`}>
            {selectedLabel.labelMn}
          </div>
          <p className={`mt-0.5 text-xs leading-relaxed ${theme.textSecondaryClass}`}>
            {selectedLabel.descriptionMn}
          </p>
        </div>
      )}

      {/* Quick sub-part chips */}
      <div className="mt-2 flex flex-wrap gap-1">
        {diagram.labels.map((lbl) => {
          const active = selectedLabel?.id === lbl.id;
          return (
            <button
              key={lbl.id}
              type="button"
              onClick={() => setSelectedLabelId(lbl.id)}
              className={`rounded border px-1.5 py-0.5 text-[10px] font-medium transition-colors cursor-pointer ${
                active
                  ? `${theme.accentBtnClass} border-transparent`
                  : `${theme.surfaceClass} hover:opacity-90`
              }`}
            >
              {lbl.labelMn}
            </button>
          );
        })}
      </div>
    </div>
  );
};
