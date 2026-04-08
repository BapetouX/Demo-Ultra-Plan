import { FeedItem, Source, SourceStats } from './types';

function daysAgo(n: number, hour = 12): string {
  const d = new Date();
  d.setDate(d.getDate() - n);
  d.setHours(hour, 0, 0, 0);
  return d.toISOString();
}

const MOCK_TRANSCRIPTION_YT = `Bienvenue dans cette vidéo. Aujourd'hui on va parler des dernières avancées en intelligence artificielle.

On commence par les modèles de langage. Les progrès récents sont impressionnants — on voit des modèles capables de raisonner sur des problèmes complexes, de générer du code, et même de collaborer avec des humains sur des tâches créatives.

Ce qui est particulièrement intéressant, c'est l'émergence des agents IA. Ces systèmes peuvent décomposer un problème en sous-tâches, utiliser des outils, et itérer jusqu'à trouver une solution.

En termes d'applications pratiques, on voit de plus en plus d'entreprises intégrer ces modèles dans leurs workflows — du support client automatisé à la génération de rapports.

La question clé reste la fiabilité et la sécurité de ces systèmes. Comment s'assurer qu'ils font ce qu'on leur demande, sans hallucinations ni biais problématiques ?

Merci d'avoir regardé, n'oubliez pas de vous abonner !`;

const MOCK_TRANSCRIPTION_IG = `Hey tout le monde ! Regardez ça — en 30 secondes je vais créer une app complète avec l'IA.

Prompt : "Crée-moi un dashboard de ventes avec graphiques et filtres."

Et voilà... l'IA génère le code, le frontend, le backend, tout. C'est dingue.

Évidemment faut ajuster certaines choses mais comme point de départ c'est incroyable. Suivez-moi pour plus de demos comme ça !`;

export const MOCK_ITEMS: FeedItem[] = [
  // YouTube
  {
    id: 'yt-1',
    source: 'youtube',
    title: 'GPT-5 : Tout ce qu\'on sait (et ce que ça change)',
    description: 'Analyse complète des rumeurs et leaks autour de GPT-5, ses nouvelles capacités et l\'impact sur l\'industrie.',
    url: 'https://youtube.com/watch?v=example1',
    author: 'Underscore_',
    date: daysAgo(0, 14),
    hasTranscription: true,
    transcription: MOCK_TRANSCRIPTION_YT,
    meta: { views: 245000 },
  },
  {
    id: 'yt-2',
    source: 'youtube',
    title: 'Claude 4 vs GPT-5 : Le benchmark ultime',
    description: 'Comparaison détaillée sur 20 tâches différentes : code, raisonnement, créativité, multilingue.',
    url: 'https://youtube.com/watch?v=example2',
    author: 'AI Explained',
    date: daysAgo(1, 10),
    hasTranscription: true,
    transcription: MOCK_TRANSCRIPTION_YT,
    meta: { views: 189000 },
  },
  {
    id: 'yt-3',
    source: 'youtube',
    title: 'Construire un agent IA autonome en 2025',
    description: 'Tutoriel pas à pas pour créer un agent capable de naviguer le web et exécuter des tâches.',
    url: 'https://youtube.com/watch?v=example3',
    author: 'Fireship',
    date: daysAgo(2, 16),
    hasTranscription: true,
    transcription: MOCK_TRANSCRIPTION_YT,
    meta: { views: 520000 },
  },
  {
    id: 'yt-4',
    source: 'youtube',
    title: 'Fine-tuning Llama 4 sur vos données privées',
    description: 'Guide complet pour fine-tuner un modèle open source avec LoRA et QLoRA.',
    url: 'https://youtube.com/watch?v=example4',
    author: 'Yannic Kilcher',
    date: daysAgo(4, 9),
    hasTranscription: true,
    transcription: MOCK_TRANSCRIPTION_YT,
    meta: { views: 87000 },
  },
  {
    id: 'yt-5',
    source: 'youtube',
    title: 'Les dangers cachés de l\'IA générative',
    description: 'Deepfakes, désinformation, biais : un état des lieux des risques actuels.',
    url: 'https://youtube.com/watch?v=example5',
    author: 'Science Étonnante',
    date: daysAgo(6, 11),
    hasTranscription: true,
    transcription: MOCK_TRANSCRIPTION_YT,
    meta: { views: 312000 },
  },
  {
    id: 'yt-6',
    source: 'youtube',
    title: 'RAG avancé : les techniques que personne n\'utilise',
    description: 'Hybrid search, re-ranking, chunk optimization — aller au-delà du RAG basique.',
    url: 'https://youtube.com/watch?v=example6',
    author: 'James Briggs',
    date: daysAgo(8, 15),
    hasTranscription: true,
    transcription: MOCK_TRANSCRIPTION_YT,
    meta: { views: 95000 },
  },
  {
    id: 'yt-7',
    source: 'youtube',
    title: 'Multimodal AI : Images, Audio, Vidéo — tout converge',
    description: 'Comment les modèles multimodaux transforment la création de contenu.',
    url: 'https://youtube.com/watch?v=example7',
    author: 'Two Minute Papers',
    date: daysAgo(10, 13),
    hasTranscription: true,
    transcription: MOCK_TRANSCRIPTION_YT,
    meta: { views: 156000 },
  },

  // Instagram
  {
    id: 'ig-1',
    source: 'instagram',
    title: 'Demo : créer une app en 30 secondes avec l\'IA',
    description: 'Reel viral montrant la génération d\'une app complète via prompt.',
    url: 'https://instagram.com/reel/example1',
    author: '@aitools.daily',
    date: daysAgo(0, 9),
    hasTranscription: true,
    transcription: MOCK_TRANSCRIPTION_IG,
    meta: { likes: 45200 },
  },
  {
    id: 'ig-2',
    source: 'instagram',
    title: '5 outils IA gratuits que vous n\'utilisez pas',
    description: 'Compilation des meilleurs outils IA méconnus mais puissants.',
    url: 'https://instagram.com/reel/example2',
    author: '@tech.insights',
    date: daysAgo(2, 18),
    hasTranscription: true,
    transcription: MOCK_TRANSCRIPTION_IG,
    meta: { likes: 23100 },
  },
  {
    id: 'ig-3',
    source: 'instagram',
    title: 'Midjourney v7 : les résultats sont fous',
    description: 'Comparaison avant/après des générations d\'images.',
    url: 'https://instagram.com/reel/example3',
    author: '@creative.ai',
    date: daysAgo(5, 20),
    hasTranscription: true,
    transcription: MOCK_TRANSCRIPTION_IG,
    meta: { likes: 67800 },
  },
  {
    id: 'ig-4',
    source: 'instagram',
    title: 'Comment j\'ai automatisé mon business avec des agents IA',
    description: 'Retour d\'expérience sur l\'utilisation d\'agents pour le marketing.',
    url: 'https://instagram.com/reel/example4',
    author: '@nocode.wizard',
    date: daysAgo(7, 12),
    hasTranscription: true,
    transcription: MOCK_TRANSCRIPTION_IG,
    meta: { likes: 15600 },
  },
  {
    id: 'ig-5',
    source: 'instagram',
    title: 'Sora vs Runway vs Kling : quel générateur vidéo choisir ?',
    description: 'Test comparatif des 3 meilleurs outils de génération vidéo IA.',
    url: 'https://instagram.com/reel/example5',
    author: '@aitools.daily',
    date: daysAgo(11, 14),
    hasTranscription: true,
    transcription: MOCK_TRANSCRIPTION_IG,
    meta: { likes: 34500 },
  },

  // Twitter/X
  {
    id: 'tw-1',
    source: 'twitter',
    title: 'Anthropic annonce Claude 4.5 Opus — le modèle le plus capable jamais créé',
    description: 'Thread détaillant les nouvelles capacités : raisonnement étendu, outils, mémoire longue.',
    url: 'https://x.com/AnthropicAI/status/example1',
    author: '@AnthropicAI',
    date: daysAgo(0, 8),
    hasTranscription: false,
    meta: { likes: 12400 },
  },
  {
    id: 'tw-2',
    source: 'twitter',
    title: 'Open source AI is winning. Here\'s why.',
    description: 'Thread sur la montée des modèles open source face aux solutions propriétaires.',
    url: 'https://x.com/ylecun/status/example2',
    author: '@ylecun',
    date: daysAgo(0, 16),
    hasTranscription: false,
    meta: { likes: 8900 },
  },
  {
    id: 'tw-3',
    source: 'twitter',
    title: 'Le marché de l\'IA en France : 2.3 milliards € en 2025',
    description: 'Analyse des chiffres du marché français de l\'intelligence artificielle.',
    url: 'https://x.com/FrenchTech/status/example3',
    author: '@FrenchTech',
    date: daysAgo(1, 11),
    hasTranscription: false,
    meta: { likes: 3200 },
  },
  {
    id: 'tw-4',
    source: 'twitter',
    title: 'New paper: Scaling test-time compute is more effective than scaling model size',
    description: 'Papier de recherche montrant que le compute à l\'inférence bat le scaling des paramètres.',
    url: 'https://x.com/kaboret/status/example4',
    author: '@kaboret',
    date: daysAgo(3, 14),
    hasTranscription: false,
    meta: { likes: 5600 },
  },
  {
    id: 'tw-5',
    source: 'twitter',
    title: 'Just shipped: AI code review that actually works',
    description: 'Annonce d\'un nouvel outil de review de code par IA intégré à GitHub.',
    url: 'https://x.com/github/status/example5',
    author: '@github',
    date: daysAgo(4, 10),
    hasTranscription: false,
    meta: { likes: 15800 },
  },
  {
    id: 'tw-6',
    source: 'twitter',
    title: 'Mistral lance Codestral 2 — spécialisé pour le code',
    description: 'Nouveau modèle de Mistral optimisé pour la génération et compréhension de code.',
    url: 'https://x.com/MistralAI/status/example6',
    author: '@MistralAI',
    date: daysAgo(5, 9),
    hasTranscription: false,
    meta: { likes: 7300 },
  },
  {
    id: 'tw-7',
    source: 'twitter',
    title: 'AI agents are the new SaaS. Every workflow will be an agent.',
    description: 'Prédiction sur l\'avenir du SaaS et la transition vers des agents autonomes.',
    url: 'https://x.com/sama/status/example7',
    author: '@sama',
    date: daysAgo(6, 17),
    hasTranscription: false,
    meta: { likes: 22100 },
  },
  {
    id: 'tw-8',
    source: 'twitter',
    title: 'La régulation européenne de l\'IA entre en vigueur — ce que ça change',
    description: 'Résumé des obligations de l\'AI Act pour les entreprises.',
    url: 'https://x.com/EU_Commission/status/example8',
    author: '@EU_Commission',
    date: daysAgo(9, 10),
    hasTranscription: false,
    meta: { likes: 4100 },
  },

  // GitHub
  {
    id: 'gh-1',
    source: 'github',
    title: 'browser-use/browser-use',
    description: 'Framework pour créer des agents IA qui naviguent le web de manière autonome.',
    url: 'https://github.com/browser-use/browser-use',
    author: 'browser-use',
    date: daysAgo(0, 6),
    hasTranscription: false,
    meta: { stars: 52400, language: 'Python' },
  },
  {
    id: 'gh-2',
    source: 'github',
    title: 'unsloth/unsloth',
    description: 'Fine-tuning 2-5x plus rapide avec 80% moins de mémoire pour Llama, Mistral, etc.',
    url: 'https://github.com/unslothai/unsloth',
    author: 'unslothai',
    date: daysAgo(1, 8),
    hasTranscription: false,
    meta: { stars: 31200, language: 'Python' },
  },
  {
    id: 'gh-3',
    source: 'github',
    title: 'langchain-ai/langgraph',
    description: 'Framework pour construire des agents multi-étapes avec des graphes de contrôle.',
    url: 'https://github.com/langchain-ai/langgraph',
    author: 'langchain-ai',
    date: daysAgo(3, 12),
    hasTranscription: false,
    meta: { stars: 18900, language: 'Python' },
  },
  {
    id: 'gh-4',
    source: 'github',
    title: 'vercel/ai',
    description: 'SDK Vercel AI pour construire des apps IA avec React, Next.js, et streaming.',
    url: 'https://github.com/vercel/ai',
    author: 'vercel',
    date: daysAgo(5, 14),
    hasTranscription: false,
    meta: { stars: 14500, language: 'TypeScript' },
  },
  {
    id: 'gh-5',
    source: 'github',
    title: 'ollama/ollama',
    description: 'Exécuter des LLMs localement — support Llama 4, Phi-4, Gemma 3.',
    url: 'https://github.com/ollama/ollama',
    author: 'ollama',
    date: daysAgo(7, 10),
    hasTranscription: false,
    meta: { stars: 120000, language: 'Go' },
  },
  {
    id: 'gh-6',
    source: 'github',
    title: 'modelcontextprotocol/servers',
    description: 'Serveurs MCP de référence pour connecter des LLMs à des outils externes.',
    url: 'https://github.com/modelcontextprotocol/servers',
    author: 'modelcontextprotocol',
    date: daysAgo(12, 9),
    hasTranscription: false,
    meta: { stars: 45000, language: 'TypeScript' },
  },

  // Hugging Face
  {
    id: 'hf-1',
    source: 'huggingface',
    title: 'meta-llama/Llama-4-Maverick-17B',
    description: 'Modèle Llama 4 Maverick 17B — mixture of experts avec 128 experts.',
    url: 'https://huggingface.co/meta-llama/Llama-4-Maverick-17B',
    author: 'meta-llama',
    date: daysAgo(1, 15),
    hasTranscription: false,
    meta: { downloads: 2340000, task: 'Text Generation' },
  },
  {
    id: 'hf-2',
    source: 'huggingface',
    title: 'stabilityai/stable-diffusion-4',
    description: 'Stable Diffusion 4 — nouvelle architecture avec qualité photo-réaliste.',
    url: 'https://huggingface.co/stabilityai/stable-diffusion-4',
    author: 'stabilityai',
    date: daysAgo(3, 10),
    hasTranscription: false,
    meta: { downloads: 890000, task: 'Image Generation' },
  },
  {
    id: 'hf-3',
    source: 'huggingface',
    title: 'openai/whisper-large-v4',
    description: 'Whisper v4 — transcription audio multilingue avec précision améliorée.',
    url: 'https://huggingface.co/openai/whisper-large-v4',
    author: 'openai',
    date: daysAgo(6, 11),
    hasTranscription: false,
    meta: { downloads: 1560000, task: 'Speech Recognition' },
  },
  {
    id: 'hf-4',
    source: 'huggingface',
    title: 'mistralai/Codestral-2-22B',
    description: 'Modèle spécialisé code — 22B params, supporte 80+ langages.',
    url: 'https://huggingface.co/mistralai/Codestral-2-22B',
    author: 'mistralai',
    date: daysAgo(8, 16),
    hasTranscription: false,
    meta: { downloads: 670000, task: 'Code Generation' },
  },
  {
    id: 'hf-5',
    source: 'huggingface',
    title: 'google/gemma-3-27b',
    description: 'Gemma 3 27B — modèle open source de Google avec capacités multimodales.',
    url: 'https://huggingface.co/google/gemma-3-27b',
    author: 'google',
    date: daysAgo(10, 8),
    hasTranscription: false,
    meta: { downloads: 1120000, task: 'Text Generation' },
  },
];

export function getMockFeed(
  source?: Source | 'all',
  dateFrom?: string | null,
  dateTo?: string | null,
): FeedItem[] {
  let items = [...MOCK_ITEMS];

  if (source && source !== 'all') {
    items = items.filter((item) => item.source === source);
  }

  if (dateFrom) {
    const from = new Date(dateFrom);
    from.setHours(0, 0, 0, 0);
    items = items.filter((item) => new Date(item.date) >= from);
  }

  if (dateTo) {
    const to = new Date(dateTo);
    to.setHours(23, 59, 59, 999);
    items = items.filter((item) => new Date(item.date) <= to);
  }

  return items.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getMockStats(days = 14): SourceStats[] {
  const sources: Source[] = ['youtube', 'instagram', 'twitter', 'github', 'huggingface'];
  const now = new Date();

  return sources.map((source) => {
    const sourceItems = MOCK_ITEMS.filter((item) => item.source === source);
    const itemsByDay: Record<string, number> = {};

    for (let i = 0; i < days; i++) {
      const d = new Date(now);
      d.setDate(d.getDate() - i);
      const key = d.toISOString().split('T')[0];
      itemsByDay[key] = 0;
    }

    sourceItems.forEach((item) => {
      const key = new Date(item.date).toISOString().split('T')[0];
      if (key in itemsByDay) {
        itemsByDay[key]++;
      }
    });

    const totalItems = sourceItems.length;
    const avgPerDay = Math.round((totalItems / days) * 10) / 10;

    return { source, totalItems, avgPerDay, itemsByDay };
  });
}

export function getMockTranscription(id: string): string | null {
  const item = MOCK_ITEMS.find((i) => i.id === id);
  return item?.transcription ?? null;
}
