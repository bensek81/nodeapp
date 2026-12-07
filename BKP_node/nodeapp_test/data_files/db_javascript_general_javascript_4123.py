==============================
 redirect angular  
==============================
import { RoleComponent } from './role/role.component'; import { AppComponent } from './app.component'; import { NgModule }             from '@angular/core'; import { RouterModule, Routes } from '@angular/router';  const routes: Routes = [   { path: '', redirectTo: '/AppComponent', pathMatch: 'full' },   { path: 'role', component: RoleComponent },  ];  @NgModule({   imports: [ RouterModule.forRoot(routes) ],   exports: [ RouterModule ] }) export class AppRoutingModule {   constructor(private router: Router) }  functionOnWhichRedirectShouldHappen(){   router.navigate(['/role']); }
// Navigate and send Params this.router.navigate(['/users/edit/', user.id]);
Angular Path Router Redirect
  
==============================
4123 at  Tue Oct 12 2021 13:33:08 GMT+0100 (GMT+01:00)
==============================
