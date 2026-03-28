import { useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '@/hooks/useApp';
import { t } from '@/lib/i18n';
import { hapticFeedback } from '@/lib/telegram';

const tabs = [
  { path: '/chat/letter', icon: '📨', labelKey: 'nav.letter' as const },
  { path: '/chat/question', icon: '❓', labelKey: 'nav.question' as const },
  { path: '/chat/document', icon: '📄', labelKey: 'nav.document' as const },
  { path: '/more', icon: '☰', labelKey: 'nav.more' as const },
];

export function BottomNav() {
  const { lang, theme } = useApp();
  const location = useLocation();
  const navigate = useNavigate();

  const isDark = theme === 'dark';

  return (
    <nav
      className="flex items-center justify-around px-1 pt-1.5 pb-[max(env(safe-area-inset-bottom),8px)] border-t"
      style={{
        backgroundColor: isDark ? 'var(--color-card-dark)' : 'var(--color-card)',
        borderColor: isDark ? 'var(--color-border-dark)' : 'var(--color-border)',
      }}
    >
      {tabs.map((tab) => {
        const isActive =
          location.pathname === tab.path ||
          (tab.path === '/more' && location.pathname === '/more');
        return (
          <button
            key={tab.path}
            onClick={() => {
              hapticFeedback('selection');
              navigate(tab.path);
            }}
            className="flex flex-col items-center gap-0.5 py-1.5 px-4 rounded-xl transition-colors"
            style={{
              backgroundColor: isActive
                ? isDark
                  ? 'var(--color-primary-light-dark)'
                  : 'var(--color-primary-light)'
                : 'transparent',
            }}
            data-testid={`nav-${tab.labelKey.split('.')[1]}`}
          >
            <span className="text-[20px] leading-none">{tab.icon}</span>
            <span
              className="text-[10px] font-semibold mt-0.5"
              style={{
                color: isActive
                  ? 'var(--color-primary)'
                  : isDark
                    ? 'var(--color-text-secondary-dark)'
                    : 'var(--color-text-secondary)',
              }}
            >
              {t(tab.labelKey, lang)}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
