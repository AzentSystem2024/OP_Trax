import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/shared';
import { DataService } from 'src/app/services/data.service';

@Component({
  selector: 'app-license-registration-page',
  template: `
    <app-license-registration
      [visible]="isPopupVisible"
      [productKey]="productKey"
      (visibleChange)="onVisibleChange($event)"
      (registered)="onRegistered()"
      (cancelled)="onCancelled()"
    ></app-license-registration>
  `,
})
export class LicenseRegistrationPageComponent implements OnInit {
  isPopupVisible: boolean = true;
  productKey: string = 'AEIM-ZZZE-ZKZE-VZCG';

  constructor(
    private authService: AuthService,
    private dataService: DataService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    const version = this.dataService.get_version();
    this.authService.initializeProject(version).subscribe({
      next: (res: any) => {
        this.productKey =
          res?.PRODUCT_KEY ||
          res?.ProductKey ||
          res?.product_key ||
          this.productKey;
      },
      error: () => {},
    });
  }

  onVisibleChange(visible: boolean): void {
    this.isPopupVisible = visible;
    if (!visible) {
      this.router.navigate(['/system/license-info-page']);
    }
  }

  onRegistered(): void {
    this.isPopupVisible = false;
    this.router.navigate(['/system/license-info-page']);
  }

  onCancelled(): void {
    this.isPopupVisible = false;
    this.router.navigate(['/system/license-info-page']);
  }
}
