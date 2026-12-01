import { Component, EventEmitter, Input, NgModule, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DxButtonModule, DxCheckBoxModule, DxFormComponent, DxFormModule, DxTextAreaModule, DxValidationGroupComponent, DxValidationGroupModule, DxValidatorModule } from 'devextreme-angular';
import { FormTextboxModule, FormPhotoUploaderModule } from 'src/app/components';
import { getSizeQualifier } from 'src/app/services/screen.service';
import { ReactiveFormsModule } from '@angular/forms';
import { NotificationService } from 'src/app/services/notification.service';
import { DataService } from 'src/app/services';
import { DxSelectBoxModule } from 'devextreme-angular';
import { DxTextBoxModule } from 'devextreme-angular/ui/text-box';
import validationEngine from 'devextreme/ui/validation_engine';
import { MasterLookupService } from 'src/app/features/masters/services/master-lookup.service';
import { DepartmentMasterService } from 'src/app/features/masters/services/department-master.service';

@Component({
  selector: 'sub-department-edit-form',
  templateUrl: './sub-department-edit-form.component.html',
  styleUrls: ['./sub-department-edit-form.component.scss'],
  providers: [DataService],
})
export class SubDepartmentEditFormComponent implements OnChanges {
  @Input() departmentData: any;
  @Output() formClosed: EventEmitter<void> = new EventEmitter<void>();
  @ViewChild('validationGroup', { static: false }) validationGroup: any;
  

  newDepartmentData:any = {
    ID: '',
    SUB_DEPARTMENT: '',
    DEPARTMENT_ID: '',
    IS_INACTIVE:''
  };

  newDepartment = this.newDepartmentData;
  Department_DropDownData: any;
  Denial_Category_DropDownData: any;
  getSizeQualifier = getSizeQualifier;

  constructor(private masterLookupService: MasterLookupService, private departmentMasterService: DepartmentMasterService, private notificationService: NotificationService) {
    this.getCostBucket_DropDown();
  }

  getNewDenialData = () => ({ ...this.newDepartment });

  resetFormData() {
    this.newDepartmentData.DEPARTMENT = '';
    this.newDepartmentData.COST_BUCKET_ID = '';

  }
  //=============Get Denial Type Drop dwn Data==============================
  getCostBucket_DropDown() {
    this.masterLookupService.Get_GropDown('DEPARTMENT').subscribe((data: any) => {
      this.Department_DropDownData = data;
    });
  }

  ngOnChanges(changes: SimpleChanges): void {

  if (changes['departmentData'] && changes['departmentData'].currentValue) {
    this.newDepartmentData = { ...this.departmentData };
  }
}

checkDuplicateSubDepartment = (params: any): Promise<boolean> => {
  return new Promise((resolve) => {
    const inputValue = params.value?.toLowerCase().trim();
    if (!inputValue) {
      resolve(true);
      return;
    }

    this.departmentMasterService.getSubDepartmentData().subscribe({
      next: (res: any) => {
        const existing = res.datas?.some((item: any) =>
          item.SUB_DEPARTMENT?.toLowerCase().trim() === inputValue &&
          item.DEPARTMENT_ID === this.newDepartmentData.DEPARTMENT_ID &&
          item.ID !== this.newDepartmentData.ID // Exclude current record
        );
        resolve(!existing);
      },
      error: () => resolve(true),
    });
  });
};


  onUpdateDepartment(validationGroup: DxValidationGroupComponent) {
  const result = validationGroup.instance.validate();

  if (result.status === 'pending') {
    result.complete.then((res: any) => {
      if (res.isValid) {
        this.proceedToUpdate();
      }
    });
  } else if (result.isValid) {
    this.proceedToUpdate();
  }
}

proceedToUpdate() {
  const { ID, SUB_DEPARTMENT, DEPARTMENT_ID, IS_INACTIVE } = this.newDepartmentData;

  this.departmentMasterService.updateSubDepartment(ID, SUB_DEPARTMENT, DEPARTMENT_ID, IS_INACTIVE).subscribe((res: any) => {
    if (res.flag == '1') {
      this.notificationService.showNotification('Sub Department updated successfully!', 'success');
      this.formClosed.emit();
    } else {
      this.notificationService.showNotification('Failed to update. Please try again.', 'error');
    }
  });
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
  declarations: [SubDepartmentEditFormComponent],
  exports: [SubDepartmentEditFormComponent],
})
export class SubDepartmentEditFormModule {}
