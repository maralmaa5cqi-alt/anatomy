import React from 'react';
import { BookMarked, Bot, Gamepad2, Globe, Palette } from 'lucide-react';
import { UI_STRINGS } from '../data/uiStrings';
import { ActiveSection, AtlasId, Language, ThemeId } from '../types/anatomy';
import { AppTheme, THEME_LIST } from '../utils/themes';

interface TopBarProps {
  activeSection: ActiveSection;
  activeAtlas: AtlasId;
  lang: Language;
  theme: AppTheme;
  notesCount: number;
  onNavigateHome: () => void;
  onSelectAtlas: (atlasId: AtlasId) => void;
  onOpenCatalog: () => void;
  onOpenPurpose: () => void;
  onOpenQuiz: () => void;
  onOpenTutor: () => void;
  onOpenNotebook: () => void;
  onToggleLanguage: () => void;
  onChangeTheme: (themeId: ThemeId) => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  activeSection,
  activeAtlas,
  lang,
  theme,
  notesCount,
  onNavigateHome,
  onSelectAtlas,
  onOpenCatalog,
  onOpenPurpose,
  onOpenQuiz,
  onOpenTutor,
  onOpenNotebook,
  onToggleLanguage,
  onChangeTheme,
}) => {
  const t = UI_STRINGS[lang];

  const isHome = activeSection === 'home';
  const isExploded = activeSection === 'atlas' && activeAtlas === 'exploded';
  const isLineup = activeSection === 'atlas' && activeAtlas === 'lineup';
  const isCatalog = activeSection === 'catalog';
  const isPurpose = activeSection === 'purpose';
  const isQuiz = activeSection === 'quiz';

  const navBtnClass = (active: boolean) =>
    `whitespace-nowrap shrink-0 py-1.5 border-b-2 text-xs font-semibold transition-colors cursor-pointer ${
      active
        ? `border-current ${theme.accentTextClass}`
        : theme.isDark
        ? 'border-transparent text-slate-300 hover:text-white'
        : 'border-transparent text-slate-600 hover:text-slate-950'
    }`;

  return (
    <header
      className={`sticky top-0 z-30 border-b backdrop-blur-sm transition-colors ${theme.headerClass}`}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-2 sm:gap-3 px-3 py-2.5 sm:px-6">
        {/* Zone 1: Brand Emblem & Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onNavigateHome();
          }}
          data-testid="brand-logo"
          className={`group inline-flex items-center gap-2 sm:gap-2.5 whitespace-nowrap shrink-0 min-w-0 ${theme.textPrimaryClass}`}
        >
          <span
            className={`flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-lg shadow-xs transition-transform group-hover:scale-105 ${theme.accentBtnClass}`}
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 28 28"
              className="h-4 w-4 sm:h-5 sm:w-5"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M14 5.2c2.8 0 5 2 5 4.7 0 3.7-5 7.9-5 7.9s-5-4.2-5-7.9c0-2.7 2.2-4.7 5-4.7Z"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinejoin="round"
              />
              <circle cx="14" cy="9.8" r="1.4" fill="currentColor" />
              <path
                d="M4.5 21.5h4.2l1.8-3.3 2.7 5.2 2.2-3.5h8.1"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="font-display text-[11px] sm:text-[13px] xl:text-[15px] font-bold tracking-tight">
            {t.brandTitle}
          </span>
        </a>

        {/* Zone 2: Primary Navigation in Exact Order (Purpose -> Knowledge Game) */}
        <nav
          aria-label={t.nav.home}
          data-testid="primary-nav"
          className="hidden lg:flex items-center gap-3.5 xl:gap-5"
        >
          <button
            type="button"
            data-testid="nav-home"
            onClick={onNavigateHome}
            className={navBtnClass(isHome)}
          >
            {t.nav.home}
          </button>
          <button
            type="button"
            data-testid="nav-exploded"
            onClick={() => onSelectAtlas('exploded')}
            className={navBtnClass(isExploded)}
          >
            {t.nav.exploded}
          </button>
          <button
            type="button"
            data-testid="nav-lineup"
            onClick={() => onSelectAtlas('lineup')}
            className={navBtnClass(isLineup)}
          >
            {t.nav.lineup}
          </button>
          <button
            type="button"
            data-testid="nav-catalog"
            onClick={onOpenCatalog}
            className={navBtnClass(isCatalog)}
          >
            {t.nav.catalog}
          </button>
          <button
            type="button"
            data-testid="nav-purpose"
            onClick={onOpenPurpose}
            className={navBtnClass(isPurpose)}
          >
            {t.nav.purpose}
          </button>
          <button
            type="button"
            data-testid="nav-quiz-btn"
            onClick={onOpenQuiz}
            className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
              isQuiz
                ? `border ${theme.accentSoftClass}`
                : theme.accentBtnClass
            }`}
          >
            <Gamepad2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.nav.quiz}</span>
          </button>
        </nav>

        {/* Zone 3: Theme, Language, AI Tutor & Notebook */}
        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          <div
            role="group"
            aria-label={t.themeLabel}
            data-testid="app-theme-controls"
            className={`hidden sm:flex items-center gap-1 rounded-lg border px-2 py-1 ${theme.surfaceAltClass}`}
          >
            <Palette
              className={`h-3.5 w-3.5 shrink-0 ${theme.textMutedClass}`}
              aria-hidden="true"
            />
            {THEME_LIST.map((item) => {
              const active = item.id === theme.id;
              const title = lang === 'en' ? item.nameEn : item.nameMn;
              return (
                <button
                  key={item.id}
                  type="button"
                  data-testid={`theme-btn-${item.id}`}
                  aria-label={`${t.themeLabel}: ${title}`}
                  aria-pressed={active}
                  title={title}
                  onClick={() => onChangeTheme(item.id)}
                  style={{
                    background: `linear-gradient(135deg, ${item.swatchHex} 55%, ${item.accentHex} 55%)`,
                  }}
                  className={`h-3.5 w-3.5 rounded-full border transition-transform cursor-pointer ${
                    active
                      ? 'scale-115 ring-2 ring-current ring-offset-1 border-white'
                      : 'border-slate-400/60 hover:scale-110'
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            data-testid="lang-toggle-btn"
            onClick={onToggleLanguage}
            title={t.langToggleLabel}
            className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 rounded-lg border px-2 sm:px-2.5 py-1.5 text-[11px] sm:text-xs font-semibold transition-colors cursor-pointer ${theme.surfaceAltClass} hover:opacity-90`}
          >
            <Globe className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{lang === 'mn' ? 'Англи' : 'Монгол'}</span>
          </button>

          <button
            type="button"
            data-testid="nav-tutor-btn"
            onClick={onOpenTutor}
            aria-label={t.nav.tutor}
            className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border px-2 sm:px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${theme.accentSoftClass} hover:opacity-90`}
          >
            <Bot className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">{t.nav.tutor}</span>
          </button>

          <button
            type="button"
            data-testid="nav-notebook-btn"
            onClick={onOpenNotebook}
            aria-label={t.nav.notebook}
            className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border px-2 sm:px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${theme.surfaceAltClass} hover:opacity-90`}
          >
            <BookMarked className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">{t.nav.notebook}</span>
            {notesCount > 0 && (
              <span
                data-testid="notebook-count-badge"
                className={`font-mono-tabular rounded px-1 text-[10px] font-bold ${theme.accentBtnClass}`}
              >
                {notesCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile secondary nav bar (with Knowledge Game immediately after Purpose) */}
      <div
        className={`flex lg:hidden items-center justify-between gap-2 overflow-x-auto border-t px-4 py-1.5 ${theme.borderClass}`}
      >
        <div className="flex items-center gap-3.5">
          <button
            type="button"
            onClick={onNavigateHome}
            className={navBtnClass(isHome)}
          >
            {t.nav.home}
          </button>
          <button
            type="button"
            onClick={() => onSelectAtlas('exploded')}
            className={navBtnClass(isExploded)}
          >
            {t.nav.exploded}
          </button>
          <button
            type="button"
            onClick={() => onSelectAtlas('lineup')}
            className={navBtnClass(isLineup)}
          >
            {t.nav.lineup}
          </button>
          <button
            type="button"
            onClick={onOpenCatalog}
            className={navBtnClass(isCatalog)}
          >
            {t.nav.catalog}
          </button>
          <button
            type="button"
            onClick={onOpenPurpose}
            className={navBtnClass(isPurpose)}
          >
            {t.nav.purpose}
          </button>
          <button
            type="button"
            onClick={onOpenQuiz}
            className={navBtnClass(isQuiz)}
          >
            {t.nav.quiz}
          </button>
        </div>

        <div className="flex sm:hidden items-center gap-1 shrink-0 pl-2">
          {THEME_LIST.map((item) => {
            const active = item.id === theme.id;
            const title = lang === 'en' ? item.nameEn : item.nameMn;
            return (
              <button
                key={item.id}
                type="button"
                aria-label={`${t.themeLabel}: ${title}`}
                onClick={() => onChangeTheme(item.id)}
                style={{
                  background: `linear-gradient(135deg, ${item.swatchHex} 55%, ${item.accentHex} 55%)`,
                }}
                className={`h-3.5 w-3.5 rounded-full border ${
                  active ? 'ring-2 ring-current' : 'border-slate-400/60'
                }`}
              />
            );
          })}
        </div>
      </div>
    </header>
  );
};
