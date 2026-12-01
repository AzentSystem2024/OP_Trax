import {
  Component,
  EventEmitter,
  NgModule,
  OnInit,
  Output,
  ViewChild,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  DxButtonModule,
  DxCheckBoxModule,
  DxFormComponent,
  DxFormModule,
  DxRadioGroupModule,
  DxTagBoxModule,
  DxTextAreaModule,
  DxValidationGroupModule,
  DxValidatorModule,
} from 'devextreme-angular';
import { FormTextboxModule, FormPhotoUploaderModule } from 'src/app/components';
import { getSizeQualifier } from 'src/app/services/screen.service';
import { ReactiveFormsModule } from '@angular/forms';
import { NotificationService } from 'src/app/services/notification.service';
import { DataService } from 'src/app/services';
import { DxSelectBoxModule } from 'devextreme-angular';
import { DxTextBoxModule } from 'devextreme-angular/ui/text-box';
import validationEngine from 'devextreme/ui/validation_engine';
import { DxValidationGroupComponent } from 'devextreme-angular';
import { MasterLookupService } from 'src/app/features/masters/services/master-lookup.service';
import { DepartmentMasterService } from 'src/app/features/masters/services/department-master.service';

@Component({
  selector: 'department-new-form',
  templateUrl: './department-new-form.component.html',
  styleUrls: ['./department-new-form.component.scss'],
  providers: [DataService],
})
export class DepartmentNewFormComponent {
  @Output() formClosed: EventEmitter<void> = new EventEmitter<void>();

  newDepartmentData = {
    ID: '',
    DEPARTMENT: '',
    COST_BUCKET_ID: '',
    COST_CENTER_TYPE_ID: 0,
    OverheadAllocationType: 0,
    OverheadAllocationDepartmentID: [],
  };

  Cost_Type_List: any;
  Cost_Bucket_DropDownData: any;
  Denial_Category_DropDownData: any;
  getSizeQualifier = getSizeQualifier;

  allocationOptions = [
    { value: 0, text: 'Allocate all' },
    { value: 1, text: "Do not allocate" },
    { value: 2, text: 'Allocate from selected cost centers' },
  ];

  OverheadCostCenterList: any;

  newDepartment = this.newDepartmentData;
  constructor(private masterLookupService: MasterLookupService, private departmentMasterService: DepartmentMasterService, private notificationService: NotificationService) {
    this.getCostBucket_DropDown();
  }

  getNewDenialData = () => ({ ...this.newDepartment });

  reset_NewDenialFormData() {
    this.newDepartment.DEPARTMENT = null;
    this.newDepartment.COST_BUCKET_ID = null;
    this.newDepartment.COST_CENTER_TYPE_ID = null;
    this.newDepartment.OverheadAllocationDepartmentID = [];
    this.newDepartment.OverheadAllocationType = 0;

    this.formClosed.emit();
  }
  //=============Get Denial Type Drop dwn Data==============================
  getCostBucket_DropDown() {
    this.masterLookupService.Get_GropDown('COST_BUCKET').subscribe((data: any) => {
      this.Cost_Bucket_DropDownData = data;
    });

    this.masterLookupService.Get_GropDown('COST_CENTER_TYPE').subscribe((data: any) => {
      this.Cost_Type_List = data;
    });

    this.masterLookupService
      .Get_GropDown('OVERHEAD_COST_CENTERS')
      .subscribe((data: any) => {
        this.OverheadCostCenterList = data;
      });
  }

  checkDepartmentExists = (params: any) => {
    const enteredDept = (params.value || '').trim().toLowerCase();

    return new Promise((resolve) => {
      this.departmentMasterService.getDepartmentData().subscribe({
        next: (res: any) => {
          const departments = res.datas || [];
          const isDuplicate = departments.some(
            (d: any) =>
              (d.DEPARTMENT || '').trim().toLowerCase() === enteredDept
          );
          resolve(!isDuplicate); // return false to show validation error
        },
        error: () => {
          resolve(true); // Allow it if error fetching (optional)
        },
      });
    });
  };

  onSaveDepartment(validationGroup: DxValidationGroupComponent) {
    const result = validationGroup.instance.validate();

    // Check if validation result is async
    if (result.status === 'pending') {
      // Wait for async validation to resolve
      result.complete.then((res: any) => {
        if (res.isValid) {
          this.proceedToSave(); // Safe to save
        }
      });
    } else if (result.isValid) {
      this.proceedToSave(); // Safe to save immediately
    }
  }

  proceedToSave() {
    const dep = this.newDepartmentData.DEPARTMENT;
    const costBucketID = this.newDepartmentData.COST_BUCKET_ID;
    const TypeID = this.newDepartmentData.COST_CENTER_TYPE_ID;
    const isInactive = false;
    const OverheadAllocationType =
      this.newDepartmentData.OverheadAllocationType;
    const OverheadAllocationDepartmentID =
      this.newDepartmentData.OverheadAllocationDepartmentID.join(',');

    this.departmentMasterService
      .addDepartment(
        dep,
        costBucketID,
        TypeID,
        isInactive,
        OverheadAllocationType,
        OverheadAllocationDepartmentID
      )
      .subscribe((res: any) => {
        if (res.flag === '1') {
          this.notificationService.showNotification('Department saved successfully!', 'success');
          this.newDepartmentData.DEPARTMENT = '';
          this.newDepartmentData.COST_BUCKET_ID = '';
          (this.newDepartment.OverheadAllocationType = 0),
            (this.newDepartment.OverheadAllocationDepartmentID = []);
          this.formClosed.emit();
        } else {
          this.notificationService.showNotification('Failed to save department. Please try again.', 'error');
        }
      });
  }

  onAllocationChanged(e: any) {
    this.newDepartment.OverheadAllocationType = e.value;

    console.log(this.newDepartment.OverheadAllocationType, 'AllocationType');

    if (e.value !== 2) {
      this.newDepartment.OverheadAllocationDepartmentID = [];
    }
  }


  validateTagBoxRequired = (e: any) => {
  // Validate only if Allocation Type = 2
    if (this.newDepartment.OverheadAllocationType === 2) {
      const value = e.value;
      return Array.isArray(value) && value.length > 0;
    }
    
    // If allocation type is NOT 2, always valid
    return true;
  };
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
    DxValidationGroupModule,
    DxRadioGroupModule,
    DxTagBoxModule,
  ],
  declarations: [DepartmentNewFormComponent],
  exports: [DepartmentNewFormComponent],
})
export class DepartmentNewFormModule {}
