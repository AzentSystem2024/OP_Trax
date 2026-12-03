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
import { ResetPasswordModule } from './features/system/pages/security-policy/pop-up-pages/reset-password/reset-password.component';
import { PopupsModule } from './pages/POP-UP_PAGES/popups.module';
import { RouteReuseStrategy } from '@angular/router';
import { CustomReuseStrategy } from './custom-reuse-strategy';
import { AuthInterceptor } from './services/auth.interceptor';

import { ConfigService } from './services/config.service';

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
    DxFormModule,
    ReactiveFormsModule,
    FormsModule,
    ResetPasswordModule,
    PopupsModule,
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
