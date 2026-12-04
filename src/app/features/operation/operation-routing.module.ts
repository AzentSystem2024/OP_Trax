import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuardService } from 'src/app/shared';
import { ClinicalDataComponent } from './pages/Billing-info/clinical-data.component';
import { DownloadFromFacilityComponent } from './pages/download-from-facility/download-from-facility.component';
import { XmlUploadComponent } from './pages/xml-batch-upload/xml-upload.component';

const routes: Routes = [
  { path: 'clinical-data', component: ClinicalDataComponent, canActivate: [AuthGuardService] },
  { path: 'download-from-facility', component: DownloadFromFacilityComponent, canActivate: [AuthGuardService] },
  { path: 'xml-batch', component: XmlUploadComponent, canActivate: [AuthGuardService] },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class OperationRoutingModule { }
