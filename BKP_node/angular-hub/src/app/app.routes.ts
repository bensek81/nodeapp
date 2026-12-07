import { Routes } from '@angular/router';
import { AdminPanelComponent } from './components/admin-panel/admin-panel.component';
import { PublicHubComponent } from './components/public-hub/public-hub.component';
import { adminGuard } from './guards/admin.guard';

export const routes: Routes = [
  { path: '', component: PublicHubComponent },
  { path: 'admin', component: AdminPanelComponent, canActivate: [adminGuard] },
  { path: '**', redirectTo: '' }
];
