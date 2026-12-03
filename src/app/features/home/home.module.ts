import { NgModule } from '@angular/core';
import { HomeRoutingModule } from './home-routing.module';
import { SharedModule } from 'src/app/shared/shared.module';

import { AnalyticsDashboardComponent } from './pages/analytics-dashboard/analytics-dashboard.component';
import { HomeComponent } from './pages/home/home.component';

import {
  DxButtonModule,
  DxChartModule,
  DxDateBoxModule,
  DxDropDownBoxModule,
  DxLoadPanelModule,
  DxPieChartModule,
  DxSelectBoxModule,
  DxTagBoxModule,
  DxToolbarModule
} from 'devextreme-angular';

@NgModule({
  declarations: [
    AnalyticsDashboardComponent,
    HomeComponent,
  ],

  imports: [
    SharedModule,
    HomeRoutingModule,
    // DevExtreme modules
    DxButtonModule,
    DxChartModule,
    DxDateBoxModule,
    DxDropDownBoxModule,
    DxLoadPanelModule,
    DxPieChartModule,
    DxSelectBoxModule,
    DxTagBoxModule,
    DxToolbarModule
  ]
})
export class HomeModule {}
