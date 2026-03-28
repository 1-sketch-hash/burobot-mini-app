import { createPortal } from 'react-dom';
import { type ReactNode } from 'react';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  isDark: boolean;
}

export function Modal({ open, onClose, children, isDark }: ModalProps) {
  if (!open) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[9999] flex items-end justify-center"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Sheet */}
      <div
        className="relative w-full max-w-lg px-5 pt-6"
        style={{
          backgroundColor: isDark ? 'var(--color-card-dark)' : 'var(--color-card)',
          borderTopLeftRadius: '20px',
          borderTopRightRadius: '20px',
          paddingBottom: 'max(env(safe-area-inset-bottom), 24px)',
          animation: 'slideUp 0.25s ease-out',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drag indicator */}
        <div
          className="mx-auto mb-5"
          style={{
            width: '40px',
            height: '4px',
            borderRadius: '2px',
            backgroundColor: isDark ? 'var(--color-border-dark)' : 'var(--color-border)',
          }}
        />
        {children}
      </div>

      <style>{`
        @keyframes slideUp {
          from { transform: translateY(100%); }
          to { transform: translateY(0); }
        }
      `}</style>
    </div>,
    document.body
  );
}
