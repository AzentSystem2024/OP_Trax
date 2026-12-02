import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuardService } from 'src/app/services';
import { SideNavOuterToolbarComponent } from 'src/app/layouts';
import { GroupingDetailsReportComponent } from './pages/grouping-details-report/grouping-details-report.component';

const routes: Routes = [
  {
    path: '',
    component: SideNavOuterToolbarComponent,
    children: [
      {
        path: 'grouping-details-report',
        component: GroupingDetailsReportComponent,
        canActivate: [AuthGuardService],
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ReportsRoutingModule { }
