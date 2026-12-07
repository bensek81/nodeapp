import {
  ChangeDetectionStrategy,
  Component,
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

@Component({
  selector: 'app-code-block',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="code-shell">
      <div class="code-toolbar">
        <span class="lang-pill">{{ language() || 'auto' }}</span>
        <button
          type="button"
          class="copy-btn"
          (click)="copyCode()"
          [class.copied]="copied()"
        >
          {{ copied() ? '✓ Copied' : 'Copy Code' }}
        </button>
      </div>
      <pre class="code-pre" [class.compact]="compact()"><code class="hljs" [innerHTML]="highlightedHtml()"></code></pre>
    </div>
  `,
  styles: [
    `
      .code-shell {
        border: 1px solid var(--border-color);
        border-radius: 8px;
        overflow: hidden;
        background: var(--code-bg);
      }
      .code-toolbar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0.4rem 0.75rem;
        background: var(--surface-elevated);
        border-bottom: 1px solid var(--border-color);
        font-size: 0.75rem;
      }
      .lang-pill {
        font-family: var(--font-mono);
        text-transform: uppercase;
        letter-spacing: 0.04em;
        color: var(--text-muted);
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
        font-family: var(--font-mono);
        font-size: 0.84rem;
        line-height: 1.5;
        max-height: 460px;
      }
      .code-pre.compact {
        max-height: 240px;
      }
      code.hljs {
        background: transparent;
        padding: 0;
      }
    `,
  ],
})
export class CodeBlockComponent {
  private readonly sanitizer = inject(DomSanitizer);

  readonly code = input<string>('');
  readonly language = input<string>('javascript');
  readonly compact = input<boolean>(false);
  readonly copied = signal<boolean>(false);

  readonly highlightedHtml = computed<SafeHtml>(() => {
    ensureLanguagesRegistered();
    const raw = this.code() || '';
    const lang = this.language();
    let html = '';
    try {
      if (lang && hljs.getLanguage(lang)) {
        html = hljs.highlight(raw, { language: lang, ignoreIllegals: true }).value;
      } else {
        html = hljs.highlightAuto(raw).value;
      }
    } catch {
      html = raw
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
    }
    return this.sanitizer.sanitize(SecurityContext.HTML, html) ?? '';
  });

  async copyCode(): Promise<void> {
    const raw = this.code() || '';
    try {
      await navigator.clipboard.writeText(raw);
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 1800);
    } catch {
      // Fallback copy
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
