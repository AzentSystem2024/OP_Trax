import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SystemRoutingModule } from './system-routing.module';
import {
  DxButtonModule,
  DxCheckBoxModule,
  DxDataGridModule,
  DxDateBoxModule,
  DxDropDownBoxModule,
  DxDropDownButtonModule,
  DxFormModule,
  DxLoadPanelModule,
  DxLookupModule,
  DxNumberBoxModule,
  DxPopupModule,
  DxRadioGroupModule,
  DxSelectBoxModule,
  DxSwitchModule,
  DxTagBoxModule,
  DxTextBoxModule,
  DxTemplateModule,
  DxTextAreaModule,
  DxToolbarModule,
  DxTreeListModule,
  DxValidatorModule,
  DxValidationGroupModule,
  DxTabPanelModule,
} from 'devextreme-angular';
import { DxTabsModule } from 'devextreme-angular/ui/tabs';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { FormPopupModule } from 'src/app/components';
import { LibraryModule } from 'src/app/components/library/library.module';
import { AutoDownloadSettingsComponent } from 'src/app/pages/ACTIVITY/download-settings/auto-download-settings.component';
import { DownloadLogViewComponent } from 'src/app/pages/LOGS/download-log-view/download-log-view.component';
import { ChangePasswordComponent } from 'src/app/pages/PROFILE PAGES/change-password/change-password.component';
import { AboutPageComponent } from 'src/app/pages/about-page/about-page.component';
import { AppResetPasswordComponent } from 'src/app/pages/reset-password-form/reset-password-form.component';
import { AppSignInComponent } from 'src/app/pages/sign-in-form/sign-in-form.component';
import { AppSignUpComponent } from 'src/app/pages/sign-up-form/sign-up-form.component';
import { EmailLogDataComponent } from './pages/Report-Email-Schedule/email-log-data.component';
import { LicenseInfoComponent } from './pages/license-info/license-info.component';
import { PostOfficeCredentialsComponent } from './pages/post-office-credentials/post-office-credentials.component';
import { SecurityPolicyComponent } from './pages/security-policy/security-policy.component';
import { NotificationSettingsComponent } from './pages/notificarion-settings/notificarion-settings.component';


@NgModule({
  declarations: [
    LicenseInfoComponent,
    PostOfficeCredentialsComponent,
    SecurityPolicyComponent,
    NotificationSettingsComponent,
    EmailLogDataComponent,
    AppSignInComponent,
    AppSignUpComponent,
    AppResetPasswordComponent,
    ChangePasswordComponent,
    AutoDownloadSettingsComponent,
    DownloadLogViewComponent,
  ],
  imports: [
    CommonModule,
    SystemRoutingModule,
    AboutPageComponent,
    FormPopupModule,
    LibraryModule,
    DxDataGridModule,
    DxButtonModule,
    DxDropDownButtonModule,
    DxDateBoxModule,
    DxDropDownBoxModule,
    DxSelectBoxModule,
    DxTextBoxModule,
    DxLookupModule,
    DxLoadPanelModule,
    DxPopupModule,
    DxFormModule,
    DxCheckBoxModule,
    DxSwitchModule,
    DxTagBoxModule,
    DxNumberBoxModule,
    DxRadioGroupModule,
    DxTemplateModule,
    DxTextAreaModule,
    DxValidatorModule,
    DxValidationGroupModule,
    DxTabPanelModule,
    DxTabsModule,
    DxHtmlEditorModule,
    DxToolbarModule,
    DxTreeListModule,
  ],
  exports: [
    LicenseInfoComponent,
    PostOfficeCredentialsComponent,
    SecurityPolicyComponent,
    NotificationSettingsComponent,
  ],
})
export class SystemModule { }
