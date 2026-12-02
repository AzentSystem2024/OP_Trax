import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OperationRoutingModule } from './operation-routing.module';
import {
  DxButtonModule,
  DxDataGridModule,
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
} from 'devextreme-angular';
import { DxoSummaryModule } from 'devextreme-angular/ui/nested';
import { FormPopupModule } from 'src/app/components';
import { AdocDetailPopupModule } from '../masters/pages/adoc-class/pop-up-pages/adoc-detail-popup/adoc-detail-popup.component';
import { ClinicalDataImportFormModule } from './pages/Billing-info/pop-up-pages/clinical-data-import-form/clinical-data-import-form.component';
import { CptMasterEditFormModule } from '../masters/pages/cpt-master/pop-up-pages/cpt-master-edit-form/cpt-master-edit-form.component';
import { ClinicalDataComponent } from './pages/Billing-info/clinical-data.component';
import { DownloadFromFacilityComponent } from './pages/download-from-facility/download-from-facility.component';
import { XmlUploadComponent } from './pages/xml-batch-upload/xml-upload.component';

@NgModule({
  declarations: [ClinicalDataComponent, DownloadFromFacilityComponent],
  imports: [
    CommonModule,
    OperationRoutingModule,
    XmlUploadComponent,
    DxButtonModule,
    DxDataGridModule,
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
    DxoSummaryModule,
    FormPopupModule,
    AdocDetailPopupModule,
    ClinicalDataImportFormModule,
    CptMasterEditFormModule,
  ]
})
export class OperationModule { }
