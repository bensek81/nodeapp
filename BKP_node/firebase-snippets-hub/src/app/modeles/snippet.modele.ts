/**
 * ============================================================================
 * FICHIER : src/app/modeles/snippet.modele.ts
 * ----------------------------------------------------------------------------
 * 1. Ce que fait ce fichier :
 *    Définit toutes les structures de données TypeScript utilisées dans
 *    l'application (Snippets, Catégories, Liens, Fichiers Storage) ainsi que la
 *    liste fixe des 15 catégories issues des anciennes bases MariaDB.
 *
 * 2. Comment il se connecte au reste de l'application :
 *    Partagé entre tous les services (`ServiceCacheSnippets`,
 *    `ServiceStockageSnippets`, `ServiceExport`) et tous les composants UI.
 * ============================================================================
 */

// Les 4 modes d'affichage hérités des anciennes vues EJS
export type ModeAffichage = 'titles' | 'titles_descriptions' | 'titles_links' | 'all';

// Représente un snippet de code tel qu'il est stocké dans la collection Firestore `snippets`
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

// Représente un snippet enrichi de son score de pertinence (`best_match`) lors d'une recherche
export interface SnippetAvecScore extends Snippet {
  score: number;
}

// Données saisies dans le formulaire de création ou modification d'un snippet
export interface SaisieSnippet {
  category: string;
  // Nom affiché optionnel fourni uniquement lors de la création d'une nouvelle catégorie
  categoryDisplayName?: string;
  title: string;
  description: string;
  link: string;
  keywords: string[];
}

// Représente un compte administrateur enregistré dans la collection Firestore `admins`
export interface AdminEnregistre {
  uid: string;
  email: string;
  createdAt: Date | null;
  createdBy: string;
}

// Résumé d'une catégorie (compteur lu en 1 requête sur la collection `categories`)
export interface ResumeCategorie {
  id: string;
  name: string;
  libelle: string;
  count: number;
  updatedAt: Date | null;
  indiceLangage: string;
}

// Représente un lien de référence stocké dans la collection Firestore `links`
export interface LienSauvegarde {
  id: string;
  title: string;
  url: string;
  description: string;
  category: string;
  createdAt: Date;
}

// Données saisies dans le formulaire d'ajout d'un lien
export interface SaisieLien {
  title: string;
  url: string;
  description: string;
  category: string;
}

// Représente un fichier envoyé dans Firebase Storage sous `/uploads/`
export interface FichierStockage {
  nom: string;
  cheminComplet: string;
  url: string;
}

// Liste officielle des 15 langages / catégories migrés avec leur coloration Highlight.js
export const CATEGORIES_HERITEES: ReadonlyArray<{
  id: string;
  libelle: string;
  indiceLangage: string;
}> = [
  { id: 'cpp', libelle: 'C++', indiceLangage: 'cpp' },
  { id: 'css', libelle: 'CSS', indiceLangage: 'css' },
  { id: 'html', libelle: 'HTML', indiceLangage: 'xml' },
  { id: 'java', libelle: 'Java', indiceLangage: 'java' },
  { id: 'javascript', libelle: 'JavaScript', indiceLangage: 'javascript' },
  { id: 'php', libelle: 'PHP', indiceLangage: 'php' },
  { id: 'python', libelle: 'Python', indiceLangage: 'python' },
  { id: 'shell', libelle: 'Shell / Bash', indiceLangage: 'bash' },
  { id: 'sql', libelle: 'SQL', indiceLangage: 'sql' },
  { id: 'node', libelle: 'Node.js', indiceLangage: 'javascript' },
  { id: 'express', libelle: 'Express', indiceLangage: 'javascript' },
  { id: 'react', libelle: 'React', indiceLangage: 'javascript' },
  { id: 'jquery', libelle: 'jQuery', indiceLangage: 'javascript' },
  { id: 'tryit', libelle: 'TryIt Lab', indiceLangage: 'xml' },
  { id: 'test', libelle: 'Test / Sandbox', indiceLangage: 'javascript' },
];

// Transforme un nom libre (ex. "Rust & Cargo" ou "TypeScript") en identifiant Firestore propre (ex. "rust-cargo", "typescript")
export function normaliserSlugCategorie(nomSaisi: string): string {
  // Étape 1 : Supprimer les accents, passer en minuscules et nettoyer les bords
  const sansAccent = nomSaisi
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();

  // Étape 2 : Remplacer tout caractère spécial par un tiret simple et limiter à 40 caractères
  return sansAccent
    .replace(/[^a-z0-9_-]+/g, '-')
    .replace(/^[-_]+|[-_]+$/g, '')
    .slice(0, 40);
}

// Associe un identifiant de catégorie à son langage de coloration syntaxique Highlight.js
export function devinerIndiceLangage(idCategorie: string): string {
  const slug = idCategorie.trim().toLowerCase();
  const categorieConnue = CATEGORIES_HERITEES.find((c) => c.id === slug);
  if (categorieConnue) {
    return categorieConnue.indiceLangage;
  }

  const correspondances: Record<string, string> = {
    ts: 'typescript',
    typescript: 'typescript',
    rust: 'rust',
    go: 'go',
    golang: 'go',
    docker: 'dockerfile',
    dockerfile: 'dockerfile',
    yaml: 'yaml',
    yml: 'yaml',
    json: 'json',
    bash: 'bash',
    csharp: 'csharp',
    cs: 'csharp',
    ruby: 'ruby',
    kotlin: 'kotlin',
    swift: 'swift',
  };

  return correspondances[slug] ?? 'plaintext';
}
