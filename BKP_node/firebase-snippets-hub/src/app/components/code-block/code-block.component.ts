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

let registered = false;
function ensureLanguagesRegistered(): void {
  if (registered) return;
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
  registered = true;
}

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export const COLLAPSE_LINE_LIMIT = 30;
const MAX_COLLAPSED_CHARS = 3000;
const MAX_HIGHLIGHT_CHARS = 25000;

@Component({
  selector: 'app-code-block',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="code-shell">
      <div class="code-toolbar">
        <div class="toolbar-left">
          <span class="lang-pill">{{ language() || 'auto' }}</span>
          @if (isTruncatable()) {
            <span class="lines-pill">{{ totalLines() }} lines</span>
          }
        </div>
        <div class="toolbar-actions">
          @if (isTruncatable()) {
            <button
              type="button"
              class="copy-btn"
              (click)="toggleExpanded()"
              data-testid="toggle-full-code"
            >
              {{ expanded() ? 'Collapse' : 'Show full code (' + totalLines() + ' lines)' }}
            </button>
          }
          <button
            type="button"
            class="copy-btn"
            (click)="copyCode()"
            [class.copied]="copied()"
          >
            {{ copied() ? '✓ Copied' : 'Copy Code' }}
          </button>
        </div>
      </div>

      @if (highlightedHtml(); as html) {
        <pre class="code-pre" [class.compact]="compact() && !expanded()"><code class="hljs" [innerHTML]="html"></code></pre>
      } @else {
        <pre class="code-pre" [class.compact]="compact() && !expanded()"><code class="hljs">{{ displayCode() }}</code></pre>
      }

      @if (isTruncatable() && !expanded()) {
        <div class="collapse-footer">
          <button
            type="button"
            class="show-more-btn"
            (click)="toggleExpanded()"
          >
            Show full code ({{ totalLines() - previewLinesCount() }} more lines)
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
export class CodeBlockComponent implements AfterViewInit, OnDestroy {
  private readonly sanitizer = inject(DomSanitizer);
  private readonly hostRef = inject(ElementRef<HTMLElement>);
  private observer: IntersectionObserver | null = null;

  readonly code = input<string>('');
  readonly language = input<string>('javascript');
  readonly compact = input<boolean>(false);
  readonly eager = input<boolean>(false);

  readonly copied = signal<boolean>(false);
  readonly expanded = signal<boolean>(false);
  readonly visible = signal<boolean>(
    typeof IntersectionObserver === 'undefined'
  );

  readonly lines = computed<string[]>(() => (this.code() || '').split('\n'));
  readonly totalLines = computed<number>(() => this.lines().length);

  readonly isTruncatable = computed<boolean>(() => {
    if (!this.compact()) return false;
    const raw = this.code() || '';
    return this.totalLines() > COLLAPSE_LINE_LIMIT || raw.length > MAX_COLLAPSED_CHARS;
  });

  readonly previewLinesCount = computed<number>(() =>
    Math.min(COLLAPSE_LINE_LIMIT, this.totalLines())
  );

  /**
   * Truncate to first 30 lines (and 3,000 chars) BEFORE highlighting/DOM layout
   * so huge HTML/PHP snippets never stall Firefox's main thread.
   */
  readonly displayCode = computed<string>(() => {
    const raw = this.code() || '';
    if (!this.isTruncatable() || this.expanded()) {
      return raw;
    }
    const slicedLines = this.lines().slice(0, COLLAPSE_LINE_LIMIT).join('\n');
    return slicedLines.length > MAX_COLLAPSED_CHARS
      ? slicedLines.slice(0, MAX_COLLAPSED_CHARS) + '\n...'
      : slicedLines;
  });

  readonly highlightedHtml = computed<SafeHtml | null>(() => {
    if (!this.visible() && !this.eager()) {
      return null;
    }
    const target = this.displayCode();
    if (!target || target.length > MAX_HIGHLIGHT_CHARS) {
      return null;
    }
    ensureLanguagesRegistered();
    const lang = this.language();
    let html = '';
    try {
      if (lang && hljs.getLanguage(lang)) {
        html = hljs.highlight(target, { language: lang, ignoreIllegals: true }).value;
      } else {
        html = hljs.highlightAuto(target).value;
      }
    } catch {
      html = escapeHtml(target);
    }
    return this.sanitizer.sanitize(SecurityContext.HTML, html) ?? '';
  });

  ngAfterViewInit(): void {
    if (this.eager() || this.visible() || typeof IntersectionObserver === 'undefined') {
      this.visible.set(true);
      return;
    }
    this.observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          this.visible.set(true);
          this.observer?.disconnect();
          this.observer = null;
        }
      },
      { rootMargin: '250px 0px' }
    );
    this.observer.observe(this.hostRef.nativeElement);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    this.observer = null;
  }

  toggleExpanded(): void {
    this.expanded.update((v) => !v);
  }

  async copyCode(): Promise<void> {
    const raw = this.code() || '';
    try {
      await navigator.clipboard.writeText(raw);
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 1800);
    } catch {
      const area = document.createElement('textarea');
      area.value = raw;
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      document.body.removeChild(area);
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 1800);
    }
  }
}
