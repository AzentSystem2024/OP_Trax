import { Message } from 'src/app/types/messages';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { DxDataGridComponent } from 'devextreme-angular';
import { NotificationService } from 'src/app/services/notification.service';
import { DataService } from 'src/app/services';
import { MasterReportService } from 'src/app/features/masters/services/master-report.service';
import {
  FacilityGroupNewFormComponent,
} from './pop-up-pages/facility-group-new-form/facility-group-new-form.component';
import DataSource from 'devextreme/data/data_source';
import { ActivatedRoute, Router } from '@angular/router';
import { FacilityMasterService } from 'src/app/features/masters/services/facility-master.service';
import { MasterLookupService } from 'src/app/features/masters/services/master-lookup.service';

@Component({
  selector: 'app-facility-group-list',
  templateUrl: './facility-group-list.component.html',
  styleUrls: ['./facility-group-list.component.scss'],
  providers: [DataService, MasterReportService],
})
export class FacilityGroupListComponent {
  @ViewChild(DxDataGridComponent, { static: true })
  dataGrid!: DxDataGridComponent;
  @ViewChild(FacilityGroupNewFormComponent, { static: false })
  facilityGroupComponent!: FacilityGroupNewFormComponent;

  isAddFormPopupOpened: any = false;

  FacilityLevelDatasource: any;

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
        this.facilityMasterService.Get_Facility_Group_Data().subscribe({
          next: (response: any) => resolve(response.data),
          error: (error) => reject(error.message),
        });
      }),
  });
  menuPrevilage: { CanAdd: boolean; CanEdit: boolean; CanDelete: boolean; CanExport: boolean } = {
    CanAdd: false,
    CanEdit: false,
    CanDelete: false,
    CanExport: false,
  };
  addButtonOptions: any;

  isFilterRowVisible: boolean = false;
  currentPathName = '';
  initialized = false;
  GroupNameCaption = '';

  constructor(
    private service: MasterReportService,
    private facilityMasterService: FacilityMasterService, private masterLookupService: MasterLookupService,
    private dataservice: DataService,
    private route: ActivatedRoute, private notificationService: NotificationService
  ) {
    this.get_FacilityGroup_DropDown();
    this.route.url.subscribe((segments) => {
      const fullUrl = segments.map((s) => s.path).join('/');
      console.log(fullUrl);
      this.menuPrevilage = this.dataservice.getMenuPrevilages(fullUrl) ?? this.menuPrevilage;
    });
    this.addButtonOptions = {
      text: 'New',
      icon: 'bi bi-plus-circle',
      type: 'default',
      stylingMode: 'contained',
      hint: 'Add new entry',
      disabled: !this.menuPrevilage.CanAdd,
      onClick: () => this.show_new_FacilityGroup_Form(),
      elementAttr: { class: 'add-button' },
    };
  }

  toggleFilterRow = () => {
    this.isFilterRowVisible = !this.isFilterRowVisible;
  };
  //=============Showing the new Facility Form===================
  show_new_FacilityGroup_Form() {
    this.isAddFormPopupOpened = true;
  }
  //====================get Facility group category dropdown ==============
  get_FacilityGroup_DropDown() {
    this.masterLookupService
      .Get_GropDown('FACILITY_GROUP_CATEGORY')
      .subscribe((response: any) => {
        this.FacilityLevelDatasource = response;
      });
  }

  //========================Export data ==========================
  onExporting(event: any) {
    const fileName = 'facility_group';
    this.service.exportDataGrid(event, fileName);
  }
  //====================Add data ================================
  onClickSaveNewFacilityGroup = () => {
    const { FacilityGroupValue, FacilityCategoryValue, DescriptionValue } =
      this.facilityGroupComponent.getNewFacilityGroupData();
    this.facilityMasterService
      .Insert_FacilityGroup_Data(
        FacilityGroupValue,
        FacilityCategoryValue,
        DescriptionValue
      )
      .subscribe((response: any) => {
        if (response) {
          this.dataGrid.instance.refresh();

          this.notificationService.showNotification(`New Facility Group "${FacilityGroupValue} ${DescriptionValue}" saved Successfully`, 'success');
        } else {
          this.notificationService.showNotification(`Your Data Not Saved`, 'error');
        }
      });
  };

  //====================Row Data Deleting========================
  onRowRemoving(event: any) {
    event.cancel = true;
    let SelectedRow = event.key;
    this.facilityMasterService
      .Remove_Facility_Group_Data(SelectedRow.ID)
      .subscribe(() => {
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
    let facilityGroup = combinedData.FacilityGroup;
    let FacilityCategoryValue = combinedData.FacilityCategoryValue;
    let Description = combinedData.Description;

    this.facilityMasterService
      .update_facilityGroup_data(
        id,
        facilityGroup,
        FacilityCategoryValue,
        Description
      )
      .subscribe((data: any) => {
        if (data) {
          this.dataGrid.instance.refresh();

          this.notificationService.showNotification(`New Facility Group updated Successfully`, 'success');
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
