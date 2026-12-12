/**
 * ============================================================================
 * FICHIER : src/app/app.ts
 * ----------------------------------------------------------------------------
 * 1. Ce que fait ce fichier :
 *    Composant racine de l'application (`<app-root>`). Il gère la barre de
 *    navigation supérieure, le tiroir latéral mobile (fermeture par touche
 *    `Échap` ou clic extérieur), le bouton Sombre/Clair et la navigation entre
 *    les 15 catégories.
 *
 * 2. Comment il se connecte au reste de l'application :
 *    Charge les compteurs de catégories via `ServiceStockageSnippets`, vérifie
 *    l'état Admin via `ServiceAuth`, bascule le thème via `ServiceTheme`, et
 *    affiche la page active dans `<router-outlet />`.
 * ============================================================================
 */

import {
  ChangeDetectionStrategy,
  Component,
  HostListener,
  OnInit,
  inject,
  signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { ServiceStockageSnippets } from './services/service-stockage-snippets';
import { ServiceAuth } from './services/service-auth';
import { ServiceTheme } from './services/service-theme';
import { ComposantFenetreAdmin } from './composants/fenetre-admin/fenetre-admin.composant';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    ComposantFenetreAdmin,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  readonly serviceStockage = inject(ServiceStockageSnippets);
  readonly serviceAuth = inject(ServiceAuth);
  readonly serviceTheme = inject(ServiceTheme);
  private readonly routeur = inject(Router);

  // Indique si le menu latéral est ouvert sur écran mobile
  readonly menuLateralOuvert = signal<boolean>(false);

  // Indique si la fenêtre modale « Gestion du compte Admin » est ouverte
  readonly fenetreAdminOuverte = signal<boolean>(false);

  ngOnInit(): void {
    // Étape 1 : Charger les compteurs des 15 catégories au démarrage
    void this.serviceStockage.chargerCategories();
  }

  // Ferme le tiroir mobile quand l'utilisateur appuie sur Échap
  @HostListener('document:keydown.escape')
  fermerMenuSurEchap(): void {
    if (this.menuLateralOuvert()) {
      this.menuLateralOuvert.set(false);
    }
  }

  // Navigue vers une catégorie et referme le tiroir mobile
  ouvrirCategorie(idCategorie: string): void {
    this.menuLateralOuvert.set(false);
    void this.routeur.navigate(['/c', idCategorie]);
  }

  fermerMenuLateral(): void {
    this.menuLateralOuvert.set(false);
  }

  basculerMenuLateral(): void {
    this.menuLateralOuvert.update((ouvert) => !ouvert);
  }

  ouvrirFenetreAdmin(): void {
    this.menuLateralOuvert.set(false);
    this.fenetreAdminOuverte.set(true);
  }

  fermerFenetreAdmin(): void {
    this.fenetreAdminOuverte.set(false);
  }

  async seDeconnecter(): Promise<void> {
    this.fenetreAdminOuverte.set(false);
    this.menuLateralOuvert.set(false);
    await this.serviceAuth.seDeconnecter();
    void this.routeur.navigateByUrl('/');
  }
}
