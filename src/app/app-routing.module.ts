import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LandingComponent } from './landing/landing.component';
import { TicketComponent } from './ticket/ticket.component';
import { AdminComponent } from './admin/admin.component';
import { AdminpageComponent } from './adminpage/adminpage.component';

const routes: Routes = [
  { path: '', component: LandingComponent },      // Landing page (default)
  { path: 'ticket', component: TicketComponent }, // User ticket form
  { path: 'admin', component: AdminComponent },   // Admin login
  { path: 'adminpage', component: AdminpageComponent }, // Admin dashboard
  { path: '**', redirectTo: '' }                 // Wildcard for 404
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
