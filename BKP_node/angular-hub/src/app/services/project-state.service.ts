import { computed, DestroyRef, inject, Injectable, PLATFORM_ID, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { NODE_APP_PROJECTS } from '../data/projects.data';
import { NodeAppProject, ProjectStatus, RouteItem } from '../models/hub.models';

const STORAGE_PROJECT_KEY = 'hub_selected_project';
const STORAGE_PORTS_KEY = 'hub_custom_ports';

@Injectable({ providedIn: 'root' })
export class ProjectStateService {
  private readonly sanitizer = inject(DomSanitizer);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);
  private readonly isBrowser = isPlatformBrowser(this.platformId);

  readonly projects: NodeAppProject[] = NODE_APP_PROJECTS;

  readonly selectedProjectId = signal<string>(this.loadInitialProjectId());
  readonly customPorts = signal<Record<string, number>>(this.loadCustomPorts());
  readonly selectedCategoryFilter = signal<'ALL' | 'A' | 'B' | 'C' | 'D' | 'E' | 'F'>('ALL');

  readonly selectedProject = computed<NodeAppProject>(() => {
    const id = this.selectedProjectId();
    return this.projects.find(p => p.id === id) ?? this.projects[0];
  });

  readonly activePort = computed<number>(() => {
    const proj = this.selectedProject();
    const map = this.customPorts();
    return map[proj.id] ?? proj.defaultPort;
  });

  readonly baseUrl = computed<string>(() => `http://localhost:${this.activePort()}`);

  readonly status = signal<ProjectStatus>('checking');
  readonly latencyMs = signal<number | null>(null);
  readonly lastCheckedAt = signal<Date | null>(null);

  readonly activePreviewPath = signal<string | null>(null);
  readonly activePreviewTitle = signal<string>('');
  readonly reloadCounter = signal<number>(0);

  readonly activePreviewUrl = computed<string | null>(() => {
    const p = this.activePreviewPath();
    if (!p) return null;
    const normalized = p.startsWith('/') ? p : `/${p}`;
    return `${this.baseUrl()}${normalized}`;
  });

  readonly safePreviewUrl = computed<SafeResourceUrl | null>(() => {
    const raw = this.activePreviewUrl();
    if (!raw) return null;
    const sep = raw.includes('?') ? '&' : '?';
    const urlWithTick = `${raw}${sep}_hubTick=${this.reloadCounter()}`;
    return this.sanitizer.bypassSecurityTrustResourceUrl(urlWithTick);
  });

  constructor() {
    if (this.isBrowser) {
      void this.checkProjectStatus();
      const intervalId = window.setInterval(() => {
        void this.checkProjectStatus();
      }, 5000);
      this.destroyRef.onDestroy(() => window.clearInterval(intervalId));
    }
  }

  selectProject(projectId: string): void {
    this.selectedProjectId.set(projectId);
    if (this.isBrowser) {
      localStorage.setItem(STORAGE_PROJECT_KEY, projectId);
    }
    void this.checkProjectStatus();
  }

  setCustomPort(port: number): void {
    const proj = this.selectedProject();
    if (!Number.isFinite(port) || port < 1 || port > 65535) return;
    const next = { ...this.customPorts(), [proj.id]: Math.trunc(port) };
    this.customPorts.set(next);
    if (this.isBrowser) {
      localStorage.setItem(STORAGE_PORTS_KEY, JSON.stringify(next));
    }
    void this.checkProjectStatus();
  }

  resetCustomPort(): void {
    const proj = this.selectedProject();
    const next = { ...this.customPorts() };
    delete next[proj.id];
    this.customPorts.set(next);
    if (this.isBrowser) {
      localStorage.setItem(STORAGE_PORTS_KEY, JSON.stringify(next));
    }
    void this.checkProjectStatus();
  }

  resolveRoutePath(item: RouteItem, params?: { editId?: number; linkId?: number; searchKey?: string }): string {
    const proj = this.selectedProject();
    switch (item.dynamicKind) {
      case 'search':
        return proj.searchPath;
      case 'read':
        return proj.readPath;
      case 'crud-edit':
        return `/crud/edit/${Math.max(1, params?.editId ?? 3)}`;
      case 'link-show':
        return `/links/show/${Math.max(1, params?.linkId ?? 3)}`;
      case 'links-api':
        return `/links/search?key=${encodeURIComponent((params?.searchKey ?? 'cout').trim() || 'cout')}`;
      default:
        return item.pathTemplate;
    }
  }

  buildFullUrl(path: string): string {
    const normalized = path.startsWith('/') ? path : `/${path}`;
    return `${this.baseUrl()}${normalized}`;
  }

  openInPreview(path: string, title: string): void {
    this.activePreviewPath.set(path);
    this.activePreviewTitle.set(title);
    this.reloadCounter.update(v => v + 1);
  }

  reloadPreview(): void {
    if (this.activePreviewPath()) {
      this.reloadCounter.update(v => v + 1);
    }
  }

  closePreview(): void {
    this.activePreviewPath.set(null);
    this.activePreviewTitle.set('');
  }

  openInNewTab(path: string): void {
    if (!this.isBrowser) return;
    window.open(this.buildFullUrl(path), '_blank', 'noopener,noreferrer');
  }

  async checkProjectStatus(): Promise<void> {
    if (!this.isBrowser) return;
    const url = `${this.baseUrl()}/`;
    const started = performance.now();
    this.status.set('checking');

    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 2000);

    try {
      await fetch(url, {
        method: 'GET',
        mode: 'no-cors',
        cache: 'no-store',
        signal: controller.signal
      });
      this.status.set('online');
      this.latencyMs.set(Math.round(performance.now() - started));
    } catch {
      this.status.set('offline');
      this.latencyMs.set(null);
    } finally {
      window.clearTimeout(timeout);
      this.lastCheckedAt.set(new Date());
    }
  }

  async testLinksSearchApi(key: string): Promise<{ ok: boolean; status?: number; ms: number; body: string; count?: number }> {
    const started = performance.now();
    const path = `/links/search?key=${encodeURIComponent(key.trim() || 'cout')}`;
    const url = this.buildFullUrl(path);
    try {
      const res = await fetch(url, { method: 'GET', cache: 'no-store' });
      const text = await res.text();
      const ms = Math.round(performance.now() - started);
      let formatted = text;
      let count: number | undefined;
      try {
        const parsed: unknown = JSON.parse(text);
        if (Array.isArray(parsed)) count = parsed.length;
        formatted = JSON.stringify(parsed, null, 2);
      } catch {
        // Keep raw body when response is not JSON
      }
      return { ok: res.ok, status: res.status, ms, body: formatted, count };
    } catch (err) {
      const ms = Math.round(performance.now() - started);
      const msg = err instanceof Error ? err.message : 'Serveur inaccessible';
      return {
        ok: false,
        ms,
        body: `Impossible de contacter ${url} (${msg}). Vérifiez que le serveur Express tourne sur le port ${this.activePort()}.`
      };
    }
  }

  private loadInitialProjectId(): string {
    if (!this.isBrowser) return 'nodeapp_cpp';
    const saved = localStorage.getItem(STORAGE_PROJECT_KEY);
    if (saved && NODE_APP_PROJECTS.some(p => p.id === saved)) return saved;
    return 'nodeapp_cpp';
  }

  private loadCustomPorts(): Record<string, number> {
    if (!this.isBrowser) return {};
    try {
      const raw = localStorage.getItem(STORAGE_PORTS_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw) as Record<string, unknown>;
      const valid: Record<string, number> = {};
      for (const [k, v] of Object.entries(parsed)) {
        if (typeof v === 'number' && Number.isFinite(v) && v > 0 && v <= 65535) {
          valid[k] = v;
        }
      }
      return valid;
    } catch {
      return {};
    }
  }
}
