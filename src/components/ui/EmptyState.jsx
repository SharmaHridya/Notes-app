import React from 'react';

/**
 * Generic empty state component.
 * @param {string} emoji - Large decorative emoji
 * @param {string} title - Main heading
 * @param {string} description - Supporting text
 */
export default function EmptyState({ emoji, title, description }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="text-5xl mb-4">{emoji}</div>
      <h3 className="text-lg font-semibold text-gray-700 mb-2">{title}</h3>
      <p className="text-sm text-gray-400 max-w-xs leading-relaxed">{description}</p>
    </div>
  );
}
