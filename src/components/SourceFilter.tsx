'use client';

import { Source, Filters, SOURCE_LABELS } from '@/lib/types';
import { SourceIcon } from './SourceIcon';

interface SourceFilterProps {
  filters: Filters;
  onFiltersChange: (filters: Filters) => void;
  totalBySource: Record<Source | 'all', number>;
}

const ALL_SOURCES: (Source | 'all')[] = ['all', 'youtube', 'instagram', 'twitter', 'github', 'huggingface'];

const TAB_STYLES: Record<string, { active: string; inactive: string }> = {
  all: {
    active: 'bg-gray-900 text-white dark:bg-white dark:text-gray-900',
    inactive: 'text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800',
  },
  youtube: {
    active: 'bg-red-600 text-white',
    inactive: 'text-gray-600 hover:bg-red-50 dark:text-gray-400 dark:hover:bg-red-950/30',
  },
  instagram: {
    active: 'bg-pink-600 text-white',
    inactive: 'text-gray-600 hover:bg-pink-50 dark:text-gray-400 dark:hover:bg-pink-950/30',
  },
  twitter: {
    active: 'bg-gray-800 text-white dark:bg-gray-200 dark:text-gray-900',
    inactive: 'text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800',
  },
  github: {
    active: 'bg-gray-800 text-white dark:bg-gray-200 dark:text-gray-900',
    inactive: 'text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800',
  },
  huggingface: {
    active: 'bg-yellow-500 text-gray-900',
    inactive: 'text-gray-600 hover:bg-yellow-50 dark:text-gray-400 dark:hover:bg-yellow-950/30',
  },
};

export function SourceFilter({ filters, onFiltersChange, totalBySource }: SourceFilterProps) {
  return (
    <div className="space-y-3">
      {/* Source tabs */}
      <div className="flex flex-wrap gap-2">
        {ALL_SOURCES.map((source) => {
          const isActive = filters.source === source;
          const styles = TAB_STYLES[source];
          const count = totalBySource[source] ?? 0;
          return (
            <button
              key={source}
              onClick={() => onFiltersChange({ ...filters, source })}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-colors cursor-pointer ${
                isActive ? styles.active : styles.inactive
              }`}
            >
              {source !== 'all' && <SourceIcon source={source} className="w-3.5 h-3.5" />}
              <span>{source === 'all' ? 'Tout' : SOURCE_LABELS[source]}</span>
              <span className={`text-xs ${isActive ? 'opacity-70' : 'opacity-50'}`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Date filters */}
      <div className="flex items-center gap-3 flex-wrap">
        <label className="flex items-center gap-1.5 text-sm text-gray-600 dark:text-gray-400">
          <span>Du</span>
          <input
            type="date"
            value={filters.dateFrom ?? ''}
            onChange={(e) =>
              onFiltersChange({ ...filters, dateFrom: e.target.value || null })
            }
            className="border border-gray-200 dark:border-gray-700 rounded-lg px-2 py-1 text-sm bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100"
          />
        </label>
        <label className="flex items-center gap-1.5 text-sm text-gray-600 dark:text-gray-400">
          <span>Au</span>
          <input
            type="date"
            value={filters.dateTo ?? ''}
            onChange={(e) =>
              onFiltersChange({ ...filters, dateTo: e.target.value || null })
            }
            className="border border-gray-200 dark:border-gray-700 rounded-lg px-2 py-1 text-sm bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100"
          />
        </label>
        {(filters.dateFrom || filters.dateTo) && (
          <button
            onClick={() => onFiltersChange({ ...filters, dateFrom: null, dateTo: null })}
            className="text-xs text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 cursor-pointer"
          >
            Effacer dates
          </button>
        )}
      </div>
    </div>
  );
}
