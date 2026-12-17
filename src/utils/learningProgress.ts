import { AtlasId, OrganEntry, QuizQuestion, StoredProgress } from '../types/anatomy';

export const DEFAULT_PROGRESS: StoredProgress = {
  studiedIds: [],
  quizCorrectIds: [],
  quizAttempts: 0,
  bestStreak: 0,
};

export interface MasterySummary {
  studiedCount: number;
  totalCount: number;
  percentage: number;
}

export function calculateMasterySummary(
  items: OrganEntry[],
  studiedIds: string[],
  atlasFilter?: AtlasId
): MasterySummary {
  const scoped = atlasFilter
    ? items.filter((item) => item.atlasId === atlasFilter)
    : items;

  if (scoped.length === 0) {
    return { studiedCount: 0, totalCount: 0, percentage: 0 };
  }

  const studiedSet = new Set(studiedIds);
  const studiedCount = scoped.filter((item) => studiedSet.has(item.id)).length;
  const percentage = Math.round((studiedCount / scoped.length) * 100);

  return {
    studiedCount,
    totalCount: scoped.length,
    percentage,
  };
}

export function filterAnatomyItems(
  items: OrganEntry[],
  query: string,
  atlasId?: AtlasId
): OrganEntry[] {
  const normalized = query.trim().toLowerCase();
  return items.filter((item) => {
    if (atlasId && item.atlasId !== atlasId) {
      return false;
    }
    if (!normalized) {
      return true;
    }
    return (
      item.nameMn.toLowerCase().includes(normalized) ||
      item.systemMn.toLowerCase().includes(normalized)
    );
  });
}

export function toggleStudiedStatus(
  studiedIds: string[],
  organId: string
): string[] {
  if (studiedIds.includes(organId)) {
    return studiedIds.filter((id) => id !== organId);
  }
  return [...studiedIds, organId];
}

export function getAdjacentOrganId(
  items: OrganEntry[],
  currentId: string,
  direction: 'next' | 'prev'
): string | null {
  if (items.length === 0) return null;
  const idx = items.findIndex((item) => item.id === currentId);
  if (idx === -1) return items[0].id;
  const offset = direction === 'next' ? 1 : -1;
  const nextIndex = (idx + offset + items.length) % items.length;
  return items[nextIndex].id;
}

export function evaluateQuizAnswer(
  question: QuizQuestion,
  selectedValue: string
): boolean {
  if (question.mode === 'locate') {
    return selectedValue === question.targetOrganId;
  }
  return selectedValue === question.targetOrganId || isCorrectOption(question, selectedValue);
}

function isCorrectOption(question: QuizQuestion, optionId: string): boolean {
  const answerKey: Record<string, string> = {
    q4: 'b',
    q6: 'a',
    q9: 'b',
    q13: 'c',
    q14: 'a',
  };
  return answerKey[question.id] === optionId;
}

export function recordQuizResult(
  prev: StoredProgress,
  questionId: string,
  isCorrect: boolean,
  currentStreak: number
): StoredProgress {
  const nextCorrectIds =
    isCorrect && !prev.quizCorrectIds.includes(questionId)
      ? [...prev.quizCorrectIds, questionId]
      : prev.quizCorrectIds;

  return {
    studiedIds: prev.studiedIds,
    quizCorrectIds: nextCorrectIds,
    quizAttempts: prev.quizAttempts + 1,
    bestStreak: Math.max(prev.bestStreak, currentStreak),
    bestGameScore: prev.bestGameScore,
  };
}
