import {
  Component,
  EventEmitter,
  Input,
  NgModule,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  DxButtonModule,
  DxDataGridComponent,
  DxDataGridModule,
  DxDropDownButtonModule,
  DxLoadPanelModule,
  DxPopupModule,
} from 'devextreme-angular';
import { DxoSummaryModule } from 'devextreme-angular/ui/nested';
import { OperationReportService } from 'src/app/features/reports/services/operation-report.service';
import { Workbook } from 'exceljs';
import { exportDataGrid } from 'devextreme/excel_exporter';
import { saveAs } from 'file-saver';
import { AuthService, DataService } from 'src/app/services';
import { MasterLookupService } from 'src/app/features/masters/services/master-lookup.service';
import { firstValueFrom } from 'rxjs';
import { AdocClassChangePopupModule } from '../adoc-class-change-popup/adoc-class-change-popup.component';
import { NotificationService } from 'src/app/services/notification.service';
import { AdocMasterService } from 'src/app/features/masters/services/adoc-master.service';

@Component({
  selector: 'app-adoc-detail-popup',
  templateUrl: './adoc-detail-popup.component.html',
  styleUrls: ['./adoc-detail-popup.component.scss'],
})
export class AdocDetailPopupComponent implements OnInit, OnChanges {
  @ViewChild('popupGrid', { static: false }) popupGrid!: DxDataGridComponent;

  @Input() visible: boolean = false;
  @Input() rowData: any;
  @Input() userRoleId: any;
  @Input() menuPrevilage: any;

  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() dataLoaded = new EventEmitter<any>();
  @Output() cellClick = new EventEmitter<any>();
  @Output() reRunSuccess = new EventEmitter<void>();

  popupGridData: any[] = [];
  isPopupProcessing: boolean = false;
  isReRunProcessing: boolean = false;
  isLoading: boolean = false;
  billableTotal: number = 0;
  showDetails: boolean = false;
  selectedRow: any;
  dataGrid_DataSource: any[] = [];
  exportFormats = [
    { text: 'Excel', format: 'xlsx' },
    { text: 'CSV', format: 'csv' },
  ];

  showAdocClassEdit: boolean = false;
  selectedAdocClassData: any = null;
  ADOC_Category_List: any[] = [];
  selectedActivityUID: number = 0;

  constructor(
    private operationService: OperationReportService,
    private adocMasterService: AdocMasterService,
    private dataService: DataService,
    private masterLookupService: MasterLookupService,
    private authService: AuthService,
    private notificationService: NotificationService,
  ) {
    this.initUserRole();
  }

  ngOnInit(): void {
    this.initUserRole();
  }

  private initUserRole(): void {
    if (this.userRoleId === undefined || this.userRoleId === null) {
      const logData =
        this.authService?.getUserData() ||
        JSON.parse(localStorage.getItem('logData') || '{}');
      this.userRoleId =
        logData?.UserRoleID ?? logData?.UserRoleId ?? logData?.userRoleId;
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['visible'] && changes['visible'].currentValue === true) {
      this.initUserRole();
      this.getClinicalDataPopupData();
      this.get_ADOC_GROUP_Dropdown();
    }
  }

  async get_ADOC_GROUP_Dropdown(): Promise<void> {
    try {
      const response: any = await firstValueFrom(
        this.masterLookupService.Get_GropDown('ADOC_GROUP'),
      );
      if (response) {
        this.ADOC_Category_List = response;
      }
    } catch (error) {
      console.error('Error fetching ADOC Group Dropdown', error);
    }
  }

  getClinicalDataPopupData() {
    if (!this.rowData?.ClaimUID) return;

    setTimeout(() => {
      this.popupGrid?.instance.beginCustomLoading('Loading...');
    }, 0);

    const payload = { ClaimUID: this.rowData.ClaimUID };

    this.operationService.getClinicalDataInPopup(payload).subscribe({
      next: (res: any) => {
        if (res.flag === '1') {
          this.popupGridData = res.data || [];
          this.calculateBillableTotal();

          this.dataLoaded.emit(this.rowData);

          setTimeout(() => {
            this.popupGrid?.instance.endCustomLoading();
          }, 0);
        } else {
          this.popupGridData = [];
          this.popupGrid?.instance.endCustomLoading();
          this.notificationService.showNotification('No data found', 'warning');
        }
      },
      error: (err: any) => {
        this.popupGrid?.instance.endCustomLoading();
        console.error(err);
        this.notificationService.showNotification(
          'Error loading popup data',
          'error',
        );
      },
    });
  }

  calculateBillableTotal(): void {
    this.isLoading = true;
    this.billableTotal = (this.popupGridData || [])
      .filter((item: any) => item.Billable === true)
      .reduce(
        (total: number, item: any) => total + Number(item.BillPrice || 0),
        0,
      );
    this.isLoading = false;
  }

  billableSummaryText = () => {
    if (this.isLoading) return 'Calculating...';
    return `Net Billable : AED ${this.billableTotal.toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  ReRunGrouper() {
    this.isReRunProcessing = true;
    const payload = {
      ClaimUID: this.rowData?.ClaimUID || 0,
      IsReprocess: true,
    };
    this.operationService.get_ReProcess_ClinicalDataInPopup(payload).subscribe({
      next: (res: any) => {
        if (res.flag === '1') {
          this.getClinicalDataPopupData();
          this.reRunSuccess.emit();
          this.notificationService.showNotification(
            'Grouper re-run successfully',
            'success',
          );
        }
        this.isReRunProcessing = false;
      },
      error: (err: any) => {
        console.error(err);
        this.notificationService.showNotification(
          'Error re-running grouper',
          'error',
        );
        this.isReRunProcessing = false;
      },
    });
  }

  onPopupHidden() {
    this.visible = false;
    this.visibleChange.emit(this.visible);
    this.popupGridData = [];
  }

  copyToClipboard(text: string) {
    if (!text) return;

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(
        () =>
          this.notificationService.showNotification(
            'Copied to clipboard',
            'success',
          ),
        () =>
          this.notificationService.showNotification('Failed to copy', 'error'),
      );
    } else {
      // Fallback for insecure contexts (e.g. HTTP over local IP) or older browsers
      const textArea = document.createElement('textarea');
      textArea.value = text;
      textArea.style.position = 'fixed';
      textArea.style.left = '-999999px';
      textArea.style.top = '-999999px';
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      try {
        const successful = document.execCommand('copy');
        if (successful) {
          this.notificationService.showNotification(
            'Copied to clipboard',
            'success',
          );
        } else {
          this.notificationService.showNotification('Failed to copy', 'error');
        }
      } catch (err) {
        this.notificationService.showNotification('Failed to copy', 'error');
      }
      textArea.remove();
    }
  }

  async onExportClick(e: any) {
    const workbook = new Workbook();
    const worksheet = workbook.addWorksheet('ADOC Report');

    await exportDataGrid({
      component: this.popupGrid.instance,
      worksheet: worksheet,
      customizeCell: ({ gridCell, excelCell }) => {
        if (
          gridCell?.rowType === 'data' &&
          gridCell.column?.caption === 'Billable'
        ) {
          excelCell.value = gridCell.data?.Billable === true ? 'Yes' : 'No';
        }
      },
    });

    if (e.itemData.format === 'xlsx') {
      const buffer = await workbook.xlsx.writeBuffer();
      saveAs(
        new Blob([buffer], {
          type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        }),
        'ADOC_Report.xlsx',
      );
    }

    if (e.itemData.format === 'csv') {
      const csvBuffer = await workbook.csv.writeBuffer();
      saveAs(
        new Blob([csvBuffer], { type: 'text/csv;charset=utf-8;' }),
        'ADOC_Report.csv',
      );
    }
  }

  onCellPrepared(e: any) {
    if (e.rowType === 'header') {
      e.cellElement.style.backgroundColor = 'var(--cell-header-bg)';
      e.cellElement.style.color = 'var(--cell-header-color)';
    }
  }

  onCellClick(e: any) {
    this.cellClick.emit(e);

    if (e.column.dataField === 'BillPrice') {
      if (e.data.Billable === true) {
        const payload = {
          ClaimActivityUID: e.data.ActivityUID,
        };
        this.operationService.get_price(payload).subscribe({
          next: (res: any) => {
            if (res && String(res.flag) === '1' && Array.isArray(res.data)) {
              this.dataGrid_DataSource = res.data;
              this.showDetails = true;
            } else {
              this.showDetails = false;
              this.dataGrid_DataSource = [];
              this.notificationService.showNotification(
                res?.message || 'Failed to load Price details.',
                'error',
              );
            }
          },
          error: (err: any) => {
            this.showDetails = false;
            this.dataGrid_DataSource = [];
            this.notificationService.showNotification(
              err?.error?.message ||
                err?.message ||
                'Failed to load Price details.',
              'error',
            );
          },
        });
      }
    } else if (e.column.dataField === 'ADOCClass') {
      const adocClassPrivilege =
        this.dataService.getMenuPrevilages('adoc-class');

      if (
        !adocClassPrivilege ||
        (!adocClassPrivilege.CanAdd &&
          !adocClassPrivilege.CanEdit &&
          !adocClassPrivilege.CanExport)
      ) {
        this.notificationService.showNotification(
          'You do not have privilege to open the details',
          'error',
        );
        return;
      }

      const isProcessed = this.rowData?.Status?.toLowerCase() === 'applied';
      const notInBatch = Number(this.rowData?.XMLBatchID || 0) === 0;

      if (!isProcessed) {
        this.notificationService.showNotification(
          'Cannot modify ADOC Class: Claim is not yet processed.',
          'warning',
        );
        return;
      }

      if (!notInBatch) {
        this.notificationService.showNotification(
          'Cannot modify ADOC Class: Claim is already added to an XML Batch.',
          'warning',
        );
        return;
      }

      const adocClassID = e.data.ADOCClassID;
      this.selectedActivityUID = e.data.ActivityUID;
      if (adocClassID) {
        this.isPopupProcessing = true;
        this.adocMasterService.Select_adocClass_Row_Data(adocClassID).subscribe({
          next: (res: any) => {
            this.isPopupProcessing = false;
            if (res && res.flag === '1' && res.data && res.data.length > 0) {
              this.selectedAdocClassData = res.data[0];
              this.showAdocClassEdit = true;
            } else if (res && res.data && !Array.isArray(res.data)) {
              this.selectedAdocClassData = res.data;
              this.showAdocClassEdit = true;
            } else {
              this.notificationService.showNotification(
                'ADOC Classification details not found.',
                'error',
              );
            }
          },
          error: () => {
            this.isPopupProcessing = false;
            this.notificationService.showNotification(
              'Failed to load ADOC Classification details.',
              'error',
            );
          },
        });
      }
    }
  }

  onDetailedCellPrepared(e: any) {
    if (
      e.rowType === 'data' &&
      (e.data?.ID === 100 || e.data?.Description === 'ADOC Billable')
    ) {
      e.cellElement.style.fontWeight = 'bold';
    }
  }
}

@NgModule({
  imports: [
    CommonModule,
    DxPopupModule,
    DxDataGridModule,
    DxButtonModule,
    DxDropDownButtonModule,
    DxLoadPanelModule,
    DxoSummaryModule,
    AdocClassChangePopupModule,
  ],
  declarations: [AdocDetailPopupComponent],
  exports: [AdocDetailPopupComponent],
})
export class AdocDetailPopupModule {}
