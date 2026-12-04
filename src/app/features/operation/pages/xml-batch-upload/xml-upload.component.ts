import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { firstValueFrom, Subscription } from 'rxjs';
import { Router, ActivatedRoute } from '@angular/router';
import { confirm } from 'devextreme/ui/dialog';
import DataSource from 'devextreme/data/data_source';
import * as JSZip from 'jszip';
import {
  DxButtonModule,
  DxDataGridComponent,
  DxDataGridModule,
  DxDateBoxModule,
  DxDropDownBoxModule,
  DxFormModule,
  DxLoadPanelModule,
  DxSelectBoxModule,
  DxTextBoxModule,
  DxPopupModule,
  DxTextAreaModule,
  DxProgressBarModule,
} from 'devextreme-angular';
import { ReportParametersService } from 'src/app/features/reports/services/report-parameters.service';
import { DataService } from 'src/app/shared';
import { OperationReportService } from '../../../reports/services/operation-report.service';
import { NotificationService } from 'src/app/shared/notification.service';
import { InactivityService } from 'src/app/shared/inactivity.service';
import { FacilityMasterService } from 'src/app/features/masters/services/facility-master.service';
import { MasterLookupService } from 'src/app/features/masters/services/master-lookup.service';

@Component({
  selector: 'app-xml-upload',
  standalone: true,
  imports: [
    CommonModule,
    DxDataGridModule,
    DxButtonModule,
    DxSelectBoxModule,
    DxTextBoxModule,
    DxDateBoxModule,
    DxDropDownBoxModule,
    DxLoadPanelModule,
    DxFormModule,
    DxPopupModule,
    DxTextAreaModule,
    DxProgressBarModule,
  ],
  providers: [DataService, OperationReportService, DatePipe],
  templateUrl: './xml-upload.component.html',
  styleUrl: './xml-upload.component.scss',
})
export class XmlUploadComponent implements OnInit {
  @ViewChild(DxDataGridComponent, { static: true })
  dataGrid!: DxDataGridComponent;

  @ViewChild('newBatchGrid', { static: false })
  newBatchGrid!: DxDataGridComponent;

  private filterSubscription?: Subscription;
  private newFilterSubscription?: Subscription;
  private cancelLoad?: (reason: string) => void;

  //========Variables for Pagination ====================
  readonly allowedPageSizes: any = [10, 20, 50, 'all'];
  displayMode: any = 'full';
  showPageSizeSelector = true;
  showInfo = true;
  showNavButtons = true;
  isFilterRowVisible: boolean = false;

  newButtonOptions = {
    icon: 'add',
    text: 'New',
    type: 'default',
    stylingMode: 'contained',
    hint: 'New Batch',
    onClick: () => this.openNewBatchCreationScreen(),
    elementAttr: { class: 'add-button' },
  };

  uploadButtonOptions = {
    icon: 'upload',
    text: 'Upload',
    type: 'default',
    stylingMode: 'contained',
    hint: 'Upload Selected Batches',
    onClick: () => this.upload_selected_Data(),
    elementAttr: { class: 'add-button' },
    disabled: true,
  };

  downloadButtonOptions = {
    icon: 'download',
    text: 'Download',
    type: 'default',
    stylingMode: 'contained',
    hint: 'Download Selected XML Files',
    onClick: () => this.download_selected_Data(),
    elementAttr: { class: 'add-button' },
    disabled: true,
  };

  facilityListDataSource: any;
  selectedFacility: any[] = [];

  fromDate: any | null = null;
  toDate: any | null = null;
  today: Date = new Date();

  dataSource!: DataSource<any, any>;
  isContentVisible: boolean = true;

  selectedmonth: any = '';
  selectedYear: any = null;
  minDate: Date;
  maxDate: Date;
  monthDataSource: { name: string; value: any }[];
  years: number[] = [];

  isLookupLoading: boolean = false;
  isMultiProcessing: boolean = false;
  processProgressMessage: string = '0/0 completed';

  // State variables for New Batch Popup
  isNewBatchPopupVisible: boolean = false;
  isNewContentVisible: boolean = true;
  newBatchDataSource: any[] = [];
  isNewLookupLoading: boolean = false;

  newSelectedFacility: any[] = [];
  newFromDate: any | null = null;
  newToDate: any | null = null;
  newSelectedMonth: any = '';
  newSelectedYear: any = null;
  newSelectedReceiverID: any = '';

  receiverListDataSource: any;

  isXmlPopupVisible: boolean = false;
  xmlContent: string = '';
  selectedBatchNo: string = '';
  islookUpMultiProcessing: boolean = false;

  // State variables for Batch Claim Popup
  isBatchClaimPopupVisible: boolean = false;
  batchClaimDataSource: any[] = [];
  isBatchClaimLoading: boolean = false;
  selectedBatchID: any = null;

  // State variables for Upload Progress Popup
  isUploadProgressPopupVisible: boolean = false;
  uploadProgressDataSource: any[] = [];
  uploadTotal: number = 0;
  uploadCompleted: number = 0;
  uploadFailed: number = 0;
  uploadPending: number = 0;
  uploadProgress: number = 0;

  cancelUpload: boolean = false;

  uploadSubscription?: Subscription;
  cancelUploadFn?: (reason?: any) => void;

  isDirectoryPickerSupported: boolean =
    typeof window !== 'undefined' && 'showDirectoryPicker' in window;

  menuPrevilage: any;
  isFilterApplied: boolean = false;

  constructor(
    private reportParametersService: ReportParametersService,
    private dataService: DataService,
    private operationService: OperationReportService,
    private datePipe: DatePipe,
    private notificationService: NotificationService,
    private inactivityService: InactivityService,
    private activatedRoute: ActivatedRoute,
    private facilityMasterService: FacilityMasterService,
    private masterLookupService: MasterLookupService,
  ) {
    this.activatedRoute.url.subscribe((segments) => {
      const fullUrl = segments.map((s) => s.path).join('/');
      this.menuPrevilage = this.dataService.getMenuPrevilages(fullUrl);
    });
    this.minDate = new Date(2023, 0, 1);
    this.maxDate = new Date(); // Set the maximum date
    //============Year field dataSource===============
    const currentYear = new Date().getFullYear();
    for (let year = currentYear; year >= 2023; year--) {
      this.years.push(year);
    }
    //=============month field datasource============
    this.monthDataSource = this.reportParametersService.getMonths();
  }

  async ngOnInit() {
    try {
      await this.loadFacilityData();
      this.loadReceiverData();
      this.initializeDefaults();
      this.isFilterRowVisible = false;
    } catch (error) {
      console.error('Initialization error:', error);
    }
    this.onApplyFilter();
  }

  //================ Year value change ===================
  onYearChanged(e: any): void {
    if (!e.event) return; // Prevent programmatic changes from overwriting dates

    this.selectedYear = e.value;
    this.selectedmonth = '';
    const currentYear = new Date().getFullYear();
    const today = new Date();
    if (this.selectedYear === currentYear) {
      this.fromDate = new Date(this.selectedYear, 0, 1);
      this.toDate = today;
    } else {
      this.fromDate = new Date(this.selectedYear, 0, 1);
      this.toDate = new Date(this.selectedYear, 11, 31);
    }
  }

  //================Month value change ===================
  onMonthValueChanged(e: any) {
    if (!e.event) return; // Prevent programmatic changes from overwriting dates

    this.selectedmonth = e.value ?? '';

    const today = new Date();
    const currentYear = today.getFullYear();

    if (this.selectedmonth === '') {
      if (this.selectedYear === currentYear) {
        this.fromDate = new Date(currentYear, 0, 1);
        this.toDate = today;
      } else {
        this.fromDate = new Date(this.selectedYear, 0, 1);
        this.toDate = new Date(this.selectedYear, 11, 31);
      }
    } else {
      this.fromDate = new Date(this.selectedYear, this.selectedmonth, 1);
      this.toDate = new Date(this.selectedYear, this.selectedmonth + 1, 0);
    }
  }

  //================ New Popup Year value change ===================
  onNewYearChanged(e: any): void {
    if (!e.event) return;

    this.newSelectedYear = e.value;
    this.newSelectedMonth = '';
    const currentYear = new Date().getFullYear();
    const today = new Date();
    if (this.newSelectedYear === currentYear) {
      this.newFromDate = new Date(this.newSelectedYear, 0, 1);
      this.newToDate = today;
    } else {
      this.newFromDate = new Date(this.newSelectedYear, 0, 1);
      this.newToDate = new Date(this.newSelectedYear, 11, 31);
    }
  }

  //================ New Popup Month value change ===================
  onNewMonthValueChanged(e: any) {
    if (!e.event) return;

    this.newSelectedMonth = e.value ?? '';
    const today = new Date();
    const currentYear = today.getFullYear();

    if (this.newSelectedMonth === '') {
      if (this.newSelectedYear === currentYear) {
        this.newFromDate = new Date(currentYear, 0, 1);
        this.newToDate = today;
      } else {
        this.newFromDate = new Date(this.newSelectedYear, 0, 1);
        this.newToDate = new Date(this.newSelectedYear, 11, 31);
      }
    } else {
      this.newFromDate = new Date(
        this.newSelectedYear,
        this.newSelectedMonth,
        1,
      );
      this.newToDate = new Date(
        this.newSelectedYear,
        this.newSelectedMonth + 1,
        0,
      );
    }
  }

  progressStatus = (ratio: number, value: number) => {
    return `Progress: ${Math.round(ratio * 100)}%`;
  };

  async loadFacilityData(): Promise<void> {
    try {
      const res: any = await firstValueFrom(
        this.facilityMasterService.Get_User_Facility_List_Data(),
      );
      this.facilityListDataSource = res?.data ?? [];

      if (this.facilityListDataSource?.length == 1) {
        this.selectedFacility = [
          this.facilityListDataSource[0].FacilityLicense,
        ];
      }
    } catch (error) {
      console.error('Error fetching facility data:', error);
    }
  }

  loadReceiverData() {
    this.masterLookupService.Get_GropDown('RECEIVER').subscribe((response: any) => {
      this.receiverListDataSource = response;
    });
  }

  initializeDefaults(): void {
    const today = new Date();
    this.selectedYear = today.getFullYear();
    this.selectedmonth = today.getMonth();
    this.toDate = today;
    this.fromDate = new Date(today.getFullYear(), today.getMonth(), 1);

    const defaultFacility = this.facilityListDataSource.find(
      (f: any) => f.ID === 16,
    );
    if (defaultFacility) {
      this.selectedFacility = [defaultFacility.FacilityLicense];
    }
  }

  onApplyFilter() {
    if (this.isLookupLoading) {
      return;
    }

    // this.isLookupLoading = true;

    const formatDate = (date: Date | null) =>
      date ? this.datePipe.transform(date, 'yyyy-MM-dd') : null;

    const payload = {
      FacilityID: Array.isArray(this.selectedFacility)
        ? this.selectedFacility.join(',')
        : '',
      DateFrom: formatDate(this.fromDate),
      DateTo: formatDate(this.toDate),
      UserID: parseInt(sessionStorage.getItem('UserID') || '0', 10),
    };

    // console.log('payload ==>>', payload);

    this.dataSource = new DataSource<any>({
      load: () => {
        return new Promise((resolve, reject) => {
          this.cancelLoad = reject;
          this.filterSubscription = this.operationService
            .get_XML_Batch_List_Data(payload)
            .subscribe({
              next: (res: any) => {
                this.isLookupLoading = false;
                this.filterSubscription = undefined;
                this.cancelLoad = undefined;
                const data = res?.flag === '1' ? (res.data ?? []) : [];
                this.isContentVisible = data.length === 0;
                resolve(data);
              },
              error: (err: any) => {
                // this.isLookupLoading = false;
                this.filterSubscription = undefined;
                this.cancelLoad = undefined;
                console.error('Error loading data:', err.message || err);
                reject(err.message || 'Error loading data');
              },
            });
        });
      },
    });
  }

  cancelApiCall() {
    if (this.filterSubscription) {
      this.filterSubscription.unsubscribe();
      this.filterSubscription = undefined;
    }
    if (this.cancelLoad) {
      this.cancelLoad('Process cancelled by user');
      this.cancelLoad = undefined;
    }
    this.isLookupLoading = false;
    this.notificationService.showNotification(
      'Data loading cancelled',
      'warning',
    );
  }

  onSelectionChanged(e: any) {
    const unselectableKeys = e.currentSelectedRowKeys.filter((key: any) => {
      // Find the actual row data based on the key
      const row = e.component
        .getDataSource()
        .items()
        .find((item: any) => item === key || item.ID === key);
      return row && row.Status?.toLowerCase() === 'uploaded';
    });

    if (unselectableKeys.length > 0) {
      e.component.deselectRows(unselectableKeys);
      this.notificationService.showNotification(
        'Cannot select already uploaded batches.',
        'warning',
      );
    }

    const selectedRows = e.component.getSelectedRowsData();
    // Re-check after potential deselection
    const selected = selectedRows.length > 0;

    const items: any = this.dataGrid.instance.option('toolbar.items');
    let toolbarUpdated = false;
    const uploadBtn = items.find((item: any) => item.name === 'uploadButton');
    if (uploadBtn) {
      uploadBtn.options.disabled = !selected;
      toolbarUpdated = true;
    }
    const downloadBtn = items.find(
      (item: any) => item.name === 'downloadButton',
    );
    if (downloadBtn) {
      downloadBtn.options.disabled = !selected;
      toolbarUpdated = true;
    }
    if (toolbarUpdated) {
      this.dataGrid.instance.option('toolbar.items', items);
    }
  }

  onCancelUploadClick() {
    this.cancelUpload = true;
    if (this.uploadSubscription) {
      this.uploadSubscription.unsubscribe();
      this.uploadSubscription = undefined;
    }
    if (this.cancelUploadFn) {
      this.cancelUploadFn('Upload cancelled by user');
      this.cancelUploadFn = undefined;
    }
    this.isMultiProcessing = false;
    this.inactivityService.setApiInProgress(false);
  }

  async upload_selected_Data() {
    const selectedRows = this.dataGrid.instance.getSelectedRowsData();

    if (!selectedRows.length) {
      this.notificationService.showNotification(
        'Please select at least one row to process.',
        'warning',
      );
      return;
    }

    const uniqueIDs = [
      ...new Map(selectedRows.map((row) => [row.ID, row])).values(),
    ];

    this.uploadTotal = uniqueIDs.length;
    this.uploadCompleted = 0;
    this.uploadFailed = 0;
    this.uploadPending = this.uploadTotal;
    this.uploadProgress = 0;
    this.uploadProgressDataSource = [];
    this.isUploadProgressPopupVisible = true;
    this.isMultiProcessing = true;
    this.cancelUpload = false;

    this.inactivityService.setApiInProgress(true);

    for (const row of uniqueIDs) {
      if (this.cancelUpload) {
        this.notificationService.showNotification(
          'Upload cancelled by user.',
          'warning',
        );
        break;
      }

      const payload = {
        FacilityID: row.FacilityID || '',
        FileName: row.BatchNo || '',
        UserID: parseInt(sessionStorage.getItem('UserID') || '0', 10),
        ID: row.ID || 0,
        UploadType: 'test',
      };

      try {
        const res: any = await new Promise((resolve, reject) => {
          this.cancelUploadFn = reject;
          this.uploadSubscription = this.operationService
            .upload_XML_Batch_Data(payload)
            .subscribe({
              next: resolve,
              error: reject,
            });
        });

        this.cancelUploadFn = undefined;
        this.uploadSubscription = undefined;

        if (res?.flag === '1' || res?.flag === 1) {
          this.uploadCompleted++;
          if (res.data && res.data.length > 0) {
            const dataWithBatch = res.data.map((d: any) => ({
              ...d,
              BatchNo: row.BatchNo,
            }));
            this.uploadProgressDataSource.push(...dataWithBatch);
          } else {
            this.uploadProgressDataSource.push({
              BatchNo: row.BatchNo,
              UploadStatus: 'Success',
              ErrorReport: res.message || 'Processed successfully',
              UploadType: 'test',
            });
          }
        } else {
          this.uploadFailed++;
          if (res.data && res.data.length > 0) {
            const dataWithBatch = res.data.map((d: any) => ({
              ...d,
              BatchNo: row.BatchNo,
            }));
            this.uploadProgressDataSource.push(...dataWithBatch);
          } else {
            this.uploadProgressDataSource.push({
              BatchNo: row.BatchNo,
              UploadStatus: 'Failed',
              ErrorReport: res?.message || 'Processing failed',
              UploadType: 'test',
            });
          }
        }
      } catch (err) {
        if (err === 'Upload cancelled by user') {
          break;
        }
        console.error(`Error processing ID ${row.ID}:`, err);
        this.uploadFailed++;
        this.uploadProgressDataSource.push({
          BatchNo: row.BatchNo,
          UploadStatus: 'Failed',
          ErrorReport: 'Network or Server Error',
          UploadType: 'test',
        });
      }

      this.uploadPending--;
      this.uploadProgress = Math.round(
        ((this.uploadCompleted + this.uploadFailed) / this.uploadTotal) * 100,
      );
      this.uploadProgressDataSource = [...this.uploadProgressDataSource];
    }

    this.isMultiProcessing = false;
    this.inactivityService.setApiInProgress(false);

    if (!this.cancelUpload) {
      this.notificationService.showNotification(
        'Processing completed.',
        'success',
      );
    } else {
      this.notificationService.showNotification('Upload cancelled.', 'warning');
    }
    this.onApplyFilter();
  }

  refresh = () => {
    this.dataGrid.instance.refresh();
  };

  toggleFilterRow = () => {
    this.isFilterRowVisible = !this.isFilterRowVisible;
  };

  toggleContent() {
    this.isContentVisible = !this.isContentVisible;
  }

  toggleNewContent() {
    this.isNewContentVisible = !this.isNewContentVisible;
  }

  openNewBatchCreationScreen() {
    this.isNewBatchPopupVisible = true;
    const today = new Date();
    this.newSelectedYear = today.getFullYear();
    this.newSelectedMonth = today.getMonth();
    this.newToDate = today;
    this.newFromDate = new Date(today.getFullYear(), today.getMonth(), 1);

    if (this.selectedFacility.length > 0) {
      this.newSelectedFacility = [...this.selectedFacility];
    } else {
      const defaultFacility = this.facilityListDataSource?.find(
        (f: any) => f.ID === 16,
      );
      if (defaultFacility) {
        this.newSelectedFacility = [defaultFacility.FacilityLicense];
      }
    }

    this.newBatchDataSource = [];
  }

  onNewApplyFilter() {
    if (this.isNewLookupLoading) return;
    this.isNewLookupLoading = true;

    const formatDate = (date: Date | null) =>
      date ? this.datePipe.transform(date, 'yyyy-MM-dd') : null;

    const payload = {
      FacilityID: Array.isArray(this.newSelectedFacility)
        ? this.newSelectedFacility.join(',')
        : '',
      DateFrom: formatDate(this.newFromDate),
      DateTo: formatDate(this.newToDate),
      ReceiverID: this.newSelectedReceiverID || '',
    };

    this.newFilterSubscription = this.operationService
      .get_pending_upload_data(payload)
      .subscribe({
        next: (res: any) => {
          this.isNewLookupLoading = false;
          this.newFilterSubscription = undefined;
          this.newBatchDataSource = res?.flag === '1' ? (res.data ?? []) : [];
          if (this.newBatchDataSource.length === 0) {
            this.notificationService.showNotification(
              'No data found for the selected filters',
              'warning',
            );
          }
        },
        error: (err: any) => {
          this.isNewLookupLoading = false;
          this.newFilterSubscription = undefined;
          this.notificationService.showNotification(
            'Error loading data',
            'error',
          );
        },
      });
  }

  cancelNewApiCall() {
    if (this.newFilterSubscription) {
      this.newFilterSubscription.unsubscribe();
      this.newFilterSubscription = undefined;
    }
    this.isNewLookupLoading = false;
    this.notificationService.showNotification(
      'Data loading cancelled',
      'warning',
    );
  }

  onCreateBatchClick() {
    if (!this.newBatchGrid) {
      this.notificationService.showNotification('Grid not loaded', 'error');
      return;
    }

    const selectedRows = this.newBatchGrid.instance.getSelectedRowsData();
    if (selectedRows.length === 0) {
      this.notificationService.showNotification(
        'Please select at least one row to create a batch.',
        'warning',
      );
      return;
    }

    const requiredUniformFields = [
      { field: 'FacilityID', label: 'Facility ID' },
      { field: 'ReceiverID', label: 'Receiver ID' },
    ];

    for (const { field, label } of requiredUniformFields) {
      const values = selectedRows.map((row: any) =>
        (row?.[field] ?? '').toString().trim(),
      );

      if (values.some((val: string) => !val)) {
        this.notificationService.showNotification(
          `One or more selected claims do not have a valid ${label}.`,
          'error',
        );
        return;
      }

      if (new Set(values).size > 1) {
        this.notificationService.showNotification(
          `Selected claims have different ${label}s. Please select claims with the same ${label} to create an XML batch.`,
          'error',
        );
        return;
      }
    }

    const claimUIDs = selectedRows.map((row: any) => row.ClaimUID);
    const payload = {
      ClaimUIDs: claimUIDs,
      UserID: parseInt(sessionStorage.getItem('UserID') || '0', 10),
    };

    this.isMultiProcessing = true;
    this.inactivityService.setApiInProgress(true);

    this.operationService.create_XML_Batch(payload).subscribe({
      next: (res: any) => {
        this.isMultiProcessing = false;
        this.inactivityService.setApiInProgress(false);

        if (res?.flag === '1' || res?.flag === 1) {
          this.notificationService.showNotification(
            'Batch created successfully.',
            'success',
          );
          this.isNewBatchPopupVisible = false;
          this.onApplyFilter(); // Refresh main grid
        } else {
          this.notificationService.showNotification(
            res?.message || 'Failed to create batch.',
            'error',
          );
        }
      },
      error: (err: any) => {
        this.isMultiProcessing = false;
        this.inactivityService.setApiInProgress(false);
        this.notificationService.showNotification(
          'Error creating batch.',
          'error',
        );
      },
    });
  }

  onDetailClick = (e: any) => {
    this.selectedBatchID = e.row.data.ID;
    this.selectedBatchNo = e.row.data.BatchNo || 'Batch';
    this.isBatchClaimPopupVisible = true;
    this.isBatchClaimLoading = true;

    const payload = { ID: this.selectedBatchID };

    this.operationService.get_XML_Batch_Claim_Data(payload).subscribe({
      next: (res: any) => {
        this.isBatchClaimLoading = false;
        this.batchClaimDataSource =
          res?.flag === '1' || res?.flag === 1 ? (res.data ?? []) : [];
        if (this.batchClaimDataSource.length === 0) {
          this.notificationService.showNotification(
            'No claim data found for this batch.',
            'warning',
          );
        }
      },
      error: (err: any) => {
        this.isBatchClaimLoading = false;
        this.notificationService.showNotification(
          'Error loading claim data',
          'error',
        );
      },
    });
  };

  onBatchClaimPopupHidden = () => {
    this.batchClaimDataSource = [];
  };

  fetchAndShowXml(batchID: number, batchNo: string) {
    const payload = { ID: batchID };
    this.selectedBatchNo = batchNo;

    this.inactivityService.setApiInProgress(true);
    this.operationService.get_batch_xml(payload).subscribe({
      next: (res: any) => {
        this.inactivityService.setApiInProgress(false);
        if (res?.flag === '1' || res?.flag === 1) {
          this.xmlContent = this.prepareXmlContent(res.XMLData || '');
          this.isXmlPopupVisible = true;
        } else {
          this.notificationService.showNotification(
            res?.message || 'Error loading XML details',
            'error',
          );
        }
      },
      error: (err: any) => {
        this.inactivityService.setApiInProgress(false);
        this.notificationService.showNotification(
          'Error loading XML details',
          'error',
        );
      },
    });
  }

  onMainGridShowXmlClick = (e: any) => {
    this.fetchAndShowXml(e.row.data.ID, e.row.data.BatchNo);
  };

  onPopupShowXmlClick = () => {
    if (this.selectedBatchID) {
      this.fetchAndShowXml(this.selectedBatchID, this.selectedBatchNo);
    }
  };

  isDeleteDisabled = (e: any) => {
    return !!e.row.data.UploadTime;
  };

  onDeleteBatchClick = async (e: any) => {
    const batchId = e.row.data.ID;
    const batchNo = e.row.data.BatchNo || 'Batch';

    const result = await confirm(
      `Are you sure you want to delete ${batchNo}?`,
      'Confirm Delete',
    );
    if (!result) {
      return;
    }

    const payload = { ID: batchId };

    this.inactivityService.setApiInProgress(true);
    this.operationService.delete_XML_Batch_Data(payload).subscribe({
      next: (res: any) => {
        this.inactivityService.setApiInProgress(false);
        if (res?.flag === '1' || res?.flag === 1) {
          this.notificationService.showNotification(
            res?.message || 'Batch deleted successfully.',
            'success',
          );
          this.onApplyFilter();
        } else {
          this.notificationService.showNotification(
            res?.message || 'Failed to delete batch.',
            'error',
          );
        }
      },
      error: (err: any) => {
        this.inactivityService.setApiInProgress(false);
        this.notificationService.showNotification(
          'Error deleting batch.',
          'error',
        );
      },
    });
  };

  downloadXml() {
    if (!this.xmlContent) return;
    const fileName = this.getXmlFileName(this.selectedBatchNo);
    this.triggerBlobDownload(this.xmlContent, fileName);
  }

  async download_selected_Data() {
    const selectedRows = this.dataGrid.instance.getSelectedRowsData();
    if (!selectedRows.length) {
      this.notificationService.showNotification(
        'Please select at least one row to download.',
        'warning',
      );
      return;
    }

    const rowsToDownload = [
      ...new Map(selectedRows.map((row) => [row.ID, row])).values(),
    ];

    let dirHandle: any = null;
    if (this.isDirectoryPickerSupported) {
      try {
        dirHandle = await (window as any).showDirectoryPicker({
          mode: 'readwrite',
        });
      } catch (err: any) {
        if (err?.name === 'AbortError') {
          this.notificationService.showNotification(
            'Download cancelled.',
            'warning',
          );
          return;
        }
        console.warn(
          'Directory picker unavailable, falling back to browser download:',
          err,
        );
        dirHandle = null;
      }
    }

    await this.executeBatchDownload(rowsToDownload, dirHandle);
  }

  private async executeBatchDownload(rows: any[], dirHandle: any) {
    this.islookUpMultiProcessing = true;
    this.inactivityService.setApiInProgress(true);

    let successCount = 0;
    let failedCount = 0;

    try {
      for (let i = 0; i < rows.length; i++) {
        const row = rows[i];
        this.processProgressMessage = `Downloading ${i + 1} of ${rows.length}...`;

        try {
          const res: any = await firstValueFrom(
            this.operationService.get_batch_xml({ ID: row.ID }),
          );

          if ((res?.flag === '1' || res?.flag === 1) && res.XMLData) {
            const formattedXml = this.prepareXmlContent(res.XMLData);
            const fileName = this.getXmlFileName(row);

            if (dirHandle) {
              const fileHandle = await dirHandle.getFileHandle(fileName, {
                create: true,
              });
              const writable = await fileHandle.createWritable();
              await writable.write(formattedXml);
              await writable.close();
            } else {
              this.triggerBlobDownload(formattedXml, fileName);
              if (i < rows.length - 1) {
                await new Promise((resolve) => setTimeout(resolve, 200));
              }
            }
            successCount++;
          } else {
            failedCount++;
          }
        } catch (err) {
          console.error(`Error downloading XML for batch ${row.ID}:`, err);
          failedCount++;
        }
      }
    } finally {
      this.islookUpMultiProcessing = false;
      this.inactivityService.setApiInProgress(false);
    }

    if (successCount > 0 && failedCount === 0) {
      this.notificationService.showNotification(
        `Downloaded ${successCount} XML file(s) successfully.`,
        'success',
      );
    } else if (successCount > 0 && failedCount > 0) {
      this.notificationService.showNotification(
        `Downloaded ${successCount} XML file(s); ${failedCount} failed.`,
        'warning',
      );
    } else {
      this.notificationService.showNotification(
        'Failed to download selected XML file(s).',
        'error',
      );
    }
  }

  getXmlFileName(rowOrName: any): string {
    const rawName =
      typeof rowOrName === 'string'
        ? rowOrName
        : rowOrName?.FileName ||
          rowOrName?.BatchNo ||
          `batch_${rowOrName?.ID ?? 'xml'}`;
    const trimmed = String(rawName).trim();
    return trimmed.toLowerCase().endsWith('.xml') ? trimmed : `${trimmed}.xml`;
  }

  private prepareXmlContent(rawXml: string): string {
    let xmlStr = rawXml || '';

    // Format TransactionDate in the XML header to dd/MM/yyyy HH:mm:ss format
    xmlStr = xmlStr.replace(
      /<TransactionDate>(.*?)<\/TransactionDate>/,
      (match: string, dateStr: string) => {
        const trimmed = dateStr.trim();
        const dmyMatch = trimmed.match(
          /^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})(?:\s+(\d{1,2}):(\d{2})(?::(\d{2}))?)?$/,
        );

        let date: Date;
        if (dmyMatch) {
          const day = parseInt(dmyMatch[1], 10);
          const month = parseInt(dmyMatch[2], 10) - 1;
          const year = parseInt(dmyMatch[3], 10);
          const hours = dmyMatch[4] ? parseInt(dmyMatch[4], 10) : 0;
          const minutes = dmyMatch[5] ? parseInt(dmyMatch[5], 10) : 0;
          const seconds = dmyMatch[6] ? parseInt(dmyMatch[6], 10) : 0;
          date = new Date(year, month, day, hours, minutes, seconds);
        } else {
          date = new Date(trimmed);
        }

        if (!isNaN(date.getTime())) {
          const formattedDate = this.datePipe.transform(
            date,
            'dd/MM/yyyy HH:mm:ss',
          );
          return `<TransactionDate>${formattedDate}</TransactionDate>`;
        }
        return match;
      },
    );

    return this.formatXml(xmlStr);
  }

  private triggerBlobDownload(
    content: BlobPart,
    fileName: string,
    mimeType: string = 'application/xml',
  ) {
    const blob = new Blob([content], { type: mimeType });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  }

  hasValidErrorReport(errorReport: any): boolean {
    if (typeof errorReport !== 'string') {
      return false;
    }
    const cleaned = errorReport
      .trim()
      .replace(/^data:[^;]+;base64,/i, '')
      .replace(/[\r\n]+/g, '');
    if (!cleaned || cleaned.length < 4 || cleaned.length % 4 !== 0) {
      return false;
    }
    return /^[A-Za-z0-9+/]+={0,2}$/.test(cleaned);
  }

  async downloadErrorReport(rowData: any) {
    const rawReport = rowData?.ErrorReport;
    if (!rawReport || typeof rawReport !== 'string') {
      this.notificationService.showNotification(
        'No error report available to download.',
        'warning',
      );
      return;
    }

    const base64Clean = rawReport
      .trim()
      .replace(/^data:[^;]+;base64,/i, '')
      .replace(/[\r\n]+/g, '');

    let byteArray: Uint8Array;
    try {
      const byteCharacters = atob(base64Clean);
      byteArray = new Uint8Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteArray[i] = byteCharacters.charCodeAt(i);
      }
    } catch {
      this.notificationService.showNotification(
        'Invalid Base64 error report data.',
        'error',
      );
      return;
    }

    let zip: JSZip;
    try {
      const jsZipLib: any = (JSZip as any).default || JSZip;
      zip = await jsZipLib.loadAsync(byteArray);
    } catch {
      this.notificationService.showNotification(
        'Invalid ZIP archive in error report.',
        'error',
      );
      return;
    }

    const entries = Object.values(zip.files) as JSZip.JSZipObject[];
    const validEntries = entries.filter(
      (file) =>
        !file.dir &&
        !file.name.startsWith('__MACOSX/') &&
        /\.(xlsx|xls|csv)$/i.test(file.name),
    );
    const reportEntry =
      validEntries.find((file) => /\.(xlsx|xls)$/i.test(file.name)) ||
      validEntries[0];

    if (!reportEntry) {
      this.notificationService.showNotification(
        'No Excel or CSV file (.xlsx, .xls, or .csv) found in the error report.',
        'error',
      );
      return;
    }

    try {
      const fileData = await reportEntry.async('arraybuffer');
      const fileName = reportEntry.name.split('/').pop() || 'ErrorReport.xlsx';
      let mimeType =
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
      if (/\.csv$/i.test(fileName)) {
        mimeType = 'text/csv;charset=utf-8;';
      } else if (/\.xls$/i.test(fileName)) {
        mimeType = 'application/vnd.ms-excel';
      }

      this.triggerBlobDownload(fileData, fileName, mimeType);
      this.notificationService.showNotification(
        `Downloaded ${fileName} successfully.`,
        'success',
      );
    } catch {
      this.notificationService.showNotification(
        'Failed to extract error report.',
        'error',
      );
    }
  }

  // Simple XML formatting function
  formatXml(xml: string): string {
    let formatted = '';
    let pad = 0;
    xml = xml.replace(/(>)(<)(\/*)/g, '$1\r\n$2$3');
    xml.split('\r\n').forEach((node) => {
      let indent = 0;
      if (node.match(/.+<\/\w[^>]*>$/)) {
        indent = 0;
      } else if (node.match(/^<\/\w/)) {
        if (pad !== 0) {
          pad -= 1;
        }
      } else if (node.match(/^<\w[^>]*[^\/]>.*$/)) {
        indent = 1;
      } else {
        indent = 0;
      }
      formatted += '  '.repeat(pad) + node + '\n';
      pad += indent;
    });
    return formatted.trim();
  }

  onExporting(event: any) {
    const fileName = 'xml_upload_data';
    this.operationService.exportDataGrid(event, fileName);
  }

  displayFacility = (item: any) => {
    if (!item) return '';
    return `${item.FacilityLicense} - ${item.FacilityName}`;
  };

  onCellPrepared(e: any) {
    if (e.rowType === 'header') {
      e.cellElement.style.backgroundColor = 'var(--cell-header-bg)';
      e.cellElement.style.color = 'var(--cell-header-color)';
    }
    if (e.rowType === 'data') {
      e.cellElement.style.zIndex = 10;
    }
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
