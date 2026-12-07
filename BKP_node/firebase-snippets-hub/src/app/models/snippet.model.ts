export type DisplayMode = 'titles' | 'titles_descriptions' | 'titles_links' | 'all';

export interface Snippet {
  id: string;
  category: string;
  legacyId: number;
  title: string;
  description: string;
  link: string;
  keywords: string[];
  createdAt: Date;
}

export interface ScoredSnippet extends Snippet {
  score: number;
}

export interface SnippetInput {
  category: string;
  title: string;
  description: string;
  link: string;
  keywords: string[];
}

export interface CategorySummary {
  id: string;
  name: string;
  label: string;
  count: number;
  updatedAt: Date | null;
  languageHint: string;
}

export interface SavedLink {
  id: string;
  title: string;
  url: string;
  description: string;
  category: string;
  createdAt: Date;
}

export interface SavedLinkInput {
  title: string;
  url: string;
  description: string;
  category: string;
}

export interface StorageFileItem {
  name: string;
  fullPath: string;
  url: string;
}

export const LEGACY_CATEGORIES: ReadonlyArray<{
  id: string;
  label: string;
  languageHint: string;
}> = [
  { id: 'cpp', label: 'C++', languageHint: 'cpp' },
  { id: 'css', label: 'CSS', languageHint: 'css' },
  { id: 'html', label: 'HTML', languageHint: 'xml' },
  { id: 'java', label: 'Java', languageHint: 'java' },
  { id: 'javascript', label: 'JavaScript', languageHint: 'javascript' },
  { id: 'php', label: 'PHP', languageHint: 'php' },
  { id: 'python', label: 'Python', languageHint: 'python' },
  { id: 'shell', label: 'Shell / Bash', languageHint: 'bash' },
  { id: 'sql', label: 'SQL', languageHint: 'sql' },
  { id: 'node', label: 'Node.js', languageHint: 'javascript' },
  { id: 'express', label: 'Express', languageHint: 'javascript' },
  { id: 'react', label: 'React', languageHint: 'javascript' },
  { id: 'jquery', label: 'jQuery', languageHint: 'javascript' },
  { id: 'tryit', label: 'TryIt Lab', languageHint: 'xml' },
  { id: 'test', label: 'Test / Sandbox', languageHint: 'javascript' },
];
