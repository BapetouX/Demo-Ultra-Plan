export type Source = 'youtube' | 'instagram' | 'twitter' | 'github' | 'huggingface';

export interface FeedItem {
  id: string;
  source: Source;
  title: string;
  description: string;
  url: string;
  author: string;
  date: string; // ISO string
  hasTranscription: boolean;
  transcription?: string;
  meta?: {
    stars?: number;
    language?: string;
    downloads?: number;
    task?: string;
    views?: number;
    likes?: number;
  };
}

export interface SourceStats {
  source: Source;
  totalItems: number;
  avgPerDay: number;
  itemsByDay: Record<string, number>;
}

export interface Filters {
  source: Source | 'all';
  dateFrom: string | null;
  dateTo: string | null;
}

export const SOURCE_LABELS: Record<Source, string> = {
  youtube: 'YouTube',
  instagram: 'Instagram',
  twitter: 'X / Twitter',
  github: 'GitHub',
  huggingface: 'Hugging Face',
};

export const SOURCE_COLORS: Record<Source, string> = {
  youtube: '#FF0000',
  instagram: '#E4405F',
  twitter: '#000000',
  github: '#333333',
  huggingface: '#FFD21E',
};
