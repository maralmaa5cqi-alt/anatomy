import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  BookmarkCheck,
  BookmarkPlus,
  Bot,
  Loader2,
  Send,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { getLocalizedOrgan } from '../data/localizedHelper';
import { UI_STRINGS } from '../data/uiStrings';
import { Language, OrganEntry, TutorMessage } from '../types/anatomy';
import { AppTheme } from '../utils/themes';

interface AiTutorDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  selectedOrgan?: OrganEntry;
  lang: Language;
  theme: AppTheme;
  onSaveToNotebook: (params: {
    title: string;
    content: string;
    organId?: string;
    organName?: string;
  }) => void;
}

function renderFormattedText(text: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={index} className="font-bold">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={index}>{part}</React.Fragment>;
  });
}

export const AiTutorDrawer: React.FC<AiTutorDrawerProps> = ({
  isOpen,
  onClose,
  selectedOrgan,
  lang,
  theme,
  onSaveToNotebook,
}) => {
  const t = UI_STRINGS[lang].tutor;
  const localizedOrgan = selectedOrgan
    ? getLocalizedOrgan(selectedOrgan, lang)
    : undefined;

  const [messages, setMessages] = useState<TutorMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [savedMsgIds, setSavedMsgIds] = useState<Record<string, boolean>>({});
  const scrollEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  if (!isOpen) return null;

  const quickPrompts = localizedOrgan
    ? t.quickPromptsWithOrgan(localizedOrgan.name)
    : t.quickPrompts;

  const sendQuestion = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || isLoading) return;

    const userMsg: TutorMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
      organName: localizedOrgan?.name,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setIsLoading(true);

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 38000);

    try {
      const res = await fetch('/api/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          message: trimmed,
          lang,
          depth: 'simple',
          organContext: localizedOrgan
            ? {
                name: localizedOrgan.name,
                system: localizedOrgan.system,
                simpleText: localizedOrgan.simpleText,
                detailedText: localizedOrgan.detailedText,
              }
            : null,
          history: messages.slice(-6).map((m) => ({
            role: m.role,
            text: m.text,
          })),
        }),
      });

      const data = (await res.json()) as { reply?: string; error?: string };
      if (!res.ok || !data.reply) {
        setMessages((prev) => [
          ...prev,
          {
            id: `err-${Date.now()}`,
            role: 'assistant',
            text:
              data.error ||
              (lang === 'en'
                ? 'Could not reach the tutor right now.'
                : 'Одоогоор туслах багштай холбогдож чадсангүй.'),
            isError: true,
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: `a-${Date.now()}`,
            role: 'assistant',
            text: data.reply!,
            organName: localizedOrgan?.name,
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: 'assistant',
          text:
            lang === 'en'
              ? 'Request timed out or network failed. Please try again.'
              : 'Хүсэлтийн хугацаа дууссан эсвэл сүлжээний алдаа гарлаа. Дахин оролдоно уу.',
          isError: true,
        },
      ]);
    } finally {
      window.clearTimeout(timeoutId);
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendQuestion(input);
  };

  const handleSaveReply = (msg: TutorMessage) => {
    const title = msg.organName
      ? `${msg.organName}`
      : lang === 'en'
      ? 'Tutor Explanation'
      : 'Багшийн тайлбар';
    onSaveToNotebook({
      title,
      content: msg.text,
      organId: selectedOrgan?.id,
      organName: msg.organName,
    });
    setSavedMsgIds((prev) => ({ ...prev, [msg.id]: true }));
  };

  const drawerContent = (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.title}
      data-testid="ai-tutor-drawer"
      className="fixed inset-0 z-[100] flex justify-end bg-slate-950/65"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`flex h-full w-full max-w-md flex-col border-l shadow-2xl transition-colors ${theme.surfaceClass}`}
      >
        {/* Header */}
        <div
          className={`flex items-center justify-between gap-3 border-b px-5 py-3.5 ${theme.surfaceAltClass} ${theme.borderClass}`}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${theme.accentSoftClass}`}
            >
              <Bot className="h-4 w-4" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h2 className={`truncate text-sm font-bold ${theme.textPrimaryClass}`}>
                {t.title}
              </h2>
              <p className={`truncate text-[11px] ${theme.textMutedClass}`}>
                {t.subtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {messages.length > 0 && (
              <button
                type="button"
                onClick={() => setMessages([])}
                title={t.clearBtn}
                aria-label={t.clearBtn}
                className={`rounded-lg border p-1.5 cursor-pointer ${theme.surfaceClass}`}
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              data-testid="tutor-close-btn"
              aria-label={t.closeBtn}
              className={`flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${theme.surfaceClass}`}
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.closeBtn}</span>
            </button>
          </div>
        </div>

        {/* Active Organ Context Pill */}
        {localizedOrgan && (
          <div
            className={`border-b px-5 py-2 text-xs ${theme.accentSoftClass} ${theme.borderClass}`}
          >
            <span className="font-semibold">{t.contextPrefix}</span>{' '}
            <span className="font-bold">{localizedOrgan.name}</span>
          </div>
        )}

        {/* Messages Feed */}
        <div className="flex-1 space-y-3 overflow-y-auto p-4">
          {/* Welcome card */}
          <div className={`rounded-xl border p-3.5 text-xs leading-relaxed ${theme.surfaceAltClass}`}>
            <div className={`flex items-center gap-1.5 font-bold ${theme.accentTextClass}`}>
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.title}</span>
            </div>
            <p className={`mt-1.5 ${theme.textSecondaryClass}`}>{t.welcomeMsg}</p>

            {/* Quick Prompt Chips */}
            <div className="mt-3 flex flex-col gap-1.5">
              {quickPrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => void sendQuestion(prompt)}
                  disabled={isLoading}
                  className={`rounded-lg border px-3 py-2 text-left text-[11px] font-medium transition-colors cursor-pointer ${theme.surfaceClass} hover:opacity-90`}
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          {messages.map((msg) => {
            const isUser = msg.role === 'user';
            const isSaved = savedMsgIds[msg.id];
            return (
              <div
                key={msg.id}
                data-testid={`tutor-msg-${msg.role}`}
                className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[90%] rounded-xl border px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line ${
                    isUser
                      ? `${theme.accentBtnClass} border-transparent`
                      : msg.isError
                      ? theme.isDark
                        ? 'border-rose-500/60 bg-rose-950/70 text-rose-100'
                        : 'border-rose-200 bg-rose-50 text-rose-900'
                      : `${theme.surfaceAltClass}`
                  }`}
                >
                  {isUser ? msg.text : renderFormattedText(msg.text)}
                </div>

                {!isUser && !msg.isError && (
                  <button
                    type="button"
                    data-testid="tutor-save-note-btn"
                    onClick={() => handleSaveReply(msg)}
                    disabled={isSaved}
                    className={`mt-1 inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold cursor-pointer ${
                      isSaved
                        ? theme.isDark
                          ? 'text-emerald-400'
                          : 'text-emerald-700'
                        : `${theme.accentTextClass} hover:underline`
                    }`}
                  >
                    {isSaved ? (
                      <>
                        <BookmarkCheck className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t.savedToNoteBadge}</span>
                      </>
                    ) : (
                      <>
                        <BookmarkPlus className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t.saveToNoteBtn}</span>
                      </>
                    )}
                  </button>
                )}
              </div>
            );
          })}

          {isLoading && (
            <div className="flex items-center gap-2 px-2 text-xs">
              <Loader2 className={`h-4 w-4 animate-spin ${theme.accentTextClass}`} />
              <span className={theme.textMutedClass}>{t.sendingBtn}</span>
            </div>
          )}

          <div ref={scrollEndRef} />
        </div>

        {/* Input Form */}
        <form
          onSubmit={handleSubmit}
          className={`border-t p-3.5 ${theme.surfaceAltClass} ${theme.borderClass}`}
        >
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.inputPlaceholder}
              data-testid="tutor-input"
              className={`flex-1 rounded-lg border px-3 py-2 text-xs focus:outline-none ${theme.inputClass}`}
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              data-testid="tutor-send-btn"
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-default ${theme.accentBtnClass}`}
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.sendBtn}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );

  return typeof document !== 'undefined'
    ? createPortal(drawerContent, document.body)
    : drawerContent;
};
