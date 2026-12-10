/**
 * ============================================================================
 * FICHIER : src/app/composants/bloc-code/bloc-code.composant.ts
 * ----------------------------------------------------------------------------
 * 1. Ce que fait ce fichier :
 *    Affiche un extrait de code avec coloration syntaxique (`highlight.js`),
 *    bouton "Copier le code", et troncature automatique au-delà de 30 lignes
 *    (avec bouton "Afficher tout le code") pour garder la page très rapide.
 *
 * 2. Comment il se connecte au reste de l'application :
 *    Utilisé dans `PageAccueilHub` (mode `compact = true`) et dans
 *    `ComposantFenetreSnippet` (mode `immediat = true` sans troncature).
 * ============================================================================
 */

import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  SecurityContext,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import hljs from 'highlight.js/lib/core';
import bash from 'highlight.js/lib/languages/bash';
import cpp from 'highlight.js/lib/languages/cpp';
import css from 'highlight.js/lib/languages/css';
import java from 'highlight.js/lib/languages/java';
import javascript from 'highlight.js/lib/languages/javascript';
import json from 'highlight.js/lib/languages/json';
import php from 'highlight.js/lib/languages/php';
import python from 'highlight.js/lib/languages/python';
import sql from 'highlight.js/lib/languages/sql';
import xml from 'highlight.js/lib/languages/xml';

let langagesEnregistres = false;

// Enregistre uniquement les 10 langages utilisés pour alléger le bundle JS
function enregistrerLangagesSiBesoin(): void {
  if (langagesEnregistres) {
    return;
  }
  hljs.registerLanguage('bash', bash);
  hljs.registerLanguage('cpp', cpp);
  hljs.registerLanguage('css', css);
  hljs.registerLanguage('java', java);
  hljs.registerLanguage('javascript', javascript);
  hljs.registerLanguage('json', json);
  hljs.registerLanguage('php', php);
  hljs.registerLanguage('python', python);
  hljs.registerLanguage('sql', sql);
  hljs.registerLanguage('xml', xml);
  langagesEnregistres = true;
}

// Échappe les chevrons HTML en secours si la coloration échoue
function echapperHtml(texteBrut: string): string {
  return texteBrut
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export const LIMITE_LIGNES_REDUIT = 30;
const LIMITE_CARACTERES_REDUIT = 3000;
const LIMITE_CARACTERES_COLORATION = 25000;

@Component({
  selector: 'app-bloc-code',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="code-shell">
      <div class="code-toolbar">
        <div class="toolbar-left">
          <span class="lang-pill">{{ langage() || 'auto' }}</span>
          @if (estRepliable()) {
            <span class="lines-pill">{{ nombreTotalLignes() }} lignes</span>
          }
        </div>
        <div class="toolbar-actions">
          @if (estRepliable()) {
            <button
              type="button"
              class="copy-btn"
              (click)="basculerDepliage()"
              data-testid="toggle-full-code"
            >
              @if (estDeplie()) {
                Réduire
              } @else {
                Afficher tout le code ({{ nombreTotalLignes() }} lignes)
              }
            </button>
          }
          <button
            type="button"
            class="copy-btn"
            (click)="copierCode()"
            [class.copied]="estCopie()"
          >
            @if (estCopie()) {
              ✓ Copié
            } @else {
              Copier le code
            }
          </button>
        </div>
      </div>

      @if (htmlColore(); as html) {
        <pre class="code-pre" [class.compact]="modeCompact() && !estDeplie()"><code class="hljs" [innerHTML]="html"></code></pre>
      } @else {
        <pre class="code-pre" [class.compact]="modeCompact() && !estDeplie()"><code class="hljs">{{ texteAffiche() }}</code></pre>
      }

      @if (estRepliable() && !estDeplie()) {
        <div class="collapse-footer">
          <button
            type="button"
            class="show-more-btn"
            (click)="basculerDepliage()"
          >
            Afficher tout le code ({{ nombreTotalLignes() - lignesApercu() }} lignes en plus)
          </button>
        </div>
      }
    </div>
  `,
  styles: [
    `
      :host {
        display: block;
        min-width: 0;
        max-width: 100%;
      }
      .code-shell {
        border: 1px solid var(--border-color);
        border-radius: 8px;
        overflow: hidden;
        background: var(--code-bg);
        min-width: 0;
        max-width: 100%;
      }
      .code-toolbar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.5rem;
        flex-wrap: wrap;
        padding: 0.4rem 0.75rem;
        background: var(--surface-elevated);
        border-bottom: 1px solid var(--border-color);
        font-size: 0.75rem;
      }
      .toolbar-left,
      .toolbar-actions {
        display: flex;
        align-items: center;
        gap: 0.45rem;
      }
      .lang-pill {
        font-family: var(--font-mono);
        text-transform: uppercase;
        letter-spacing: 0.04em;
        color: var(--text-muted);
      }
      .lines-pill {
        font-family: var(--font-mono);
        font-size: 0.7rem;
        color: var(--text-muted);
        opacity: 0.85;
      }
      .copy-btn {
        border: 1px solid var(--border-color);
        background: var(--surface);
        color: var(--text-primary);
        padding: 0.2rem 0.6rem;
        border-radius: 5px;
        font-size: 0.75rem;
        cursor: pointer;
        transition: all 0.15s ease;
      }
      .copy-btn:hover {
        border-color: var(--accent);
        color: var(--accent);
      }
      .copy-btn.copied {
        background: var(--success-soft);
        border-color: var(--success);
        color: var(--success);
      }
      .code-pre {
        margin: 0;
        padding: 0.85rem 1rem;
        overflow-x: auto;
        max-width: 100%;
        font-family: var(--font-mono);
        font-size: 0.84rem;
        line-height: 1.5;
        max-height: 520px;
        white-space: pre;
      }
      .code-pre.compact {
        max-height: 360px;
      }
      code.hljs {
        background: transparent;
        padding: 0;
      }
      .collapse-footer {
        display: flex;
        justify-content: center;
        padding: 0.4rem 0.75rem;
        background: var(--surface-elevated);
        border-top: 1px solid var(--border-color);
      }
      .show-more-btn {
        border: none;
        background: transparent;
        color: var(--accent);
        font-size: 0.78rem;
        font-weight: 600;
        cursor: pointer;
        padding: 0.15rem 0.5rem;
      }
      .show-more-btn:hover {
        text-decoration: underline;
      }
    `,
  ],
})
export class ComposantBlocCode implements AfterViewInit, OnDestroy {
  private readonly assainisseur = inject(DomSanitizer);
  private readonly elementHote = inject(ElementRef<HTMLElement>);
  private observateurVisibilite: IntersectionObserver | null = null;

  // Entrées reçues depuis le composant parent
  readonly code = input<string>('');
  readonly langage = input<string>('javascript');
  readonly modeCompact = input<boolean>(false);
  readonly immediat = input<boolean>(false);

  // Signaux locaux d'état du bloc
  readonly estCopie = signal<boolean>(false);
  readonly estDeplie = signal<boolean>(false);
  readonly estVisible = signal<boolean>(
    typeof IntersectionObserver === 'undefined'
  );

  // Découpe le code en lignes pour savoir s'il dépasse 30 lignes
  readonly listeLignes = computed<string[]>(() => (this.code() || '').split('\n'));
  readonly nombreTotalLignes = computed<number>(() => this.listeLignes().length);

  // Indique si ce bloc doit proposer le bouton "Afficher tout le code"
  readonly estRepliable = computed<boolean>(() => {
    if (!this.modeCompact()) {
      return false;
    }
    const texte = this.code() || '';
    return (
      this.nombreTotalLignes() > LIMITE_LIGNES_REDUIT ||
      texte.length > LIMITE_CARACTERES_REDUIT
    );
  });

  readonly lignesApercu = computed<number>(() =>
    Math.min(LIMITE_LIGNES_REDUIT, this.nombreTotalLignes())
  );

  // Coupe le texte AVANT la coloration syntaxique pour éviter de ralentir Firefox
  readonly texteAffiche = computed<string>(() => {
    const brut = this.code() || '';
    if (!this.estRepliable() || this.estDeplie()) {
      return brut;
    }
    const extrait = this.listeLignes().slice(0, LIMITE_LIGNES_REDUIT).join('\n');
    if (extrait.length > LIMITE_CARACTERES_REDUIT) {
      return extrait.slice(0, LIMITE_CARACTERES_REDUIT) + '\n...';
    }
    return extrait;
  });

  // Calcule le HTML coloré uniquement quand le bloc est visible à l'écran
  readonly htmlColore = computed<SafeHtml | null>(() => {
    if (!this.estVisible() && !this.immediat()) {
      return null;
    }
    const cible = this.texteAffiche();
    if (!cible || cible.length > LIMITE_CARACTERES_COLORATION) {
      return null;
    }

    enregistrerLangagesSiBesoin();
    const nomLangage = this.langage();
    let htmlGenere = '';

    try {
      if (nomLangage && hljs.getLanguage(nomLangage)) {
        htmlGenere = hljs.highlight(cible, {
          language: nomLangage,
          ignoreIllegals: true,
        }).value;
      } else {
        htmlGenere = hljs.highlightAuto(cible).value;
      }
    } catch {
      htmlGenere = echapperHtml(cible);
    }

    return this.assainisseur.sanitize(SecurityContext.HTML, htmlGenere) ?? '';
  });

  // Met en place l'IntersectionObserver pour ne colorer que les blocs visibles
  ngAfterViewInit(): void {
    if (
      this.immediat() ||
      this.estVisible() ||
      typeof IntersectionObserver === 'undefined'
    ) {
      this.estVisible.set(true);
      return;
    }

    this.observateurVisibilite = new IntersectionObserver(
      (entrees) => {
        if (entrees.some((e) => e.isIntersecting)) {
          this.estVisible.set(true);
          this.observateurVisibilite?.disconnect();
          this.observateurVisibilite = null;
        }
      },
      { rootMargin: '250px 0px' }
    );
    this.observateurVisibilite.observe(this.elementHote.nativeElement);
  }

  ngOnDestroy(): void {
    this.observateurVisibilite?.disconnect();
    this.observateurVisibilite = null;
  }

  basculerDepliage(): void {
    this.estDeplie.update((v) => !v);
  }

  // Copie le code complet dans le presse-papier avec confirmation visuelle
  async copierCode(): Promise<void> {
    const brut = this.code() || '';
    try {
      await navigator.clipboard.writeText(brut);
    } catch {
      const zoneTexte = document.createElement('textarea');
      zoneTexte.value = brut;
      zoneTexte.style.position = 'fixed';
      zoneTexte.style.opacity = '0';
      document.body.appendChild(zoneTexte);
      zoneTexte.select();
      document.execCommand('copy');
      document.body.removeChild(zoneTexte);
    }

    this.estCopie.set(true);
    setTimeout(() => this.estCopie.set(false), 1800);
  }
}
