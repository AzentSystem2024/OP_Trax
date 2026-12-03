import { NgModule } from '@angular/core';
import {
  DxButtonModule,
  DxCheckBoxModule,
  DxFormModule,
  DxLoadPanelModule,
  DxProgressBarModule,
  DxRadioGroupModule,
  DxSelectBoxModule,
  DxTemplateModule,
  DxTextAreaModule,
  DxTextBoxModule,
  DxTooltipModule,
  DxValidationGroupModule,
  DxValidatorModule,
} from 'devextreme-angular';
import { SharedModule } from 'src/app/shared/shared.module';
import { ImportMasterDataFormComponent } from './import-master-data-form/import-master-data-form.component';
import { SubDepartmentNewFormComponent } from './sub-department-new-form/sub-department-new-form.component';
import { ViewImportedMasterDataFormComponent } from './view-imported-master-data-form/view-imported-master-data-form.component';

@NgModule({
  declarations: [
    ImportMasterDataFormComponent,
    SubDepartmentNewFormComponent,
    ViewImportedMasterDataFormComponent,
  ],
  imports: [
    SharedModule,
    DxButtonModule,
    DxCheckBoxModule,
    DxFormModule,
    DxLoadPanelModule,
    DxProgressBarModule,
    DxRadioGroupModule,
    DxSelectBoxModule,
    DxTemplateModule,
    DxTextAreaModule,
    DxTextBoxModule,
    DxTooltipModule,
    DxValidationGroupModule,
    DxValidatorModule,
  ],
  exports: [
    ImportMasterDataFormComponent,
    SubDepartmentNewFormComponent,
    ViewImportedMasterDataFormComponent,
  ],
})
export class PopupsModule {}