import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AdminLoginModalComponent } from './components/admin-login-modal/admin-login-modal.component';
import { PUBLIC_ROUTE_CATEGORIES } from './data/projects.data';
import { AdminAuthService } from './services/admin-auth.service';
import { ProjectStateService } from './services/project-state.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, RouterOutlet, RouterLink, RouterLinkActive, AdminLoginModalComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  readonly state = inject(ProjectStateService);
  readonly adminAuth = inject(AdminAuthService);
  readonly router = inject(Router);

  readonly categories = PUBLIC_ROUTE_CATEGORIES;
  readonly mobileSidebarOpen = signal(false);

  onProjectChange(projectId: string): void {
    this.state.selectProject(projectId);
  }

  onPortInputChange(value: string): void {
    const parsed = Number(value);
    if (Number.isFinite(parsed) && parsed >= 1 && parsed <= 65535) {
      this.state.setCustomPort(parsed);
    }
  }

  selectCategory(catId: 'ALL' | 'A' | 'B' | 'C' | 'D' | 'E' | 'F'): void {
    this.state.selectedCategoryFilter.set(catId);
    this.mobileSidebarOpen.set(false);
    if (this.router.url !== '/') {
      void this.router.navigateByUrl('/');
    }
  }

  openAdmin(): void {
    this.mobileSidebarOpen.set(false);
    if (this.adminAuth.isAdmin()) {
      void this.router.navigateByUrl('/admin');
    } else {
      this.adminAuth.openLoginModal('/admin');
    }
  }
}
