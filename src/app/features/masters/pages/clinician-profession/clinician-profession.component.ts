import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { DxDataGridComponent } from 'devextreme-angular';
import { MasterReportService } from 'src/app/features/masters/services/master-report.service';
import { ClinicianProfessionNewFormComponent } from './pop-up-pages/clinician-profession-new-form/clinician-profession-new-form.component';
import DataSource from 'devextreme/data/data_source';
import { ActivatedRoute, Router } from '@angular/router';
import { NotificationService } from 'src/app/services/notification.service';
import { DataService } from 'src/app/services';
import { ClinicianMasterService } from 'src/app/features/masters/services/clinician-master.service';

@Component({
  selector: 'app-clinician-profession',
  templateUrl: './clinician-profession.component.html',
  styleUrls: ['./clinician-profession.component.scss'],
  providers: [MasterReportService, DataService],
})
export class ClinicianProfessionComponent {
  @ViewChild(DxDataGridComponent, { static: true })
  dataGrid!: DxDataGridComponent;
  @ViewChild(ClinicianProfessionNewFormComponent, { static: false })
  ClinicianProfession!: ClinicianProfessionNewFormComponent;

  isAddFormPopupOpened: any = false;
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
        this.clinicianMasterService.Get_ClinicianProfession_Data().subscribe({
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
      onClick: () => this.show_new_InsuranceClassification_Form(), // use your actual method here
      elementAttr: { class: 'add-button' },
    };
  }

  //=============Showing the new Facility Form===================
  show_new_InsuranceClassification_Form() {
    this.isAddFormPopupOpened = true;
  }
  //========================Get Datasource =======================

  //========================Export data ==========================
  onExporting(event: any) {
    const fileName = 'clinician_profession';
    this.service.exportDataGrid(event, fileName);
  }

  isDuplicateProfession(
  profession: string,
  currentId: number = 0
): boolean {

  const gridData = this.dataGrid.instance.getDataSource().items();

  return gridData.some((item: any) =>
    item.Profession?.trim().toLowerCase() ===
    profession.trim().toLowerCase() &&
    item.ID !== currentId
  );
}

  //====================Add data ================================
  onClickSaveNewData = () => {
    const { ProfessionValue, DescriptionValue } =
      this.ClinicianProfession.getNewclinicianProfession();

       // ===== Duplicate Check =====

  if (this.isDuplicateProfession(ProfessionValue)) {

    this.notificationService.showNotification('Profession already exists', 'error');

    return false;
  }

    this.clinicianMasterService
      .Insert_ClinicianProfession_Data(ProfessionValue, DescriptionValue)
      .subscribe((response: any) => {
        if (response) {
          this.dataGrid.instance.refresh();
          this.notificationService.showNotification(`New Insurance Classification saved Successfully`, 'success');
          this.ClinicianProfession.reset_newclinicianProfessionFormData();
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
      .remove_ClinicianProfession(SelectedRow.ID)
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
    let Profession = combinedData.Profession;
    let Description = combinedData.Description;

    // ===== Duplicate Check =====

  if (
    this.isDuplicateProfession(
      combinedData.Profession,
      combinedData.ID
    )
  ) {

    this.notificationService.showNotification('Profession already exists', 'error');

    event.cancel = true;
    return;
  }


    this.clinicianMasterService
      .update_ClinicianProfession_data(id, Profession, Description)
      .subscribe((data: any) => {
        if (data) {
          this.dataGrid.instance.refresh();
          this.notificationService.showNotification(`Insurance classification updated Successfully`, 'success');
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
