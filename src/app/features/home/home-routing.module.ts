import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AnalyticsDashboardComponent } from './pages/analytics-dashboard/analytics-dashboard.component';
import { HomeComponent } from './pages/home/home.component';
import { AuthGuardService } from 'src/app/shared';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'Home',
    pathMatch: 'full',
  },
  {
    path: 'dashboard',
    component: AnalyticsDashboardComponent,
  },
  {
    path: 'home',
    children: [
      {
        path: 'dashboard',
        component: AnalyticsDashboardComponent,
        canActivate: [AuthGuardService],
      },
    ],
  },
  {
    path: 'analytics-dashboard',
    component: AnalyticsDashboardComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'Home',
    component: HomeComponent,
    canActivate: [AuthGuardService],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HomeRoutingModule {}
