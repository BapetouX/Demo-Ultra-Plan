'use client';

import { useState, useMemo } from 'react';
import { FeedItem, SourceStats, Filters, Source } from '@/lib/types';
import { StatsCards } from './StatsCards';
import { SourceFilter } from './SourceFilter';
import { FeedList } from './FeedList';
import { TranscriptionPanel } from './TranscriptionPanel';

interface DashboardProps {
  initialItems: FeedItem[];
  stats: SourceStats[];
}

export function Dashboard({ initialItems, stats }: DashboardProps) {
  const [filters, setFilters] = useState<Filters>({
    source: 'all',
    dateFrom: null,
    dateTo: null,
  });
  const [transcriptionItem, setTranscriptionItem] = useState<FeedItem | null>(null);

  const filteredItems = useMemo(() => {
    let items = initialItems;

    if (filters.source !== 'all') {
      items = items.filter((item) => item.source === filters.source);
    }

    if (filters.dateFrom) {
      const from = new Date(filters.dateFrom);
      from.setHours(0, 0, 0, 0);
      items = items.filter((item) => new Date(item.date) >= from);
    }

    if (filters.dateTo) {
      const to = new Date(filters.dateTo);
      to.setHours(23, 59, 59, 999);
      items = items.filter((item) => new Date(item.date) <= to);
    }

    return items;
  }, [initialItems, filters]);

  const totalBySource = useMemo(() => {
    const counts: Record<Source | 'all', number> = {
      all: initialItems.length,
      youtube: 0,
      instagram: 0,
      twitter: 0,
      github: 0,
      huggingface: 0,
    };
    initialItems.forEach((item) => {
      counts[item.source]++;
    });
    return counts;
  }, [initialItems]);

  return (
    <div className="space-y-6">
      <StatsCards stats={stats} />
      <SourceFilter
        filters={filters}
        onFiltersChange={setFilters}
        totalBySource={totalBySource}
      />
      <div>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
          {filteredItems.length} item{filteredItems.length !== 1 ? 's' : ''}
        </p>
        <FeedList items={filteredItems} onShowTranscription={setTranscriptionItem} />
      </div>
      <TranscriptionPanel
        item={transcriptionItem}
        onClose={() => setTranscriptionItem(null)}
      />
    </div>
  );
}
