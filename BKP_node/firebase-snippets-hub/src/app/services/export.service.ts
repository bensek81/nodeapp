import { Injectable } from '@angular/core';
import { css_beautify, html_beautify, js_beautify } from 'js-beautify';
import { Snippet } from '../models/snippet.model';

export type ExportFormat = 'js' | 'txt';

@Injectable({ providedIn: 'root' })
export class ExportService {
  beautifyCode(code: string, category: string): string {
    if (!code) return '';
    try {
      if (category === 'css') {
        return css_beautify(code, { indent_size: 2 });
      }
      if (category === 'html' || category === 'tryit') {
        return html_beautify(code, { indent_size: 2 });
      }
      if (
        category === 'javascript' ||
        category === 'node' ||
        category === 'express' ||
        category === 'react' ||
        category === 'jquery' ||
        category === 'test'
      ) {
        return js_beautify(code, { indent_size: 2 });
      }
      return code;
    } catch {
      return code;
    }
  }

  formatSnippetFileContent(snippet: Snippet): string {
    const idLabel = snippet.legacyId ? String(snippet.legacyId) : snippet.id;
    const dateLabel = snippet.createdAt.toISOString();
    const beautified = this.beautifyCode(snippet.description, snippet.category);
    return [idLabel, dateLabel, snippet.title, beautified, snippet.link || 'N/A'].join(
      '\n\n'
    );
  }

  downloadSnippet(snippet: Snippet, format: ExportFormat = 'js'): void {
    const content = this.formatSnippetFileContent(snippet);
    const idLabel = snippet.legacyId ? String(snippet.legacyId) : snippet.id;
    const filename = `${snippet.category}_${idLabel}.${format}`;
    this.triggerBlobDownload(content, filename, 'text/plain;charset=utf-8');
  }

  downloadBulkSnippets(
    snippets: readonly Snippet[],
    category: string,
    format: ExportFormat = 'txt'
  ): void {
    if (snippets.length === 0) return;
    const separator = '\n' + '='.repeat(80) + '\n\n';
    const content = snippets
      .map((s) => this.formatSnippetFileContent(s))
      .join(separator);
    const timestamp = new Date().toISOString().slice(0, 10);
    const filename = `${category}_snippets_${snippets.length}_${timestamp}.${format}`;
    this.triggerBlobDownload(content, filename, 'text/plain;charset=utf-8');
  }

  private triggerBlobDownload(content: string, filename: string, mimeType: string): void {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = filename;
    anchor.style.display = 'none';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
}
