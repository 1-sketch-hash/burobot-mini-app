import { useState, useRef, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useApp } from '@/hooks/useApp';
import { t } from '@/lib/i18n';
import { hapticFeedback, showBackButton, onBackButtonClick } from '@/lib/telegram';

interface Message {
  id: string;
  role: 'user' | 'bot';
  text: string;
  streaming?: boolean;
}

// Simulated bot responses per topic
const topicGreetings: Record<string, Record<string, string>> = {
  letter: {
    ru: 'Отправьте фото или PDF письма, и я разберу его для вас.',
    uk: 'Надішліть фото або PDF листа, і я розберу його для вас.',
    en: 'Send a photo or PDF of the letter, and I will analyze it for you.',
    de: 'Senden Sie ein Foto oder PDF des Briefes, und ich werde ihn für Sie analysieren.',
  },
  question: {
    ru: 'Задайте любой вопрос про жизнь в Германии.',
    uk: 'Задайте будь-яке питання про життя в Німеччині.',
    en: 'Ask me anything about life in Germany.',
    de: 'Stellen Sie mir eine Frage zum Leben in Deutschland.',
  },
  document: {
    ru: 'Отправьте документ, и я помогу его заполнить.',
    uk: 'Надішліть документ, і я допоможу його заповнити.',
    en: 'Send a document, and I will help you fill it out.',
    de: 'Senden Sie ein Dokument, und ich helfe Ihnen beim Ausfüllen.',
  },
  newarrival: {
    ru: 'Вы только приехали в Германию? Я расскажу о первых шагах: Anmeldung, банк, страховка.',
    uk: 'Ви щойно приїхали до Німеччини? Я розкажу про перші кроки: Anmeldung, банк, страховка.',
    en: 'Just arrived in Germany? I will guide you through the first steps: Anmeldung, bank, insurance.',
    de: 'Gerade in Deutschland angekommen? Ich erkläre die ersten Schritte: Anmeldung, Bank, Versicherung.',
  },
  housing: {
    ru: 'Вопросы по жилью? Аренда, Wohngeld, права арендатора — спрашивайте.',
    uk: 'Питання щодо житла? Оренда, Wohngeld, права орендаря — запитуйте.',
    en: 'Questions about housing? Rent, Wohngeld, tenant rights — ask away.',
    de: 'Fragen zur Wohnung? Miete, Wohngeld, Mieterrechte — fragen Sie.',
  },
  taxes: {
    ru: 'Налоги в Германии. Steuererklärung, Finanzamt, налоговые классы — задавайте вопросы.',
    uk: 'Податки в Німеччині. Steuererklärung, Finanzamt, податкові класи — задавайте питання.',
    en: 'Taxes in Germany. Tax return, Finanzamt, tax classes — ask your questions.',
    de: 'Steuern in Deutschland. Steuererklärung, Finanzamt, Steuerklassen — stellen Sie Ihre Fragen.',
  },
  family: {
    ru: 'Семья и дети. Kindergeld, Elterngeld, школы — чем помочь?',
    uk: "Сім'я та діти. Kindergeld, Elterngeld, школи — чим допомогти?",
    en: 'Family and children. Kindergeld, Elterngeld, schools — how can I help?',
    de: 'Familie und Kinder. Kindergeld, Elterngeld, Schulen — wie kann ich helfen?',
  },
  health: {
    ru: 'Здоровье. Страховка, врачи, рецепты — спрашивайте.',
    uk: "Здоров'я. Страховка, лікарі, рецепти — запитуйте.",
    en: 'Health. Insurance, doctors, prescriptions — ask away.',
    de: 'Gesundheit. Versicherung, Ärzte, Rezepte — fragen Sie.',
  },
  problems: {
    ru: 'Проблемы с ведомствами? Штрафы, суд, жалобы — давайте разберёмся.',
    uk: 'Проблеми з відомствами? Штрафи, суд, скарги — давайте розберемося.',
    en: 'Problems with authorities? Fines, court, complaints — let us figure it out.',
    de: 'Probleme mit Behörden? Bußgelder, Gericht, Beschwerden — lassen Sie uns das klären.',
  },
};

function simulateStreaming(text: string, onChunk: (partial: string) => void, onDone: () => void) {
  let i = 0;
  const words = text.split(' ');
  const interval = setInterval(() => {
    i++;
    onChunk(words.slice(0, i).join(' '));
    if (i >= words.length) {
      clearInterval(interval);
      onDone();
    }
  }, 60);
  return () => clearInterval(interval);
}

export function Chat() {
  const { lang, theme } = useApp();
  const navigate = useNavigate();
  const { type, topicId } = useParams();
  const isDark = theme === 'dark';

  const chatType = topicId || type || 'question';

  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    showBackButton(true);
    const cleanup = onBackButtonClick(() => navigate(-1));

    // Bot greeting
    const greeting = topicGreetings[chatType]?.[lang] || topicGreetings['question'][lang];
    const greetingMsg: Message = {
      id: 'greeting',
      role: 'bot',
      text: '',
      streaming: true,
    };
    setMessages([greetingMsg]);
    setIsTyping(true);

    const cancelStream = simulateStreaming(
      greeting,
      (partial) => {
        setMessages((prev) =>
          prev.map((m) => (m.id === 'greeting' ? { ...m, text: partial } : m))
        );
      },
      () => {
        setMessages((prev) =>
          prev.map((m) => (m.id === 'greeting' ? { ...m, streaming: false } : m))
        );
        setIsTyping(false);
      }
    );

    return () => {
      showBackButton(false);
      cleanup();
      cancelStream();
    };
  }, [chatType, lang, navigate]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const sendMessage = () => {
    if (!input.trim() || isTyping) return;
    hapticFeedback('impact');

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: input.trim(),
    };

    const botMsgId = `bot-${Date.now()}`;
    const botMsg: Message = {
      id: botMsgId,
      role: 'bot',
      text: '',
      streaming: true,
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput('');
    setIsTyping(true);

    // Simulated response
    const demoResponse =
      lang === 'ru'
        ? 'Это демо-режим. В реальном боте здесь будет ответ от AI, подключённого через Telegram Bot API.'
        : lang === 'uk'
          ? 'Це демо-режим. У реальному боті тут буде відповідь від AI, підключеного через Telegram Bot API.'
          : lang === 'de'
            ? 'Dies ist ein Demo-Modus. Im echten Bot wird hier eine AI-Antwort über die Telegram Bot API angezeigt.'
            : 'This is demo mode. In the real bot, an AI response via Telegram Bot API will appear here.';

    setTimeout(() => {
      simulateStreaming(
        demoResponse,
        (partial) => {
          setMessages((prev) =>
            prev.map((m) => (m.id === botMsgId ? { ...m, text: partial } : m))
          );
        },
        () => {
          setMessages((prev) =>
            prev.map((m) => (m.id === botMsgId ? { ...m, streaming: false } : m))
          );
          setIsTyping(false);
          hapticFeedback('notification');
        }
      );
    }, 500);
  };

  return (
    <div
      className="h-full flex flex-col"
      style={{ backgroundColor: isDark ? 'var(--color-bg-dark)' : 'var(--color-bg)' }}
    >
      {/* Chat header */}
      <div
        className="px-4 py-3 flex items-center gap-3 border-b"
        style={{
          backgroundColor: isDark ? 'var(--color-card-dark)' : 'var(--color-card)',
          borderColor: isDark ? 'var(--color-border-dark)' : 'var(--color-border)',
        }}
      >
        <button
          onClick={() => navigate(-1)}
          className="text-sm font-medium"
          style={{ color: 'var(--color-primary)' }}
          data-testid="btn-back-chat"
        >
          ← {t('chat.back', lang)}
        </button>
        <div className="flex-1" />
        {isTyping && (
          <div className="flex items-center gap-1">
            <div
              className="w-1.5 h-1.5 rounded-full typing-dot"
              style={{ backgroundColor: 'var(--color-primary)' }}
            />
            <div
              className="w-1.5 h-1.5 rounded-full typing-dot"
              style={{ backgroundColor: 'var(--color-primary)' }}
            />
            <div
              className="w-1.5 h-1.5 rounded-full typing-dot"
              style={{ backgroundColor: 'var(--color-primary)' }}
            />
          </div>
        )}
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 scroll-container px-4 py-4 flex flex-col gap-3">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`message-in max-w-[85%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
              msg.role === 'user' ? 'self-end' : 'self-start'
            }`}
            style={
              msg.role === 'user'
                ? {
                    backgroundColor: 'var(--color-primary)',
                    color: '#FFFFFF',
                    borderBottomRightRadius: '4px',
                  }
                : {
                    backgroundColor: isDark ? 'var(--color-card-dark)' : 'var(--color-card)',
                    color: isDark ? 'var(--color-text-dark)' : 'var(--color-text)',
                    borderBottomLeftRadius: '4px',
                    border: `1px solid ${isDark ? 'var(--color-border-dark)' : 'var(--color-border)'}`,
                  }
            }
          >
            {msg.text}
            {msg.streaming && <span className="inline-block w-0.5 h-4 ml-0.5 bg-current animate-pulse" />}
          </div>
        ))}
      </div>

      {/* Input */}
      <div
        className="px-3 py-2 border-t flex gap-2 items-center"
        style={{
          backgroundColor: isDark ? 'var(--color-card-dark)' : 'var(--color-card)',
          borderColor: isDark ? 'var(--color-border-dark)' : 'var(--color-border)',
        }}
      >
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
          placeholder={t('chat.placeholder', lang)}
          className="flex-1 py-2.5 px-4 rounded-full text-sm outline-none border"
          style={{
            backgroundColor: isDark ? 'var(--color-bg-dark)' : 'var(--color-bg)',
            borderColor: isDark ? 'var(--color-border-dark)' : 'var(--color-border)',
            color: isDark ? 'var(--color-text-dark)' : 'var(--color-text)',
            borderRadius: 'var(--radius-input)',
          }}
          data-testid="chat-input"
        />
        <button
          onClick={sendMessage}
          disabled={!input.trim() || isTyping}
          className="w-10 h-10 rounded-full flex items-center justify-center text-white transition-opacity disabled:opacity-40"
          style={{ backgroundColor: 'var(--color-primary)' }}
          data-testid="btn-send"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="22" y1="2" x2="11" y2="13" />
            <polygon points="22 2 15 22 11 13 2 9 22 2" />
          </svg>
        </button>
      </div>
    </div>
  );
}
