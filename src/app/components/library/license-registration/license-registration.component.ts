import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
} from '@angular/core';
import notify from 'devextreme/ui/notify';
import { AuthService } from 'src/app/shared';
import { DataService } from 'src/app/services/data.service';

@Component({
  selector: 'app-license-registration',
  templateUrl: './license-registration.component.html',
  styleUrls: ['./license-registration.component.scss'],
})
export class LicenseRegistrationComponent implements OnInit, OnChanges {
  @Input() visible: boolean = false;
  @Input() productKey: string = 'AEIM-ZZZE-ZKZE-VZCG';
  @Output() registered = new EventEmitter<any>();
  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() proceed = new EventEmitter<any>();
  @Output() cancelled = new EventEmitter<void>();

  customerKey: string = '';
  errorMessage: string = '';
  isSubmitting: boolean = false;
  isProceeding: boolean = false;

  // Post-registration details
  isRegistered: boolean = false;
  registrationData: any = null;

  constructor(
    private authService: AuthService,
    private dataService: DataService,
  ) {}

  ngOnInit(): void {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['visible']) {
      if (
        changes['visible'].currentValue &&
        !changes['visible'].previousValue &&
        !this.isRegistered
      ) {
        this.errorMessage = '';
      }
    }
  }

  onSubmit(): void {
    const trimmed = (this.customerKey || '').trim();
    if (!trimmed) {
      this.errorMessage = 'License Key is required.';
      notify({
        message: 'Please enter a valid License Key',
        type: 'error',
        displayTime: 3000,
        position: { at: 'top center', my: 'top center' },
      });
      return;
    }

    this.errorMessage = '';
    this.isSubmitting = true;
    const version = this.dataService.get_version();

    this.authService
      .registerLicense(trimmed, this.productKey, false, version)
      .subscribe({
        next: (response: any) => {
          this.isSubmitting = false;
          if (
            response &&
            (response.flag === 0 ||
              response.flag === '0' ||
              response.success === false ||
              response.isOk === false ||
              response.error)
          ) {
            const errorText =
              response.message ||
              response.msg ||
              'Invalid License Key. Please check and try again.';
            this.errorMessage = errorText;
            notify({
              message: errorText,
              type: 'error',
              displayTime: 3500,
              position: { at: 'top center', my: 'top center' },
            });
            return;
          }

          let facilities =
            response?.FacilityInfo || response?.facilityInfo || [];
          if (typeof facilities === 'string') {
            try {
              facilities = JSON.parse(facilities);
            } catch (e) {
              facilities = [];
            }
          }

          this.registrationData = {
            CUSTOMER_KEY:
              response?.CUSTOMER_KEY ||
              response?.CustomerKey ||
              response?.customer_key ||
              trimmed,
            CUST_NAME:
              response?.CUST_NAME ||
              response?.CustName ||
              response?.CustomerName ||
              response?.cust_name ||
              '',
            PRODUCT_KEY:
              response?.PRODUCT_KEY ||
              response?.ProductKey ||
              response?.product_key ||
              this.productKey,
            FacilityInfo: facilities,
          };

          if (this.registrationData.CUST_NAME) {
            try {
              const existing = JSON.parse(
                localStorage.getItem('logData') || '{}',
              );
              existing.CustomerName = this.registrationData.CUST_NAME;
              localStorage.setItem('logData', JSON.stringify(existing));
            } catch (e) {}
          }

          this.isRegistered = true;
        },
        error: (err: any) => {
          this.isSubmitting = false;
          const errorText =
            err?.error?.message ||
            err?.message ||
            'Failed to register license. Please check your key or contact your administrator.';
          this.errorMessage = errorText;
          notify({
            message: errorText,
            type: 'error',
            displayTime: 4000,
            position: { at: 'top center', my: 'top center' },
          });
        },
      });
  }

  formatExpiryDate(val: any): string {
    if (!val) return '—';
    const str = String(val).trim();
    if ((str.includes('-') || str.includes('/')) && !isNaN(Date.parse(str))) {
      try {
        const d = new Date(str);
        return d.toLocaleDateString('en-GB', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        });
      } catch (e) {
        return str;
      }
    }
    return str;
  }

  onProceed(): void {
    if (this.isProceeding) return;

    const customerKey =
      this.registrationData?.CUSTOMER_KEY ||
      this.registrationData?.CustomerKey ||
      this.customerKey;
    const productKey =
      this.registrationData?.PRODUCT_KEY ||
      this.registrationData?.ProductKey ||
      this.productKey;
    const version = this.dataService.get_version();

    this.isProceeding = true;

    this.authService
      .registerLicense(customerKey, productKey, true, version)
      .subscribe({
        next: (response: any) => {
          this.isProceeding = false;
          if (
            response &&
            (response.flag === 0 ||
              response.flag === '0' ||
              response.success === false ||
              response.isOk === false ||
              response.error)
          ) {
            const errorText =
              response.message ||
              response.msg ||
              'Failed to activate license. Please try again.';
            notify({
              message: errorText,
              type: 'error',
              displayTime: 3500,
              position: { at: 'top center', my: 'top center' },
            });
            return;
          }

          notify({
            message: 'License registered successfully',
            type: 'success',
            displayTime: 3000,
            position: { at: 'top center', my: 'top center' },
          });

          const custName =
            response?.CUST_NAME ||
            response?.CustName ||
            response?.CustomerName ||
            this.registrationData?.CUST_NAME;

          if (custName) {
            try {
              const existing = JSON.parse(
                localStorage.getItem('logData') || '{}',
              );
              existing.CustomerName = custName;
              localStorage.setItem('logData', JSON.stringify(existing));
            } catch (e) {}
          }

          this.visible = false;
          this.visibleChange.emit(false);
          this.registered.emit(customerKey);
          this.proceed.emit(response || this.registrationData);
        },
        error: (err: any) => {
          this.isProceeding = false;
          const errorText =
            err?.error?.message ||
            err?.message ||
            'Failed to activate license. Please contact your administrator.';
          notify({
            message: errorText,
            type: 'error',
            displayTime: 4000,
            position: { at: 'top center', my: 'top center' },
          });
        },
      });
  }

  onCancel(): void {
    if (this.isProceeding) return;
    this.isRegistered = false;
    this.errorMessage = '';
    this.cancelled.emit();
  }

  onContinue(): void {
    this.onProceed();
  }
}
