import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { useApp } from '@/hooks/useApp';
import { t } from '@/lib/i18n';
import { hapticFeedback, showBackButton, onBackButtonClick } from '@/lib/telegram';

const categories = [
  { id: 'newarrival', icon: '🆕', labelKey: 'categories.newArrival' as const },
  { id: 'housing', icon: '🏠', labelKey: 'categories.housing' as const },
  { id: 'taxes', icon: '💰', labelKey: 'categories.taxes' as const },
  { id: 'family', icon: '👶', labelKey: 'categories.family' as const },
  { id: 'health', icon: '🏥', labelKey: 'categories.health' as const },
  { id: 'problems', icon: '⚖️', labelKey: 'categories.problems' as const },
];

export function Categories() {
  const { lang, theme } = useApp();
  const navigate = useNavigate();
  const isDark = theme === 'dark';

  useEffect(() => {
    showBackButton(true);
    const cleanup = onBackButtonClick(() => navigate('/'));
    return () => {
      showBackButton(false);
      cleanup();
    };
  }, [navigate]);

  return (
    <div
      className="h-full scroll-container"
      style={{ backgroundColor: isDark ? 'var(--color-bg-dark)' : 'var(--color-bg)' }}
    >
      {/* Header */}
      <div className="px-5 pt-6 pb-4">
        <button
          onClick={() => navigate('/')}
          className="text-sm font-medium mb-4 flex items-center gap-1"
          style={{ color: 'var(--color-primary)' }}
          data-testid="btn-back-categories"
        >
          ← {t('chat.back', lang)}
        </button>
        <h2
          className="text-xl font-bold"
          style={{ color: isDark ? 'var(--color-text-dark)' : 'var(--color-text)' }}
        >
          {t('categories.title', lang)}
        </h2>
      </div>

      {/* Grid */}
      <div className="px-5 pb-6 grid grid-cols-2 gap-3">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => {
              hapticFeedback('impact');
              navigate(`/chat/topic/${cat.id}`);
            }}
            className="flex flex-col items-center justify-center py-6 px-3 rounded-xl border transition-all active:scale-[0.97]"
            style={{
              backgroundColor: isDark ? 'var(--color-card-dark)' : 'var(--color-card)',
              borderColor: isDark ? 'var(--color-border-dark)' : 'var(--color-border)',
              borderRadius: 'var(--radius-card)',
            }}
            data-testid={`category-${cat.id}`}
          >
            <span className="text-3xl mb-2">{cat.icon}</span>
            <span
              className="text-sm font-medium text-center"
              style={{ color: isDark ? 'var(--color-text-dark)' : 'var(--color-text)' }}
            >
              {t(cat.labelKey, lang)}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
