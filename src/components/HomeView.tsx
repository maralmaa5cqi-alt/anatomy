import React from 'react';
import { ArrowRight, Gamepad2, Layers, ScanSearch } from 'lucide-react';
import { UI_STRINGS } from '../data/uiStrings';
import { Language } from '../types/anatomy';
import { AppTheme } from '../utils/themes';

interface HomeViewProps {
  lang: Language;
  theme: AppTheme;
  onStartExplore: () => void;
  onOpenLineup: () => void;
  onOpenGame: () => void;
}

const HOME_HERO_IMAGE = '/src/assets/images/home_anatomy_hero_1797502387980.jpg';
const EXPLODED_THUMB = '/src/assets/images/spotless_head_final_1797504697624.jpg';
const LINEUP_THUMB = '/src/assets/images/remastered_systems_lineup_1797432543479.jpg';

export const HomeView: React.FC<HomeViewProps> = ({
  lang,
  theme,
  onStartExplore,
  onOpenLineup,
  onOpenGame,
}) => {
  const t = UI_STRINGS[lang].home;

  return (
    <div data-testid="home-view" className="space-y-6">
      {/* Main Hero Card */}
      <section
        aria-label={t.badge}
        className={`rounded-2xl border p-6 sm:p-9 transition-colors ${theme.surfaceClass}`}
      >
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <span
            className={`inline-flex items-center rounded-md border px-3 py-1 text-xs font-semibold ${theme.accentSoftClass}`}
          >
            {t.badge}
          </span>

          <h1
            className={`font-display mt-4 max-w-3xl text-2xl font-bold tracking-tight leading-[1.2] sm:text-4xl text-balance ${theme.textPrimaryClass}`}
          >
            {t.title}
          </h1>

          <p
            className={`mt-3 max-w-2xl text-sm leading-relaxed sm:text-base ${theme.textSecondaryClass}`}
          >
            {t.subtitle}
          </p>

          {/* High-res clean full-body anatomy image with ZERO overlaid text */}
          <div
            className={`mt-6 w-full max-w-[600px] overflow-hidden rounded-2xl border shadow-xl ${
              theme.isDark ? 'border-slate-700 bg-[#181C1B]' : 'border-slate-300 bg-[#181C1B]'
            }`}
          >
            <img
              src={HOME_HERO_IMAGE}
              alt={t.imageAlt}
              data-testid="home-hero-image"
              referrerPolicy="no-referrer"
              className="block w-full aspect-[16/9] object-cover"
              draggable={false}
            />
          </div>

          {/* Primary Action Strip */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              data-testid="home-start-btn"
              onClick={onStartExplore}
              className={`font-display inline-flex items-center gap-2 whitespace-nowrap rounded-xl px-7 py-2.5 text-xs sm:text-sm font-bold shadow-sm transition-transform active:scale-[0.99] cursor-pointer ${theme.accentBtnClass}`}
            >
              <span>{t.startBtn}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              data-testid="home-exploded-btn"
              onClick={onStartExplore}
              className={`inline-flex items-center gap-2 whitespace-nowrap rounded-xl border px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${theme.surfaceAltClass} hover:opacity-90`}
            >
              <ScanSearch className="h-4 w-4" aria-hidden="true" />
              <span>{t.explodedBtn}</span>
            </button>

            <button
              type="button"
              data-testid="home-lineup-btn"
              onClick={onOpenLineup}
              className={`inline-flex items-center gap-2 whitespace-nowrap rounded-xl border px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${theme.surfaceAltClass} hover:opacity-90`}
            >
              <Layers className="h-4 w-4" aria-hidden="true" />
              <span>{t.lineupBtn}</span>
            </button>

            <button
              type="button"
              data-testid="home-game-btn"
              onClick={onOpenGame}
              className={`inline-flex items-center gap-2 whitespace-nowrap rounded-xl border px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${theme.surfaceAltClass} hover:opacity-90`}
            >
              <Gamepad2 className="h-4 w-4" aria-hidden="true" />
              <span>{t.gameBtn}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Core Interactive Showcase Cards (Exploded Anatomy + 9 Systems) */}
      <section
        aria-label={t.modulesHeading}
        data-testid="home-exploded-showcase"
        className="grid grid-cols-1 gap-5 md:grid-cols-2"
      >
        <button
          type="button"
          onClick={onStartExplore}
          data-testid="home-exploded-card"
          className={`group flex flex-col overflow-hidden rounded-2xl border text-left transition-all cursor-pointer ${theme.surfaceClass} hover:shadow-md`}
        >
          <div className="w-full overflow-hidden border-b border-slate-200/60 bg-[#0D1117]">
            <img
              src={EXPLODED_THUMB}
              alt={t.explodedCardTitle}
              referrerPolicy="no-referrer"
              className="block h-56 w-full object-contain object-center transition-transform duration-300 group-hover:scale-[1.02]"
              draggable={false}
            />
          </div>
          <div className="flex flex-1 flex-col justify-between p-5">
            <div>
              <h2 className={`font-display text-sm sm:text-base font-bold ${theme.textPrimaryClass}`}>
                {t.explodedCardTitle}
              </h2>
              <p className={`mt-1.5 text-xs leading-relaxed sm:text-sm ${theme.textSecondaryClass}`}>
                {t.explodedCardDesc}
              </p>
            </div>
            <div className={`mt-3 text-xs font-bold ${theme.accentTextClass}`}>
              {t.openCardBtn}
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={onOpenLineup}
          data-testid="home-lineup-card"
          className={`group flex flex-col overflow-hidden rounded-2xl border text-left transition-all cursor-pointer ${theme.surfaceClass} hover:shadow-md`}
        >
          <div className="w-full overflow-hidden border-b border-slate-200/60 bg-[#0D1117]">
            <img
              src={LINEUP_THUMB}
              alt={t.lineupCardTitle}
              referrerPolicy="no-referrer"
              className="block h-56 w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
              draggable={false}
            />
          </div>
          <div className="flex flex-1 flex-col justify-between p-5">
            <div>
              <h2 className={`font-display text-sm sm:text-base font-bold ${theme.textPrimaryClass}`}>
                {t.lineupCardTitle}
              </h2>
              <p className={`mt-1.5 text-xs leading-relaxed sm:text-sm ${theme.textSecondaryClass}`}>
                {t.lineupCardDesc}
              </p>
            </div>
            <div className={`mt-3 text-xs font-bold ${theme.accentTextClass}`}>
              {t.openCardBtn}
            </div>
          </div>
        </button>
      </section>
    </div>
  );
};
