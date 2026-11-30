import { Component, EventEmitter, NgModule, OnInit, Output, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DxButtonModule, DxCheckBoxModule, DxFormComponent, DxFormModule, DxTextAreaModule, DxValidationGroupModule, DxValidatorModule } from 'devextreme-angular';
import { FormTextboxModule, FormPhotoUploaderModule } from 'src/app/components';
import { getSizeQualifier } from 'src/app/services/screen.service';
import { ReactiveFormsModule } from '@angular/forms';
import { NotificationService } from 'src/app/services/notification.service';
import { DataService } from 'src/app/services';
import { DxSelectBoxModule } from 'devextreme-angular';
import { DxTextBoxModule } from 'devextreme-angular/ui/text-box';
import { MasterReportService } from '../../../../../../pages/MASTER PAGES/master-report.service';
import validationEngine from 'devextreme/ui/validation_engine';
import { SystemServicesService } from 'src/app/pages/SYSTEM PAGES/system-services.service';

@Component({
  selector: 'facility-new-form',
  templateUrl: './facility-new-form.component.html',
  styleUrls: ['./facility-new-form.component.scss'],
  providers: [DataService],
})
export class FacilityNewFormComponent {

  @Output() formClosed: EventEmitter<void> = new EventEmitter<void>();
  

  newFacilityData:any = {
    ID: '',
    FACILITY_LICENSE: '',
    FACILITY_NAME: '',
    POST_OFFICE_ID:'',
    LOGIN_NAME:'',
    PASSWORD:'',
    IS_VERIFIED:'',
    LAST_VERFIED_ON:''
  };

  // newDepartment = this.newDepartmentData;
  postoffice_DropDownData: any;
  Denial_Category_DropDownData: any;
  getSizeQualifier = getSizeQualifier;

  constructor(
    private service: MasterReportService,
    private systemService: SystemServicesService,
    private notificationService: NotificationService
  ) {
    this.postoffice_DropDown();
  }

  //=============Get Denial Type Drop dwn Data==============================
  postoffice_DropDown() {
    this.service.Get_GropDown('POSTOFFICE').subscribe((data: any) => {
      this.postoffice_DropDownData = data;
    });
  }

  clearForm(){
    this.newFacilityData.FACILITY_LICENSE='';
    this.newFacilityData.FACILITY_NAME='';
    this.newFacilityData.POST_OFFICE_ID='';
    this.newFacilityData.LOGIN_NAME='';
    this.newFacilityData.PASSWORD='';
    this.newFacilityData.IS_VERIFIED='';
    this.newFacilityData.LAST_VERFIED_ON='';
  }

  verifyPostOffice(){
    const loginname= this.newFacilityData.LOGIN_NAME;
    const pwd = this.newFacilityData.PASSWORD;
    this.systemService
      .verify_update_PostOfficeCredencial_Data(
        this.newFacilityData.FACILITY_LICENSE,
        this.newFacilityData.POST_OFFICE_ID,
        loginname,
        pwd
      )
      .subscribe({
        next: (res: any) => {
          const isVerified = res?.flag === '1' || res?.flag === 1;
          this.newFacilityData.IS_VERIFIED = isVerified;
          this.newFacilityData.VERIFIED_ON = res?.data?.VERIFIED_ON ?? null;

          if (!isVerified) {
            this.notificationService.showNotification(
              res?.message || 'Invalid Credentials',
              'error'
            );
          }
        },
        error: (error) => {
          this.newFacilityData.IS_VERIFIED = false;
          this.newFacilityData.VERIFIED_ON = null;
          this.notificationService.showNotification(
            error?.error?.message || 'Verification failed',
            'error'
          );
        }
      });
  }

  onSaveFacility(){
    const facility_license = this.newFacilityData.FACILITY_LICENSE;
    const facility_name = this.newFacilityData.FACILITY_NAME;
    const postofficeID = this.newFacilityData.POST_OFFICE_ID;
    const loginName = this.newFacilityData.LOGIN_NAME;
    const password = this.newFacilityData.PASSWORD;
    const isVerified = this.newFacilityData.IS_VERIFIED;
    this.service.addFacility(facility_license,facility_name,postofficeID,loginName,password,isVerified).subscribe((res:any)=>{
      if(res.flag=="1"){
        this.notificationService.showNotification("Facility saved successfully!", "success");
      this.clearForm();
      this.formClosed.emit();
      }
      else{
        this.notificationService.showNotification("Failed to save Facility. Please try again.", "error");
      }
    })
  }
}

@NgModule({
  imports: [
    DxTextBoxModule,
    DxFormModule,
    DxValidatorModule,
    FormTextboxModule,
    FormPhotoUploaderModule,
    CommonModule,
    ReactiveFormsModule,
    DxSelectBoxModule,
    DxTextAreaModule,
    DxCheckBoxModule,
    DxButtonModule,
    DxValidatorModule,
    DxValidationGroupModule
  ],
  declarations: [FacilityNewFormComponent],
  exports: [FacilityNewFormComponent],
})
export class FacilityNewFormModule {}
