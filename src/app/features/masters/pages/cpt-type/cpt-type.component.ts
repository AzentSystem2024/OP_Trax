import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { DxDataGridComponent } from 'devextreme-angular';
import { MasterReportService } from 'src/app/features/masters/services/master-report.service';
import { CptTypeNewFormComponent } from '../cpt-master/pop-up-pages/cpt-type-new-form/cpt-type-new-form.component';
import DataSource from 'devextreme/data/data_source';
import { ActivatedRoute, Router } from '@angular/router';
import { NotificationService } from 'src/app/services/notification.service';
import { DataService } from 'src/app/services';
import { CptMasterService } from 'src/app/features/masters/services/cpt-master.service';
@Component({
  selector: 'app-cpt-type',
  templateUrl: './cpt-type.component.html',
  styleUrls: ['./cpt-type.component.scss'],
  providers: [MasterReportService, DataService],
})
export class CPTTypeComponent {
  @ViewChild(DxDataGridComponent, { static: true })
  dataGrid!: DxDataGridComponent;
  @ViewChild(CptTypeNewFormComponent, { static: false })
  CptTypeComponent!: CptTypeNewFormComponent;

  //========Variables for Pagination ====================
  readonly allowedPageSizes: any = [5, 10, 'all'];
  displayMode: any = 'full';
  showPageSizeSelector = true;
  showInfo = true;
  showNavButtons = true;
  facilityGroupDatasource: any;
  isAddFormPopupOpened: boolean = false;

  dataSource = new DataSource<any>({
    load: () =>
      new Promise((resolve, reject) => {
        this.cptMasterService.get_CptType_List().subscribe({
          next: (response: any) => resolve(response.data), // Resolve with the data
          error: (error) => reject(error.message), // Reject with the error message
        });
      }),
  });

  addButtonOptions: any;

  isFilterRowVisible: boolean = false;
  currentPathName = '';
  initialized = false;
  menuPrevilage: { CanAdd: boolean; CanEdit: boolean; CanDelete: boolean; CanExport: boolean } = {
    CanAdd: false,
    CanEdit: false,
    CanDelete: false,
    CanExport: false,
  };

  constructor(
    private service: MasterReportService,
    private cptMasterService: CptMasterService,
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
      onClick: () => this.show_new_Form(),
      elementAttr: { class: 'add-button' },
    };
  }

  //=========================show new popup=========================
  show_new_Form() {
    this.isAddFormPopupOpened = true;
  }

  toggleFilterRow = () => {
    this.isFilterRowVisible = !this.isFilterRowVisible;
  };

  //=========================== cpt type validation =============

  //   checkDuplicateCptType = (params: any): Promise<boolean> => {
  //   const inputValue = params.value?.toLowerCase().trim();
  //   const originalValue = params?.data?.CptType?.toLowerCase().trim(); // existing value before edit
  //   const currentId = params.data?.ID;

  //   if (!inputValue) return Promise.resolve(true);

  //   // ✅ If the input hasn't changed, skip validation
  //   if (inputValue === originalValue) {
  //     return Promise.resolve(true);
  //   }

  //   return new Promise((resolve) => {
  //     this.masterService.get_CptType_List().subscribe({
  //       next: (res: any) => {
  //         const isDuplicate = res.data?.some((item: any) =>
  //           item.CptType?.toLowerCase().trim() === inputValue &&
  //           item.ID !== currentId // Exclude current record
  //         );
  //         resolve(!isDuplicate); // true = valid, false = duplicate
  //       },
  //       error: () => resolve(true) // Allow on error
  //     });
  //   });
  // };

  //====================Add data ================================
  onClickSaveNewCptType = () => {
    const { CptTypeValue, DescriptionValue } =
      this.CptTypeComponent.getNewCptTypeData();
    this.cptMasterService
      .Insert_CptType_Data(CptTypeValue, DescriptionValue)
      .subscribe((response: any) => {
        if (response) {
          this.dataGrid.instance.refresh();

          this.notificationService.showNotification(`New Cpt Type "${CptTypeValue} ${DescriptionValue}" saved Successfully`, 'success');
        } else {
          this.notificationService.showNotification(`Your Data Not Saved`, 'error');
        }
      });
  };

  //========================Export data ==========================
  onExporting(event: any) {
    const fileName = 'cpt_type';

    this.service.exportDataGrid(event, fileName);
  }

  //====================Row Data Deleting========================
  onRowRemoving(event: any) {
    event.cancel = true;
    let SelectedRow = event.key;
    this.cptMasterService.Remove_CPTType_Row_Data(SelectedRow.ID).subscribe(() => {
      try {
        this.notificationService.showNotification('Delete operation successful', 'success');
      } catch (error) {
        this.notificationService.showNotification('Delete operation failed', 'error');
      }
      event.component.refresh();
      this.dataGrid.instance.refresh();
    });
  }
  //===================RTow Data Update==========================
  onRowUpdating(event: any) {
    const updataDate = event.newData;
    const oldData = event.oldData;
    const combinedData = { ...oldData, ...updataDate };
    let id = combinedData.ID;
    let CptType = combinedData.CptType;
    let Description = combinedData.Description;

    this.cptMasterService
      .update_CptType_data(id, CptType, Description)
      .subscribe((data: any) => {
        if (data) {
          this.dataGrid.instance.refresh();

          this.notificationService.showNotification(`New Cpt Type updated Successfully`, 'success');
        } else {
          this.notificationService.showNotification(`Your Data Not Saved`, 'error');
        }
        // event.component.refresh();
        event.component.cancelEditData(); // Close the popup
        this.dataGrid.instance.refresh();
      });

    event.cancel = true; // Prevent the default update operation
  }
  //=================== Page refreshing==========================
  refresh = () => {
    this.dataGrid.instance.refresh();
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
