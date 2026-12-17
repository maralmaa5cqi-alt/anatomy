import { useCallback, useEffect, useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import {
  ANATOMY_ITEMS,
  getItemsByAtlas,
  getOrganById,
} from './data/anatomyData';
import {
  filterLocalizedItems,
  getAllGameQuestions,
  getLocalizedOrgan,
} from './data/localizedHelper';
import { UI_STRINGS } from './data/uiStrings';
import {
  ActiveSection,
  AtlasId,
  Language,
  NoteEntry,
  OrganEntry,
  OverlayVisibility,
  StoredProgress,
  ThemeId,
} from './types/anatomy';
import {
  DEFAULT_PROGRESS,
  calculateMasterySummary,
  evaluateQuizAnswer,
  getAdjacentOrganId,
  recordQuizResult,
  toggleStudiedStatus,
} from './utils/learningProgress';
import { APP_THEMES } from './utils/themes';
import { TopBar } from './components/TopBar';
import { HomeView } from './components/HomeView';
import { PurposeView } from './components/PurposeView';
import { FeedbackSection } from './components/FeedbackSection';
import { InteractiveAtlasCanvas } from './components/InteractiveAtlasCanvas';
import { OrganDetailPanel } from './components/OrganDetailPanel';
import { GameMode, MasteryBottomRow, QuizPanel } from './components/QuizPanel';
import { OrganCatalogView } from './components/OrganCatalogView';
import { AiTutorDrawer } from './components/AiTutorDrawer';
import { NotebookDrawer } from './components/NotebookDrawer';

const STORAGE_KEY = 'mn_anatomy_atlas_progress_v1';
const BG_STORAGE_KEY = 'mn_anatomy_canvas_bg_v1';
const LANG_STORAGE_KEY = 'mn_anatomy_lang_v1';
const THEME_STORAGE_KEY = 'mn_anatomy_theme_v1';
const NOTEBOOK_STORAGE_KEY = 'mn_anatomy_notebook_v1';
const DEFAULT_CANVAS_BG = '#F1F5F9';
const MAX_LIVES = 3;
const BLITZ_TIME_SECONDS = 25;

function loadProgress(): StoredProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<StoredProgress>;
    return {
      studiedIds: Array.isArray(parsed.studiedIds) ? parsed.studiedIds : [],
      quizCorrectIds: Array.isArray(parsed.quizCorrectIds)
        ? parsed.quizCorrectIds
        : [],
      quizAttempts:
        typeof parsed.quizAttempts === 'number' ? parsed.quizAttempts : 0,
      bestStreak:
        typeof parsed.bestStreak === 'number' ? parsed.bestStreak : 0,
      bestGameScore:
        typeof parsed.bestGameScore === 'number' ? parsed.bestGameScore : 0,
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

function loadCanvasBg(): string {
  try {
    const raw = window.localStorage.getItem(BG_STORAGE_KEY);
    return raw && /^#[0-9a-fA-F]{6}$/.test(raw) ? raw : DEFAULT_CANVAS_BG;
  } catch {
    return DEFAULT_CANVAS_BG;
  }
}

function loadLanguage(): Language {
  try {
    const raw = window.localStorage.getItem(LANG_STORAGE_KEY);
    return raw === 'en' ? 'en' : 'mn';
  } catch {
    return 'mn';
  }
}

function loadThemeId(): ThemeId {
  try {
    const raw = window.localStorage.getItem(THEME_STORAGE_KEY) as ThemeId | null;
    return raw && raw in APP_THEMES ? raw : 'sky-light';
  } catch {
    return 'sky-light';
  }
}

function loadNotes(): NoteEntry[] {
  try {
    const raw = window.localStorage.getItem(NOTEBOOK_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [activeSection, setActiveSection] = useState<ActiveSection>('home');
  const [activeAtlas, setActiveAtlas] = useState<AtlasId>('exploded');
  const [selectedOrganId, setSelectedOrganId] = useState<string | null>('exp-heart');
  const [overlayVisibility, setOverlayVisibility] =
    useState<OverlayVisibility>('labels');
  const [quickSearch, setQuickSearch] = useState<string>('');
  const [lang, setLang] = useState<Language>(() => loadLanguage());
  const [themeId, setThemeId] = useState<ThemeId>(() => loadThemeId());
  const [canvasBg, setCanvasBg] = useState<string>(() => loadCanvasBg());

  // AI Tutor & Study Notebook drawers
  const [isTutorOpen, setIsTutorOpen] = useState(false);
  const [isNotebookOpen, setIsNotebookOpen] = useState(false);
  const [notes, setNotes] = useState<NoteEntry[]>(() => loadNotes());

  // Learning & Game Progress
  const [progress, setProgress] = useState<StoredProgress>(() => loadProgress());
  const [gameMode, setGameMode] = useState<GameMode>('hunt');
  const [quizIndex, setQuizIndex] = useState<number>(0);
  const [quizSelectedAnswer, setQuizSelectedAnswer] = useState<string | null>(null);
  const [quizIsCorrect, setQuizIsCorrect] = useState<boolean | null>(null);
  const [quizTimedOut, setQuizTimedOut] = useState<boolean>(false);
  const [quizScore, setQuizScore] = useState<number>(0);
  const [quizCorrectCount, setQuizCorrectCount] = useState<number>(0);
  const [quizLives, setQuizLives] = useState<number>(MAX_LIVES);
  const [quizStreak, setQuizStreak] = useState<number>(0);
  const [quizTimeLeft, setQuizTimeLeft] = useState<number>(BLITZ_TIME_SECONDS);
  const [quizFinished, setQuizFinished] = useState<boolean>(false);

  const theme = APP_THEMES[themeId];
  const tAtlas = UI_STRINGS[lang].atlas;

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  useEffect(() => {
    try {
      window.localStorage.setItem(BG_STORAGE_KEY, canvasBg);
    } catch {
      // Ignore storage quota errors
    }
  }, [canvasBg]);

  useEffect(() => {
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors
    }
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang;
    }
  }, [lang]);

  useEffect(() => {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, themeId);
    } catch {
      // Ignore storage errors
    }
  }, [themeId]);

  useEffect(() => {
    try {
      window.localStorage.setItem(NOTEBOOK_STORAGE_KEY, JSON.stringify(notes));
    } catch {
      // Ignore storage errors
    }
  }, [notes]);

  const atlasItems = useMemo(
    () => getItemsByAtlas(activeAtlas),
    [activeAtlas]
  );

  const quickFilteredItems = useMemo(
    () => filterLocalizedItems(atlasItems, quickSearch),
    [atlasItems, quickSearch]
  );

  const selectedOrgan = useMemo(
    () => getOrganById(selectedOrganId),
    [selectedOrganId]
  );

  const overallMastery = useMemo(
    () => calculateMasterySummary(ANATOMY_ITEMS, progress.studiedIds),
    [progress.studiedIds]
  );

  const explodedMastery = useMemo(
    () => calculateMasterySummary(ANATOMY_ITEMS, progress.studiedIds, 'exploded'),
    [progress.studiedIds]
  );

  const lineupMastery = useMemo(
    () => calculateMasterySummary(ANATOMY_ITEMS, progress.studiedIds, 'lineup'),
    [progress.studiedIds]
  );

  const allQuestions = useMemo(() => getAllGameQuestions(lang), [lang]);

  const modeQuestions = useMemo(() => {
    if (gameMode === 'hunt') {
      return allQuestions.filter((q) => q.mode === 'locate');
    }
    return allQuestions.filter((q) => q.mode === 'multiple-choice');
  }, [allQuestions, gameMode]);

  const currentQuestion = modeQuestions[quizIndex] ?? modeQuestions[0];
  const currentMultiplier = quizStreak >= 4 ? 3 : quizStreak >= 2 ? 2 : 1;

  // Auto-switch atlas during quiz questions so the user sees the relevant anatomy figure
  useEffect(() => {
    if (activeSection === 'quiz' && !quizFinished && currentQuestion) {
      setActiveAtlas(currentQuestion.atlasId);
    }
  }, [activeSection, quizFinished, currentQuestion]);

  // Speed Blitz round countdown timer
  useEffect(() => {
    if (
      activeSection !== 'quiz' ||
      gameMode !== 'blitz' ||
      quizFinished ||
      quizSelectedAnswer !== null
    ) {
      return;
    }

    const timerId = window.setInterval(() => {
      setQuizTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timerId);
          setQuizSelectedAnswer('timeout');
          setQuizIsCorrect(false);
          setQuizTimedOut(true);
          setQuizStreak(0);
          setQuizLives((l) => Math.max(0, l - 1));
          if (currentQuestion) {
            setProgress((p) => recordQuizResult(p, currentQuestion.id, false, 0));
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [
    activeSection,
    gameMode,
    quizFinished,
    quizSelectedAnswer,
    currentQuestion,
  ]);

  // Keyboard navigation in explore atlas mode
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        activeSection !== 'atlas' ||
        isTutorOpen ||
        isNotebookOpen ||
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      if (e.key === 'ArrowRight' && selectedOrganId) {
        const nextId = getAdjacentOrganId(atlasItems, selectedOrganId, 'next');
        if (nextId) setSelectedOrganId(nextId);
      } else if (e.key === 'ArrowLeft' && selectedOrganId) {
        const prevId = getAdjacentOrganId(atlasItems, selectedOrganId, 'prev');
        if (prevId) setSelectedOrganId(prevId);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeSection, isTutorOpen, isNotebookOpen, selectedOrganId, atlasItems]);

  const resetGameSession = useCallback((nextMode?: GameMode) => {
    if (nextMode) setGameMode(nextMode);
    setQuizIndex(0);
    setQuizSelectedAnswer(null);
    setQuizIsCorrect(null);
    setQuizTimedOut(false);
    setQuizScore(0);
    setQuizCorrectCount(0);
    setQuizLives(MAX_LIVES);
    setQuizStreak(0);
    setQuizTimeLeft(BLITZ_TIME_SECONDS);
    setQuizFinished(false);
  }, []);

  const handleChangeTheme = (newThemeId: ThemeId) => {
    setThemeId(newThemeId);
    setCanvasBg(APP_THEMES[newThemeId].defaultCanvasBg);
  };

  const handleToggleLanguage = () => {
    setLang((prev) => (prev === 'mn' ? 'en' : 'mn'));
  };

  const handleSelectAtlas = (atlasId: AtlasId) => {
    setActiveAtlas(atlasId);
    setActiveSection('atlas');
    setQuickSearch('');
    const firstInAtlas = getItemsByAtlas(atlasId)[0];
    if (firstInAtlas) {
      setSelectedOrganId(firstInAtlas.id);
    }
  };

  const handleSelectOrgan = (organId: string) => {
    const found = getOrganById(organId);
    if (!found) return;
    if (found.atlasId !== activeAtlas) {
      setActiveAtlas(found.atlasId);
    }
    setSelectedOrganId(found.id);
  };

  const applyAnswerOutcome = (selectedVal: string, correct: boolean) => {
    const nextStreak = correct ? quizStreak + 1 : 0;
    const earned = correct
      ? (100 + (gameMode === 'blitz' ? quizTimeLeft * 4 : 0)) * currentMultiplier
      : 0;
    const nextScore = quizScore + earned;

    setQuizSelectedAnswer(selectedVal);
    setQuizIsCorrect(correct);
    setQuizTimedOut(false);
    if (correct) {
      setQuizScore(nextScore);
      setQuizCorrectCount((c) => c + 1);
    } else {
      setQuizLives((l) => Math.max(0, l - 1));
    }
    setQuizStreak(nextStreak);

    if (currentQuestion) {
      setProgress((prev) => {
        const updated = recordQuizResult(
          prev,
          currentQuestion.id,
          correct,
          nextStreak
        );
        return {
          ...updated,
          bestGameScore: Math.max(prev.bestGameScore ?? 0, nextScore),
        };
      });
    }
  };

  const handleCanvasOrganClick = (organId: string) => {
    if (activeSection === 'quiz' && !quizFinished && currentQuestion) {
      if (currentQuestion.mode !== 'locate' || quizSelectedAnswer !== null) {
        return;
      }
      const correct = evaluateQuizAnswer(currentQuestion, organId);
      applyAnswerOutcome(organId, correct);
      return;
    }

    setSelectedOrganId(organId);
  };

  const handleToggleStudied = (organId: string) => {
    setProgress((prev) => ({
      ...prev,
      studiedIds: toggleStudiedStatus(prev.studiedIds, organId),
    }));
  };

  const handleStepOrgan = (direction: 'prev' | 'next') => {
    if (!selectedOrganId) {
      if (atlasItems[0]) setSelectedOrganId(atlasItems[0].id);
      return;
    }
    const adjacentId = getAdjacentOrganId(atlasItems, selectedOrganId, direction);
    if (adjacentId) setSelectedOrganId(adjacentId);
  };

  const handleOpenQuiz = () => {
    if (activeSection !== 'quiz') {
      resetGameSession(gameMode);
      setActiveSection('quiz');
    }
  };

  const handleSelectMultipleChoice = (optionId: string) => {
    if (!currentQuestion || quizSelectedAnswer !== null) return;
    const correct = evaluateQuizAnswer(currentQuestion, optionId);
    applyAnswerOutcome(optionId, correct);
  };

  const handleNextQuestion = () => {
    if (quizLives <= 0 || quizIndex + 1 >= modeQuestions.length) {
      setQuizFinished(true);
      return;
    }
    setQuizIndex((idx) => idx + 1);
    setQuizSelectedAnswer(null);
    setQuizIsCorrect(null);
    setQuizTimedOut(false);
    setQuizTimeLeft(BLITZ_TIME_SECONDS);
  };

  const handleSelectFromCatalog = (organ: OrganEntry) => {
    setActiveAtlas(organ.atlasId);
    setSelectedOrganId(organ.id);
    setActiveSection('atlas');
  };

  // Notebook handlers
  const handleAddNote = ({
    title,
    content,
    organId,
    organName,
  }: {
    title: string;
    content: string;
    organId?: string;
    organName?: string;
  }) => {
    const today = new Date().toISOString().slice(0, 10);
    const entry: NoteEntry = {
      id: `note-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      title,
      content,
      organId,
      organName,
      createdAt: today,
      updatedAt: today,
    };
    setNotes((prev) => [entry, ...prev]);
  };

  const handleUpdateNote = (
    id: string,
    title: string,
    content: string,
    organId?: string,
    organName?: string
  ) => {
    const today = new Date().toISOString().slice(0, 10);
    setNotes((prev) =>
      prev.map((n) =>
        n.id === id
          ? { ...n, title, content, organId, organName, updatedAt: today }
          : n
      )
    );
  };

  const handleDeleteNote = (id: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <div
      id="top"
      data-theme={themeId}
      className={`min-h-screen transition-colors duration-200 ${theme.pageBgClass}`}
    >
      <TopBar
        activeSection={activeSection}
        activeAtlas={activeAtlas}
        lang={lang}
        theme={theme}
        notesCount={notes.length}
        onNavigateHome={() => setActiveSection('home')}
        onSelectAtlas={handleSelectAtlas}
        onOpenCatalog={() => setActiveSection('catalog')}
        onOpenPurpose={() => setActiveSection('purpose')}
        onOpenQuiz={handleOpenQuiz}
        onOpenTutor={() => setIsTutorOpen(true)}
        onOpenNotebook={() => setIsNotebookOpen(true)}
        onToggleLanguage={handleToggleLanguage}
        onChangeTheme={handleChangeTheme}
      />

      <main className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 pb-10">
        {activeSection === 'home' && (
          <HomeView
            lang={lang}
            theme={theme}
            onStartExplore={() => handleSelectAtlas('exploded')}
            onOpenLineup={() => handleSelectAtlas('lineup')}
            onOpenGame={() => {
              resetGameSession('hunt');
              setActiveSection('quiz');
            }}
          />
        )}

        {activeSection === 'purpose' && (
          <PurposeView
            lang={lang}
            theme={theme}
            onStartAtlas={() => handleSelectAtlas('exploded')}
            onStartGame={() => {
              resetGameSession('hunt');
              setActiveSection('quiz');
            }}
          />
        )}

        {activeSection === 'catalog' && (
          <OrganCatalogView
            items={ANATOMY_ITEMS}
            studiedIds={progress.studiedIds}
            lang={lang}
            theme={theme}
            onSelectFromCatalog={handleSelectFromCatalog}
            onClose={() => setActiveSection('atlas')}
          />
        )}

        {(activeSection === 'atlas' || activeSection === 'quiz') && (
          <>
            <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
              {/* Left Stage: Interactive Image with Hotspots */}
              <div className="lg:col-span-8 space-y-4">
                <InteractiveAtlasCanvas
                  atlasId={activeAtlas}
                  items={atlasItems}
                  selectedOrganId={
                    activeSection === 'atlas' ? selectedOrganId : null
                  }
                  studiedIds={progress.studiedIds}
                  overlayVisibility={overlayVisibility}
                  workspaceMode={activeSection === 'quiz' ? 'quiz' : 'explore'}
                  canvasBg={canvasBg}
                  lang={lang}
                  theme={theme}
                  quizHighlightId={
                    activeSection === 'quiz' ? quizSelectedAnswer : null
                  }
                  quizFeedbackState={
                    activeSection === 'quiz'
                      ? quizIsCorrect === true
                        ? 'correct'
                        : quizIsCorrect === false
                        ? 'incorrect'
                        : null
                      : null
                  }
                  onSelectAtlas={(nextAtlas) => {
                    if (activeSection === 'quiz') {
                      setActiveAtlas(nextAtlas);
                    } else {
                      handleSelectAtlas(nextAtlas);
                    }
                  }}
                  onChangeOverlay={setOverlayVisibility}
                  onChangeCanvasBg={setCanvasBg}
                  onClickOrgan={handleCanvasOrganClick}
                />

                {/* Quick Clickable Organ Strip below image in Atlas Explore Mode */}
                {activeSection === 'atlas' && (
                  <section
                    aria-label={tAtlas.stripTitle}
                    className={`rounded-xl border p-4 transition-colors ${theme.surfaceClass}`}
                  >
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                      <h2 className={`font-body text-xs font-bold tracking-wide ${theme.textSecondaryClass}`}>
                        {tAtlas.stripTitle} ({quickFilteredItems.length})
                      </h2>
                      <div className="relative">
                        <Search
                          className={`pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 ${theme.textMutedClass}`}
                          aria-hidden="true"
                        />
                        <input
                          type="search"
                          value={quickSearch}
                          onChange={(e) => setQuickSearch(e.target.value)}
                          placeholder={tAtlas.stripSearchPlaceholder}
                          aria-label={tAtlas.stripSearchPlaceholder}
                          className={`w-48 rounded-md border py-1 pl-8 pr-2.5 text-xs focus:outline-none ${theme.inputClass}`}
                        />
                      </div>
                    </div>

                    {quickFilteredItems.length === 0 ? (
                      <p className={`py-2 text-xs ${theme.textMutedClass}`}>
                        {tAtlas.stripEmpty}
                      </p>
                    ) : (
                      <div className="flex flex-wrap gap-1.5">
                        {quickFilteredItems.map((item) => {
                          const loc = getLocalizedOrgan(item, lang);
                          const isSelected = selectedOrganId === item.id;
                          const isStudied = progress.studiedIds.includes(item.id);
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => handleSelectOrgan(item.id)}
                              className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                                isSelected
                                  ? `${theme.accentBtnClass} border-transparent`
                                  : isStudied
                                  ? theme.isDark
                                    ? 'border-emerald-500/60 bg-emerald-950/60 text-emerald-200'
                                    : 'border-emerald-400 bg-emerald-50 text-emerald-900'
                                  : `${theme.surfaceAltClass} hover:opacity-90`
                              }`}
                            >
                              {loc.name}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </section>
                )}
              </div>

              {/* Right Deck: Organ Info Card OR Challenge Game */}
              <div className="lg:col-span-4 lg:sticky lg:top-20">
                {activeSection === 'quiz' && currentQuestion ? (
                  <QuizPanel
                    mode={gameMode}
                    question={currentQuestion}
                    questionIndex={quizIndex}
                    totalQuestions={modeQuestions.length}
                    selectedAnswer={quizSelectedAnswer}
                    isCorrect={quizIsCorrect}
                    timedOut={quizTimedOut}
                    score={quizScore}
                    correctCount={quizCorrectCount}
                    lives={quizLives}
                    maxLives={MAX_LIVES}
                    streak={quizStreak}
                    multiplier={currentMultiplier}
                    timeLeft={quizTimeLeft}
                    maxTime={BLITZ_TIME_SECONDS}
                    isFinished={quizFinished}
                    bestGameScore={progress.bestGameScore ?? 0}
                    lang={lang}
                    theme={theme}
                    onSwitchMode={(nextMode) => resetGameSession(nextMode)}
                    onSelectMultipleChoice={handleSelectMultipleChoice}
                    onNextQuestion={handleNextQuestion}
                    onRestartQuiz={() => resetGameSession()}
                    onExitQuiz={() => setActiveSection('atlas')}
                  />
                ) : (
                  <OrganDetailPanel
                    organ={selectedOrgan}
                    allItems={ANATOMY_ITEMS}
                    atlasItems={atlasItems}
                    studiedIds={progress.studiedIds}
                    lang={lang}
                    theme={theme}
                    onSelectOrgan={handleSelectOrgan}
                    onToggleStudied={handleToggleStudied}
                    onStepOrgan={handleStepOrgan}
                    onAskTutor={() => setIsTutorOpen(true)}
                    onOpenNotebook={() => setIsNotebookOpen(true)}
                  />
                )}
              </div>
            </div>

            {/* Post-Quiz Feedback Section (Appears ONLY after completing Knowledge Game) */}
            {activeSection === 'quiz' && quizFinished && (
              <FeedbackSection lang={lang} theme={theme} defaultOpen />
            )}

            {/* Bottom Row of Knowledge Game: Overall Mastery Summary */}
            {activeSection === 'quiz' && (
              <MasteryBottomRow
                overallMastery={overallMastery}
                explodedMastery={explodedMastery}
                lineupMastery={lineupMastery}
                bestStreak={progress.bestStreak}
                bestGameScore={progress.bestGameScore ?? 0}
                lang={lang}
                theme={theme}
              />
            )}
          </>
        )}
      </main>

      <AiTutorDrawer
        isOpen={isTutorOpen}
        onClose={() => setIsTutorOpen(false)}
        selectedOrgan={activeSection === 'atlas' ? selectedOrgan : undefined}
        lang={lang}
        theme={theme}
        onSaveToNotebook={handleAddNote}
      />

      <NotebookDrawer
        isOpen={isNotebookOpen}
        onClose={() => setIsNotebookOpen(false)}
        notes={notes}
        activeOrgan={activeSection === 'atlas' ? selectedOrgan : undefined}
        lang={lang}
        theme={theme}
        onAddNote={handleAddNote}
        onUpdateNote={handleUpdateNote}
        onDeleteNote={handleDeleteNote}
      />
    </div>
  );
}
