import { CommonModule } from '@angular/common';
import {
  Component,
  EventEmitter,
  Input,
  NgModule,
  Output,
  ViewChild,
  OnChanges,
  SimpleChanges,
  OnInit,
} from '@angular/core';
import {
  DxFormModule,
  DxPopupModule,
  DxButtonModule,
  DxTextBoxModule,
  DxSelectBoxModule,
  DxCheckBoxModule,
  DxNumberBoxModule,
  DxFormComponent,
} from 'devextreme-angular';
import { AuthService } from 'src/app/services/auth.service';
import { MasterLookupService } from 'src/app/features/masters/services/master-lookup.service';
import { OperationReportService } from 'src/app/features/reports/services/operation-report.service';
import validationEngine from 'devextreme/ui/validation_engine';
import { NotificationService } from 'src/app/services/notification.service';
import { AdocMasterService } from 'src/app/features/masters/services/adoc-master.service';

@Component({
  selector: 'app-adoc-class-change-popup',
  templateUrl: './adoc-class-change-popup.component.html',
  styleUrls: ['./adoc-class-change-popup.component.scss'],
})
export class AdocClassChangePopupComponent implements OnChanges, OnInit {
  @ViewChild('editForm', { static: false }) editForm!: DxFormComponent;

  @Input() visible: boolean = false;
  @Input() formData: any = null;
  @Input() adocCategoryList: any[] = [];
  @Input() claimActivityUID: number = 0;

  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() saved = new EventEmitter<any>();
  adocClassList: any[] = [];

  editData: any = {};

  constructor(
    private adocMasterService: AdocMasterService,
    private masterLookupService: MasterLookupService,
    private operationService: OperationReportService,
    private authService: AuthService,
    private notificationService: NotificationService,
  ) {}

  ngOnInit(): void {
    this.masterLookupService.Get_GropDown('ADOC_CLASS').subscribe((res: any) => {
      if (res) {
        this.adocClassList = res;
      }
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['formData'] && changes['formData'].currentValue) {
      this.editData = { ...this.formData };
    }
  }

  onPopupHiding() {
    this.visibleChange.emit(false);
  }

  onAdocClassChanged = (e: any) => {
    const adocClassID = e.value;
    console.log('adocClassID', adocClassID);
    if (adocClassID) {
      this.adocMasterService.Select_adocClass_Row_Data(adocClassID).subscribe({
        next: (res: any) => {
          if (res && res.flag === '1' && res.data && res.data.length > 0) {
            this.editData = { ...res.data[0] };
          } else if (res && res.data && !Array.isArray(res.data)) {
            this.editData = { ...res.data };
          } else {
            this.notificationService.showNotification(
              'ADOC Classification details not found.',
              'error',
            );
          }
        },
        error: () => {
          this.notificationService.showNotification(
            'Failed to load ADOC Classification details.',
            'error',
          );
        },
      });
    }
  };

  onSave() {
    const result = validationEngine.validateGroup('adocClassChangeValidation');
    if (!result.isValid) {
      this.notificationService.showNotification(
        'Please fill all required fields',
        'warning',
      );
      return;
    }

    if (!this.editData.ClassName?.trim() || !this.editData.GroupID) {
      this.notificationService.showNotification(
        'Please fill all required fields',
        'warning',
      );
      return;
    }

    const logData =
      this.authService?.getUserData() ||
      JSON.parse(localStorage.getItem('logData') || '{}');
    const userId =
      logData?.UserID ||
      logData?.UserId ||
      sessionStorage.getItem('UserID') ||
      0;
    const sessionId = logData?.SessionID || logData?.SessionId || 0;

    const payload = {
      UserID: Number(userId),
      SessionID: Number(sessionId),
      ClaimActivityUID: this.claimActivityUID,
      NewADOCClassID: this.editData.ID,
      OldADOCClassID: this.formData?.ID,
    };

    this.operationService.updateADOCClass(payload).subscribe((res: any) => {
      if (res && res.flag === '1') {
        this.notificationService.showNotification(
          res.message || `Data updated successfully`,
          'success',
        );
        this.saved.emit();
        this.visible = false;
        this.visibleChange.emit(false);
      } else {
        this.notificationService.showNotification(
          res?.message || `Your Data Not Saved`,
          'error',
        );
      }
    });
  }
}

@NgModule({
  imports: [
    CommonModule,
    DxFormModule,
    DxPopupModule,
    DxButtonModule,
    DxTextBoxModule,
    DxSelectBoxModule,
    DxCheckBoxModule,
    DxNumberBoxModule,
  ],
  declarations: [AdocClassChangePopupComponent],
  exports: [AdocClassChangePopupComponent],
})
export class AdocClassChangePopupModule {}
