import { Component, ViewChild } from '@angular/core';
import { DxDataGridComponent } from 'devextreme-angular';
import { CptMasterNewFormComponent } from './pop-up-pages/cpt-master-new-form/cpt-master-new-form.component';
import { MasterReportService } from 'src/app/features/masters/services/master-report.service';
import DataSource from 'devextreme/data/data_source';
import { ActivatedRoute, Router } from '@angular/router';
import { NotificationService } from 'src/app/services/notification.service';
import { DataService } from 'src/app/services';
import {
  CptMasterEditFormComponent,
} from './pop-up-pages/cpt-master-edit-form/cpt-master-edit-form.component';
import { CptMasterService } from 'src/app/features/masters/services/cpt-master.service';

@Component({
  selector: 'app-cpt-master',
  templateUrl: './cpt-master.component.html',
  styleUrls: ['./cpt-master.component.scss'],
  providers: [MasterReportService, DataService],
})
export class CPTMasterComponent {
  @ViewChild(DxDataGridComponent, { static: true })
  dataGrid!: DxDataGridComponent;

  @ViewChild(CptMasterNewFormComponent)
  CptNewFormComponent!: CptMasterNewFormComponent;

  @ViewChild(CptMasterEditFormComponent, { static: false })
  CptEditFormComponent!: CptMasterEditFormComponent;

  //========Variables for Pagination ====================
  readonly allowedPageSizes: any = [50, 100, 200];
  displayMode: any = 'full';
  showPageSizeSelector = true;
  showInfo = true;
  showNavButtons = true;

  facilityGroupDatasource: any;
  isAddFormPopupOpened: boolean = false;
  isEditFormPopupOpened: boolean = false;
  selectedCptMaster: any;

  dataSource = new DataSource<any>({
    load: () =>
      new Promise((resolve, reject) => {
        this.cptMasterService.get_CptMaster_List().subscribe({
          next: (response: any) => resolve(response.data),
          error: (error) => reject(error.message),
        });
      }),
  });

  addButtonOptions: any;

  isFilterRowVisible: boolean = false;
  currentPathName: string = '';
  initialized: boolean = false;
  menuPrevilage: any;
  isFilterApplied: boolean = false;

  constructor(
    private service: MasterReportService,
    private cptMasterService: CptMasterService,
    private router: Router,
    private dataService: DataService,
    private route: ActivatedRoute,
    private notificationService: NotificationService,
  ) {
    this.route.url.subscribe((segments) => {
      const fullUrl = segments.map((s) => s.path).join('/');
      console.log(fullUrl);
      this.menuPrevilage = this.dataService.getMenuPrevilages(fullUrl);
    });

    this.addButtonOptions = {
      text: 'New',
      icon: 'bi bi-plus-circle',
      type: 'default',
      stylingMode: 'contained',
      hint: 'Add new entry',
      disabled: !this.menuPrevilage.CanAdd,
      onClick: () => this.show_new_Form(), // use your actual method here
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

  openEditingStart(event: any) {
    event.cancel = true;
    const ID = event.data.ID;
    if (this.dataGrid && this.dataGrid.instance) {
      this.dataGrid.instance.beginCustomLoading('Loading...');
    }
    this.cptMasterService.selectCptMaster(ID).subscribe({
      next: (response: any) => {
        this.selectedCptMaster = response.data[0];
        this.isEditFormPopupOpened = true;
        if (this.dataGrid && this.dataGrid.instance) {
          this.dataGrid.instance.endCustomLoading();
        }
      },
      error: (error: any) => {
        if (this.dataGrid && this.dataGrid.instance) {
          this.dataGrid.instance.endCustomLoading();
        }
      },
    });
  }

  //======= Add data ==========
  onClickSaveNewCptType = async () => {
    if (!this.CptNewFormComponent) {
      console.error('Child component not available');
      return;
    }

    const {
      CPTTypeID,
      CPTCode,
      CPTName,
      CPTADOCMappings,
      ADOCApplicationID,
      ServiceCategoryID,
    } = this.CptNewFormComponent.getNewCptMasterData();

    this.cptMasterService
      .Insert_CptMaster_Data(
        CPTTypeID,
        CPTCode,
        CPTName,
        CPTADOCMappings,
        ADOCApplicationID,
        ServiceCategoryID,
      )
      .subscribe((response: any) => {
        if (response) {
          this.dataGrid.instance.refresh();

          this.notificationService.showNotification(
            'New Cpt Master Saved Successfully',
            'success',
          );

          this.CptNewFormComponent.clearForm();
        } else {
          this.notificationService.showNotification(
            'Your Data Not Saved',
            'error',
          );
        }
      });
  };

  //======= Update data ==========
  onClickUpdateNewCptType = () => {
    const {
      ID,
      CPTTypeID,
      CPTCode,
      CPTName,
      CPTADOCMappings,
      ADOCApplicationID,
      ServiceCategoryID,
    } = this.CptEditFormComponent.getUpdateCptMasterData();

    console.log(
      ID,
      CPTTypeID,
      CPTCode,
      CPTName,
      CPTADOCMappings,
      ADOCApplicationID,
      ServiceCategoryID,
    );

    this.cptMasterService
      .update_CptMaster_data(
        ID,
        CPTTypeID,
        CPTCode,
        CPTName,
        CPTADOCMappings,
        ADOCApplicationID,
        ServiceCategoryID,
      )
      .subscribe((response: any) => {
        if (response) {
          this.dataGrid.instance.refresh();

          this.notificationService.showNotification(
            'Cpt Master Updated Successfully',
            'success',
          );

          this.resetCptForm();
        } else {
          this.notificationService.showNotification(
            'Your Data Not Updated',
            'error',
          );
        }
      });
  };

  //====================Row Data Deleting========================
  onRowRemoving(event: any) {
    event.cancel = true;
    let SelectedRow = event.key;
    this.cptMasterService
      .Remove_CptMaster_Row_Data(SelectedRow.ID)
      .subscribe(() => {
        try {
          this.notificationService.showNotification(
            'Delete operation successful',
            'success',
          );
        } catch (error) {
          this.notificationService.showNotification(
            'Delete operation failed',
            'error',
          );
        }
        event.component.refresh();
        this.dataGrid.instance.refresh();
      });
  }

  //========================Export data ==========================
  onExporting(event: any) {
    const fileName = 'Cpt_master';
    this.service.exportDataGrid(event, fileName);
  }

  //=================== Page refreshing==========================
  refresh = () => {
    this.dataGrid.instance.refresh();
  };

  resetCptForm() {
    this.CptNewFormComponent.clearForm();
  }

  clearEditForm() {
    this.CptEditFormComponent.clearForm();
  }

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
