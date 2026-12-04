import { NgModule } from '@angular/core';
import { ReportsRoutingModule } from './reports-routing.module';
import {
  DxAccordionModule,
  DxButtonModule,
  DxCheckBoxModule,
  DxDateBoxModule,
  DxDropDownBoxModule,
  DxDropDownButtonModule,
  DxFormModule,
  DxListModule,
  DxLoadPanelModule,
  DxLookupModule,
  DxPopupModule,
  DxResizableModule,
  DxSelectBoxModule,
  DxSliderModule,
  DxSortableModule,
  DxTabPanelModule,
  DxTagBoxModule,
  DxTemplateModule,
  DxTextBoxModule,
  DxToolbarModule,
  DxTreeViewModule,
  DxValidationSummaryModule,
  DxValidatorModule,
} from 'devextreme-angular';
import { DxoSummaryModule } from 'devextreme-angular/ui/nested';
import { MastersPopupsModule } from '../masters/masters.module';
import { SharedModule } from 'src/app/shared/shared.module';
import { GroupingDetailsReportComponent } from './pages/grouping-details-report/grouping-details-report.component';


@NgModule({
  declarations: [GroupingDetailsReportComponent],
  imports: [
    SharedModule,
    ReportsRoutingModule,
    DxAccordionModule,
    DxButtonModule,
    DxCheckBoxModule,
    DxDateBoxModule,
    DxDropDownBoxModule,
    DxDropDownButtonModule,
    DxFormModule,
    DxListModule,
    DxLoadPanelModule,
    DxLookupModule,
    DxPopupModule,
    DxResizableModule,
    DxSelectBoxModule,
    DxSliderModule,
    DxSortableModule,
    DxTabPanelModule,
    DxTagBoxModule,
    DxTemplateModule,
    DxTextBoxModule,
    DxToolbarModule,
    DxTreeViewModule,
    DxValidationSummaryModule,
    DxValidatorModule,
    DxoSummaryModule,
    MastersPopupsModule,
  ]
})
export class ReportsModule { }
