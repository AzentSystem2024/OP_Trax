import { APP_INITIALIZER, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { DxButtonModule, DxFormModule, DxSelectBoxModule, DxTextBoxModule } from 'devextreme-angular';
import { AppComponent } from './app.component';
import { SideNavOuterToolbarModule, SingleCardModule } from './layouts';
import { LibraryModule } from './components/library/library.module';
import {
  HTTP_INTERCEPTORS,
  HttpClientModule,
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import { AuthService, ScreenService, AppInfoService } from './shared';
import { UnauthenticatedContentModule } from './layouts/unauthenticated-content/unauthenticated-content';
import { AppRoutingModule } from './app-routing.module';
import { ThemeService } from './shared';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TwoStepVerificationComponent } from './components/library/two-step-verification/two-step-verification.component';
import { MastersModule, MastersPopupsModule } from './features/masters/masters.module';
import { ResetPasswordModule } from './features/system/pages/security-policy/pop-up-pages/reset-password/reset-password.component';
import { PopupsModule } from './pages/POP-UP_PAGES/popups.module';
import { RouteReuseStrategy } from '@angular/router';
import { CustomReuseStrategy } from './custom-reuse-strategy';
import { AuthInterceptor } from './services/auth.interceptor';

import { ConfigService } from './services/config.service';
import { HomeModule } from './features/home/home.module';
import { OperationModule } from './features/operation/operation.module';
import{ ReportsModule } from './features/reports/reports.module';
import { SystemModule } from './features/system/system.module';


export function initializeApp(configService: ConfigService) {
  return () => configService.load(); // Angular waits for this before bootstrapping
}
@NgModule({
  declarations: [AppComponent, TwoStepVerificationComponent],
  imports: [
    LibraryModule,
    BrowserModule,
    SideNavOuterToolbarModule,
    SingleCardModule,
    UnauthenticatedContentModule,
    AppRoutingModule,
    DxSelectBoxModule,
    DxButtonModule,
    DxTextBoxModule,
    HomeModule,
    OperationModule,
    DxFormModule,
    ReactiveFormsModule,
    FormsModule,
    MastersModule,
    MastersPopupsModule,
    ResetPasswordModule,
    PopupsModule,
    ReportsModule,
    SystemModule,
  ],
  providers: [
    AuthService,
    ScreenService,
    AppInfoService,
    ThemeService,
    { provide: RouteReuseStrategy, useClass: CustomReuseStrategy },
    { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true },
    ConfigService,
    {
      provide: APP_INITIALIZER,
      useFactory: initializeApp,
      deps: [ConfigService],
      multi: true,
    },
    provideHttpClient(withInterceptorsFromDi()),
  ],
  bootstrap: [AppComponent],
})
export class AppModule { }
