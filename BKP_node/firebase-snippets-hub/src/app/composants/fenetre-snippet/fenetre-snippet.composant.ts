/**
 * ============================================================================
 * FICHIER : src/app/composants/fenetre-snippet/fenetre-snippet.composant.ts
 * ----------------------------------------------------------------------------
 * 1. Ce que fait ce fichier :
 *    Fenêtre modale multifonction permettant selon `modeFenetre` :
 *    - `'voir'` : consulter un snippet complet, le copier ou le télécharger.
 *    - `'creer'` : créer un nouveau snippet (Admin uniquement).
 *    - `'modifier'` : éditer un snippet existant (Admin uniquement).
 *
 * 2. Comment il se connecte au reste de l'application :
 *    Ouverte depuis `PageAccueilHub` ; elle s'appuie sur `ComposantBlocCode`
 *    et `ServiceExport` pour l'affichage et le téléchargement `.js`/`.txt`.
 * ============================================================================
 */

import {
  ChangeDetectionStrategy,
  Component,
  HostListener,
  computed,
  effect,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  CATEGORIES_HERITEES,
  ResumeCategorie,
  SaisieSnippet,
  Snippet,
  normaliserSlugCategorie,
} from '../../modeles/snippet.modele';
import { ComposantBlocCode } from '../bloc-code/bloc-code.composant';
import { FormatExport, ServiceExport } from '../../services/service-export';

export type ModeFenetreSnippet = 'voir' | 'creer' | 'modifier';

// Valeur sentinelle sélectionnée dans la liste déroulante pour créer une nouvelle catégorie
export const VALEUR_NOUVELLE_CATEGORIE = '__NOUVELLE_CATEGORIE__';

@Component({
  selector: 'app-fenetre-snippet',
  standalone: true,
  imports: [CommonModule, FormsModule, ComposantBlocCode],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="modal-backdrop" (click)="surClicArrierePlan($event)">
      <div
        class="modal-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="snippet-modal-title"
      >
        <header class="modal-header">
          <div class="header-title-block">
            <span class="badge">{{ badgeEntete() }}</span>
            <h2 id="snippet-modal-title">{{ titreEntete() }}</h2>
          </div>
          <button
            type="button"
            class="icon-btn"
            (click)="tenterFermeture()"
            [disabled]="enregistrementEnCours()"
            aria-label="Fermer la fenêtre"
          >
            ✕
          </button>
        </header>

        @if (modeFenetre() === 'voir' && snippet(); as element) {
          <div class="modal-body">
            <div class="meta-row">
              <span><strong>ID :</strong> {{ element.legacyId || element.id }}</span>
              <span><strong>Catégorie :</strong> {{ element.category }}</span>
              <span><strong>Date :</strong> {{ element.createdAt | date: 'medium' }}</span>
            </div>

            @if (element.link) {
              <div class="link-row">
                <strong>Lien source :</strong>
                <a [href]="element.link" target="_blank" rel="noopener noreferrer">
                  {{ element.link }}
                </a>
              </div>
            }

            @if (element.keywords.length > 0) {
              <div class="tags-row">
                @for (motCle of element.keywords; track motCle) {
                  <span class="tag">{{ motCle }}</span>
                }
              </div>
            }

            <app-bloc-code
              [code]="element.description"
              [langage]="indiceLangage()"
              [immediat]="true"
            />
          </div>

          <footer class="modal-footer">
            <div class="footer-left">
              <button type="button" class="btn btn-secondary" (click)="telecharger('js')">
                Télécharger .js
              </button>
              <button type="button" class="btn btn-secondary" (click)="telecharger('txt')">
                Télécharger .txt
              </button>
            </div>
            <div class="footer-right">
              @if (estAdmin()) {
                <button
                  type="button"
                  class="btn btn-primary"
                  (click)="passerEnEdition.emit(element)"
                >
                  Modifier
                </button>
              }
              <button type="button" class="btn btn-ghost" (click)="tenterFermeture()">
                Fermer
              </button>
            </div>
          </footer>
        } @else {
          <form class="modal-body form-grid" (ngSubmit)="validerFormulaire()">
            <div class="category-field-group">
              <div class="category-label-row">
                <label for="snippet-category-select">Catégorie</label>
                <button
                  type="button"
                  class="mini-btn"
                  (click)="basculerModeNouvelleCategorie()"
                  [disabled]="enregistrementEnCours()"
                  data-testid="toggle-new-category-btn"
                >
                  @if (modeCreationCategorie()) {
                    Choisir une catégorie existante
                  } @else {
                    + Nouvelle catégorie
                  }
                </button>
              </div>

              @if (!modeCreationCategorie()) {
                <select
                  id="snippet-category-select"
                  [(ngModel)]="champCategorie"
                  (ngModelChange)="surChangementSelectCategorie($event)"
                  name="category"
                  required
                  [disabled]="enregistrementEnCours()"
                  data-testid="snippet-category-select"
                >
                  @for (cat of optionsCategories(); track cat.id) {
                    <option [value]="cat.id">{{ cat.libelle }} ({{ cat.id }})</option>
                  }
                  <option [value]="valeurNouvelleCategorie">
                    + Créer une nouvelle catégorie...
                  </option>
                </select>
              } @else {
                <input
                  id="snippet-new-category-input"
                  type="text"
                  [(ngModel)]="champNouvelleCategorie"
                  name="newCategory"
                  maxlength="40"
                  required
                  [disabled]="enregistrementEnCours()"
                  placeholder="ex. Rust, Docker, TypeScript..."
                  data-testid="new-category-input"
                />
                <small class="slug-preview">
                  Identifiant Firestore :
                  <code>{{ slugApercu() || 'a-definir' }}</code>
                </small>
              }
            </div>

            <label>
              <span>Titre</span>
              <input
                type="text"
                [(ngModel)]="champTitre"
                name="title"
                required
                [disabled]="enregistrementEnCours()"
                placeholder="ex. Lire un fichier ligne par ligne en Node.js"
              />
            </label>

            <label>
              <span>Lien de référence (optionnel)</span>
              <input
                type="text"
                [(ngModel)]="champLien"
                name="link"
                [disabled]="enregistrementEnCours()"
                placeholder="https://..."
              />
            </label>

            <label>
              <span>Mots-clés (séparés par des virgules ou espaces)</span>
              <input
                type="text"
                [(ngModel)]="champMotsCles"
                name="keywords"
                [disabled]="enregistrementEnCours()"
                placeholder="stream, readline, async"
              />
            </label>

            <label>
              <span>Code / Description</span>
              <textarea
                [(ngModel)]="champDescription"
                name="description"
                rows="11"
                required
                [disabled]="enregistrementEnCours()"
                placeholder="Collez votre code ou vos notes ici..."
              ></textarea>
            </label>

            @if (erreurFormulaire()) {
              <p class="form-error" role="alert">{{ erreurFormulaire() }}</p>
            }

            <footer class="modal-footer">
              <span></span>
              <div class="footer-right">
                <button
                  type="button"
                  class="btn btn-ghost"
                  (click)="tenterFermeture()"
                  [disabled]="enregistrementEnCours()"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  class="btn btn-primary"
                  [disabled]="enregistrementEnCours()"
                >
                  @if (enregistrementEnCours()) {
                    Enregistrement...
                  } @else if (modeFenetre() === 'creer') {
                    Créer le snippet
                  } @else {
                    Enregistrer
                  }
                </button>
              </div>
            </footer>
          </form>
        }
      </div>
    </div>
  `,
  styles: [
    `
      .modal-backdrop {
        position: fixed;
        inset: 0;
        background: rgba(5, 8, 16, 0.72);
        backdrop-filter: blur(4px);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 1rem;
        z-index: 1000;
      }
      .modal-panel {
        width: min(860px, 100%);
        max-height: 90vh;
        display: flex;
        flex-direction: column;
        background: var(--surface);
        border: 1px solid var(--border-color);
        border-radius: 12px;
        box-shadow: 0 24px 64px rgba(0, 0, 0, 0.45);
        overflow: hidden;
      }
      .modal-header {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 1rem;
        padding: 1rem 1.25rem;
        border-bottom: 1px solid var(--border-color);
      }
      .header-title-block {
        min-width: 0;
      }
      .modal-header h2 {
        margin: 0.35rem 0 0;
        font-size: 1.1rem;
        word-break: break-word;
      }
      .badge {
        display: inline-block;
        font-size: 0.7rem;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        padding: 0.15rem 0.5rem;
        border-radius: 999px;
        background: var(--accent-soft);
        color: var(--accent);
      }
      .icon-btn {
        border: 1px solid var(--border-color);
        background: transparent;
        color: var(--text-muted);
        border-radius: 6px;
        width: 32px;
        height: 32px;
        flex-shrink: 0;
        cursor: pointer;
      }
      .icon-btn:hover:not(:disabled) {
        color: var(--text-primary);
        border-color: var(--text-muted);
      }
      .modal-body {
        padding: 1.25rem;
        overflow-y: auto;
        display: flex;
        flex-direction: column;
        gap: 0.9rem;
      }
      .meta-row {
        display: flex;
        flex-wrap: wrap;
        gap: 1rem;
        font-size: 0.85rem;
        color: var(--text-muted);
      }
      .link-row {
        font-size: 0.85rem;
        word-break: break-all;
      }
      .link-row a {
        color: var(--accent);
        margin-left: 0.4rem;
      }
      .tags-row {
        display: flex;
        flex-wrap: wrap;
        gap: 0.4rem;
      }
      .tag {
        font-size: 0.75rem;
        padding: 0.15rem 0.5rem;
        border-radius: 999px;
        background: var(--surface-elevated);
        border: 1px solid var(--border-color);
        color: var(--text-muted);
      }
      .form-grid label {
        display: flex;
        flex-direction: column;
        gap: 0.35rem;
        font-size: 0.85rem;
        font-weight: 500;
      }
      .form-grid input,
      .form-grid select,
      .form-grid textarea {
        background: var(--input-bg);
        color: var(--text-primary);
        border: 1px solid var(--border-color);
        border-radius: 8px;
        padding: 0.55rem 0.75rem;
        font: inherit;
      }
      .form-grid textarea {
        font-family: var(--font-mono);
        font-size: 0.84rem;
      }
      .form-error {
        color: var(--danger);
        font-size: 0.85rem;
        margin: 0;
      }
      .category-field-group {
        display: flex;
        flex-direction: column;
        gap: 0.35rem;
      }
      .category-label-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.5rem;
      }
      .category-label-row label {
        font-size: 0.85rem;
        font-weight: 500;
      }
      .category-field-group input,
      .category-field-group select {
        background: var(--input-bg);
        color: var(--text-primary);
        border: 1px solid var(--border-color);
        border-radius: 8px;
        padding: 0.55rem 0.75rem;
        font: inherit;
      }
      .slug-preview {
        color: var(--text-muted);
        font-size: 0.78rem;
      }
      .slug-preview code {
        font-family: var(--font-mono);
        color: var(--accent);
      }
      .modal-footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.75rem;
        padding: 0.9rem 1.25rem;
        border-top: 1px solid var(--border-color);
        background: var(--surface-elevated);
      }
      .footer-left,
      .footer-right {
        display: flex;
        gap: 0.5rem;
        flex-wrap: wrap;
      }
    `,
  ],
})
export class ComposantFenetreSnippet {
  private readonly serviceExport = inject(ServiceExport);

  readonly modeFenetre = input<ModeFenetreSnippet>('voir');
  readonly snippet = input<Snippet | null>(null);
  readonly categorieParDefaut = input<string>('cpp');
  readonly indiceLangage = input<string>('cpp');
  readonly estAdmin = input<boolean>(false);
  readonly enregistrementEnCours = input<boolean>(false);
  readonly categoriesDisponibles = input<ResumeCategorie[]>([]);

  readonly fermee = output<void>();
  readonly passerEnEdition = output<Snippet>();
  readonly enregistre = output<SaisieSnippet>();

  readonly valeurNouvelleCategorie = VALEUR_NOUVELLE_CATEGORIE;
  readonly erreurFormulaire = signal<string | null>(null);
  readonly modeCreationCategorie = signal<boolean>(false);

  // Liste fusionnée affichée dans le <select> (catégories Firestore ou liste héritée par défaut)
  readonly optionsCategories = computed(() => {
    const dynamiques = this.categoriesDisponibles();
    if (dynamiques.length > 0) {
      return dynamiques.map((c) => ({ id: c.id, libelle: c.libelle || c.name }));
    }
    return CATEGORIES_HERITEES.map((c) => ({ id: c.id, libelle: c.libelle }));
  });

  champCategorie = 'cpp';
  champNouvelleCategorie = '';
  champTitre = '';
  champLien = '';
  champMotsCles = '';
  champDescription = '';

  readonly badgeEntete = computed(() => {
    const mode = this.modeFenetre();
    if (mode === 'creer') {
      return 'Nouveau snippet';
    }
    if (mode === 'modifier') {
      return 'Modifier le snippet';
    }
    return this.snippet()?.category ?? 'Snippet';
  });

  readonly titreEntete = computed(() => {
    const mode = this.modeFenetre();
    if (mode === 'creer') {
      return 'Créer un snippet de code';
    }
    if (mode === 'modifier') {
      return `Modification : ${this.snippet()?.title ?? ''}`;
    }
    return this.snippet()?.title || 'Snippet sans titre';
  });

  constructor() {
    // Pré-remplir ou réinitialiser les champs dès que le mode ou le snippet change
    effect(() => {
      const mode = this.modeFenetre();
      const element = this.snippet();
      this.erreurFormulaire.set(null);

      if (mode === 'modifier' && element) {
        this.modeCreationCategorie.set(false);
        this.champNouvelleCategorie = '';
        this.champCategorie = element.category;
        this.champTitre = element.title;
        this.champLien = element.link;
        this.champMotsCles = element.keywords.join(', ');
        this.champDescription = element.description;
      } else if (mode === 'creer') {
        this.modeCreationCategorie.set(false);
        this.champNouvelleCategorie = '';
        this.champCategorie = this.categorieParDefaut();
        this.champTitre = '';
        this.champLien = '';
        this.champMotsCles = '';
        this.champDescription = '';
      }
    });
  }

  // Détecte si l'administrateur a choisi "+ Créer une nouvelle catégorie..." dans le menu
  surChangementSelectCategorie(valeur: string): void {
    if (valeur === VALEUR_NOUVELLE_CATEGORIE) {
      this.modeCreationCategorie.set(true);
      this.champNouvelleCategorie = '';
      this.erreurFormulaire.set(null);
    }
  }

  // Permet de basculer facilement entre la liste existante et la création d'une nouvelle catégorie
  basculerModeNouvelleCategorie(): void {
    const activer = !this.modeCreationCategorie();
    this.modeCreationCategorie.set(activer);
    this.erreurFormulaire.set(null);
    if (!activer && this.champCategorie === VALEUR_NOUVELLE_CATEGORIE) {
      this.champCategorie = this.categorieParDefaut();
    }
  }

  // Calcule en direct le slug Firestore normalisé pendant la saisie
  slugApercu(): string {
    return normaliserSlugCategorie(this.champNouvelleCategorie);
  }

  @HostListener('document:keydown.escape', ['$event'])
  surToucheEchap(evenement: Event): void {
    if (this.enregistrementEnCours()) {
      return;
    }
    evenement.preventDefault();
    this.fermee.emit();
  }

  surClicArrierePlan(evenement: MouseEvent): void {
    if (this.enregistrementEnCours()) {
      return;
    }
    if (evenement.target === evenement.currentTarget) {
      this.fermee.emit();
    }
  }

  tenterFermeture(): void {
    if (!this.enregistrementEnCours()) {
      this.fermee.emit();
    }
  }

  telecharger(format: FormatExport): void {
    const element = this.snippet();
    if (element) {
      this.serviceExport.telechargerFichierCode(element, format);
    }
  }

  // Vérifie les champs obligatoires puis envoie l'objet au composant parent
  validerFormulaire(): void {
    // Étape 1 : Déterminer la catégorie finale (existante ou nouvellement créée)
    let categorieFinale = this.champCategorie;
    let nomAfficheNouvelleCategorie: string | undefined;

    if (this.modeCreationCategorie()) {
      const nomSaisi = this.champNouvelleCategorie.trim();
      const slug = normaliserSlugCategorie(nomSaisi);
      if (!nomSaisi || !slug) {
        this.erreurFormulaire.set(
          'Veuillez saisir un nom de catégorie valide (lettres ou chiffres).'
        );
        return;
      }
      categorieFinale = slug;
      nomAfficheNouvelleCategorie = nomSaisi.slice(0, 40);
    }

    // Étape 2 : Vérifier le titre et le code/description
    if (!this.champTitre.trim()) {
      this.erreurFormulaire.set('Le titre est obligatoire.');
      return;
    }
    if (!this.champDescription.trim()) {
      this.erreurFormulaire.set('Le code ou la description est obligatoire.');
      return;
    }

    // Étape 3 : Nettoyer et dédoublonner la liste de mots-clés
    const motsUniques = Array.from(
      new Set(
        this.champMotsCles
          .split(/[\s,;]+/)
          .map((m) => m.trim().toLowerCase())
          .filter((m) => m.length > 0)
      )
    );

    // Étape 4 : Émettre l'objet prêt pour Firestore (sans champ optionnel si catégorie existante)
    const saisie: SaisieSnippet = {
      category: categorieFinale,
      title: this.champTitre.trim(),
      description: this.champDescription,
      link: this.champLien.trim(),
      keywords: motsUniques,
    };
    if (nomAfficheNouvelleCategorie) {
      saisie.categoryDisplayName = nomAfficheNouvelleCategorie;
    }

    this.enregistre.emit(saisie);
  }
}
