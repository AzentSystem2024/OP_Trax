import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuardService } from 'src/app/services';
import { SideNavOuterToolbarComponent } from 'src/app/layouts';
import { SecurityPolicyComponent } from './pages/security-policy/security-policy.component';
import { PostOfficeCredentialsComponent } from './pages/post-office-credentials/post-office-credentials.component';
import { LicenseInfoComponent } from './pages/license-info/license-info.component';
import { NotificationSettingsComponent } from './pages/notificarion-settings/notificarion-settings.component';
import { EmailLogDataComponent } from './pages/Report-Email-Schedule/email-log-data.component';
import { AutoDownloadSettingsComponent } from 'src/app/pages/ACTIVITY/download-settings/auto-download-settings.component';
import { DownloadLogViewComponent } from 'src/app/pages/LOGS/download-log-view/download-log-view.component';
import { ChangePasswordComponent } from 'src/app/pages/PROFILE PAGES/change-password/change-password.component';
import { AppSignInComponent } from 'src/app/pages/sign-in-form/sign-in-form.component';
import { AppSignUpComponent } from 'src/app/pages/sign-up-form/sign-up-form.component';
import { AppResetPasswordComponent } from 'src/app/pages/reset-password-form/reset-password-form.component';
import { AboutPageComponent } from 'src/app/pages/about-page/about-page.component';

const routes: Routes = [
  {
    path: '',
    component: SideNavOuterToolbarComponent,
    children: [
      { path: 'post-office-credentials', component: PostOfficeCredentialsComponent, canActivate: [AuthGuardService] },
      { path: 'security-policy', component: SecurityPolicyComponent, canActivate: [AuthGuardService] },
      { path: 'license-info-page', component: LicenseInfoComponent, canActivate: [AuthGuardService] },
      { path: 'notification-settings-page', component: NotificationSettingsComponent, canActivate: [AuthGuardService] },
      { path: 'Email-Log-Scheduling', component: EmailLogDataComponent, canActivate: [AuthGuardService] },
      { path: 'change-password', component: ChangePasswordComponent },
      { path: 'sign-in-form', component: AppSignInComponent, canActivate: [AuthGuardService] },
      { path: 'sign-up-form', component: AppSignUpComponent, canActivate: [AuthGuardService] },
      { path: 'reset-password-form', component: AppResetPasswordComponent, canActivate: [AuthGuardService] },
      { path: 'Auto-Download-Settings-Page', component: AutoDownloadSettingsComponent, canActivate: [AuthGuardService] },
      { path: 'download-log-view-page', component: DownloadLogViewComponent, canActivate: [AuthGuardService] },
      { path: 'about', component: AboutPageComponent, canActivate: [AuthGuardService] },
    ],
  },
  {
    path: '**',
    redirectTo: 'Home',
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SystemRoutingModule { }
