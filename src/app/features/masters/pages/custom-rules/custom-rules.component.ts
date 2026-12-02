import { Component, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  DxDataGridModule,
  DxButtonModule,
  DxDataGridComponent,
  DxPopupModule,
  DxFormModule,
  DxSelectBoxModule,
  DxTextBoxModule,
  DxValidatorModule,
} from 'devextreme-angular';
import DataSource from 'devextreme/data/data_source';
import { NotificationService } from 'src/app/services/notification.service';
import { DataService } from 'src/app/services';
import { ActivatedRoute } from '@angular/router';
import { IcdRulesService } from 'src/app/features/masters/services/icd-rules.service';
import { MasterLookupService } from 'src/app/features/masters/services/master-lookup.service';

@Component({
  selector: 'app-custom-rules',
  standalone: true,
  imports: [
    CommonModule,
    DxDataGridModule,
    DxButtonModule,
    DxPopupModule,
    DxFormModule,
    DxSelectBoxModule,
    DxTextBoxModule,
    DxValidatorModule,
  ],
  providers: [DataService],
  templateUrl: './custom-rules.component.html',
  styleUrl: './custom-rules.component.scss',
})
export class CustomRulesComponent {
  @ViewChild(DxDataGridComponent, { static: false })
  dataGrid!: DxDataGridComponent;

  allowedPageSizes: any = [10, 20, 50];
  displayMode: any = 'full';
  showPageSizeSelector = true;
  showInfo = true;
  showNavButtons = true;

  isFilterRowVisible = false;
  menuPrevilage: any;
  addButtonOptions: any;
  isDataAvailable: boolean = false;
  cptCodeList: any[] = [];
  specialityList: any[] = [];

  isAddPopupVisible = false;
  newCustomRule: any = {
    Rule: '',
    CPTCode: '',
    Specialty: null,
    PrimaryDiagnosis: '',
    SecondaryDiagnosis: '',
    ActivityAmountCriteria: '',
    ActivityAmountValue: 0,
    ADOCPricePercentage: 0,
  };

  dataSource = new DataSource<any>({
    load: () =>
      new Promise((resolve, reject) => {
        this.icdRulesService.get_CustomRules_List().subscribe({
          next: (response: any) => {
            const dataWithSerialNo = (response.data || []).map(
              (item: any, index: number) => ({
                ...item,
                SlNo: index + 1,
              }),
            );
            this.isDataAvailable = dataWithSerialNo.length > 0;
            resolve(dataWithSerialNo);
          },
          error: (error: any) => reject(error.message),
        });
      }),
  });

  constructor(
    private icdRulesService: IcdRulesService,
    private dataService: DataService,
    private masterLookupService: MasterLookupService,
    private route: ActivatedRoute, private notificationService: NotificationService
  ) {
    this.masterLookupService.Get_GropDown('CPT_CODE').subscribe((res: any) => {
      this.cptCodeList = res || [];
    });
    this.masterLookupService.Get_GropDown('SPECIALITY').subscribe((res: any) => {
      this.specialityList = res || [];
    });

    this.route.url.subscribe((segments) => {
      const fullUrl = segments.map((s) => s.path).join('/');
      this.menuPrevilage = this.dataService.getMenuPrevilages(fullUrl) || {
        CanEdit: true,
        CanDelete: true,
        CanAdd: true,
      };
    });

    this.addButtonOptions = {
      text: 'New',
      icon: 'bi bi-plus-circle',
      type: 'default',
      stylingMode: 'contained',
      hint: 'Add new entry',
      disabled: !this.menuPrevilage.CanAdd,
      onClick: () => {
        this.showNewPopup();
      },
      elementAttr: { class: 'add-button' },
    };
  }

  showNewPopup() {
    this.newCustomRule = {
      Rule: '',
      CPTCode: '',
      Specialty: null,
      PrimaryDiagnosis: '',
      SecondaryDiagnosis: '',
      ActivityAmountCriteria: '',
      ActivityAmountValue: 0,
      ADOCPricePercentage: 0,
    };
    this.isAddPopupVisible = true;
  }

  saveNewRule() {
    let specialtyId = 0;
    if (this.newCustomRule.Specialty) {
      const found = this.specialityList.find(
        (s: any) => s.DESCRIPTION === this.newCustomRule.Specialty,
      );
      if (found) specialtyId = found.ID;
    }

    const payload = {
      Rule: this.newCustomRule.Rule || '',
      CPTCode: this.newCustomRule.CPTCode || '',
      SpecialtyID: specialtyId,
      PrimaryDiagnosis: this.newCustomRule.PrimaryDiagnosis || '',
      SecondaryDiagnosis: this.newCustomRule.SecondaryDiagnosis || '',
      ActivityAmountCriteria: this.newCustomRule.ActivityAmountCriteria || '',
      ActivityAmountValue: Number(this.newCustomRule.ActivityAmountValue) || 0,
      ADOCPricePercentage: Number(this.newCustomRule.ADOCPricePercentage) || 0,
      IsInactive: false,
    };

    this.icdRulesService
      .Insert_CustomRules_Data(payload)
      .subscribe((response: any) => {
        if (response) {
          this.dataGrid.instance.refresh();
          this.notificationService.showNotification(`New data saved Successfully`, 'success');
          this.isAddPopupVisible = false;
        } else {
          this.notificationService.showNotification(`Your Data Not Saved`, 'error');
        }
      });
  }

  //===================Row Data Update==========================
  onRowUpdating(event: any) {
    event.cancel = true;
    const updataDate = event.newData;
    const oldData = event.oldData;

    const combinedData = { ...oldData, ...updataDate };

    let specialtyId = combinedData.SpecialtyID || 0;
    if (!specialtyId && combinedData.Specialty) {
      const found = this.specialityList.find(
        (s) => s.DESCRIPTION === combinedData.Specialty,
      );
      if (found) specialtyId = found.ID;
    }

    const payload = {
      ID: combinedData.ID || 0,
      Rule: combinedData.Rule || '',
      CPTCode: combinedData.CPTCode || '',
      SpecialtyID: specialtyId,
      PrimaryDiagnosis: combinedData.PrimaryDiagnosis || '',
      SecondaryDiagnosis: combinedData.SecondaryDiagnosis || '',
      ActivityAmountCriteria: combinedData.ActivityAmountCriteria || '',
      ActivityAmountValue: Number(combinedData.ActivityAmountValue) || 0,
      ADOCPricePercentage: Number(combinedData.ADOCPricePercentage) || 0,
      IsInactive:
        combinedData.IsInactive === true || combinedData.IsInactive === 'true',
    };

    this.icdRulesService
      .update_CustomRules_data(payload)
      .subscribe((data: any) => {
        if (data) {
          this.dataGrid.instance.refresh();
          this.notificationService.showNotification(`Data updated Successfully`, 'success');
        } else {
          this.notificationService.showNotification(`Your Data Not Saved`, 'error');
        }

        event.component.cancelEditData();
        this.dataGrid.instance.refresh();
      });
  }

  //====================Row Data Deleting========================
  onRowRemoving(event: any) {
    event.cancel = true;
    let SelectedRow = event.key;

    // Check if ID exists, or use SelectedRow itself if ID is not the key
    const id = SelectedRow.ID ? SelectedRow.ID : SelectedRow;

    this.icdRulesService.Remove_CustomRules_Row_Data(id).subscribe(() => {
      try {
        this.notificationService.showNotification('Delete operation successful', 'success');
      } catch (error) {
        this.notificationService.showNotification('Delete operation failed', 'error');
      }
      event.component.refresh();
      this.dataGrid.instance.refresh();
    });
  }

  toggleFilterRow = () => {
    this.isFilterRowVisible = !this.isFilterRowVisible;
  };

  refresh = () => {
    if (this.dataGrid && this.dataGrid.instance) {
      this.dataGrid.instance.refresh();
    }
  };
    isFilterApplied: boolean = false;

    onGridOptionChanged(e: any) {

            if (e.fullName && e.fullName.toLowerCase().includes('filter')) {
              setTimeout(() => {
                if (this.dataGrid && this.dataGrid.instance) {
                  this.isFilterApplied = !!this.dataGrid.instance.getCombinedFilter();
                }
              });
            }
                    
    }
}
