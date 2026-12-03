import { NgModule } from '@angular/core';
import { OperationRoutingModule } from './operation-routing.module';
import {
  DxButtonModule,
  DxCheckBoxModule,
  DxDateBoxModule,
  DxDropDownBoxModule,
  DxDropDownButtonModule,
  DxFileUploaderModule,
  DxFormModule,
  DxLoadIndicatorModule,
  DxLoadPanelModule,
  DxLookupModule,
  DxNumberBoxModule,
  DxProgressBarModule,
  DxPopupModule,
  DxSelectBoxModule,
  DxRadioGroupModule,
  DxTabPanelModule,
  DxTabsModule,
  DxTagBoxModule,
  DxTextAreaModule,
  DxToastModule,
  DxToolbarModule,
  DxTextBoxModule,
  DxValidationGroupModule,
  DxValidatorModule,
} from 'devextreme-angular';
import { DxoSummaryModule } from 'devextreme-angular/ui/nested';
import { MastersPopupsModule } from '../masters/masters.module';
import { SharedModule } from 'src/app/shared/shared.module';
import { ClinicalDataImportFormComponent } from './pages/Billing-info/pop-up-pages/clinical-data-import-form/clinical-data-import-form.component';
import { ClinicalDataComponent } from './pages/Billing-info/clinical-data.component';
import { DownloadFromFacilityComponent } from './pages/download-from-facility/download-from-facility.component';
import { XmlUploadComponent } from './pages/xml-batch-upload/xml-upload.component';

@NgModule({
  declarations: [
    ClinicalDataComponent,
    ClinicalDataImportFormComponent,
    DownloadFromFacilityComponent,
  ],
  imports: [
    SharedModule,
    OperationRoutingModule,
    XmlUploadComponent,
    DxButtonModule,
    DxDateBoxModule,
    DxDropDownBoxModule,
    DxDropDownButtonModule,
    DxFormModule,
    DxLoadIndicatorModule,
    DxLoadPanelModule,
    DxLookupModule,
    DxNumberBoxModule,
    DxProgressBarModule,
    DxPopupModule,
    DxSelectBoxModule,
    DxToastModule,
    DxToolbarModule,
    DxTextBoxModule,
    DxValidatorModule,
    DxTextAreaModule,
    DxRadioGroupModule,
    DxFileUploaderModule,
    DxTagBoxModule,
    DxTabPanelModule,
    DxTabsModule,
    DxCheckBoxModule,
    DxValidationGroupModule,
    DxoSummaryModule,
    MastersPopupsModule,
  ]
})
export class OperationModule { }
