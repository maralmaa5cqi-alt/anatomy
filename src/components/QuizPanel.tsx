import React from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Crosshair,
  Flame,
  Heart,
  HelpCircle,
  MousePointerClick,
  RotateCcw,
  Trophy,
  XCircle,
  Zap,
} from 'lucide-react';
import { LocalizedQuizQuestion } from '../data/localizedHelper';
import { UI_STRINGS } from '../data/uiStrings';
import { Language } from '../types/anatomy';
import { MasterySummary } from '../utils/learningProgress';
import { AppTheme } from '../utils/themes';

export type GameMode = 'hunt' | 'blitz';

interface QuizPanelProps {
  mode: GameMode;
  question: LocalizedQuizQuestion;
  questionIndex: number;
  totalQuestions: number;
  selectedAnswer: string | null;
  isCorrect: boolean | null;
  timedOut: boolean;
  score: number;
  correctCount: number;
  lives: number;
  maxLives: number;
  streak: number;
  multiplier: number;
  timeLeft: number;
  maxTime: number;
  isFinished: boolean;
  bestGameScore: number;
  lang: Language;
  theme: AppTheme;
  onSwitchMode: (mode: GameMode) => void;
  onSelectMultipleChoice: (optionId: string) => void;
  onNextQuestion: () => void;
  onRestartQuiz: () => void;
  onExitQuiz: () => void;
}

export const QuizPanel: React.FC<QuizPanelProps> = ({
  mode,
  question,
  questionIndex,
  totalQuestions,
  selectedAnswer,
  isCorrect,
  timedOut,
  score,
  correctCount,
  lives,
  maxLives,
  streak,
  multiplier,
  timeLeft,
  maxTime,
  isFinished,
  bestGameScore,
  lang,
  theme,
  onSwitchMode,
  onSelectMultipleChoice,
  onNextQuestion,
  onRestartQuiz,
  onExitQuiz,
}) => {
  const t = UI_STRINGS[lang].game;

  const accuracy =
    totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

  const rankLabel =
    accuracy >= 80
      ? t.ranks.master
      : accuracy >= 50
      ? t.ranks.explorer
      : t.ranks.novice;

  const modeSelectorBar = (
    <div
      role="tablist"
      aria-label={t.title}
      className={`grid grid-cols-2 gap-1.5 rounded-lg p-1 ${theme.tabContainerClass}`}
    >
      <button
        type="button"
        role="tab"
        aria-selected={mode === 'hunt'}
        data-testid="game-mode-hunt"
        onClick={() => onSwitchMode('hunt')}
        className={`flex items-center justify-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
          mode === 'hunt' ? theme.tabActiveClass : theme.tabInactiveClass
        }`}
      >
        <Crosshair className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="truncate">{t.modeHuntTitle}</span>
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={mode === 'blitz'}
        data-testid="game-mode-blitz"
        onClick={() => onSwitchMode('blitz')}
        className={`flex items-center justify-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
          mode === 'blitz' ? theme.tabActiveClass : theme.tabInactiveClass
        }`}
      >
        <Zap className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="truncate">{t.modeBlitzTitle}</span>
      </button>
    </div>
  );

  if (isFinished) {
    const outOfLives = lives <= 0;
    return (
      <aside
        data-testid="quiz-panel-finished"
        className={`flex flex-col rounded-xl border p-5 sm:p-6 transition-colors ${theme.surfaceClass}`}
      >
        {modeSelectorBar}

        <div className="mt-5 flex items-center gap-2.5">
          <div
            className={`flex h-10 w-10 items-center justify-center rounded-xl border ${theme.accentSoftClass}`}
          >
            <Trophy className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <div className={`text-xs font-bold ${theme.accentTextClass}`}>
              {outOfLives ? t.gameOverTitle : t.finishedTitle}
            </div>
            <h2 className={`font-display text-base sm:text-lg font-bold ${theme.textPrimaryClass}`}>
              {rankLabel}
            </h2>
          </div>
        </div>

        <div
          className={`mt-5 grid grid-cols-2 gap-3 rounded-xl border p-4 ${theme.surfaceAltClass}`}
        >
          <div>
            <div className={`text-[11px] ${theme.textMutedClass}`}>
              {t.scoreLabel}
            </div>
            <div
              data-testid="game-final-score"
              className={`font-mono-tabular mt-0.5 text-xl font-extrabold ${theme.textPrimaryClass}`}
            >
              {score}
            </div>
          </div>
          <div>
            <div className={`text-[11px] ${theme.textMutedClass}`}>
              {t.accuracyLabel}
            </div>
            <div
              className={`font-mono-tabular mt-0.5 text-xl font-extrabold ${theme.textPrimaryClass}`}
            >
              {correctCount}/{totalQuestions} ({accuracy}%)
            </div>
          </div>
          <div>
            <div className={`text-[11px] ${theme.textMutedClass}`}>
              {t.bestScoreLabel}
            </div>
            <div
              className={`font-mono-tabular mt-0.5 text-sm font-bold ${theme.accentTextClass}`}
            >
              {Math.max(bestGameScore, score)}
            </div>
          </div>
          <div>
            <div className={`text-[11px] ${theme.textMutedClass}`}>
              {t.rankTitle}
            </div>
            <div className="mt-0.5 flex items-center gap-1 text-xs font-bold text-amber-500">
              <Award className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">{rankLabel}</span>
            </div>
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-2.5">
          <button
            type="button"
            data-testid="game-play-again-btn"
            onClick={onRestartQuiz}
            className={`flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-bold cursor-pointer ${theme.accentBtnClass}`}
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>{t.playAgainBtn}</span>
          </button>
          <button
            type="button"
            onClick={onExitQuiz}
            className={`rounded-lg border px-4 py-2.5 text-xs font-semibold cursor-pointer ${theme.surfaceAltClass} hover:opacity-90`}
          >
            {t.backToAtlasBtn}
          </button>
        </div>
      </aside>
    );
  }

  return (
    <aside
      data-testid="quiz-panel"
      aria-label={t.title}
      className={`flex flex-col rounded-xl border overflow-hidden transition-colors ${theme.surfaceClass}`}
    >
      {/* Top Game Mode Bar & Live Score/Lives HUD */}
      <div
        className={`border-b px-5 py-3.5 space-y-3 ${theme.surfaceAltClass} ${theme.borderClass}`}
      >
        {modeSelectorBar}

        {/* Game HUD Strip */}
        <div className="grid grid-cols-4 gap-2 text-center">
          <div className={`rounded-lg border px-2 py-1.5 ${theme.surfaceClass}`}>
            <div className={`text-[10px] font-medium ${theme.textMutedClass}`}>
              {t.scoreLabel}
            </div>
            <div
              data-testid="game-score"
              className={`font-mono-tabular text-sm font-extrabold ${theme.accentTextClass}`}
            >
              {score}
            </div>
          </div>

          <div className={`rounded-lg border px-2 py-1.5 ${theme.surfaceClass}`}>
            <div className={`text-[10px] font-medium ${theme.textMutedClass}`}>
              {t.livesLabel}
            </div>
            <div
              data-testid="game-lives"
              className="mt-0.5 flex items-center justify-center gap-0.5"
            >
              {Array.from({ length: maxLives }).map((_, idx) => (
                <Heart
                  key={idx}
                  className={`h-3.5 w-3.5 ${
                    idx < lives
                      ? 'fill-rose-500 text-rose-500'
                      : 'text-slate-400/40'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className={`rounded-lg border px-2 py-1.5 ${theme.surfaceClass}`}>
            <div className={`text-[10px] font-medium ${theme.textMutedClass}`}>
              {t.streakLabel}
            </div>
            <div
              data-testid="game-streak"
              className={`font-mono-tabular flex items-center justify-center gap-0.5 text-sm font-bold ${theme.textPrimaryClass}`}
            >
              <Flame className="h-3.5 w-3.5 text-amber-500" aria-hidden="true" />
              <span>{streak}</span>
            </div>
          </div>

          <div className={`rounded-lg border px-2 py-1.5 ${theme.surfaceClass}`}>
            <div className={`text-[10px] font-medium ${theme.textMutedClass}`}>
              {t.multiplierLabel}
            </div>
            <div
              data-testid="game-multiplier"
              className={`font-mono-tabular text-sm font-extrabold ${
                theme.isDark ? 'text-emerald-400' : 'text-emerald-700'
              }`}
            >
              ×{multiplier}
            </div>
          </div>
        </div>

        {/* Blitz Countdown Bar */}
        {mode === 'blitz' && (
          <div className="space-y-1">
            <div className="flex items-center justify-between text-[11px]">
              <span className={`flex items-center gap-1 font-semibold ${theme.textSecondaryClass}`}>
                <Clock className="h-3 w-3" aria-hidden="true" />
                <span>{t.timerLabel}</span>
              </span>
              <span
                data-testid="game-timer"
                className={`font-mono-tabular font-bold ${
                  timeLeft <= 5 ? 'text-rose-500' : theme.textPrimaryClass
                }`}
              >
                {timeLeft}
              </span>
            </div>
            <div className={`h-1.5 w-full overflow-hidden rounded-full ${theme.tabContainerClass}`}>
              <div
                className={`h-full transition-all duration-300 ${
                  timeLeft <= 5 ? 'bg-rose-500' : 'bg-sky-500'
                }`}
                style={{ width: `${Math.max(0, (timeLeft / maxTime) * 100)}%` }}
              />
            </div>
          </div>
        )}

        <div className="flex items-start justify-between gap-2 pt-1 text-xs">
          <span className={`font-mono-tabular whitespace-nowrap shrink-0 font-bold ${theme.textPrimaryClass}`}>
            {t.questionCounter} {questionIndex + 1} / {totalQuestions}
          </span>
          <span className={`flex items-center gap-1 text-right font-semibold ${theme.accentTextClass}`}>
            {question.mode === 'locate' ? (
              <>
                <MousePointerClick className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{t.locateHint}</span>
              </>
            ) : (
              <>
                <HelpCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{t.choiceHint}</span>
              </>
            )}
          </span>
        </div>

        <h2
          data-testid="game-question-prompt"
          className={`font-display text-[15px] font-semibold leading-snug ${theme.textPrimaryClass}`}
        >
          {question.prompt}
        </h2>
      </div>

      {/* Options or Locate Hint */}
      <div className="flex-1 space-y-4 p-5">
        {question.mode === 'locate' ? (
          <div
            className={`rounded-lg border p-4 text-xs leading-relaxed ${theme.surfaceAltClass}`}
          >
            {selectedAnswer === null ? t.locateInstruction : t.locatePicked}
          </div>
        ) : (
          <div className="space-y-2.5">
            {question.localizedOptions?.map((opt) => {
              const isPicked = selectedAnswer === opt.id;
              const isRightOption = question.correctOptionId === opt.id;
              const revealRight = selectedAnswer !== null && isRightOption && !isCorrect;
              return (
                <button
                  key={opt.id}
                  type="button"
                  data-testid={`quiz-option-${opt.id}`}
                  disabled={selectedAnswer !== null}
                  onClick={() => onSelectMultipleChoice(opt.id)}
                  className={`flex w-full items-center justify-between rounded-lg border px-4 py-3 text-left text-sm font-medium transition-colors cursor-pointer disabled:cursor-default ${
                    (isPicked && isCorrect) || revealRight
                      ? theme.isDark
                        ? 'border-emerald-400 bg-emerald-950/70 text-emerald-200'
                        : 'border-emerald-600 bg-emerald-50 text-emerald-900'
                      : isPicked && isCorrect === false
                      ? theme.isDark
                        ? 'border-rose-400 bg-rose-950/70 text-rose-200'
                        : 'border-rose-600 bg-rose-50 text-rose-900'
                      : `${theme.surfaceAltClass} hover:opacity-90`
                  }`}
                >
                  <span>{opt.label}</span>
                  <span className={`font-mono-tabular text-xs uppercase ${theme.textMutedClass}`}>
                    {opt.id}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Answer Feedback & Explanation */}
        {selectedAnswer !== null && (
          <div
            data-testid="quiz-feedback"
            className={`rounded-lg border p-4 text-sm ${
              isCorrect
                ? theme.isDark
                  ? 'border-emerald-500/60 bg-emerald-950/70 text-emerald-100'
                  : 'border-emerald-200 bg-emerald-50 text-emerald-950'
                : theme.isDark
                ? 'border-rose-500/60 bg-rose-950/70 text-rose-100'
                : 'border-rose-200 bg-rose-50 text-rose-950'
            }`}
          >
            <div className="flex items-center gap-2 font-bold">
              {isCorrect ? (
                <>
                  <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" aria-hidden="true" />
                  <span>{t.correctBanner}</span>
                </>
              ) : (
                <>
                  <XCircle className="h-4 w-4 text-rose-500 shrink-0" aria-hidden="true" />
                  <span>{timedOut ? t.timeoutBanner : t.wrongBanner}</span>
                </>
              )}
            </div>
            <p className="mt-2 text-xs leading-relaxed opacity-95">
              {question.explanation}
            </p>
          </div>
        )}
      </div>

      {/* Next Footer */}
      {selectedAnswer !== null && (
        <div
          className={`border-t px-5 py-3.5 ${theme.surfaceAltClass} ${theme.borderClass}`}
        >
          <button
            type="button"
            data-testid="game-next-btn"
            onClick={onNextQuestion}
            className={`flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-bold cursor-pointer ${theme.accentBtnClass}`}
          >
            <span>
              {lives <= 0 || questionIndex + 1 === totalQuestions
                ? t.finishBtn
                : t.nextBtn}
            </span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </aside>
  );
};

interface MasteryBottomRowProps {
  overallMastery: MasterySummary;
  explodedMastery: MasterySummary;
  lineupMastery: MasterySummary;
  bestStreak: number;
  bestGameScore: number;
  lang: Language;
  theme: AppTheme;
}

export const MasteryBottomRow: React.FC<MasteryBottomRowProps> = ({
  overallMastery,
  explodedMastery,
  lineupMastery,
  bestStreak,
  bestGameScore,
  lang,
  theme,
}) => {
  const t = UI_STRINGS[lang].game;

  return (
    <section
      data-testid="quiz-bottom-mastery-row"
      aria-label={t.overallMasteryLabel}
      className={`mt-6 rounded-xl border p-5 transition-colors ${theme.surfaceClass}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className={`font-display text-sm font-bold ${theme.textPrimaryClass}`}>
            {t.masterySectionTitle}
          </h2>
          <p className={`mt-0.5 text-xs ${theme.textMutedClass}`}>
            {t.masterySectionSubtitle}
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className={`text-[11px] font-semibold ${theme.textMutedClass}`}>
              {t.overallMasteryLabel}
            </div>
            <div
              data-testid="mastery-counter"
              className={`font-mono-tabular text-sm font-extrabold ${theme.textPrimaryClass}`}
            >
              {overallMastery.studiedCount} / {overallMastery.totalCount}{' '}
              {t.organsUnit} ({overallMastery.percentage}%)
            </div>
          </div>
          <div
            aria-hidden="true"
            className={`h-2.5 w-32 overflow-hidden rounded-full ${theme.tabContainerClass}`}
          >
            <div
              className="h-full bg-emerald-500 transition-all duration-300"
              style={{ width: `${overallMastery.percentage}%` }}
            />
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className={`rounded-lg border p-3 ${theme.surfaceAltClass}`}>
          <div className={`text-[11px] ${theme.textMutedClass}`}>
            {t.explodedMasteryLabel}
          </div>
          <div className={`font-mono-tabular mt-1 text-sm font-bold ${theme.textPrimaryClass}`}>
            {explodedMastery.studiedCount} / {explodedMastery.totalCount} (
            {explodedMastery.percentage}%)
          </div>
        </div>
        <div className={`rounded-lg border p-3 ${theme.surfaceAltClass}`}>
          <div className={`text-[11px] ${theme.textMutedClass}`}>
            {t.lineupMasteryLabel}
          </div>
          <div className={`font-mono-tabular mt-1 text-sm font-bold ${theme.textPrimaryClass}`}>
            {lineupMastery.studiedCount} / {lineupMastery.totalCount} (
            {lineupMastery.percentage}%)
          </div>
        </div>
        <div className={`rounded-lg border p-3 ${theme.surfaceAltClass}`}>
          <div className={`text-[11px] ${theme.textMutedClass}`}>
            {t.bestScoreLabel}
          </div>
          <div className={`font-mono-tabular mt-1 text-sm font-bold ${theme.accentTextClass}`}>
            {bestGameScore}
          </div>
        </div>
        <div className={`rounded-lg border p-3 ${theme.surfaceAltClass}`}>
          <div className={`text-[11px] ${theme.textMutedClass}`}>
            {t.bestStreakLabel}
          </div>
          <div className={`font-mono-tabular mt-1 text-sm font-bold ${theme.textPrimaryClass}`}>
            {bestStreak}
          </div>
        </div>
      </div>
    </section>
  );
};
