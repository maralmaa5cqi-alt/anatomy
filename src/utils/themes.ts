import { ThemeId } from '../types/anatomy';

export interface AppTheme {
  id: ThemeId;
  nameMn: string;
  nameEn: string;
  isDark: boolean;
  swatchHex: string;
  accentHex: string;
  defaultCanvasBg: string;
  pageBgClass: string;
  headerClass: string;
  surfaceClass: string;
  surfaceAltClass: string;
  borderClass: string;
  textPrimaryClass: string;
  textSecondaryClass: string;
  textMutedClass: string;
  accentBtnClass: string;
  accentSoftClass: string;
  accentTextClass: string;
  tabContainerClass: string;
  tabActiveClass: string;
  tabInactiveClass: string;
  inputClass: string;
}

export const APP_THEMES: Record<ThemeId, AppTheme> = {
  'sky-light': {
    id: 'sky-light',
    nameMn: 'Цайвар хөх',
    nameEn: 'Arctic Sky',
    isDark: false,
    swatchHex: '#F1F5F9',
    accentHex: '#0369A1',
    defaultCanvasBg: '#F1F5F9',
    pageBgClass: 'bg-slate-50 text-slate-900',
    headerClass: 'border-slate-200 bg-white/95 text-slate-900',
    surfaceClass: 'bg-white border-slate-200 text-slate-900',
    surfaceAltClass: 'bg-slate-50/80 border-slate-200 text-slate-800',
    borderClass: 'border-slate-200',
    textPrimaryClass: 'text-slate-900',
    textSecondaryClass: 'text-slate-700',
    textMutedClass: 'text-slate-500',
    accentBtnClass: 'bg-sky-700 text-white hover:bg-sky-800',
    accentSoftClass: 'bg-sky-50 border-sky-200 text-sky-900',
    accentTextClass: 'text-sky-700',
    tabContainerClass: 'bg-slate-200/70',
    tabActiveClass: 'bg-white text-slate-900 shadow-xs',
    tabInactiveClass: 'text-slate-600 hover:text-slate-900',
    inputClass: 'border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:border-sky-600',
  },
  'warm-sand': {
    id: 'warm-sand',
    nameMn: 'Дулаан элс',
    nameEn: 'Warm Sand',
    isDark: false,
    swatchHex: '#F5EFE6',
    accentHex: '#B45309',
    defaultCanvasBg: '#F5F2EB',
    pageBgClass: 'bg-[#F8F5EE] text-stone-900',
    headerClass: 'border-stone-200 bg-[#FFFDF9]/95 text-stone-900',
    surfaceClass: 'bg-[#FFFDF9] border-stone-200 text-stone-900',
    surfaceAltClass: 'bg-[#F3ECE0]/80 border-stone-200 text-stone-800',
    borderClass: 'border-stone-200',
    textPrimaryClass: 'text-stone-900',
    textSecondaryClass: 'text-stone-700',
    textMutedClass: 'text-stone-500',
    accentBtnClass: 'bg-amber-700 text-white hover:bg-amber-800',
    accentSoftClass: 'bg-amber-50 border-amber-200 text-amber-950',
    accentTextClass: 'text-amber-800',
    tabContainerClass: 'bg-stone-200/80',
    tabActiveClass: 'bg-[#FFFDF9] text-stone-900 shadow-xs',
    tabInactiveClass: 'text-stone-600 hover:text-stone-900',
    inputClass: 'border-stone-300 bg-white text-stone-900 placeholder:text-stone-400 focus:border-amber-700',
  },
  'midnight-dark': {
    id: 'midnight-dark',
    nameMn: 'Шөнийн хөх',
    nameEn: 'Midnight Navy',
    isDark: true,
    swatchHex: '#0F172A',
    accentHex: '#0284C7',
    defaultCanvasBg: '#0F172A',
    pageBgClass: 'bg-[#090F1E] text-slate-100',
    headerClass: 'border-slate-800 bg-[#0D1528]/95 text-slate-100',
    surfaceClass: 'bg-[#111B31] border-slate-800 text-slate-100',
    surfaceAltClass: 'bg-[#0C1426] border-slate-800 text-slate-200',
    borderClass: 'border-slate-800',
    textPrimaryClass: 'text-slate-100',
    textSecondaryClass: 'text-slate-300',
    textMutedClass: 'text-slate-400',
    accentBtnClass: 'bg-sky-600 text-white hover:bg-sky-500',
    accentSoftClass: 'bg-sky-950/70 border-sky-800 text-sky-100',
    accentTextClass: 'text-sky-400',
    tabContainerClass: 'bg-slate-800/80',
    tabActiveClass: 'bg-[#1A2744] text-white shadow-xs',
    tabInactiveClass: 'text-slate-400 hover:text-slate-100',
    inputClass: 'border-slate-700 bg-slate-900 text-slate-100 placeholder:text-slate-500 focus:border-sky-400',
  },
  'emerald-dark': {
    id: 'emerald-dark',
    nameMn: 'Гүн номин',
    nameEn: 'Forest Emerald',
    isDark: true,
    swatchHex: '#0C1F1D',
    accentHex: '#059669',
    defaultCanvasBg: '#0C1F1D',
    pageBgClass: 'bg-[#071413] text-emerald-50',
    headerClass: 'border-emerald-900/70 bg-[#0A1B19]/95 text-emerald-50',
    surfaceClass: 'bg-[#0E2421] border-emerald-900/70 text-emerald-50',
    surfaceAltClass: 'bg-[#091A18] border-emerald-900/70 text-emerald-100',
    borderClass: 'border-emerald-900/70',
    textPrimaryClass: 'text-emerald-50',
    textSecondaryClass: 'text-emerald-100/85',
    textMutedClass: 'text-emerald-300/70',
    accentBtnClass: 'bg-emerald-600 text-white hover:bg-emerald-500',
    accentSoftClass: 'bg-emerald-950/80 border-emerald-800 text-emerald-100',
    accentTextClass: 'text-emerald-400',
    tabContainerClass: 'bg-emerald-950/90',
    tabActiveClass: 'bg-[#153531] text-white shadow-xs',
    tabInactiveClass: 'text-emerald-300/75 hover:text-white',
    inputClass: 'border-emerald-800 bg-[#091A18] text-emerald-50 placeholder:text-emerald-400/50 focus:border-emerald-400',
  },
  'violet-slate': {
    id: 'violet-slate',
    nameMn: 'Нил ягаан',
    nameEn: 'Royal Violet',
    isDark: false,
    swatchHex: '#EDE9FE',
    accentHex: '#6D28D9',
    defaultCanvasBg: '#F1F5F9',
    pageBgClass: 'bg-[#F5F3FF] text-slate-900',
    headerClass: 'border-violet-200 bg-white/95 text-slate-900',
    surfaceClass: 'bg-white border-violet-200 text-slate-900',
    surfaceAltClass: 'bg-violet-50/70 border-violet-200 text-slate-800',
    borderClass: 'border-violet-200',
    textPrimaryClass: 'text-slate-900',
    textSecondaryClass: 'text-slate-700',
    textMutedClass: 'text-slate-500',
    accentBtnClass: 'bg-violet-700 text-white hover:bg-violet-800',
    accentSoftClass: 'bg-violet-50 border-violet-200 text-violet-950',
    accentTextClass: 'text-violet-700',
    tabContainerClass: 'bg-violet-100/80',
    tabActiveClass: 'bg-white text-violet-950 shadow-xs',
    tabInactiveClass: 'text-slate-600 hover:text-violet-950',
    inputClass: 'border-violet-200 bg-white text-slate-900 placeholder:text-slate-400 focus:border-violet-600',
  },
};

export const THEME_LIST: AppTheme[] = Object.values(APP_THEMES);
