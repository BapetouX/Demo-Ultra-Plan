import { FeedItem, Source, SourceStats } from './types';
import { getMockFeed, getMockStats, getMockTranscription } from './mock-data';

export function getFeed(
  source?: Source | 'all',
  dateFrom?: string | null,
  dateTo?: string | null,
): FeedItem[] {
  return getMockFeed(source, dateFrom, dateTo);
}

export function getStats(days = 14): SourceStats[] {
  return getMockStats(days);
}

export function getTranscription(id: string): string | null {
  return getMockTranscription(id);
}
