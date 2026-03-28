import { useNavigate } from 'react-router-dom';
import { useApp } from '@/hooks/useApp';
import { t } from '@/lib/i18n';
import { hapticFeedback } from '@/lib/telegram';

export function Home() {
  const { lang, theme } = useApp();
  const navigate = useNavigate();
  const isDark = theme === 'dark';

  const secondaryStyle = {
    backgroundColor: isDark ? 'var(--color-card-dark)' : 'var(--color-card)',
    borderColor: isDark ? 'var(--color-border-dark)' : 'var(--color-border)',
    color: isDark ? 'var(--color-text-dark)' : 'var(--color-text)',
    borderRadius: '14px',
    padding: '18px 20px',
  };

  return (
    <div
      className="h-full scroll-container flex flex-col"
      style={{ backgroundColor: isDark ? 'var(--color-bg-dark)' : 'var(--color-bg)' }}
    >
      {/* Header */}
      <div className="px-5" style={{ paddingTop: '40px', paddingBottom: '8px' }}>
        <div className="flex items-center gap-3.5">
          <div
            className="flex items-center justify-center text-lg font-bold text-white"
            style={{
              backgroundColor: 'var(--color-primary)',
              width: '48px',
              height: '48px',
              borderRadius: '16px',
            }}
          >
            B
          </div>
          <div>
            <h1
              className="text-xl font-bold tracking-tight"
              style={{ color: isDark ? 'var(--color-text-dark)' : 'var(--color-text)' }}
            >
              BüroBot
            </h1>
          </div>
        </div>
      </div>

      {/* Title */}
      <div className="px-5" style={{ paddingTop: '24px', paddingBottom: '28px' }}>
        <h2
          className="font-bold"
          style={{
            color: isDark ? 'var(--color-text-dark)' : 'var(--color-text)',
            fontSize: '26px',
            lineHeight: '1.2',
          }}
        >
          {t('home.title', lang)}
        </h2>
      </div>

      {/* Main buttons */}
      <div className="px-5 flex flex-col gap-3">
        {/* Primary: Analyze letter */}
        <button
          onClick={() => {
            hapticFeedback('impact');
            navigate('/chat/letter');
          }}
          className="w-full text-white font-semibold text-base flex items-center gap-3.5 transition-all active:scale-[0.98]"
          style={{
            backgroundColor: 'var(--color-primary)',
            borderRadius: '14px',
            padding: '18px 20px',
            boxShadow: '0 2px 8px rgba(37, 99, 235, 0.25)',
          }}
          data-testid="btn-analyze-letter"
        >
          <span className="text-2xl">📨</span>
          {t('home.analyzeLetter', lang)}
        </button>

        {/* Secondary: Ask a question */}
        <button
          onClick={() => {
            hapticFeedback('impact');
            navigate('/chat/question');
          }}
          className="w-full font-semibold text-base flex items-center gap-3.5 transition-all active:scale-[0.98]"
          style={{
            ...secondaryStyle,
            border: `2px solid ${isDark ? 'var(--color-border-dark)' : 'var(--color-border)'}`,
          }}
          data-testid="btn-ask-question"
        >
          <span className="text-2xl">❓</span>
          {t('home.askQuestion', lang)}
        </button>

        {/* Secondary: Choose topic */}
        <button
          onClick={() => {
            hapticFeedback('impact');
            navigate('/categories');
          }}
          className="w-full font-semibold text-base flex items-center gap-3.5 transition-all active:scale-[0.98]"
          style={{
            ...secondaryStyle,
            border: `2px solid ${isDark ? 'var(--color-border-dark)' : 'var(--color-border)'}`,
          }}
          data-testid="btn-choose-topic"
        >
          <span className="text-2xl">📂</span>
          {t('home.chooseTopic', lang)}
        </button>
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Footer hint */}
      <div className="px-5 py-4 text-center">
        <p
          className="text-xs"
          style={{
            color: isDark ? 'var(--color-text-secondary-dark)' : 'var(--color-text-secondary)',
          }}
        >
          BüroBot • v1.0
        </p>
      </div>
    </div>
  );
}
