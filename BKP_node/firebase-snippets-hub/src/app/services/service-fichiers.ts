/**
 * ============================================================================
 * FICHIER : src/app/services/service-fichiers.ts
 * ----------------------------------------------------------------------------
 * 1. Ce que fait ce fichier :
 *    Gère l'envoi, la liste et la suppression d'images et de fichiers dans
 *    Firebase Storage sous le dossier `/uploads/`.
 *
 * 2. Comment il se connecte au reste de l'application :
 *    Utilisé exclusivement par `PageFichiers` (`/uploads`), protégée par
 *    `gardeAdmin` et sécurisée par `storage.rules`.
 * ============================================================================
 */

import { Injectable, inject, signal } from '@angular/core';
import {
  Storage,
  deleteObject,
  getDownloadURL,
  listAll,
  ref,
  uploadBytesResumable,
} from '@angular/fire/storage';
import { FichierStockage } from '../modeles/snippet.modele';

@Injectable({ providedIn: 'root' })
export class ServiceStockageFichiers {
  private readonly stockageFirebase = inject(Storage);

  // Liste des fichiers trouvés dans `/uploads/`
  readonly listeFichiers = signal<FichierStockage[]>([]);

  // Vrai pendant le chargement de la liste
  readonly chargementEnCours = signal<boolean>(false);

  // Pourcentage d'avancement (0 à 100) ou null quand aucun envoi n'est en cours
  readonly progressionEnvoi = signal<number | null>(null);

  // Message d'erreur éventuel lors d'un appel Storage
  readonly messageErreur = signal<string | null>(null);

  // Récupère tous les fichiers présents dans le dossier `/uploads`
  async listerFichiers(): Promise<void> {
    this.chargementEnCours.set(true);
    this.messageErreur.set(null);

    try {
      // Étape 1 : Lister les références dans `/uploads`
      const dossierRef = ref(this.stockageFirebase, 'uploads');
      const resultat = await listAll(dossierRef);

      // Étape 2 : Obtenir l'URL publique de téléchargement pour chaque fichier
      const elements: FichierStockage[] = [];
      for (const itemRef of resultat.items) {
        const url = await getDownloadURL(itemRef);
        elements.push({
          nom: itemRef.name,
          cheminComplet: itemRef.fullPath,
          url,
        });
      }

      // Étape 3 : Trier du plus récent au plus ancien (préfixe timestamp)
      elements.sort((a, b) => b.nom.localeCompare(a.nom));
      this.listeFichiers.set(elements);
    } catch (erreur) {
      const msg = erreur instanceof Error ? erreur.message : String(erreur);
      this.messageErreur.set(`Impossible de lister les fichiers Storage : ${msg}`);
    } finally {
      this.chargementEnCours.set(false);
    }
  }

  // Envoie un fichier dans Firebase Storage avec suivi de progression en %
  envoyerFichier(fichier: File): Promise<FichierStockage> {
    this.messageErreur.set(null);
    this.progressionEnvoi.set(0);

    // Étape 1 : Nettoyer le nom du fichier pour éviter les caractères spéciaux
    const nomPropre = fichier.name.replace(/[^a-zA-Z0-9._-]/g, '_');
    const cheminStockage = `uploads/${Date.now()}_${nomPropre}`;
    const reference = ref(this.stockageFirebase, cheminStockage);

    return new Promise<FichierStockage>((resoudre, rejeter) => {
      const tache = uploadBytesResumable(reference, fichier);

      // Étape 2 : Suivre la progression, les erreurs et la fin de l'envoi
      tache.on(
        'state_changed',
        (instantane) => {
          let pourcentage = 0;
          if (instantane.totalBytes > 0) {
            pourcentage = Math.round(
              (instantane.bytesTransferred / instantane.totalBytes) * 100
            );
          }
          this.progressionEnvoi.set(pourcentage);
        },
        (erreur) => {
          this.progressionEnvoi.set(null);
          this.messageErreur.set(`Échec de l'envoi : ${erreur.message}`);
          rejeter(erreur);
        },
        async () => {
          try {
            const url = await getDownloadURL(tache.snapshot.ref);
            const nouveauFichier: FichierStockage = {
              nom: tache.snapshot.ref.name,
              cheminComplet: tache.snapshot.ref.fullPath,
              url,
            };
            this.listeFichiers.update((precedents) => [nouveauFichier, ...precedents]);
            this.progressionEnvoi.set(null);
            resoudre(nouveauFichier);
          } catch (erreur) {
            this.progressionEnvoi.set(null);
            rejeter(erreur);
          }
        }
      );
    });
  }

  // Supprime un fichier de Firebase Storage et le retire de la liste affichée
  async supprimerFichier(fichier: FichierStockage): Promise<void> {
    this.messageErreur.set(null);
    const reference = ref(this.stockageFirebase, fichier.cheminComplet);
    await deleteObject(reference);
    this.listeFichiers.update((precedents) =>
      precedents.filter((f) => f.cheminComplet !== fichier.cheminComplet)
    );
  }
}
