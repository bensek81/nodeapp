import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';
import { AdminAuthService } from './services/admin-auth.service';
import { ProjectStateService } from './services/project-state.service';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)]
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render hub title and project selector', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Express Hub');
    expect(compiled.querySelector('select.project-select')?.querySelectorAll('option').length).toBe(15);
  });

  it('should switch project port and search path dynamically', () => {
    const state = TestBed.inject(ProjectStateService);
    state.selectProject('nodeapp_sql');
    expect(state.activePort()).toBe(3001);
    expect(state.selectedProject().searchPath).toBe('/search/search');

    state.selectProject('nodeapp_test');
    expect(state.activePort()).toBe(3014);
    expect(state.selectedProject().searchPath).toBe('/search');
  });

  it('should manage admin login and logout state', () => {
    const adminAuth = TestBed.inject(AdminAuthService);
    adminAuth.logout();
    expect(adminAuth.isAdmin()).toBe(false);
    expect(adminAuth.login('admin', 'wrong')).toBe(false);
    expect(adminAuth.isAdmin()).toBe(false);
    expect(adminAuth.login('admin', 'admin123')).toBe(true);
    expect(adminAuth.isAdmin()).toBe(true);
    adminAuth.logout();
    expect(adminAuth.isAdmin()).toBe(false);
  });
});
