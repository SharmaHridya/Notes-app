import React from 'react';
import { useSelector } from 'react-redux';
import { selectStats, selectView } from '../../features/selectors';

const CATEGORY_STYLES = {
  Study: 'bg-blue-50 text-blue-700 border-blue-100',
  Work: 'bg-green-50 text-green-700 border-green-100',
  Personal: 'bg-pink-50 text-pink-700 border-pink-100',
  Other: 'bg-gray-50 text-gray-600 border-gray-200',
};

export default function StatsBar() {
  const stats = useSelector(selectStats);
  const view = useSelector(selectView);

  if (view === 'trash') return null;

  return (
    <div className="flex flex-wrap gap-2">
      {/* Total */}
      <StatChip
        label="Total"
        value={stats.total}
        className="bg-indigo-50 text-indigo-700 border-indigo-100"
      />
      {/* Important */}
      <StatChip
        label="⭐ Important"
        value={stats.important}
        className="bg-amber-50 text-amber-700 border-amber-100"
      />
      {/* Pinned */}
      <StatChip
        label="📌 Pinned"
        value={stats.pinned}
        className="bg-purple-50 text-purple-700 border-purple-100"
      />
      {/* Per category */}
      {Object.entries(stats.byCategory).map(([cat, count]) => (
        count > 0 && (
          <StatChip
            key={cat}
            label={cat}
            value={count}
            className={CATEGORY_STYLES[cat] || CATEGORY_STYLES.Other}
          />
        )
      ))}
    </div>
  );
}

function StatChip({ label, value, className }) {
  return (
    <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-medium ${className}`}>
      <span>{label}</span>
      <span className="font-bold">{value}</span>
    </div>
  );
}
