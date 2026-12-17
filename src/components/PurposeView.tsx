import React from 'react';
import { BookOpen, Compass, Gamepad2, Globe2, ArrowRight } from 'lucide-react';
import { UI_STRINGS } from '../data/uiStrings';
import { Language } from '../types/anatomy';
import { AppTheme } from '../utils/themes';

interface PurposeViewProps {
  lang: Language;
  theme: AppTheme;
  onStartAtlas: () => void;
  onStartGame: () => void;
}

const CARD_ICONS = [Compass, BookOpen, Gamepad2, Globe2];

export const PurposeView: React.FC<PurposeViewProps> = ({
  lang,
  theme,
  onStartAtlas,
  onStartGame,
}) => {
  const t = UI_STRINGS[lang].purpose;

  return (
    <section
      data-testid="purpose-view"
      aria-label={t.heading}
      className={`rounded-2xl border p-6 sm:p-8 transition-colors ${theme.surfaceClass}`}
    >
      <div className="mx-auto max-w-4xl">
        <h1
          className={`font-display text-xl font-bold tracking-tight leading-tight sm:text-3xl ${theme.textPrimaryClass}`}
        >
          {t.heading}
        </h1>
        <p
          className={`mt-3 text-sm leading-relaxed sm:text-base ${theme.textSecondaryClass}`}
        >
          {t.lead}
        </p>

        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {t.cards.map((card, idx) => {
            const Icon = CARD_ICONS[idx % CARD_ICONS.length];
            return (
              <div
                key={card.title}
                className={`rounded-xl border p-5 transition-colors ${theme.surfaceAltClass}`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${theme.accentSoftClass}`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <h2
                    className={`font-display text-sm font-bold sm:text-[15px] ${theme.textPrimaryClass}`}
                  >
                    {card.title}
                  </h2>
                </div>
                <p
                  className={`mt-3 text-xs leading-relaxed sm:text-sm ${theme.textSecondaryClass}`}
                >
                  {card.body}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onStartAtlas}
            className={`inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-bold transition-colors cursor-pointer ${theme.accentBtnClass}`}
          >
            <span>{t.ctaAtlas}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onStartGame}
            className={`inline-flex items-center gap-2 rounded-xl border px-6 py-3 text-sm font-semibold transition-colors cursor-pointer ${theme.surfaceAltClass} hover:opacity-90`}
          >
            <Gamepad2 className="h-4 w-4" aria-hidden="true" />
            <span>{t.ctaGame}</span>
          </button>
        </div>
      </div>
    </section>
  );
};
