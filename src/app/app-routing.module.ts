import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import {
  LoginFormComponent,
  ResetPasswordFormComponent,
  CreateAccountFormComponent,
  ChangePasswordFormComponent,
} from './components';
import { AuthGuardService } from './shared';
import {
  SideNavOuterToolbarComponent,
  UnauthenticatedContentComponent,
} from './layouts';
import { TwoStepVerificationComponent } from './components/library/two-step-verification/two-step-verification.component';

const legacyFeaturePaths: Record<string, string> = {
  'clinician-major': 'masters/clinician-major',
  'clinician-profession': 'masters/clinician-profession',
  'clinician-category': 'masters/clinician-category',
  clinicians: 'masters/clinicians',
  'user-levels-Master': 'masters/user-levels-Master',
  user: 'masters/user',
  'cpt-master-page': 'masters/cpt-master-page',
  'cpt-type': 'masters/cpt-type',
  'costing-department-allocation': 'masters/costing-department-allocation',
  speciality: 'masters/speciality',
  'facility-page': 'masters/facility-page',
  'facility-group-page': 'masters/facility-group-page',
  'facility-type': 'masters/facility-type',
  'facility-region-page': 'masters/facility-region-page',
  'import-master-data': 'masters/import-master-data',
  department: 'masters/department',
  'sub-department': 'masters/sub-department',
  'adoc-class': 'masters/adoc-class',
  'icd-adoc-mapping': 'masters/icd-adoc-mapping',
  'specialty-adoc-mapping': 'masters/specialty-adoc-mapping',
  'specialty-ADOC-mapping': 'masters/specialty-ADOC-mapping',
  'icd-master': 'masters/icd-master',
  'adoc-group': 'masters/adoc-group',
  'adoc-counting-rules': 'masters/adoc-counting-rules',
  'custom-rules': 'masters/custom-rules',
  'exclusion-inclusion': 'masters/exclusion-inclusion',
  price: 'masters/price',
  'facility-multiplier': 'masters/facility-multiplier',
  'cpt-weightage': 'masters/cpt-weightage',
  'insurance-master': 'masters/insurance-master',
  'clinical-data': 'operation/clinical-data',
  'download-from-facility': 'operation/download-from-facility',
  'xml-batch': 'operation/xml-batch',
  'grouping-details-report': 'reports/grouping-details-report',
  'post-office-credentials': 'system/post-office-credentials',
  'security-policy': 'system/security-policy',
  'license-info-page': 'system/license-info-page',
  'license-registration': 'system/license-registration',
  'notification-settings-page': 'system/notification-settings-page',
  'Email-Log-Scheduling': 'system/Email-Log-Scheduling',
  'change-password': 'system/change-password',
  'sign-in-form': 'system/sign-in-form',
  'sign-up-form': 'system/sign-up-form',
  'reset-password-form': 'system/reset-password-form',
  'Auto-Download-Settings-Page': 'system/Auto-Download-Settings-Page',
  'download-log-view-page': 'system/download-log-view-page',
  about: 'system/about',
};

const legacyFeatureRoutes: Routes = Object.entries(legacyFeaturePaths).map(
  ([path, redirectTo]) => ({
    path,
    redirectTo,
    pathMatch: 'full',
  }),
);

const routes: Routes = [
  {
    path: '',
    redirectTo: 'auth/login',
    pathMatch: 'full',
  },
  {
    path: 'auth',
    component: UnauthenticatedContentComponent,
    children: [
      {
        path: 'login',
        component: LoginFormComponent,
      },
      {
        path: 'reset-password',
        component: ResetPasswordFormComponent,
        canActivate: [AuthGuardService],
      },
      {
        path: 'create-account',
        component: CreateAccountFormComponent,
        canActivate: [AuthGuardService],
      },
      {
        path: 'change-password/:recoveryCode',
        component: ChangePasswordFormComponent,
        canActivate: [AuthGuardService],
      },
      {
        path: 'two-step-verification',
        component: TwoStepVerificationComponent,
        canActivate: [AuthGuardService],
      },
      {
        path: '**',
        redirectTo: 'login',
        pathMatch: 'full',
      },
    ],
  },
  {
    path: 'analytics-dashboard',
    redirectTo: 'home/analytics-dashboard',
    pathMatch: 'full',
  },
  {
    path: 'dashboard',
    redirectTo: 'home/dashboard',
    pathMatch: 'full',
  },
  {
    path: 'Home',
    redirectTo: 'home/Home',
    pathMatch: 'full',
  },
  ...legacyFeatureRoutes,
  {
    path: '',
    component: SideNavOuterToolbarComponent,
    canActivate: [AuthGuardService],
    children: [
      {
        path: 'home',
        loadChildren: () =>
          import('./features/home/home.module').then((m) => m.HomeModule),
      },
      {
        path: 'masters',
        loadChildren: () =>
          import('./features/masters/masters.module').then(
            (m) => m.MastersModule,
          ),
      },
      {
        path: 'operation',
        loadChildren: () =>
          import('./features/operation/operation.module').then(
            (m) => m.OperationModule,
          ),
      },
      {
        path: 'reports',
        loadChildren: () =>
          import('./features/reports/reports.module').then(
            (m) => m.ReportsModule,
          ),
      },
      {
        path: 'system',
        loadChildren: () =>
          import('./features/system/system.module').then(
            (m) => m.SystemModule,
          ),
      },
    ],
  },
  {
    path: '**',
    redirectTo: 'home/Home',
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { useHash: true })],
  providers: [AuthGuardService],
  exports: [RouterModule],
})
export class AppRoutingModule {}
