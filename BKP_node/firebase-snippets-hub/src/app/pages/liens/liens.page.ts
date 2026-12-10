/**
 * ============================================================================
 * FICHIER : src/app/pages/liens/liens.page.ts
 * ----------------------------------------------------------------------------
 * 1. Ce que fait ce fichier :
 *    Affiche l'annuaire des liens de référence (`/links`) migrés depuis
 *    MariaDB, avec filtrage instantané et ajout/suppression pour l'Admin.
 *
 * 2. Comment il se connecte au reste de l'application :
 *    Utilise `ServiceStockageSnippets` pour lire/écrire dans `links`,
 *    `ServiceAuth` pour afficher les actions Admin, et
 *    `ComposantDialogueConfirmation` avant suppression.
 * ============================================================================
 */

import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  computed,
  inject,
  signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  CATEGORIES_HERITEES,
  LienSauvegarde,
} from '../../modeles/snippet.modele';
import { ServiceStockageSnippets } from '../../services/service-stockage-snippets';
import { ServiceAuth } from '../../services/service-auth';
import { ComposantDialogueConfirmation } from '../../composants/dialogue-confirmation/dialogue-confirmation.composant';

@Component({
  selector: 'app-liens',
  standalone: true,
  imports: [CommonModule, FormsModule, ComposantDialogueConfirmation],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="links-page">
      <header class="card page-header">
        <div>
          <h1>Annuaire des liens</h1>
          <p class="muted">
            Ressources et URLs de référence ({{ liensFiltres().length }} affichés)
          </p>
        </div>
        <button
          type="button"
          class="btn btn-secondary"
          (click)="serviceStockage.chargerLiens(true)"
          [disabled]="serviceStockage.chargementLiens()"
        >
          ↻ Actualiser
        </button>
      </header>

      @if (messageNotification()) {
        <div class="toast-banner" role="status">{{ messageNotification() }}</div>
      }

      @if (serviceAuth.estConnecteAdmin()) {
        <form class="card add-form" (ngSubmit)="ajouterLien()" novalidate>
          <h3>Ajouter un lien de référence</h3>
          <div class="form-row">
            <input
              type="text"
              [(ngModel)]="nouveauTitre"
              name="title"
              placeholder="Titre"
              [disabled]="enregistrementEnCours()"
              required
            />
            <input
              type="text"
              [(ngModel)]="nouvelleUrl"
              name="url"
              placeholder="https://exemple.com"
              [disabled]="enregistrementEnCours()"
              required
            />
            <select
              [(ngModel)]="nouvelleCategorie"
              name="category"
              [disabled]="enregistrementEnCours()"
            >
              <option value="general">Général</option>
              @for (cat of listeCategories; track cat.id) {
                <option [value]="cat.id">{{ cat.libelle }}</option>
              }
            </select>
          </div>
          <div class="form-row">
            <input
              type="text"
              [(ngModel)]="nouvelleDescription"
              name="description"
              [disabled]="enregistrementEnCours()"
              placeholder="Notes ou description (optionnel)"
            />
            <button
              type="submit"
              class="btn btn-primary"
              [disabled]="enregistrementEnCours()"
            >
              @if (enregistrementEnCours()) {
                Enregistrement...
              } @else {
                + Ajouter le lien
              }
            </button>
          </div>
          @if (erreurFormulaire()) {
            <p class="error-text" role="alert">{{ erreurFormulaire() }}</p>
          }
        </form>
      }

      <div class="card filter-bar">
        <input
          type="text"
          [ngModel]="texteFiltre()"
          (ngModelChange)="texteFiltre.set($event)"
          placeholder="Filtrer les liens par titre, URL ou catégorie..."
        />
      </div>

      @if (serviceStockage.chargementLiens()) {
        <div class="card empty-box">Chargement des liens...</div>
      } @else if (liensFiltres().length === 0) {
        <div class="card empty-box">Aucun lien trouvé.</div>
      } @else {
        <div class="links-grid">
          @for (lien of liensFiltres(); track lien.id) {
            <article class="card link-card">
              <div class="link-card-top">
                <span class="cat-badge">{{ lien.category }}</span>
                @if (serviceAuth.estConnecteAdmin()) {
                  <button
                    type="button"
                    class="mini-btn danger"
                    (click)="demanderSuppressionLien(lien)"
                  >
                    Supprimer
                  </button>
                }
              </div>
              <h3>{{ lien.title }}</h3>
              <a [href]="lien.url" target="_blank" rel="noopener noreferrer">
                {{ lien.url }}
              </a>
              @if (lien.description) {
                <p class="desc">{{ lien.description }}</p>
              }
            </article>
          }
        </div>
      }
    </section>

    @if (lienASupprimer(); as cible) {
      <app-dialogue-confirmation
        titre="Supprimer le lien"
        [message]="'Voulez-vous vraiment supprimer le lien ' + cible.title + ' ?'"
        texteConfirmer="Supprimer le lien"
        [enCours]="suppressionEnCours()"
        (confirme)="confirmerSuppressionLien()"
        (annule)="lienASupprimer.set(null)"
      />
    }
  `,
  styles: [
    `
      .links-page {
        display: flex;
        flex-direction: column;
        gap: 1rem;
      }
      .page-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 1.15rem 1.25rem;
      }
      .page-header h1 {
        margin: 0;
        font-size: 1.35rem;
      }
      .muted {
        margin: 0.25rem 0 0;
        color: var(--text-muted);
        font-size: 0.85rem;
      }
      .add-form {
        padding: 1rem 1.25rem;
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
      }
      .add-form h3 {
        margin: 0;
        font-size: 1rem;
      }
      .form-row {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
        gap: 0.6rem;
      }
      input,
      select {
        background: var(--input-bg);
        color: var(--text-primary);
        border: 1px solid var(--border-color);
        border-radius: 8px;
        padding: 0.55rem 0.75rem;
        font: inherit;
      }
      .filter-bar {
        padding: 0.75rem 1rem;
      }
      .filter-bar input {
        width: 100%;
      }
      .links-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
        gap: 0.85rem;
      }
      .link-card {
        padding: 1rem;
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
      }
      .link-card-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .cat-badge {
        font-family: var(--font-mono);
        font-size: 0.72rem;
        text-transform: uppercase;
        padding: 0.15rem 0.45rem;
        border-radius: 5px;
        background: var(--accent-soft);
        color: var(--accent);
      }
      .link-card h3 {
        margin: 0;
        font-size: 1rem;
      }
      .link-card a {
        color: var(--accent);
        font-size: 0.84rem;
        word-break: break-all;
      }
      .desc {
        margin: 0;
        font-size: 0.84rem;
        color: var(--text-muted);
      }
      .mini-btn {
        border: 1px solid var(--border-color);
        background: var(--surface-elevated);
        color: var(--text-primary);
        padding: 0.22rem 0.5rem;
        border-radius: 6px;
        font-size: 0.75rem;
        cursor: pointer;
      }
      .mini-btn.danger:hover {
        border-color: var(--danger);
        color: var(--danger);
      }
      .empty-box {
        padding: 2rem;
        text-align: center;
        color: var(--text-muted);
      }
      .error-text {
        color: var(--danger);
        margin: 0;
        font-size: 0.85rem;
      }
      .toast-banner {
        padding: 0.7rem 1rem;
        border-radius: 8px;
        background: var(--success-soft);
        border: 1px solid var(--success);
        color: var(--success);
        font-size: 0.88rem;
      }
    `,
  ],
})
export class PageLiens implements OnInit {
  readonly serviceStockage = inject(ServiceStockageSnippets);
  readonly serviceAuth = inject(ServiceAuth);

  readonly listeCategories = CATEGORIES_HERITEES;
  readonly texteFiltre = signal<string>('');
  readonly enregistrementEnCours = signal<boolean>(false);
  readonly erreurFormulaire = signal<string | null>(null);
  readonly messageNotification = signal<string | null>(null);
  readonly lienASupprimer = signal<LienSauvegarde | null>(null);
  readonly suppressionEnCours = signal<boolean>(false);

  nouveauTitre = '';
  nouvelleUrl = '';
  nouvelleCategorie = 'general';
  nouvelleDescription = '';

  // Filtre la liste des liens en mémoire selon le texte saisi
  readonly liensFiltres = computed(() => {
    const recherche = this.texteFiltre().trim().toLowerCase();
    const liste = this.serviceStockage.listeLiens();
    if (!recherche) {
      return liste;
    }
    return liste.filter(
      (element) =>
        element.title.toLowerCase().includes(recherche) ||
        element.url.toLowerCase().includes(recherche) ||
        element.category.toLowerCase().includes(recherche) ||
        element.description.toLowerCase().includes(recherche)
    );
  });

  ngOnInit(): void {
    void this.serviceStockage.chargerLiens();
  }

  async ajouterLien(): Promise<void> {
    this.erreurFormulaire.set(null);
    const titre = this.nouveauTitre.trim();
    const url = this.nouvelleUrl.trim();
    if (!titre || !url) {
      this.erreurFormulaire.set('Le titre et l’URL sont obligatoires.');
      return;
    }

    this.enregistrementEnCours.set(true);
    try {
      await this.serviceStockage.creerLien({
        title: titre,
        url,
        category: this.nouvelleCategorie,
        description: this.nouvelleDescription,
      });
      this.nouveauTitre = '';
      this.nouvelleUrl = '';
      this.nouvelleDescription = '';
      this.afficherNotification(`Lien "${titre}" ajouté.`);
    } catch (erreur) {
      this.erreurFormulaire.set(
        erreur instanceof Error ? erreur.message : String(erreur)
      );
    } finally {
      this.enregistrementEnCours.set(false);
    }
  }

  demanderSuppressionLien(lien: LienSauvegarde): void {
    this.lienASupprimer.set(lien);
  }

  async confirmerSuppressionLien(): Promise<void> {
    const cible = this.lienASupprimer();
    if (!cible) {
      return;
    }
    this.suppressionEnCours.set(true);
    try {
      await this.serviceStockage.supprimerLien(cible.id);
      this.lienASupprimer.set(null);
      this.afficherNotification(`Lien "${cible.title}" supprimé.`);
    } catch (erreur) {
      this.erreurFormulaire.set(
        erreur instanceof Error ? erreur.message : String(erreur)
      );
    } finally {
      this.suppressionEnCours.set(false);
    }
  }

  private afficherNotification(texte: string): void {
    this.messageNotification.set(texte);
    setTimeout(() => {
      if (this.messageNotification() === texte) {
        this.messageNotification.set(null);
      }
    }, 3000);
  }
}
