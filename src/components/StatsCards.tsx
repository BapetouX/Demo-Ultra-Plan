import { SourceStats, SOURCE_LABELS } from '@/lib/types';
import { SourceIcon } from './SourceIcon';

interface StatsCardsProps {
  stats: SourceStats[];
}

function MiniChart({ data }: { data: Record<string, number> }) {
  const values = Object.values(data).reverse();
  const max = Math.max(...values, 1);
  const barCount = Math.min(values.length, 14);
  const bars = values.slice(0, barCount);

  return (
    <div className="flex items-end gap-0.5 h-8">
      {bars.map((v, i) => (
        <div
          key={i}
          className="w-1.5 rounded-t-sm bg-current opacity-30 transition-all"
          style={{ height: `${Math.max((v / max) * 100, 8)}%` }}
        />
      ))}
    </div>
  );
}

const CARD_STYLES: Record<string, string> = {
  youtube: 'border-red-200 dark:border-red-800 text-red-600 dark:text-red-400',
  instagram: 'border-pink-200 dark:border-pink-800 text-pink-600 dark:text-pink-400',
  twitter: 'border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300',
  github: 'border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300',
  huggingface: 'border-yellow-200 dark:border-yellow-800 text-yellow-600 dark:text-yellow-500',
};

export function StatsCards({ stats }: StatsCardsProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
      {stats.map((stat) => (
        <div
          key={stat.source}
          className={`rounded-xl border p-4 ${CARD_STYLES[stat.source]}`}
        >
          <div className="flex items-center gap-2 mb-2">
            <SourceIcon source={stat.source} className="w-4 h-4" />
            <span className="text-xs font-medium truncate">
              {SOURCE_LABELS[stat.source]}
            </span>
          </div>
          <div className="text-2xl font-bold">{stat.totalItems}</div>
          <div className="text-xs opacity-60 mb-2">{stat.avgPerDay}/jour en moy.</div>
          <MiniChart data={stat.itemsByDay} />
        </div>
      ))}
    </div>
  );
}
