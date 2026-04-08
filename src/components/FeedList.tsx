import { FeedItem } from '@/lib/types';
import { FeedCard } from './FeedCard';

interface FeedListProps {
  items: FeedItem[];
  onShowTranscription: (item: FeedItem) => void;
}

export function FeedList({ items, onShowTranscription }: FeedListProps) {
  if (items.length === 0) {
    return (
      <div className="text-center py-16 text-gray-500 dark:text-gray-400">
        <svg className="w-12 h-12 mx-auto mb-3 opacity-40" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" />
        </svg>
        <p className="font-medium">Aucun item trouv&eacute;</p>
        <p className="text-sm mt-1">Essayez d&apos;ajuster vos filtres</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {items.map((item) => (
        <FeedCard key={item.id} item={item} onShowTranscription={onShowTranscription} />
      ))}
    </div>
  );
}
