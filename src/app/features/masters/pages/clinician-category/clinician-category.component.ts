import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { DxDataGridComponent } from 'devextreme-angular';
import { MasterReportService } from 'src/app/features/masters/services/master-report.service';
import { ClinicianCategoryNewFormComponent } from './pop-up-pages/clinician-category-new-form/clinician-category-new-form.component';
import DataSource from 'devextreme/data/data_source';
import { ActivatedRoute, Router } from '@angular/router';
import { NotificationService } from 'src/app/services/notification.service';
import { DataService } from 'src/app/services';
import { ClinicianMasterService } from 'src/app/features/masters/services/clinician-master.service';
@Component({
  selector: 'app-clinician-category',
  templateUrl: './clinician-category.component.html',
  styleUrls: ['./clinician-category.component.scss'],
  providers: [MasterReportService, DataService],
})
export class ClinicianCategoryComponent {
  @ViewChild(DxDataGridComponent, { static: true })
  dataGrid!: DxDataGridComponent;
  @ViewChild(ClinicianCategoryNewFormComponent, { static: false })
  ClinicianCategory!: ClinicianCategoryNewFormComponent;

  isAddFormPopupOpened: any = false;
  // dataSource: any;
  //========Variables for Pagination ====================
  readonly allowedPageSizes: any = [5, 10, 'all'];
  displayMode: any = 'full';
  showPageSizeSelector = true;
  showInfo = true;
  showNavButtons = true;
  facilityGroupDatasource: any;

  dataSource = new DataSource<any>({
    load: () =>
      new Promise((resolve, reject) => {
        this.clinicianMasterService.Get_ClinicianCategory_Data().subscribe({
          next: (response: any) => resolve(response.data), // Resolve with the data
          error: (error) => reject(error.message), // Reject with the error message
        });
      }),
  });

  addButtonOptions: any;
  currentPathName: any;
  initialized = false;
  isFilterRowVisible: boolean = false;
  menuPrevilage: { CanAdd: boolean; CanEdit: boolean; CanDelete: boolean; CanExport: boolean } = {
    CanAdd: false,
    CanEdit: false,
    CanDelete: false,
    CanExport: false,
  };

  constructor(
    private service: MasterReportService,
    private clinicianMasterService: ClinicianMasterService,
    private router: Router,
    private dataService: DataService,
    private route: ActivatedRoute, private notificationService: NotificationService
  ) {
    this.route.url.subscribe((segments) => {
      const fullUrl = segments.map((s) => s.path).join('/');
      console.log(fullUrl);
      this.menuPrevilage = this.dataService.getMenuPrevilages(fullUrl) ?? this.menuPrevilage;
    });
    this.addButtonOptions = {
      text: 'New',
      icon: 'bi bi-plus-circle',
      type: 'default',
      stylingMode: 'contained',
      hint: 'Add new entry',
      disabled: !this.menuPrevilage.CanAdd,
      onClick: () => this.show_new_InsuranceClassification_Form(),
      elementAttr: { class: 'add-button' },
    };
  }

  //=============Showing the new Facility Form===================
  show_new_InsuranceClassification_Form() {
    this.isAddFormPopupOpened = true;
  }

  //========================Export data ==========================
  onExporting(event: any) {
    const fileName = 'clinician_category';
    this.service.exportDataGrid(event, fileName);
  }
  //====================Add data ================================
  onClickSaveNewData = () => {
    const { CategoryValue, DescriptionValue } =
      this.ClinicianCategory.getNewclinicianCategory();
    this.clinicianMasterService
      .Insert_ClinicianCategory_Data(CategoryValue, DescriptionValue)
      .subscribe((response: any) => {
        if (response) {
          this.dataGrid.instance.refresh();
          // this.get_clinicianCategory_List();
          this.notificationService.showNotification(`New data saved Successfully`, 'success');
          this.ClinicianCategory.reset_newclinicianCategoryFormData();
        } else {
          this.notificationService.showNotification(`Your Data Not Saved`, 'error');
        }
      });
  };

  //====================Row Data Deleting========================
  onRowRemoving(event: any) {
    event.cancel = true;
    let SelectedRow = event.key;
    this.clinicianMasterService
      .remove_ClinicianCategory(SelectedRow.ID)
      .subscribe(() => {
        try {
          this.notificationService.showNotification('Delete operation successful', 'success');
        } catch (error) {
          this.notificationService.showNotification('Delete operation failed', 'error');
        }
        event.component.refresh();
        this.dataGrid.instance.refresh();
        // this.get_clinicianCategory_List();
      });
  }
  //===================RTow Data Update==========================
  onRowUpdating(event: any) {
    const updataDate = event.newData;
    const oldData = event.oldData;
    const combinedData = { ...oldData, ...updataDate };
    let id = combinedData.ID;
    let Category = combinedData.Category;
    let Description = combinedData.Description;

    this.clinicianMasterService
      .update_ClinicianCategory_data(id, Category, Description)
      .subscribe((data: any) => {
        if (data) {
          this.dataGrid.instance.refresh();
          // this.get_clinicianCategory_List();
          this.notificationService.showNotification(`Data updated Successfully`, 'success');
        } else {
          this.notificationService.showNotification(`Your Data Not Saved`, 'error');
        }

        event.component.cancelEditData();
        this.dataGrid.instance.refresh();
      });

    event.cancel = true;
  }
  //=================== Page refreshing==========================
  refresh = () => {
    this.dataGrid.instance.refresh();
  };

  toggleFilterRow = () => {
    this.isFilterRowVisible = !this.isFilterRowVisible;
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

