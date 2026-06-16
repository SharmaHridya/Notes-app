import React from 'react';

const TYPE_STYLES = {
  success: 'bg-green-600',
  error: 'bg-red-500',
  info: 'bg-indigo-600',
};

const TYPE_ICONS = {
  success: '✓',
  error: '✕',
  info: 'ℹ',
};

/**
 * Floating toast notification.
 * Auto-dismissed by App.jsx after 3 seconds.
 */
export default function Toast({ message, type = 'success' }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`
        fixed bottom-6 left-1/2 -translate-x-1/2 z-50
        flex items-center gap-2
        px-5 py-3 rounded-full shadow-xl
        text-white text-sm font-medium
        animate-slide-up
        ${TYPE_STYLES[type] || TYPE_STYLES.success}
      `}
    >
      <span className="text-base leading-none">{TYPE_ICONS[type]}</span>
      {message}
    </div>
  );
}
