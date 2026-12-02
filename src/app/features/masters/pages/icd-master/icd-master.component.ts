import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import {
  DxDataGridModule,
  DxButtonModule,
  DxPopupModule,
  DxFormModule,
  DxFormComponent,
  DxDataGridComponent,
} from 'devextreme-angular';
import DataSource from 'devextreme/data/data_source';
import { MasterReportService } from 'src/app/features/masters/services/master-report.service';
import { NotificationService } from 'src/app/services/notification.service';
import { DataService } from 'src/app/services';
import { IcdRulesService } from 'src/app/features/masters/services/icd-rules.service';
import { MasterLookupService } from 'src/app/features/masters/services/master-lookup.service';

@Component({
  selector: 'app-icd-master',
  standalone: true,
  imports: [
    CommonModule,
    DxDataGridModule,
    DxButtonModule,
    DxPopupModule,
    DxFormModule,
  ],
  templateUrl: './icd-master.component.html',
  styleUrls: ['./icd-master.component.scss'],
  providers: [MasterReportService, DataService]
})
export class IcdMasterComponent implements OnInit {
  @ViewChild(DxDataGridComponent, { static: false }) dataGrid!: DxDataGridComponent;
  @ViewChild('addForm', { static: false }) addForm!: DxFormComponent;

  menuPrevilage: any = { CanEdit: true, CanDelete: true, CanAdd: true };
  
  allowedPageSizes: any = [10, 20, 50, 100, 'all'];
  displayMode: any = 'full';
  showPageSizeSelector = true;
  showInfo = true;
  showNavButtons = true;
  
  isFilterRowVisible = false;
  specialityDatasource: any = [];
  
  isAddPopupVisible = false;
  newIcdData: any = {
    ICDCode: '',
    ICDName: '',
    ICDDescription: '',
    SpecialtyID: null,
    IsInactive: false
  };

  addButtonOptions: any;

  dataSource = new DataSource<any>({
    load: () =>
      new Promise((resolve, reject) => {
        this.icdRulesService.Get_IcdMaster_Data().subscribe({
          next: (response: any) => resolve(response.datas),
          error: (error) => reject(error.message),
        });
      }),
  });

  constructor(
    private service: MasterReportService,
    private icdRulesService: IcdRulesService, private masterLookupService: MasterLookupService,
    private router: Router,
    private dataService: DataService,
    private route: ActivatedRoute, private notificationService: NotificationService
  ) {
    this.route.url.subscribe((segments) => {
      const fullUrl = segments.map((s) => s.path).join('/');
      console.log(fullUrl);
      this.menuPrevilage = this.dataService.getMenuPrevilages(fullUrl);
    });

    this.toggleFilterRow = this.toggleFilterRow.bind(this);
    this.refresh = this.refresh.bind(this);
    this.addButtonOptions = {
      text: 'New',
      icon: 'bi bi-plus-circle',
      type: 'default',
      stylingMode: 'contained',
      hint: 'Add new entry',
      disabled: !this.menuPrevilage?.CanAdd,
      onClick: () => {
        this.newIcdData = { ICDCode: '', ICDName: '', ICDDescription: '', SpecialtyID: null, IsInactive: false };
        this.isAddPopupVisible = true;
      },
      elementAttr: { class: 'add-button' },
    };
  }

  ngOnInit(): void {
    this.masterLookupService.Get_GropDown('SPECIALITY').subscribe((response: any) => {
      this.specialityDatasource = response;
    });
  }

  onExporting(e: any) {
    const fileName = 'icd_master';
    this.service.exportDataGrid(e, fileName);
  }

  onRowRemoving(e: any) {
    e.cancel = true;
    let SelectedRow = e.key;
    this.icdRulesService
      .Remove_IcdMaster_Row_Data(SelectedRow.ID)
      .subscribe(() => {
        try {
          this.notificationService.showNotification('Delete operation successful', 'success');
        } catch (error) {
          this.notificationService.showNotification('Delete operation failed', 'error');
        }
        e.component.refresh();
        if (this.dataGrid && this.dataGrid.instance) {
            this.dataGrid.instance.refresh();
        }
      });
  }

  onRowUpdating(e: any) {
    const updataDate = e.newData;
    const oldData = e.oldData;
    const combinedData = { ...oldData, ...updataDate };
    let id = combinedData.ID;
    let ICDCode = combinedData.ICDCode;
    let ICDName = combinedData.ICDName;
    let ICDDescription = combinedData.ICDDescription;
    let IsInactive = combinedData.IsInactive;
    let SpecialtyID = combinedData.SpecialtyID;

    this.icdRulesService
      .update_IcdMaster_data(id, ICDCode, ICDName, ICDDescription, IsInactive, SpecialtyID)
      .subscribe((data: any) => {
        if (data) {
          if (this.dataGrid && this.dataGrid.instance) {
            this.dataGrid.instance.refresh();
          }
          this.notificationService.showNotification(`ICD Master updated Successfully`, 'success');
        } else {
          this.notificationService.showNotification(`Your Data Not Saved`, 'error');
        }
        e.component.cancelEditData(); // Close the popup
        if (this.dataGrid && this.dataGrid.instance) {
            this.dataGrid.instance.refresh();
        }
      });

    e.cancel = true; // Prevent the default update operation
  }

  toggleFilterRow() {
    this.isFilterRowVisible = !this.isFilterRowVisible;
  }

  refresh() {
    if (this.dataGrid && this.dataGrid.instance) {
      this.dataGrid.instance.refresh();
    }
  }

  onPopupHiding() {
    this.isAddPopupVisible = false;
  }

  saveNewIcd(formInstance: any) {
    const validation = formInstance.validate();
    if (validation.isValid) {
      const { ICDCode, ICDName, ICDDescription, SpecialtyID } = this.newIcdData;
      this.icdRulesService
        .Insert_IcdMaster_Data(ICDCode, ICDName, ICDDescription, SpecialtyID)
        .subscribe((response: any) => {
          if (response) {
            if (this.dataGrid && this.dataGrid.instance) {
                this.dataGrid.instance.refresh();
            }
            this.notificationService.showNotification(`New ICD Master "${ICDCode}" saved Successfully`, 'success');
          } else {
            this.notificationService.showNotification(`Your Data Not Saved`, 'error');
          }
        });
      this.isAddPopupVisible = false;
    }
  }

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
