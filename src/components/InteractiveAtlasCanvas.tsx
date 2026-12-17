import React, { useEffect, useState } from 'react';
import {
  Eye,
  EyeOff,
  Layers,
  Palette,
  RotateCcw,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { ATLAS_CONFIGS } from '../data/anatomyData';
import {
  getLocalizedOrgan,
  getLocalizedStaticPlates,
} from '../data/localizedHelper';
import { UI_STRINGS } from '../data/uiStrings';
import {
  AtlasId,
  Language,
  OrganEntry,
  OverlayVisibility,
  WorkspaceMode,
} from '../types/anatomy';
import {
  BACKGROUND_PRESETS,
  isDarkColor,
  processTransparentImage,
} from '../utils/imageBackground';
import { AppTheme } from '../utils/themes';

interface InteractiveAtlasCanvasProps {
  atlasId: AtlasId;
  items: OrganEntry[];
  selectedOrganId: string | null;
  studiedIds: string[];
  overlayVisibility: OverlayVisibility;
  workspaceMode: WorkspaceMode;
  canvasBg: string;
  lang: Language;
  theme: AppTheme;
  quizHighlightId?: string | null;
  quizFeedbackState?: 'correct' | 'incorrect' | null;
  onSelectAtlas: (atlasId: AtlasId) => void;
  onChangeOverlay: (mode: OverlayVisibility) => void;
  onChangeCanvasBg: (hex: string) => void;
  onClickOrgan: (organId: string) => void;
}

export const InteractiveAtlasCanvas: React.FC<InteractiveAtlasCanvasProps> = ({
  atlasId,
  items,
  selectedOrganId,
  studiedIds,
  overlayVisibility,
  workspaceMode,
  canvasBg,
  lang,
  theme,
  quizHighlightId,
  quizFeedbackState,
  onSelectAtlas,
  onChangeOverlay,
  onChangeCanvasBg,
  onClickOrgan,
}) => {
  const config = ATLAS_CONFIGS[atlasId];
  const tAtlas = UI_STRINGS[lang].atlas;
  const [hoveredOrganId, setHoveredOrganId] = useState<string | null>(null);
  const [zoom, setZoom] = useState<number>(1);
  const [imageError, setImageError] = useState<boolean>(false);
  const [processedSrc, setProcessedSrc] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setProcessedSrc(null);
    processTransparentImage(config.imagePath, config.keyMode)
      .then((url) => {
        if (active) {
          setProcessedSrc(url);
        }
      })
      .catch(() => {
        if (active) {
          setProcessedSrc(config.imagePath);
        }
      });
    return () => {
      active = false;
    };
  }, [config.imagePath, config.keyMode]);

  const studiedSet = new Set(studiedIds);
  const hoveredOrgan = items.find((i) => i.id === hoveredOrganId);
  const hoveredLocalized = hoveredOrgan
    ? getLocalizedOrgan(hoveredOrgan, lang)
    : null;
  const isDarkBg = isDarkColor(canvasBg);
  const staticPlates = getLocalizedStaticPlates(lang);

  const stageTitle =
    atlasId === 'exploded' ? tAtlas.explodedTitle : tAtlas.lineupTitle;
  const stageSubtitle =
    atlasId === 'exploded' ? tAtlas.explodedSubtitle : tAtlas.lineupSubtitle;

  const handleZoomIn = () =>
    setZoom((z) => Math.min(2.5, Number((z + 0.25).toFixed(2))));
  const handleZoomOut = () =>
    setZoom((z) => Math.max(1, Number((z - 0.25).toFixed(2))));
  const handleResetZoom = () => setZoom(1);

  const activePreset = BACKGROUND_PRESETS.find(
    (p) => p.hex.toLowerCase() === canvasBg.toLowerCase()
  );

  return (
    <section
      aria-label={stageTitle}
      className={`flex flex-col rounded-xl border overflow-hidden transition-colors ${theme.surfaceClass}`}
    >
      {/* Workspace Toolbar */}
      <div
        className={`flex flex-wrap items-center justify-between gap-2.5 border-b px-4 py-2.5 ${theme.surfaceAltClass} ${theme.borderClass}`}
      >
        {/* Atlas switcher */}
        <div
          role="tablist"
          aria-label={stageTitle}
          className={`flex items-center gap-1 rounded-lg p-1 ${theme.tabContainerClass}`}
        >
          <button
            type="button"
            role="tab"
            aria-selected={atlasId === 'exploded'}
            onClick={() => {
              onSelectAtlas('exploded');
              setZoom(1);
              setImageError(false);
            }}
            className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              atlasId === 'exploded' ? theme.tabActiveClass : theme.tabInactiveClass
            }`}
          >
            {tAtlas.tabExploded}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={atlasId === 'lineup'}
            onClick={() => {
              onSelectAtlas('lineup');
              setZoom(1);
              setImageError(false);
            }}
            className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              atlasId === 'lineup' ? theme.tabActiveClass : theme.tabInactiveClass
            }`}
          >
            {tAtlas.tabLineup}
          </button>
        </div>

        {/* Overlay visibility + Background Color Picker + Zoom controls */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Unified Canvas Background Color Switcher */}
          <div
            role="group"
            aria-label={tAtlas.bgColorLabel}
            data-testid="canvas-bg-controls"
            className={`flex items-center gap-1.5 rounded-lg border px-2 py-1 ${theme.surfaceClass}`}
          >
            <Palette
              className={`h-3.5 w-3.5 shrink-0 ${theme.textMutedClass}`}
              aria-hidden="true"
            />
            <span
              className={`hidden xl:inline text-[11px] font-medium whitespace-nowrap ${theme.textSecondaryClass}`}
            >
              {tAtlas.bgColorLabel}
            </span>
            <div className="flex items-center gap-1">
              {BACKGROUND_PRESETS.map((preset) => {
                const active =
                  preset.hex.toLowerCase() === canvasBg.toLowerCase();
                const presetName = lang === 'en' ? preset.nameEn : preset.nameMn;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    data-testid={`bg-preset-${preset.id}`}
                    aria-label={`${tAtlas.bgColorLabel} ${presetName}`}
                    aria-pressed={active}
                    title={presetName}
                    onClick={() => onChangeCanvasBg(preset.hex)}
                    style={{ backgroundColor: preset.hex }}
                    className={`h-4 w-4 rounded-full border transition-transform cursor-pointer ${
                      active
                        ? 'scale-110 ring-2 ring-sky-500 ring-offset-1 border-slate-400'
                        : 'border-slate-400/70 hover:scale-110'
                    }`}
                  />
                );
              })}
              <label
                title={tAtlas.customColorLabel}
                className={`relative ml-0.5 flex h-5 cursor-pointer items-center gap-1 rounded border px-1.5 text-[10px] font-medium ${theme.surfaceAltClass}`}
              >
                <span className="whitespace-nowrap">
                  {activePreset
                    ? lang === 'en'
                      ? activePreset.nameEn
                      : activePreset.nameMn
                    : tAtlas.customColorLabel}
                </span>
                <input
                  type="color"
                  value={canvasBg}
                  onChange={(e) => onChangeCanvasBg(e.target.value)}
                  aria-label={tAtlas.customColorLabel}
                  data-testid="bg-color-input"
                  className="h-3.5 w-3.5 cursor-pointer border-0 bg-transparent p-0"
                />
              </label>
            </div>
          </div>

          <div
            role="group"
            aria-label={tAtlas.labelsMode}
            className={`flex items-center gap-1 rounded-lg p-1 ${theme.tabContainerClass}`}
          >
            <button
              type="button"
              onClick={() => onChangeOverlay('labels')}
              className={`flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                overlayVisibility === 'labels'
                  ? theme.tabActiveClass
                  : theme.tabInactiveClass
              }`}
            >
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{tAtlas.labelsMode}</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeOverlay('boxes')}
              className={`flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                overlayVisibility === 'boxes'
                  ? theme.tabActiveClass
                  : theme.tabInactiveClass
              }`}
            >
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{tAtlas.boxesMode}</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeOverlay('clean')}
              className={`flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                overlayVisibility === 'clean'
                  ? theme.tabActiveClass
                  : theme.tabInactiveClass
              }`}
            >
              <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{tAtlas.cleanMode}</span>
            </button>
          </div>

          {/* Zoom Controls */}
          <div
            className={`flex items-center gap-1 rounded-lg border px-1.5 py-1 ${theme.surfaceClass}`}
          >
            <button
              type="button"
              onClick={handleZoomOut}
              disabled={zoom <= 1}
              aria-label={tAtlas.zoomOut}
              className={`rounded p-1 disabled:opacity-40 cursor-pointer disabled:cursor-default ${theme.textSecondaryClass}`}
            >
              <ZoomOut className="h-3.5 w-3.5" />
            </button>
            <span
              className={`font-mono-tabular min-w-[3.2rem] text-center text-xs font-medium ${theme.textPrimaryClass}`}
            >
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={handleZoomIn}
              disabled={zoom >= 2.5}
              aria-label={tAtlas.zoomIn}
              className={`rounded p-1 disabled:opacity-40 cursor-pointer disabled:cursor-default ${theme.textSecondaryClass}`}
            >
              <ZoomIn className="h-3.5 w-3.5" />
            </button>
            {zoom > 1 && (
              <button
                type="button"
                onClick={handleResetZoom}
                aria-label={tAtlas.resetZoom}
                className={`rounded p-1 cursor-pointer ${theme.textSecondaryClass}`}
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Caption strip */}
      <div
        className={`flex items-center justify-between gap-4 border-b px-4 py-2 text-xs ${theme.surfaceClass} ${theme.borderClass}`}
      >
        <p className="truncate">
          <span className={`font-semibold ${theme.textPrimaryClass}`}>
            {stageTitle}
          </span>
          <span className={`mx-2 ${theme.textMutedClass}`} aria-hidden="true">
            |
          </span>
          <span className={theme.textSecondaryClass}>{stageSubtitle}</span>
        </p>
        {hoveredLocalized && workspaceMode === 'explore' && (
          <span
            className={`hidden sm:inline-block whitespace-nowrap shrink-0 font-semibold ${theme.accentTextClass}`}
          >
            {hoveredLocalized.name}
          </span>
        )}
      </div>

      {/* Interactive Image Stage — Shared Unified Background Color */}
      <div
        data-testid="atlas-stage-wrapper"
        className="relative w-full overflow-auto transition-colors duration-200"
        style={{
          backgroundColor: canvasBg,
          maxHeight: zoom > 1 ? '76vh' : 'none',
        }}
      >
        <div
          className="mx-auto flex items-center justify-center p-2 sm:p-3 transition-transform duration-150"
          style={{
            width: `${zoom * 100}%`,
            minWidth: '100%',
          }}
        >
          <div
            data-testid="atlas-stage"
            style={{ backgroundColor: canvasBg }}
            className={`relative w-full transition-colors duration-200 ${
              atlasId === 'exploded'
                ? zoom === 1
                  ? 'max-w-[580px]'
                  : 'max-w-[860px]'
                : 'max-w-[1160px]'
            } ${config.aspectRatioClass} select-none overflow-hidden rounded-lg`}
          >
            {!imageError ? (
              <img
                src={processedSrc ?? config.imagePath}
                alt={stageTitle}
                decoding="async"
                onError={() => setImageError(true)}
                className="block h-full w-full object-contain"
                draggable={false}
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-slate-800 p-8 text-center text-slate-200">
                <p className="text-base font-semibold">{stageTitle}</p>
                <p className="mt-1 text-xs text-slate-400">
                  {tAtlas.imageLoadError}
                </p>
              </div>
            )}

            {/* Static Poster Plates (Header, Systems Card, Fun Facts Card, Key) on Exploded Atlas */}
            {atlasId === 'exploded' &&
              staticPlates.map((plate) => {
                const isTargetSelected =
                  plate.targetOrganId && selectedOrganId === plate.targetOrganId;
                const plateContent = (
                  <>
                    <div
                      className={`font-bold leading-tight tracking-tight ${
                        plate.id === 'poster-header'
                          ? 'text-[10px] sm:text-sm'
                          : 'text-[7px] sm:text-[9.5px]'
                      }`}
                    >
                      {plate.title}
                    </div>
                    <div
                      className={`mt-0.5 space-y-[1px] leading-[1.15] opacity-90 ${
                        plate.id === 'poster-header'
                          ? 'text-[6.5px] sm:text-[8.5px]'
                          : 'text-[5.5px] sm:text-[7.5px]'
                      }`}
                    >
                      {plate.lines.map((line, i) => (
                        <div key={i} className="truncate">
                          {line}
                        </div>
                      ))}
                    </div>
                  </>
                );

                const baseSurface = isTargetSelected
                  ? isDarkBg
                    ? 'bg-sky-950/95 text-white border-sky-400 ring-1 ring-sky-400'
                    : 'bg-sky-50 text-slate-950 border-sky-700 ring-1 ring-sky-600'
                  : isDarkBg
                  ? 'bg-[#0F172A] text-slate-100 border-slate-700/80'
                  : 'bg-white text-slate-900 border-slate-300/80';

                if (plate.targetOrganId) {
                  return (
                    <button
                      key={plate.id}
                      type="button"
                      data-testid={`plate-${plate.id}`}
                      onClick={() => onClickOrgan(plate.targetOrganId!)}
                      style={{
                        left: `${plate.x}%`,
                        top: `${plate.y}%`,
                        width: `${plate.w}%`,
                        height: `${plate.h}%`,
                        backgroundColor: isTargetSelected ? undefined : canvasBg,
                      }}
                      className={`absolute z-10 flex flex-col justify-center overflow-hidden rounded border px-1.5 py-1 text-left transition-colors cursor-pointer hover:border-sky-500 ${baseSurface}`}
                    >
                      {plateContent}
                    </button>
                  );
                }

                return (
                  <div
                    key={plate.id}
                    data-testid={`plate-${plate.id}`}
                    style={{
                      left: `${plate.x}%`,
                      top: `${plate.y}%`,
                      width: `${plate.w}%`,
                      height: `${plate.h}%`,
                      backgroundColor: canvasBg,
                    }}
                    className={`pointer-events-none absolute z-10 flex flex-col justify-center overflow-hidden rounded px-1.5 py-1 ${
                      plate.align === 'center' ? 'text-center items-center' : 'text-left'
                    } ${
                      isDarkBg
                        ? 'text-slate-100 border border-slate-700/60'
                        : 'text-slate-900 border border-slate-300/60'
                    }`}
                  >
                    {plateContent}
                  </div>
                );
              })}

            {/* Clickable Hotspot Fields & Name Plates Overlaid Directly on Image */}
            {items.map((item) => {
              const loc = getLocalizedOrgan(item, lang);
              const isSelected = selectedOrganId === item.id;
              const isHovered = hoveredOrganId === item.id;
              const isStudied = studiedSet.has(item.id);
              const isQuizTarget = quizHighlightId === item.id;
              const isActive = isSelected || isHovered || isQuizTarget;

              const showLabels =
                overlayVisibility === 'labels' && workspaceMode !== 'quiz';
              const showBoxes = overlayVisibility !== 'clean' || isActive;

              return (
                <React.Fragment key={item.id}>
                  {/* Opaque Poster Card covering the text box on Image 1 */}
                  {atlasId === 'exploded' && loc.posterCard && (
                    <button
                      type="button"
                      data-testid={`poster-card-${item.id}`}
                      aria-label={
                        workspaceMode === 'quiz' ? tAtlas.chooseOrganLabel : loc.name
                      }
                      aria-pressed={isSelected}
                      onMouseEnter={() => setHoveredOrganId(item.id)}
                      onMouseLeave={() =>
                        setHoveredOrganId((curr) =>
                          curr === item.id ? null : curr
                        )
                      }
                      onClick={() => onClickOrgan(item.id)}
                      style={{
                        left: `${loc.posterCard.x}%`,
                        top: `${loc.posterCard.y}%`,
                        width: `${loc.posterCard.w}%`,
                        height: `${loc.posterCard.h}%`,
                        backgroundColor:
                          isSelected || isHovered || isQuizTarget
                            ? undefined
                            : canvasBg,
                      }}
                      className={`absolute z-10 flex flex-col justify-center overflow-hidden rounded px-1 py-0.5 text-left transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-500 ${
                        isQuizTarget && quizFeedbackState === 'correct'
                          ? 'bg-emerald-700 text-white border border-emerald-300 z-20'
                          : isQuizTarget && quizFeedbackState === 'incorrect'
                          ? 'bg-rose-700 text-white border border-rose-300 z-20'
                          : isSelected
                          ? 'bg-sky-700 text-white border border-sky-300 shadow-sm ring-1 ring-sky-400 z-20'
                          : isHovered
                          ? isDarkBg
                            ? 'bg-slate-800 text-amber-200 border border-amber-300 z-20'
                            : 'bg-sky-50 text-sky-950 border border-sky-600 z-20'
                          : isStudied && overlayVisibility === 'labels'
                          ? isDarkBg
                            ? 'text-emerald-300 border border-emerald-500/70'
                            : 'text-emerald-950 border border-emerald-600/60'
                          : overlayVisibility === 'clean'
                          ? isDarkBg
                            ? 'text-slate-100 border border-transparent'
                            : 'text-slate-900 border border-transparent'
                          : isDarkBg
                          ? 'text-slate-100 border border-slate-700/80'
                          : 'text-slate-900 border border-slate-300/80'
                      }`}
                    >
                      {workspaceMode === 'quiz' ? (
                        <span className="text-center text-[7px] sm:text-[9px] font-bold opacity-80">
                          ?
                        </span>
                      ) : (
                        <>
                          <span className="text-[6px] sm:text-[7.8px] font-bold leading-[1.1]">
                            {loc.posterCard.title}
                          </span>
                          <span className="line-clamp-2 text-[5px] sm:text-[6.5px] leading-[1.12] opacity-80">
                            {loc.posterCard.shortDesc}
                          </span>
                        </>
                      )}
                    </button>
                  )}

                  {/* Clickable Hotspots over anatomical organ illustrations & lineup figures */}
                  {item.hotspots.map((rect, rectIdx) => {
                    if (
                      atlasId === 'exploded' &&
                      loc.posterCard &&
                      rect.kind === 'label'
                    ) {
                      return null;
                    }

                    let borderClass = 'border-transparent bg-transparent';

                    if (isQuizTarget && quizFeedbackState === 'correct') {
                      borderClass =
                        'border-2 border-emerald-500 bg-emerald-500/20 shadow-sm';
                    } else if (isQuizTarget && quizFeedbackState === 'incorrect') {
                      borderClass =
                        'border-2 border-rose-500 bg-rose-500/20 shadow-sm';
                    } else if (isSelected) {
                      borderClass = isDarkBg
                        ? 'border-2 border-sky-400 bg-sky-400/15 shadow-[0_0_0_1px_rgba(56,189,248,0.4)]'
                        : 'border-2 border-sky-600 bg-sky-500/15 shadow-[0_0_0_1px_rgba(2,132,199,0.3)]';
                    } else if (isHovered) {
                      borderClass = isDarkBg
                        ? 'border-2 border-amber-300/90 bg-amber-300/12'
                        : 'border-2 border-sky-500/80 bg-sky-500/10';
                    } else if (showBoxes) {
                      if (rect.kind === 'label') {
                        borderClass = isDarkBg
                          ? 'border border-white/35 bg-white/5 hover:border-amber-300'
                          : 'border border-sky-600/35 bg-sky-500/[0.04] hover:border-sky-600';
                      } else {
                        borderClass = isDarkBg
                          ? 'border border-white/25 bg-white/[0.03] hover:border-amber-300'
                          : 'border border-dashed border-slate-500/35 bg-transparent hover:border-sky-600';
                      }
                    }

                    return (
                      <button
                        key={`${item.id}-${rectIdx}`}
                        type="button"
                        data-testid={`hotspot-${item.id}-${rectIdx}`}
                        aria-label={
                          workspaceMode === 'quiz'
                            ? tAtlas.chooseOrganLabel
                            : loc.name
                        }
                        aria-pressed={isSelected}
                        onMouseEnter={() => setHoveredOrganId(item.id)}
                        onMouseLeave={() =>
                          setHoveredOrganId((curr) =>
                            curr === item.id ? null : curr
                          )
                        }
                        onFocus={() => setHoveredOrganId(item.id)}
                        onBlur={() =>
                          setHoveredOrganId((curr) =>
                            curr === item.id ? null : curr
                          )
                        }
                        onClick={() => onClickOrgan(item.id)}
                        style={{
                          left: `${rect.x}%`,
                          top: `${rect.y}%`,
                          width: `${rect.w}%`,
                          height: `${rect.h}%`,
                        }}
                        className={`absolute rounded-md transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-sky-500 ${borderClass}`}
                      >
                        <span className="sr-only">
                          {workspaceMode === 'quiz'
                            ? tAtlas.chooseOrganLabel
                            : loc.name}
                        </span>
                      </button>
                    );
                  })}

                  {/* Floating Name Plate for 9-System Lineup figures */}
                  {atlasId === 'lineup' &&
                    (showLabels || (isActive && workspaceMode !== 'quiz')) && (
                      <button
                        type="button"
                        data-testid={`lineup-tag-${item.id}`}
                        onMouseEnter={() => setHoveredOrganId(item.id)}
                        onMouseLeave={() =>
                          setHoveredOrganId((curr) =>
                            curr === item.id ? null : curr
                          )
                        }
                        onClick={() => onClickOrgan(item.id)}
                        style={{
                          left: `${item.tagPosition.x}%`,
                          top: `${item.tagPosition.y}%`,
                          transform:
                            item.tagPosition.align === 'left'
                              ? 'translate(0, -100%)'
                              : item.tagPosition.align === 'right'
                              ? 'translate(-100%, -100%)'
                              : 'translate(-50%, -100%)',
                        }}
                        className={`absolute z-10 whitespace-nowrap rounded px-1.5 py-0.5 text-[8px] sm:text-[10px] font-semibold leading-tight tracking-tight shadow-sm transition-transform duration-150 cursor-pointer ${
                          isSelected
                            ? 'bg-sky-700 text-white scale-105 ring-2 ring-sky-300 z-20'
                            : isHovered
                            ? 'bg-slate-900 text-white scale-105 z-20'
                            : isStudied
                            ? 'bg-emerald-700/95 text-white'
                            : isDarkBg
                            ? 'bg-slate-900/90 text-slate-100 border border-slate-600'
                            : 'bg-white/95 text-slate-900 border border-slate-300'
                        }`}
                      >
                        {loc.shortName}
                      </button>
                    )}
                </React.Fragment>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
