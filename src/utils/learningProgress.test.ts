import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ANATOMY_ITEMS,
  POSTER_STATIC_PLATES,
  QUIZ_QUESTIONS,
} from '../data/anatomyData';
import {
  EN_ATLAS_ITEMS,
  EN_ORIGINAL_QUIZ_FIELDS,
  EN_POSTER_PLATES,
  EXTRA_GAME_QUESTIONS,
  SIMPLE_DETAILED_MN,
} from '../data/englishContent';
import { EN_DIAGRAMS } from '../data/englishDiagrams';
import {
  getAllGameQuestions,
  getLocalizedDiagram,
  getLocalizedOrgan,
} from '../data/localizedHelper';
import { ORGAN_DIAGRAMS } from '../data/organDiagrams';
import { UI_STRINGS } from '../data/uiStrings';
import { APP_THEMES, THEME_LIST } from './themes';
import { isDarkColor } from './imageBackground';
import {
  calculateMasterySummary,
  evaluateQuizAnswer,
  filterAnatomyItems,
  getAdjacentOrganId,
  recordQuizResult,
  toggleStudiedStatus,
  DEFAULT_PROGRESS,
} from './learningProgress';

test('calculateMasterySummary computes counts and percentage accurately', () => {
  const summary = calculateMasterySummary(
    ANATOMY_ITEMS,
    ['exp-heart', 'exp-brain'],
    'exploded'
  );
  assert.equal(summary.studiedCount, 2);
  assert.equal(summary.totalCount, 20);
  assert.equal(summary.percentage, 10);

  const lineupSummary = calculateMasterySummary(
    ANATOMY_ITEMS,
    ['lin-nervous', 'lin-lymphatic', 'lin-skeletal'],
    'lineup'
  );
  assert.equal(lineupSummary.studiedCount, 3);
  assert.equal(lineupSummary.totalCount, 9);
  assert.equal(lineupSummary.percentage, 33);
});

test('filterAnatomyItems matches Mongolian names and systems', () => {
  const byMn = filterAnatomyItems(ANATOMY_ITEMS, 'зүрх', 'exploded');
  assert.ok(byMn.some((item) => item.id === 'exp-heart'));

  const bySystem = filterAnatomyItems(ANATOMY_ITEMS, 'Дархлаа', 'lineup');
  assert.equal(bySystem.length, 1);
  assert.equal(bySystem[0].id, 'lin-lymphatic');

  const bySkull = filterAnatomyItems(ANATOMY_ITEMS, 'Гавлын', 'exploded');
  assert.equal(bySkull.length, 1);
  assert.equal(bySkull[0].id, 'exp-skull');
});

test('toggleStudiedStatus adds and removes ids idempotently', () => {
  const added = toggleStudiedStatus([], 'exp-brain');
  assert.deepEqual(added, ['exp-brain']);
  const removed = toggleStudiedStatus(added, 'exp-brain');
  assert.deepEqual(removed, []);
});

test('getAdjacentOrganId wraps cleanly around atlas items', () => {
  const lineupItems = ANATOMY_ITEMS.filter((i) => i.atlasId === 'lineup');
  const first = lineupItems[0].id;
  const last = lineupItems[lineupItems.length - 1].id;

  assert.equal(getAdjacentOrganId(lineupItems, last, 'next'), first);
  assert.equal(getAdjacentOrganId(lineupItems, first, 'prev'), last);
});

test('evaluateQuizAnswer validates both locate and multiple-choice questions', () => {
  const locateQ = QUIZ_QUESTIONS.find((q) => q.id === 'q1')!;
  assert.equal(evaluateQuizAnswer(locateQ, 'exp-brain'), true);
  assert.equal(evaluateQuizAnswer(locateQ, 'exp-heart'), false);

  const mcQ = QUIZ_QUESTIONS.find((q) => q.id === 'q4')!;
  assert.equal(evaluateQuizAnswer(mcQ, 'b'), true);
  assert.equal(evaluateQuizAnswer(mcQ, 'a'), false);
});

test('recordQuizResult updates attempts, unique solved questions, and bestStreak', () => {
  const first = recordQuizResult(DEFAULT_PROGRESS, 'q1', true, 1);
  assert.equal(first.quizAttempts, 1);
  assert.equal(first.bestStreak, 1);
  assert.deepEqual(first.quizCorrectIds, ['q1']);

  const second = recordQuizResult(first, 'q1', true, 2);
  assert.equal(second.quizAttempts, 2);
  assert.equal(second.bestStreak, 2);
  assert.deepEqual(second.quizCorrectIds, ['q1']);
});

test('all visible Mongolian strings contain zero Latin letters (data, simple/detailed, UI, themes)', () => {
  const latinRegex = /[A-Za-z]/;
  const collectVisibleStrings: Array<{ where: string; value: string }> = [];

  for (const plate of POSTER_STATIC_PLATES) {
    collectVisibleStrings.push({ where: `plate:${plate.id}:title`, value: plate.titleMn });
    plate.linesMn.forEach((line, i) =>
      collectVisibleStrings.push({ where: `plate:${plate.id}:line:${i}`, value: line })
    );
  }

  for (const item of ANATOMY_ITEMS) {
    collectVisibleStrings.push({ where: `item:${item.id}:nameMn`, value: item.nameMn });
    if (item.shortNameMn) {
      collectVisibleStrings.push({ where: `item:${item.id}:shortNameMn`, value: item.shortNameMn });
    }
    collectVisibleStrings.push({ where: `item:${item.id}:systemMn`, value: item.systemMn });
    collectVisibleStrings.push({ where: `item:${item.id}:summaryMn`, value: item.summaryMn });
    collectVisibleStrings.push({ where: `item:${item.id}:healthTipMn`, value: item.healthTipMn });
    item.functionsMn.forEach((fn, i) =>
      collectVisibleStrings.push({ where: `item:${item.id}:fn:${i}`, value: fn })
    );
    item.factsMn.forEach((f, i) =>
      collectVisibleStrings.push({ where: `item:${item.id}:fact:${i}`, value: f })
    );
    item.metrics.forEach((m, i) => {
      collectVisibleStrings.push({ where: `item:${item.id}:metricLabel:${i}`, value: m.label });
      collectVisibleStrings.push({ where: `item:${item.id}:metricVal:${i}`, value: m.value });
    });
    if (item.posterCard) {
      collectVisibleStrings.push({ where: `item:${item.id}:posterTitle`, value: item.posterCard.titleMn });
      collectVisibleStrings.push({ where: `item:${item.id}:posterDesc`, value: item.posterCard.shortDescMn });
    }
  }

  for (const [id, pair] of Object.entries(SIMPLE_DETAILED_MN)) {
    collectVisibleStrings.push({ where: `simpleDetailed:${id}:simpleMn`, value: pair.simpleMn });
    collectVisibleStrings.push({ where: `simpleDetailed:${id}:detailedMn`, value: pair.detailedMn });
  }

  for (const [diagId, diag] of Object.entries(ORGAN_DIAGRAMS)) {
    collectVisibleStrings.push({ where: `diagram:${diagId}:titleMn`, value: diag.titleMn });
    collectVisibleStrings.push({ where: `diagram:${diagId}:subtitleMn`, value: diag.subtitleMn });
    diag.masks.forEach((mask, i) => {
      if (mask.titleMn) {
        collectVisibleStrings.push({ where: `diagram:${diagId}:maskTitle:${i}`, value: mask.titleMn });
      }
      if (mask.subtitleMn) {
        collectVisibleStrings.push({ where: `diagram:${diagId}:maskSub:${i}`, value: mask.subtitleMn });
      }
    });
    diag.labels.forEach((lbl) => {
      collectVisibleStrings.push({ where: `diagram:${diagId}:lbl:${lbl.id}`, value: lbl.labelMn });
      collectVisibleStrings.push({ where: `diagram:${diagId}:desc:${lbl.id}`, value: lbl.descriptionMn });
    });
  }

  for (const q of QUIZ_QUESTIONS) {
    collectVisibleStrings.push({ where: `quiz:${q.id}:prompt`, value: q.promptMn });
    collectVisibleStrings.push({ where: `quiz:${q.id}:explanation`, value: q.explanationMn });
    q.options?.forEach((opt) =>
      collectVisibleStrings.push({ where: `quiz:${q.id}:opt:${opt.id}`, value: opt.labelMn })
    );
  }

  for (const eq of EXTRA_GAME_QUESTIONS) {
    collectVisibleStrings.push({ where: `extraQuiz:${eq.id}:promptMn`, value: eq.promptMn });
    collectVisibleStrings.push({ where: `extraQuiz:${eq.id}:explanationMn`, value: eq.explanationMn });
    eq.options?.forEach((opt) =>
      collectVisibleStrings.push({ where: `extraQuiz:${eq.id}:opt:${opt.id}`, value: opt.labelMn })
    );
  }

  for (const theme of THEME_LIST) {
    collectVisibleStrings.push({ where: `theme:${theme.id}:nameMn`, value: theme.nameMn });
  }

  // Check UI_STRINGS.mn recursively (excluding langToggleLabel if needed, though 'Англи' is Cyrillic too!)
  const walkUi = (obj: unknown, path: string) => {
    if (typeof obj === 'string') {
      collectVisibleStrings.push({ where: path, value: obj });
    } else if (Array.isArray(obj)) {
      obj.forEach((v, idx) => walkUi(v, `${path}[${idx}]`));
    } else if (obj && typeof obj === 'object') {
      for (const [k, v] of Object.entries(obj)) {
        walkUi(v, `${path}.${k}`);
      }
    }
  };
  walkUi(UI_STRINGS.mn, 'UI_STRINGS.mn');

  const violations = collectVisibleStrings.filter((entry) =>
    latinRegex.test(entry.value)
  );
  assert.deepEqual(
    violations,
    [],
    `Found Latin characters in visible Mongolian copy: ${JSON.stringify(violations)}`
  );
});

test('English translations cover all 29 atlas items, all 4 plates, all 14 diagrams, and all game questions', () => {
  assert.equal(ANATOMY_ITEMS.length, 29);

  for (const item of ANATOMY_ITEMS) {
    assert.ok(SIMPLE_DETAILED_MN[item.id], `Missing SIMPLE_DETAILED_MN for ${item.id}`);
    assert.ok(EN_ATLAS_ITEMS[item.id], `Missing EN_ATLAS_ITEMS for ${item.id}`);
    const locEn = getLocalizedOrgan(item, 'en');
    assert.ok(locEn.name.length > 0);
    assert.ok(locEn.simpleText.length > 0);
    assert.ok(locEn.detailedText.length > 0);
    assert.ok(locEn.name !== item.nameMn, `Expected English name for ${item.id}`);
  }

  for (const plate of POSTER_STATIC_PLATES) {
    assert.ok(EN_POSTER_PLATES[plate.id], `Missing EN_POSTER_PLATES for ${plate.id}`);
  }

  for (const [diagId, diag] of Object.entries(ORGAN_DIAGRAMS)) {
    assert.ok(EN_DIAGRAMS[diagId], `Missing EN_DIAGRAMS for ${diagId}`);
    const locDiag = getLocalizedDiagram(diag, 'en');
    assert.ok(locDiag.titleMn !== diag.titleMn, `Expected English title for ${diagId}`);
    for (const lbl of diag.labels) {
      assert.ok(
        EN_DIAGRAMS[diagId].labelsEn[lbl.id],
        `Missing EN label ${lbl.id} in ${diagId}`
      );
    }
  }

  for (const q of QUIZ_QUESTIONS) {
    assert.ok(EN_ORIGINAL_QUIZ_FIELDS[q.id], `Missing EN_ORIGINAL_QUIZ_FIELDS for ${q.id}`);
  }

  const mnGames = getAllGameQuestions('mn');
  const enGames = getAllGameQuestions('en');
  assert.equal(mnGames.length, 14);
  assert.equal(enGames.length, 14);
  assert.equal(mnGames.filter((q) => q.mode === 'locate').length, 9);
  assert.equal(mnGames.filter((q) => q.mode === 'multiple-choice').length, 5);
});

test('all 5 app themes expose complete classes and valid hex backgrounds', () => {
  assert.equal(THEME_LIST.length, 5);
  assert.ok(APP_THEMES['sky-light']);
  assert.ok(APP_THEMES['midnight-dark']);
  for (const theme of THEME_LIST) {
    assert.match(theme.defaultCanvasBg, /^#[0-9A-Fa-f]{6}$/);
    assert.ok(theme.pageBgClass.length > 0);
    assert.ok(theme.surfaceClass.length > 0);
  }
});

test('isDarkColor detects light and dark background hex colors accurately', () => {
  assert.equal(isDarkColor('#FFFFFF'), false);
  assert.equal(isDarkColor('#F1F5F9'), false);
  assert.equal(isDarkColor('#F5F2EB'), false);
  assert.equal(isDarkColor('#0F172A'), true);
  assert.equal(isDarkColor('#090D16'), true);
  assert.equal(isDarkColor('#0C1F1D'), true);
});
