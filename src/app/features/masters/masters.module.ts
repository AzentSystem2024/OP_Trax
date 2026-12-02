import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MastersRoutingModule } from './masters-routing.module';
import {
  DxBoxModule,
  DxButtonModule,
  DxCheckBoxModule,
  DxDataGridModule,
  DxDropDownBoxModule,
  DxDropDownButtonModule,
  DxFileUploaderModule,
  DxFormModule,
  DxListModule,
  DxLoadIndicatorModule,
  DxLookupModule,
  DxPopupModule,
  DxProgressBarModule,
  DxSelectBoxModule,
  DxTextAreaModule,
  DxTextBoxModule,
  DxValidationSummaryModule,
  DxValidationGroupModule,
  DxValidatorModule,
  DxLoadPanelModule,
  DxDateBoxModule,
  DxNumberBoxModule,
  DxTagBoxModule,
  DxTooltipModule,
  DxRadioGroupModule,
  DxTabPanelModule,
  DxTemplateModule,
  DxTabsModule,
  DxTreeViewModule,
} from 'devextreme-angular';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DxoSummaryModule } from 'devextreme-angular/ui/nested';
import {
  FormPhotoUploaderModule,
  FormPopupModule,
  FormTextboxModule,
} from 'src/app/components';
import { ADOCGroupComponent } from './pages/adoc-category/adoc-group.component';
import { ADOCClassComponent } from './pages/adoc-class/adoc-class.component';
import { AdocCountingRulesComponent } from './pages/adoc-counting-rules/adoc-counting-rules.component';
import { AdocPriceMasterComponent } from './pages/adoc-price-master/price-master.component';
import { AdocClassChangePopupComponent } from './pages/adoc-class/pop-up-pages/adoc-class-change-popup/adoc-class-change-popup.component';
import { AdocClassEditFormComponent } from './pages/adoc-class/pop-up-pages/adoc-class-edit-form/adoc-class-edit-form.component';
import { AdocDetailPopupComponent } from './pages/adoc-class/pop-up-pages/adoc-detail-popup/adoc-detail-popup.component';
import { ClinicianComponent } from './pages/clinician/clinician.component';
import { ClinicianNewFormComponent } from './pages/clinician/pop-up-pages/clinician-new-form/clinician-new-form.component';
import { ClinicianEditFormComponent } from './pages/clinician-category/pop-up-pages/clinician-edit-form/clinician-edit-form.component';
import { ClinicianCategoryComponent } from './pages/clinician-category/clinician-category.component';
import { ClinicianCategoryNewFormComponent } from './pages/clinician-category/pop-up-pages/clinician-category-new-form/clinician-category-new-form.component';
import { ClinicianMajorComponent } from './pages/clinician-major/clinician-major.component';
import { ClinicianMajorNewFormComponent } from './pages/clinician-major/pop-up-pages/clinician-major-new-form/clinician-major-new-form.component';
import { ClinicianProfessionComponent } from './pages/clinician-profession/clinician-profession.component';
import { ClinicianProfessionNewFormComponent } from './pages/clinician-profession/pop-up-pages/clinician-profession-new-form/clinician-profession-new-form.component';
import { CPTCostingDepartmentAllocationComponent } from './pages/cpt-costing-department-allocation/cpt-costing-department-allocation.component';
import { CPTMasterComponent } from './pages/cpt-master/cpt-master.component';
import { CptMasterNewFormComponent } from './pages/cpt-master/pop-up-pages/cpt-master-new-form/cpt-master-new-form.component';
import { CptMasterEditFormComponent } from './pages/cpt-master/pop-up-pages/cpt-master-edit-form/cpt-master-edit-form.component';
import { CPTTypeComponent } from './pages/cpt-type/cpt-type.component';
import { CptTypeNewFormComponent } from './pages/cpt-master/pop-up-pages/cpt-type-new-form/cpt-type-new-form.component';
import { CPTWeightageComponent } from './pages/cpt-weightage/cpt-weightage.component';
import { DepartmentListComponent } from './pages/department/department-list.component';
import { ContactPanelModule } from 'src/app/components/library/contact-panel/contact-panel.component';
import { DepartmentNewFormComponent } from './pages/department/pop-up-pages/department-new-form/department-new-form.component';
import { DepartmentEditFormComponent } from './pages/department/pop-up-pages/department-edit-form/department-edit-form.component';
import { FacilityListComponent } from './pages/facility/facility-list.component';
import { FacilityGroupListComponent } from './pages/facility-group/facility-group-list.component';
import { FacilityGroupNewFormComponent } from './pages/facility-group/pop-up-pages/facility-group-new-form/facility-group-new-form.component';
import { FacilityMultiplierMasterComponent } from './pages/facility-multiplier-master/facility-multiplier-master.component';
import { FacilityRegionComponent } from './pages/facility-region/facility-region.component';
import { FacilityRegionNewFormComponent } from './pages/facility-region/pop-up-pages/facility-region-new-form/facility-region-new-form.component';
import { FacilityTypeComponent } from './pages/facility-type/facility-type.component';
import { FacilityTypeNewFormComponent } from './pages/facility/pop-up-pages/facility-type-new-form/facility-type-new-form.component';
import { IcdAdocMappingComponent } from './pages/icd-adoc-mapping/icd-adoc-mapping.component';
import { ImportMasterDataComponent } from './pages/import-master-data/import-master-data.component';
import { PopupsModule } from '../../pages/POP-UP_PAGES/popups.module';
import { InsuranceMasterComponent } from './pages/insurance-master/insurance-master.component';
import { InsuranceNewFormComponent } from './pages/insurance-master/pop-up-messages/insurance-new-form/insurance-new-form.component';
import { SpecialityComponent } from './pages/speciality/speciality.component';
import { SpecialityNewFormComponent } from './pages/speciality/pop-up-pages/speciality-new-form/speciality-new-form.component';
import { SubDepartmentListComponent } from './pages/Sub-department/sub-department-list.component';
import { SubDepartmentEditFormComponent } from './pages/Sub-department/pop-up-pages/sub-department-edit-form/sub-department-edit-form.component';
import { UserLevelNewFormComponent } from './pages/Sub-department/pop-up-pages/user-level-new-form/user-level-new-form.component';
import { UserComponent } from './pages/user/user.component';
import { UserNewFormComponent } from './pages/user/pop-up-pages/user-new-form/user-new-form.component';
import { UserEditFormComponent } from './pages/user/pop-up-pages/user-edit-form/user-edit-form.component';
import { UserLevelMasterComponent } from './pages/user-role-master/user-role-master.component';
import { ResetPasswordModule } from '../system/pages/security-policy/pop-up-pages/reset-password/reset-password.component';

@NgModule({
  declarations: [
    AdocClassChangePopupComponent,
    AdocClassEditFormComponent,
    AdocDetailPopupComponent,
    ClinicianNewFormComponent,
    ClinicianCategoryNewFormComponent,
    ClinicianEditFormComponent,
    ClinicianMajorNewFormComponent,
    ClinicianProfessionNewFormComponent,
    CptMasterEditFormComponent,
    CptMasterNewFormComponent,
    CptTypeNewFormComponent,
    DepartmentEditFormComponent,
    DepartmentNewFormComponent,
    FacilityTypeNewFormComponent,
    FacilityGroupNewFormComponent,
    FacilityRegionNewFormComponent,
    InsuranceNewFormComponent,
    SpecialityNewFormComponent,
    SubDepartmentEditFormComponent,
    UserLevelNewFormComponent,
    UserEditFormComponent,
    UserNewFormComponent,
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    DxBoxModule,
    DxButtonModule,
    DxCheckBoxModule,
    DxDataGridModule,
    DxDateBoxModule,
    DxDropDownBoxModule,
    DxDropDownButtonModule,
    DxFileUploaderModule,
    DxFormModule,
    DxListModule,
    DxLoadIndicatorModule,
    DxLoadPanelModule,
    DxNumberBoxModule,
    DxPopupModule,
    DxProgressBarModule,
    DxRadioGroupModule,
    DxSelectBoxModule,
    DxTabPanelModule,
    DxTabsModule,
    DxTagBoxModule,
    DxTemplateModule,
    DxTextAreaModule,
    DxTextBoxModule,
    DxTooltipModule,
    DxTreeViewModule,
    DxValidationGroupModule,
    DxValidatorModule,
    DxoSummaryModule,
    FormPhotoUploaderModule,
    FormTextboxModule,
    ResetPasswordModule,
  ],
  exports: [
    AdocClassChangePopupComponent,
    AdocClassEditFormComponent,
    AdocDetailPopupComponent,
    ClinicianNewFormComponent,
    ClinicianCategoryNewFormComponent,
    ClinicianEditFormComponent,
    ClinicianMajorNewFormComponent,
    ClinicianProfessionNewFormComponent,
    CptMasterEditFormComponent,
    CptMasterNewFormComponent,
    CptTypeNewFormComponent,
    DepartmentEditFormComponent,
    DepartmentNewFormComponent,
    FacilityTypeNewFormComponent,
    FacilityGroupNewFormComponent,
    FacilityRegionNewFormComponent,
    InsuranceNewFormComponent,
    SpecialityNewFormComponent,
    SubDepartmentEditFormComponent,
    UserLevelNewFormComponent,
    UserEditFormComponent,
    UserNewFormComponent,
  ],
})
export class MastersPopupsModule {}


@NgModule({
  declarations: [ADOCGroupComponent, ADOCClassComponent, AdocCountingRulesComponent, AdocPriceMasterComponent, ClinicianComponent, ClinicianCategoryComponent, ClinicianMajorComponent, ClinicianProfessionComponent, CPTCostingDepartmentAllocationComponent, CPTMasterComponent, CPTTypeComponent, CPTWeightageComponent, DepartmentListComponent, FacilityListComponent, FacilityGroupListComponent, FacilityMultiplierMasterComponent, FacilityRegionComponent, FacilityTypeComponent, IcdAdocMappingComponent, ImportMasterDataComponent, InsuranceMasterComponent, SpecialityComponent, SubDepartmentListComponent, UserComponent, UserLevelMasterComponent],
  imports: [
    CommonModule,
    MastersRoutingModule,
    DxButtonModule,
    DxCheckBoxModule,
    DxDataGridModule,
    DxDropDownButtonModule,
    DxFormModule,
    DxLookupModule,
    DxPopupModule,
    DxSelectBoxModule,
    DxTextBoxModule,
    DxValidationSummaryModule,
    DxValidatorModule,
    DxLoadPanelModule,
    DxDateBoxModule,
    DxNumberBoxModule,
    MastersPopupsModule,
    FormPopupModule,
    DxTagBoxModule,
    ContactPanelModule,
    DxTooltipModule,
    DxRadioGroupModule,
    PopupsModule,
    DxTabPanelModule,
    DxTemplateModule,
    DxTabsModule,
    DxTreeViewModule,
  ],
  exports: [ADOCGroupComponent, ADOCClassComponent, AdocCountingRulesComponent, AdocPriceMasterComponent, ClinicianComponent, ClinicianCategoryComponent, ClinicianMajorComponent, ClinicianProfessionComponent, CPTCostingDepartmentAllocationComponent, CPTMasterComponent, CPTTypeComponent, CPTWeightageComponent, DepartmentListComponent, FacilityListComponent, FacilityGroupListComponent, FacilityMultiplierMasterComponent, FacilityRegionComponent, FacilityTypeComponent, IcdAdocMappingComponent, ImportMasterDataComponent, InsuranceMasterComponent, SpecialityComponent, SubDepartmentListComponent, UserComponent, UserLevelMasterComponent, MastersPopupsModule],
})
export class MastersModule { }
