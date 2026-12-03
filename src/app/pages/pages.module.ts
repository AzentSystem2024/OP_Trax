import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import {
  DxButtonModule,
  DxCheckBoxModule,
  DxDataGridModule,
  DxDateBoxModule,
  DxDropDownBoxModule,
  DxDropDownButtonModule,
  DxFormModule,
  DxLookupModule,
  DxNumberBoxModule,
  DxPopupModule,
  DxSelectBoxModule,
  DxTagBoxModule,
  DxTextAreaModule,
  DxTextBoxModule,
  DxToolbarModule,
  DxTreeListModule,
  DxValidationGroupModule,
  DxValidatorModule,
} from 'devextreme-angular';
import { FormPopupModule } from 'src/app/components';
import { LibraryModule } from 'src/app/components/library/library.module';
import { AutoDownloadSettingsComponent } from './ACTIVITY/download-settings/auto-download-settings.component';
import { ChangePasswordComponent } from './PROFILE PAGES/change-password/change-password.component';
import { DownloadLogViewComponent } from './LOGS/download-log-view/download-log-view.component';
import { AppResetPasswordComponent } from './reset-password-form/reset-password-form.component';
import { AppSignInComponent } from './sign-in-form/sign-in-form.component';
import { AppSignUpComponent } from './sign-up-form/sign-up-form.component';

@NgModule({
  declarations: [
    AppSignInComponent,
    AppSignUpComponent,
    AppResetPasswordComponent,
    ChangePasswordComponent,
    AutoDownloadSettingsComponent,
    DownloadLogViewComponent,
  ],
  imports: [
    CommonModule,
    LibraryModule,
    FormPopupModule,
    DxButtonModule,
    DxCheckBoxModule,
    DxDataGridModule,
    DxDateBoxModule,
    DxDropDownBoxModule,
    DxDropDownButtonModule,
    DxFormModule,
    DxLookupModule,
    DxNumberBoxModule,
    DxPopupModule,
    DxSelectBoxModule,
    DxTagBoxModule,
    DxTextAreaModule,
    DxTextBoxModule,
    DxToolbarModule,
    DxTreeListModule,
    DxValidationGroupModule,
    DxValidatorModule,
  ],
  exports: [
    AppSignInComponent,
    AppSignUpComponent,
    AppResetPasswordComponent,
    ChangePasswordComponent,
    AutoDownloadSettingsComponent,
    DownloadLogViewComponent,
  ],
})
export class PagesModule {}