import React, { useEffect, useState } from 'react';
import { CheckCircle2, ChevronDown, ChevronUp, MessageSquarePlus, Star } from 'lucide-react';
import { UI_STRINGS } from '../data/uiStrings';
import { FeedbackEntry, Language } from '../types/anatomy';
import { AppTheme } from '../utils/themes';

const FEEDBACK_STORAGE_KEY = 'mn_anatomy_feedback_v1';

interface FeedbackSectionProps {
  lang: Language;
  theme: AppTheme;
  defaultOpen?: boolean;
}

function loadFeedbackEntries(): FeedbackEntry[] {
  try {
    const raw = window.localStorage.getItem(FEEDBACK_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export const FeedbackSection: React.FC<FeedbackSectionProps> = ({
  lang,
  theme,
  defaultOpen = true,
}) => {
  const t = UI_STRINGS[lang].feedback;
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const [rating, setRating] = useState<number>(5);
  const [category, setCategory] = useState<FeedbackEntry['category']>('game');
  const [message, setMessage] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);
  const [entries, setEntries] = useState<FeedbackEntry[]>(() =>
    loadFeedbackEntries()
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(FEEDBACK_STORAGE_KEY, JSON.stringify(entries));
    } catch {
      // Ignore storage quota errors
    }
  }, [entries]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = message.trim();
    if (!trimmed) return;

    const newEntry: FeedbackEntry = {
      id: `fb-${Date.now()}`,
      rating,
      category,
      message: trimmed,
      createdAt: new Date().toISOString().slice(0, 10),
    };

    setEntries((prev) => [newEntry, ...prev].slice(0, 8));
    setMessage('');
    setSubmittedNotice(true);
    window.setTimeout(() => setSubmittedNotice(false), 3500);
  };

  const categories: Array<{ id: FeedbackEntry['category']; label: string }> = [
    { id: 'image', label: t.categories.image },
    { id: 'explanation', label: t.categories.explanation },
    { id: 'game', label: t.categories.game },
    { id: 'other', label: t.categories.other },
  ];

  return (
    <section
      data-testid="feedback-section"
      aria-label={t.title}
      className="mt-6"
    >
      <div
        className={`rounded-xl border transition-colors ${theme.surfaceClass}`}
      >
        {/* Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <MessageSquarePlus
              className={`h-4 w-4 shrink-0 ${theme.accentTextClass}`}
              aria-hidden="true"
            />
            <div>
              <div className={`font-display text-sm font-bold ${theme.textPrimaryClass}`}>
                {t.title}
              </div>
              <div className={`text-xs ${theme.textMutedClass}`}>{t.subtitle}</div>
            </div>
            {entries.length > 0 && (
              <span
                data-testid="feedback-count"
                className={`font-mono-tabular rounded px-1.5 py-0.5 text-[10px] font-semibold border ${theme.accentSoftClass}`}
              >
                {entries.length}
              </span>
            )}
          </div>

          <button
            type="button"
            data-testid="feedback-toggle-btn"
            aria-expanded={isOpen}
            onClick={() => setIsOpen((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${theme.surfaceAltClass} hover:opacity-90`}
          >
            <span>{t.toggleBtn}</span>
            {isOpen ? (
              <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Form */}
        {isOpen && (
          <div className={`border-t px-5 py-4 ${theme.borderClass}`}>
            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 gap-4 md:grid-cols-12"
            >
              <div className="md:col-span-4 space-y-3">
                <div>
                  <div className={`text-xs font-semibold ${theme.textSecondaryClass}`}>
                    {t.ratingLabel}
                  </div>
                  <div className="mt-1.5 flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        aria-label={`${star}`}
                        onClick={() => setRating(star)}
                        className="rounded p-1 transition-transform hover:scale-110 cursor-pointer"
                      >
                        <Star
                          className={`h-4 w-4 ${
                            star <= rating
                              ? 'fill-amber-400 text-amber-500'
                              : theme.textMutedClass
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className={`text-xs font-semibold ${theme.textSecondaryClass}`}>
                    {t.categoryLabel}
                  </div>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {categories.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setCategory(cat.id)}
                        className={`rounded-md border px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                          category === cat.id
                            ? `${theme.accentBtnClass} border-transparent`
                            : theme.surfaceAltClass
                        }`}
                      >
                        {cat.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="md:col-span-8 flex flex-col gap-2.5">
                <textarea
                  rows={2}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.placeholder}
                  data-testid="feedback-textarea"
                  className={`w-full rounded-lg border px-3 py-2 text-xs focus:outline-none ${theme.inputClass}`}
                />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  {submittedNotice ? (
                    <span
                      data-testid="feedback-thanks"
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                        theme.isDark ? 'text-emerald-400' : 'text-emerald-700'
                      }`}
                    >
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      <span>{t.thanksMsg}</span>
                    </span>
                  ) : (
                    <span />
                  )}
                  <button
                    type="submit"
                    disabled={!message.trim()}
                    data-testid="feedback-submit-btn"
                    className={`rounded-lg px-4 py-1.5 text-xs font-bold transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-default ${theme.accentBtnClass}`}
                  >
                    {t.submitBtn}
                  </button>
                </div>
              </div>
            </form>

            {entries.length > 0 && (
              <div className={`mt-4 border-t pt-3 ${theme.borderClass}`}>
                <div className={`text-[11px] font-bold ${theme.textMutedClass}`}>
                  {t.recentTitle} ({entries.length})
                </div>
                <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {entries.slice(0, 3).map((entry) => (
                    <div
                      key={entry.id}
                      className={`rounded-lg border px-3 py-2 text-xs ${theme.surfaceAltClass}`}
                    >
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-semibold">
                          {t.categories[entry.category]}
                        </span>
                        <span className="font-mono-tabular text-amber-500">
                          {'★'.repeat(entry.rating)}
                        </span>
                      </div>
                      <p className={`mt-1 line-clamp-2 ${theme.textSecondaryClass}`}>
                        {entry.message}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
