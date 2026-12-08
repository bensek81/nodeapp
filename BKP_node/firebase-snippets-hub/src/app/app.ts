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
import { SnippetStoreService } from './services/snippet-store.service';
import { AuthService } from './services/auth.service';
import { ThemeService } from './services/theme.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  readonly store = inject(SnippetStoreService);
  readonly auth = inject(AuthService);
  readonly themeService = inject(ThemeService);
  private readonly router = inject(Router);

  readonly sidebarOpen = signal<boolean>(false);

  ngOnInit(): void {
    void this.store.loadCategories();
  }

  @HostListener('document:keydown.escape')
  closeSidebarOnEscape(): void {
    if (this.sidebarOpen()) {
      this.sidebarOpen.set(false);
    }
  }

  selectCategory(categoryId: string): void {
    this.sidebarOpen.set(false);
    void this.router.navigate(['/c', categoryId]);
  }

  closeSidebar(): void {
    this.sidebarOpen.set(false);
  }

  async logout(): Promise<void> {
    this.sidebarOpen.set(false);
    await this.auth.logout();
    void this.router.navigateByUrl('/');
  }
}
