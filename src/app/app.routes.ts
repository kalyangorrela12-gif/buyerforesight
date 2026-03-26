import { Routes } from '@angular/router';
import { DashboardComponent } from '../pages/dashboard/dashboard.component';
import { UserDetailComponent } from '../pages/user-detail/user-detail.component';


export const routes: Routes = [
  { path: '', component: DashboardComponent },
  { path: 'user/:id', component: UserDetailComponent }
];