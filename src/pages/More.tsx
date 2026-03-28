import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '@/hooks/useApp';
import { t, LANG_LABELS, type Lang } from '@/lib/i18n';
import { hapticFeedback, showBackButton, onBackButtonClick } from '@/lib/telegram';
import { Modal } from '@/components/Modal';

type ModalType = 'language' | 'privacy' | 'premium' | 'about' | null;

export function More() {
  const { lang, setLang, theme } = useApp();
  const navigate = useNavigate();
  const isDark = theme === 'dark';
  const [modal, setModal] = useState<ModalType>(null);

  useEffect(() => {
    showBackButton(true);
    const cleanup = onBackButtonClick(() => {
      if (modal) {
        setModal(null);
      } else {
        navigate('/');
      }
    });
    return () => {
      showBackButton(false);
      cleanup();
    };
  }, [navigate, modal]);

  const menuItems = [
    { id: 'language' as ModalType, icon: '🌍', label: t('more.language', lang) },
    { id: 'privacy' as ModalType, icon: '🔒', label: t('more.privacy', lang) },
    { id: 'premium' as ModalType, icon: '⭐', label: t('more.premium', lang) },
    { id: 'about' as ModalType, icon: 'ℹ️', label: t('more.about', lang) },
  ];

  return (
    <div
      className="h-full scroll-container"
      style={{ backgroundColor: isDark ? 'var(--color-bg-dark)' : 'var(--color-bg)' }}
    >
      {/* Header */}
      <div className="px-5" style={{ paddingTop: '24px', paddingBottom: '16px' }}>
        <h2
          className="text-xl font-bold"
          style={{ color: isDark ? 'var(--color-text-dark)' : 'var(--color-text)' }}
        >
          {t('more.title', lang)}
        </h2>
      </div>

      {/* Menu items */}
      <div className="px-5 flex flex-col gap-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => {
              hapticFeedback('selection');
              setModal(item.id);
            }}
            className="w-full flex items-center gap-4 border transition-all active:scale-[0.98]"
            style={{
              backgroundColor: isDark ? 'var(--color-card-dark)' : 'var(--color-card)',
              borderColor: isDark ? 'var(--color-border-dark)' : 'var(--color-border)',
              borderRadius: '14px',
              padding: '16px',
            }}
            data-testid={`more-${item.id}`}
          >
            <span className="text-xl">{item.icon}</span>
            <span
              className="font-medium text-sm"
              style={{ color: isDark ? 'var(--color-text-dark)' : 'var(--color-text)' }}
            >
              {item.label}
            </span>
            <span
              className="ml-auto text-sm"
              style={{
                color: isDark ? 'var(--color-text-secondary-dark)' : 'var(--color-text-secondary)',
              }}
            >
              →
            </span>
          </button>
        ))}
      </div>

      {/* Language modal */}
      <Modal open={modal === 'language'} onClose={() => setModal(null)} isDark={isDark}>
        <h3
          className="text-lg font-bold mb-4"
          style={{ color: isDark ? 'var(--color-text-dark)' : 'var(--color-text)' }}
        >
          {t('more.language', lang)}
        </h3>
        <div className="flex flex-col gap-2 pb-2">
          {(Object.keys(LANG_LABELS) as Lang[]).map((code) => (
            <button
              key={code}
              onClick={() => {
                hapticFeedback('selection');
                setLang(code);
                setModal(null);
              }}
              className="w-full text-left text-sm font-medium flex items-center justify-between border"
              style={{
                backgroundColor:
                  lang === code
                    ? isDark
                      ? 'var(--color-primary-light-dark)'
                      : 'var(--color-primary-light)'
                    : 'transparent',
                borderColor:
                  lang === code
                    ? 'var(--color-primary)'
                    : isDark
                      ? 'var(--color-border-dark)'
                      : 'var(--color-border)',
                color: isDark ? 'var(--color-text-dark)' : 'var(--color-text)',
                borderRadius: '12px',
                padding: '14px 16px',
              }}
              data-testid={`lang-${code}`}
            >
              {LANG_LABELS[code]}
              {lang === code && (
                <span style={{ color: 'var(--color-primary)' }}>✓</span>
              )}
            </button>
          ))}
        </div>
      </Modal>

      {/* Privacy modal */}
      <Modal open={modal === 'privacy'} onClose={() => setModal(null)} isDark={isDark}>
        <h3
          className="text-lg font-bold mb-3"
          style={{ color: isDark ? 'var(--color-text-dark)' : 'var(--color-text)' }}
        >
          🔒 {t('more.privacy', lang)}
        </h3>
        <p
          className="text-sm leading-relaxed pb-2"
          style={{
            color: isDark ? 'var(--color-text-secondary-dark)' : 'var(--color-text-secondary)',
          }}
        >
          {t('more.privacy.text', lang)}
        </p>
      </Modal>

      {/* Premium modal */}
      <Modal open={modal === 'premium'} onClose={() => setModal(null)} isDark={isDark}>
        <h3
          className="text-lg font-bold mb-2"
          style={{ color: isDark ? 'var(--color-text-dark)' : 'var(--color-text)' }}
        >
          ⭐ {t('premium.title', lang)}
        </h3>
        <p
          className="text-sm mb-4"
          style={{
            color: isDark ? 'var(--color-text-secondary-dark)' : 'var(--color-text-secondary)',
          }}
        >
          {t('premium.subtitle', lang)}
        </p>
        <div className="flex flex-col gap-2 mb-5">
          {(['premium.feature1', 'premium.feature2', 'premium.feature3'] as const).map(
            (key) => (
              <div key={key} className="flex items-center gap-2">
                <span style={{ color: 'var(--color-success)' }}>✓</span>
                <span
                  className="text-sm"
                  style={{
                    color: isDark ? 'var(--color-text-dark)' : 'var(--color-text)',
                  }}
                >
                  {t(key, lang)}
                </span>
              </div>
            )
          )}
        </div>
        <button
          onClick={() => hapticFeedback('impact')}
          className="w-full text-white font-semibold text-sm mb-2"
          style={{
            backgroundColor: 'var(--color-primary)',
            borderRadius: '14px',
            padding: '14px',
          }}
          data-testid="btn-premium"
        >
          {t('premium.button', lang)} — {t('premium.price', lang)}
        </button>
      </Modal>

      {/* About modal */}
      <Modal open={modal === 'about'} onClose={() => setModal(null)} isDark={isDark}>
        <h3
          className="text-lg font-bold mb-3"
          style={{ color: isDark ? 'var(--color-text-dark)' : 'var(--color-text)' }}
        >
          ℹ️ {t('more.about', lang)}
        </h3>
        <p
          className="text-sm leading-relaxed mb-3"
          style={{
            color: isDark ? 'var(--color-text-secondary-dark)' : 'var(--color-text-secondary)',
          }}
        >
          {t('more.about.text', lang)}
        </p>
        <p
          className="text-xs pb-2"
          style={{
            color: isDark ? 'var(--color-text-secondary-dark)' : 'var(--color-text-secondary)',
          }}
        >
          Version 1.0 • @erstantrag_bot
        </p>
      </Modal>
    </div>
  );
}
