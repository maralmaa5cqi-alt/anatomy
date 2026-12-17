import {
  ANATOMY_ITEMS,
  POSTER_STATIC_PLATES,
  QUIZ_QUESTIONS,
} from './anatomyData';
import {
  EN_ATLAS_ITEMS,
  EN_ORIGINAL_QUIZ_FIELDS,
  EN_POSTER_PLATES,
  EXTRA_GAME_QUESTIONS,
  SIMPLE_DETAILED_MN,
} from './englishContent';
import { EN_DIAGRAMS } from './englishDiagrams';
import {
  Language,
  OrganDiagram,
  OrganEntry,
  OrganMetric,
  PosterCardOverlay,
  PosterStaticPlate,
  QuizQuestion,
} from '../types/anatomy';

export interface LocalizedOrganView {
  id: string;
  atlasId: OrganEntry['atlasId'];
  order: number;
  name: string;
  shortName: string;
  system: string;
  simpleText: string;
  detailedText: string;
  functions: string[];
  facts: string[];
  metrics: OrganMetric[];
  healthTip: string;
  connectedIds: string[];
  detailDiagramIds: string[];
  tagPosition: OrganEntry['tagPosition'];
  posterCard?: {
    x: number;
    y: number;
    w: number;
    h: number;
    title: string;
    shortDesc: string;
  };
  hotspots: OrganEntry['hotspots'];
}

export interface LocalizedQuizQuestion extends QuizQuestion {
  prompt: string;
  explanation: string;
  localizedOptions?: Array<{ id: string; label: string }>;
  correctOptionId?: string;
}

export function getLocalizedOrgan(
  item: OrganEntry,
  lang: Language
): LocalizedOrganView {
  const en = EN_ATLAS_ITEMS[item.id];
  const mnPair = SIMPLE_DETAILED_MN[item.id];

  const posterCard: LocalizedOrganView['posterCard'] = item.posterCard
    ? {
        x: item.posterCard.x,
        y: item.posterCard.y,
        w: item.posterCard.w,
        h: item.posterCard.h,
        title:
          lang === 'en' && en?.posterTitleEn
            ? en.posterTitleEn
            : item.posterCard.titleMn,
        shortDesc:
          lang === 'en' && en?.posterDescEn
            ? en.posterDescEn
            : item.posterCard.shortDescMn,
      }
    : undefined;

  if (lang === 'en' && en) {
    return {
      id: item.id,
      atlasId: item.atlasId,
      order: item.order,
      name: en.nameEn,
      shortName: en.shortNameEn ?? en.nameEn,
      system: en.systemEn,
      simpleText: en.simpleEn,
      detailedText: en.detailedEn,
      functions: en.functionsEn,
      facts: en.factsEn,
      metrics: en.metricsEn,
      healthTip: en.healthTipEn,
      connectedIds: item.connectedIds,
      detailDiagramIds: item.detailDiagramIds,
      tagPosition: item.tagPosition,
      posterCard,
      hotspots: item.hotspots,
    };
  }

  return {
    id: item.id,
    atlasId: item.atlasId,
    order: item.order,
    name: item.nameMn,
    shortName: item.shortNameMn ?? item.nameMn,
    system: item.systemMn,
    simpleText: mnPair?.simpleMn ?? item.summaryMn,
    detailedText: mnPair?.detailedMn ?? item.summaryMn,
    functions: item.functionsMn,
    facts: item.factsMn,
    metrics: item.metrics,
    healthTip: item.healthTipMn,
    connectedIds: item.connectedIds,
    detailDiagramIds: item.detailDiagramIds,
    tagPosition: item.tagPosition,
    posterCard,
    hotspots: item.hotspots,
  };
}

export function getLocalizedStaticPlates(lang: Language): Array<
  PosterStaticPlate & { title: string; lines: string[] }
> {
  return POSTER_STATIC_PLATES.map((plate) => {
    const en = EN_POSTER_PLATES[plate.id];
    return {
      ...plate,
      title: lang === 'en' && en ? en.titleEn : plate.titleMn,
      lines: lang === 'en' && en ? en.linesEn : plate.linesMn,
    };
  });
}

export function getLocalizedDiagram(
  diagram: OrganDiagram,
  lang: Language
): OrganDiagram {
  if (lang === 'mn') return diagram;
  const en = EN_DIAGRAMS[diagram.id];
  if (!en) return diagram;

  return {
    ...diagram,
    titleMn: en.titleEn,
    subtitleMn: en.subtitleEn,
    masks: diagram.masks.map((m, idx) => {
      const mEn = en.masksEn[idx];
      if (!mEn) return m;
      return {
        ...m,
        titleMn: mEn.titleEn ?? m.titleMn,
        subtitleMn: mEn.subtitleEn ?? m.subtitleMn,
      };
    }),
    labels: diagram.labels.map((lbl) => {
      const lEn = en.labelsEn[lbl.id];
      if (!lEn) return lbl;
      return {
        ...lbl,
        labelMn: lEn.labelEn,
        descriptionMn: lEn.descriptionEn,
      };
    }),
  };
}

export function getAllGameQuestions(lang: Language): LocalizedQuizQuestion[] {
  const base: LocalizedQuizQuestion[] = QUIZ_QUESTIONS.map((q) => {
    const en = EN_ORIGINAL_QUIZ_FIELDS[q.id];
    const correctMap: Record<string, string> = {
      q4: 'b',
      q6: 'a',
      q9: 'b',
    };
    return {
      ...q,
      prompt: lang === 'en' && en ? en.promptEn : q.promptMn,
      explanation: lang === 'en' && en ? en.explanationEn : q.explanationMn,
      correctOptionId: correctMap[q.id],
      localizedOptions: q.options?.map((opt) => ({
        id: opt.id,
        label:
          lang === 'en' && en?.optionsEn?.[opt.id]
            ? en.optionsEn[opt.id]
            : opt.labelMn,
      })),
    };
  });

  const extra: LocalizedQuizQuestion[] = EXTRA_GAME_QUESTIONS.map((eq) => ({
    id: eq.id,
    atlasId: eq.atlasId,
    mode: eq.mode,
    promptMn: eq.promptMn,
    targetOrganId: eq.targetOrganId,
    explanationMn: eq.explanationMn,
    options: eq.options?.map((o) => ({ id: o.id, labelMn: o.labelMn })),
    prompt: lang === 'en' ? eq.promptEn : eq.promptMn,
    explanation: lang === 'en' ? eq.explanationEn : eq.explanationMn,
    correctOptionId: eq.correctOptionId,
    localizedOptions: eq.options?.map((o) => ({
      id: o.id,
      label: lang === 'en' ? o.labelEn : o.labelMn,
    })),
  }));

  return [...base, ...extra];
}

export function filterLocalizedItems(
  items: OrganEntry[],
  query: string,
  atlasId?: OrganEntry['atlasId']
): OrganEntry[] {
  const normalized = query.trim().toLowerCase();
  return items.filter((item) => {
    if (atlasId && item.atlasId !== atlasId) {
      return false;
    }
    if (!normalized) {
      return true;
    }
    const en = EN_ATLAS_ITEMS[item.id];
    return (
      item.nameMn.toLowerCase().includes(normalized) ||
      item.systemMn.toLowerCase().includes(normalized) ||
      (en?.nameEn.toLowerCase().includes(normalized) ?? false) ||
      (en?.systemEn.toLowerCase().includes(normalized) ?? false)
    );
  });
}

export function getAtlasOrganList(atlasId: OrganEntry['atlasId']): OrganEntry[] {
  return ANATOMY_ITEMS.filter((i) => i.atlasId === atlasId).sort(
    (a, b) => a.order - b.order
  );
}
