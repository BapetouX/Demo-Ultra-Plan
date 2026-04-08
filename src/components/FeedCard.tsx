import { formatDistanceToNow } from 'date-fns';
import { fr } from 'date-fns/locale';
import { FeedItem, SOURCE_LABELS } from '@/lib/types';
import { SourceIcon } from './SourceIcon';

interface FeedCardProps {
  item: FeedItem;
  onShowTranscription: (item: FeedItem) => void;
}

function formatMeta(item: FeedItem): string | null {
  const parts: string[] = [];
  if (item.meta?.views) parts.push(`${(item.meta.views / 1000).toFixed(0)}K vues`);
  if (item.meta?.likes) parts.push(`${(item.meta.likes / 1000).toFixed(1)}K likes`);
  if (item.meta?.stars) parts.push(`${(item.meta.stars / 1000).toFixed(1)}K stars`);
  if (item.meta?.downloads) parts.push(`${(item.meta.downloads / 1000000).toFixed(1)}M downloads`);
  if (item.meta?.language) parts.push(item.meta.language);
  if (item.meta?.task) parts.push(item.meta.task);
  return parts.length > 0 ? parts.join(' · ') : null;
}

const SOURCE_BG: Record<string, string> = {
  youtube: 'bg-red-50 dark:bg-red-950/30',
  instagram: 'bg-pink-50 dark:bg-pink-950/30',
  twitter: 'bg-gray-50 dark:bg-gray-800/30',
  github: 'bg-gray-50 dark:bg-gray-800/30',
  huggingface: 'bg-yellow-50 dark:bg-yellow-950/30',
};

const SOURCE_BADGE_BG: Record<string, string> = {
  youtube: 'bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-300',
  instagram: 'bg-pink-100 text-pink-700 dark:bg-pink-900/50 dark:text-pink-300',
  twitter: 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300',
  github: 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300',
  huggingface: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/50 dark:text-yellow-300',
};

export function FeedCard({ item, onShowTranscription }: FeedCardProps) {
  const timeAgo = formatDistanceToNow(new Date(item.date), { addSuffix: true, locale: fr });
  const meta = formatMeta(item);

  return (
    <div className={`rounded-xl border border-gray-200 dark:border-gray-700 p-4 transition-shadow hover:shadow-md ${SOURCE_BG[item.source]}`}>
      <div className="flex items-start gap-3">
        <div className="mt-0.5 shrink-0">
          <SourceIcon source={item.source} className="w-6 h-6" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${SOURCE_BADGE_BG[item.source]}`}>
              {SOURCE_LABELS[item.source]}
            </span>
            <span className="text-xs text-gray-500 dark:text-gray-400">{timeAgo}</span>
          </div>
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block font-semibold text-gray-900 dark:text-gray-100 hover:text-blue-600 dark:hover:text-blue-400 transition-colors leading-snug"
          >
            {item.title}
          </a>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 line-clamp-2">
            {item.description}
          </p>
          <div className="flex items-center gap-3 mt-2 flex-wrap">
            <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">
              {item.author}
            </span>
            {meta && (
              <span className="text-xs text-gray-400 dark:text-gray-500">
                {meta}
              </span>
            )}
            {item.hasTranscription && (
              <button
                onClick={() => onShowTranscription(item)}
                className="ml-auto text-xs font-medium text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 flex items-center gap-1 cursor-pointer"
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
                </svg>
                Transcription
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
