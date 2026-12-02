import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuardService } from 'src/app/services';
import { SideNavOuterToolbarComponent } from 'src/app/layouts';
import { CPTMasterComponent } from './pages/cpt-master/cpt-master.component';
import { SpecialityComponent } from './pages/speciality/speciality.component';
import { CPTTypeComponent } from './pages/cpt-type/cpt-type.component';
import { FacilityTypeComponent } from './pages/facility-type/facility-type.component';
import { ClinicianComponent } from './pages/clinician/clinician.component';
import { ClinicianMajorComponent } from './pages/clinician-major/clinician-major.component';
import { ClinicianProfessionComponent } from './pages/clinician-profession/clinician-profession.component';
import { ClinicianCategoryComponent } from './pages/clinician-category/clinician-category.component';
import { UserLevelMasterComponent } from './pages/user-role-master/user-role-master.component';
import { UserComponent } from './pages/user/user.component';
import { FacilityRegionComponent } from './pages/facility-region/facility-region.component';
import { FacilityGroupListComponent } from './pages/facility-group/facility-group-list.component';
import { ImportMasterDataComponent } from './pages/import-master-data/import-master-data.component';
import { DepartmentListComponent } from './pages/department/department-list.component';
import { FacilityListComponent } from './pages/facility/facility-list.component';
import { SubDepartmentListComponent } from './pages/Sub-department/sub-department-list.component';
import { CPTCostingDepartmentAllocationComponent } from './pages/cpt-costing-department-allocation/cpt-costing-department-allocation.component';
import { ADOCClassComponent } from './pages/adoc-class/adoc-class.component';
import { AdocPriceMasterComponent } from './pages/adoc-price-master/price-master.component';
import { ADOCGroupComponent } from './pages/adoc-category/adoc-group.component';
import { CPTWeightageComponent } from './pages/cpt-weightage/cpt-weightage.component';
import { AdocCountingRulesComponent } from './pages/adoc-counting-rules/adoc-counting-rules.component';
import { FacilityMultiplierMasterComponent } from './pages/facility-multiplier-master/facility-multiplier-master.component';
import { InsuranceMasterComponent } from './pages/insurance-master/insurance-master.component';
import { IcdAdocMappingComponent } from './pages/icd-adoc-mapping/icd-adoc-mapping.component';
import { IcdMasterComponent } from './pages/icd-master/icd-master.component';
import { CustomRulesComponent } from './pages/custom-rules/custom-rules.component';
import { ExclusionInclusionComponent } from './pages/exclusion-inclusion/exclusion-inclusion.component';
import { SpecialtyAdocMappingComponent } from './pages/specialty-adoc-mapping/specialty-adoc-mapping.component';

const routes: Routes = [
  {
    path: '',
    component: SideNavOuterToolbarComponent,
    children: [
      { path: 'clinician-major', component: ClinicianMajorComponent, canActivate: [AuthGuardService] },
      { path: 'clinician-profession', component: ClinicianProfessionComponent, canActivate: [AuthGuardService] },
      { path: 'clinician-category', component: ClinicianCategoryComponent, canActivate: [AuthGuardService] },
      { path: 'clinicians', component: ClinicianComponent, canActivate: [AuthGuardService] },
      { path: 'user-levels-Master', component: UserLevelMasterComponent, canActivate: [AuthGuardService] },
      { path: 'user', component: UserComponent, canActivate: [AuthGuardService] },
      { path: 'cpt-master-page', component: CPTMasterComponent, canActivate: [AuthGuardService] },
      { path: 'cpt-type', component: CPTTypeComponent, canActivate: [AuthGuardService] },
      { path: 'costing-department-allocation', component: CPTCostingDepartmentAllocationComponent, canActivate: [AuthGuardService] },
      { path: 'speciality', component: SpecialityComponent, canActivate: [AuthGuardService] },
      { path: 'facility-page', component: FacilityListComponent, canActivate: [AuthGuardService] },
      { path: 'facility-group-page', component: FacilityGroupListComponent, canActivate: [AuthGuardService] },
      { path: 'facility-type', component: FacilityTypeComponent, canActivate: [AuthGuardService] },
      { path: 'facility-region-page', component: FacilityRegionComponent, canActivate: [AuthGuardService] },
      { path: 'import-master-data', component: ImportMasterDataComponent, canActivate: [AuthGuardService] },
      { path: 'department', component: DepartmentListComponent, canActivate: [AuthGuardService] },
      { path: 'sub-department', component: SubDepartmentListComponent, canActivate: [AuthGuardService] },
      { path: 'adoc-class', component: ADOCClassComponent, canActivate: [AuthGuardService] },
      { path: 'icd-adoc-mapping', component: IcdAdocMappingComponent, canActivate: [AuthGuardService] },
      { path: 'specialty-adoc-mapping', component: SpecialtyAdocMappingComponent, canActivate: [AuthGuardService] },
      { path: 'specialty-ADOC-mapping', component: SpecialtyAdocMappingComponent, canActivate: [AuthGuardService] },
      { path: 'icd-master', component: IcdMasterComponent, canActivate: [AuthGuardService] },
      { path: 'adoc-group', component: ADOCGroupComponent, canActivate: [AuthGuardService] },
      { path: 'adoc-counting-rules', component: AdocCountingRulesComponent, canActivate: [AuthGuardService] },
      { path: 'custom-rules', component: CustomRulesComponent, canActivate: [AuthGuardService] },
      { path: 'exclusion-inclusion', component: ExclusionInclusionComponent, canActivate: [AuthGuardService] },
      { path: 'price', component: AdocPriceMasterComponent, canActivate: [AuthGuardService] },
      { path: 'facility-multiplier', component: FacilityMultiplierMasterComponent, canActivate: [AuthGuardService] },
      { path: 'cpt-weightage', component: CPTWeightageComponent, canActivate: [AuthGuardService] },
      { path: 'insurance-master', component: InsuranceMasterComponent, canActivate: [AuthGuardService] },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MastersRoutingModule { }
