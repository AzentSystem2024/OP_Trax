import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AnalyticsDashboardComponent } from './pages/analytics-dashboard/analytics-dashboard.component';
import { HomeComponent } from './pages/home/home.component';
import { SideNavOuterToolbarComponent } from 'src/app/layouts';
import { AuthGuardService } from 'src/app/services';

const routes: Routes = [
  {
    path: 'dashboard',
    component: AnalyticsDashboardComponent,
  },
  {
    path: '',
    component: SideNavOuterToolbarComponent,
    children: [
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
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HomeRoutingModule {}
