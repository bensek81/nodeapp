import { ChangeDetectionStrategy, Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StorageService } from '../../services/storage.service';
import { StorageFileItem } from '../../models/snippet.model';

@Component({
  selector: 'app-uploads',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="uploads-page">
      <header class="card page-header">
        <div>
          <h1>Admin Storage Uploads</h1>
          <p class="muted">Upload images and files to Firebase Storage (<code>/uploads/</code>)</p>
        </div>
        <button
          type="button"
          class="btn btn-secondary"
          (click)="storage.listUploads()"
          [disabled]="storage.loading()"
        >
          ↻ Refresh
        </button>
      </header>

      <div class="card upload-box">
        <label class="file-drop">
          <input type="file" (change)="onFileSelected($event)" />
          <span>Choose an image or file to upload (max 10 MB)</span>
        </label>

        @if (storage.uploadProgress() !== null) {
          <div class="progress-wrap">
            <div class="progress-bar" [style.width.%]="storage.uploadProgress()"></div>
          </div>
          <span class="muted">Uploading: {{ storage.uploadProgress() }}%</span>
        }

        @if (storage.error()) {
          <p class="error-text">{{ storage.error() }}</p>
        }
      </div>

      @if (storage.loading()) {
        <div class="card empty-box">Loading uploaded files...</div>
      } @else if (storage.files().length === 0) {
        <div class="card empty-box">No files uploaded to <code>/uploads/</code> yet.</div>
      } @else {
        <div class="files-grid">
          @for (file of storage.files(); track file.fullPath) {
            <article class="card file-card">
              @if (isImage(file.name)) {
                <img [src]="file.url" [alt]="file.name" class="thumb" loading="lazy" />
              } @else {
                <div class="file-icon">FILE</div>
              }
              <div class="file-info">
                <strong class="file-name">{{ file.name }}</strong>
                <div class="file-actions">
                  <button type="button" class="mini-btn" (click)="copyUrl(file)">
                    {{ copiedPath() === file.fullPath ? '✓ Copied' : 'Copy URL' }}
                  </button>
                  <a
                    [href]="file.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="mini-btn"
                  >
                    Open
                  </a>
                  <button
                    type="button"
                    class="mini-btn danger"
                    (click)="deleteFile(file)"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </article>
          }
        </div>
      }
    </section>
  `,
  styles: [
    `
      .uploads-page {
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
      .upload-box {
        padding: 1.25rem;
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
      }
      .file-drop {
        border: 2px dashed var(--border-color);
        border-radius: 10px;
        padding: 1.5rem;
        text-align: center;
        cursor: pointer;
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
        align-items: center;
      }
      .file-drop:hover {
        border-color: var(--accent);
      }
      .progress-wrap {
        width: 100%;
        height: 8px;
        background: var(--surface-elevated);
        border-radius: 999px;
        overflow: hidden;
      }
      .progress-bar {
        height: 100%;
        background: var(--accent);
        transition: width 0.2s ease;
      }
      .files-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
        gap: 0.9rem;
      }
      .file-card {
        overflow: hidden;
        display: flex;
        flex-direction: column;
      }
      .thumb {
        width: 100%;
        height: 150px;
        object-fit: cover;
        background: var(--surface-elevated);
      }
      .file-icon {
        height: 150px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: var(--surface-elevated);
        font-family: var(--font-mono);
        font-weight: 700;
        color: var(--text-muted);
      }
      .file-info {
        padding: 0.85rem;
        display: flex;
        flex-direction: column;
        gap: 0.6rem;
      }
      .file-name {
        font-size: 0.84rem;
        word-break: break-all;
      }
      .file-actions {
        display: flex;
        gap: 0.35rem;
        flex-wrap: wrap;
      }
      .mini-btn {
        border: 1px solid var(--border-color);
        background: var(--surface-elevated);
        color: var(--text-primary);
        padding: 0.25rem 0.5rem;
        border-radius: 6px;
        font-size: 0.75rem;
        cursor: pointer;
        text-decoration: none;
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
    `,
  ],
})
export class UploadsComponent implements OnInit {
  readonly storage = inject(StorageService);
  readonly copiedPath = signal<string | null>(null);

  ngOnInit(): void {
    void this.storage.listUploads();
  }

  async onFileSelected(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    try {
      await this.storage.uploadFile(file);
    } finally {
      input.value = '';
    }
  }

  isImage(name: string): boolean {
    return /\.(png|jpe?g|gif|webp|svg)$/i.test(name);
  }

  async copyUrl(item: StorageFileItem): Promise<void> {
    await navigator.clipboard.writeText(item.url);
    this.copiedPath.set(item.fullPath);
    setTimeout(() => this.copiedPath.set(null), 1800);
  }

  async deleteFile(item: StorageFileItem): Promise<void> {
    if (!window.confirm(`Delete "${item.name}" from Storage?`)) return;
    await this.storage.deleteFile(item);
  }
}
