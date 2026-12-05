import { CommonModule } from '@angular/common';
import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import {
  DxAccordionModule,
  DxButtonModule,
  DxDataGridModule,
  DxDateBoxModule,
  DxDropDownButtonModule,
  DxFileUploaderModule,
  DxFormModule,
  DxListModule,
  DxLoadIndicatorModule,
  DxLoadPanelModule,
  DxNumberBoxModule,
  DxPopupModule,
  DxScrollViewModule,
  DxSelectBoxModule,
  DxTabPanelModule,
  DxTextAreaModule,
  DxTextBoxModule,
  DxToolbarModule,
  DxTooltipModule,
  DxTreeViewModule,
  DxValidationGroupModule,
  DxValidatorModule,
} from 'devextreme-angular';
import { ApplyPipeModule } from 'src/app/pipes/apply.pipe';
import { ContactStatusComponent } from '../utils/contact-status/contact-status.component';
import { FormPhotoComponent } from '../utils/form-photo/form-photo.component';
import { FormPopupComponent } from '../utils/form-popup/form-popup.component';
import { FormTextboxComponent } from '../utils/form-textbox.component';
import { OpportunityTileComponent } from '../utils/opportunity-tile/opportunity-tile.component';
import { AppFooterComponent } from './app-footer/app-footer.component';
import { AppHeaderComponent } from './app-header/app-header.component';
import { CardActivitiesComponent } from './card-activities/card-activities.component';
import { CardAnalyticsComponent } from './card-analytics/card-analytics.component';
import { CardAuthComponent } from './card-auth/card-auth.component';
import { CardMenuComponent } from './card-menu/card-menu.component';
import { CardMessagesComponent } from './card-messages/card-messages.component';
import { CardNotesComponent } from './card-notes/card-notes.component';
import { CardOpportunitiesComponent } from './card-opportunities/card-opportunities.component';
import { CardTasksComponent } from './card-tasks/card-tasks.component';
import { ChangePasswordFormComponent } from './change-password-form/change-password-form.component';
import { ChangeProfilePasswordFormComponent } from './change-profile-password-form/change-profile-password-form.component';
import { ContactPanelComponent } from './contact-panel/contact-panel.component';
import { CreateAccountFormComponent } from './create-account-form/create-account-form.component';
import { LicenseRegistrationComponent } from './license-registration/license-registration.component';
import { LoginFormComponent } from './login-form/login-form.component';
import { LoginOauthComponent } from './login-oauth/login-oauth.component';
import { PasswordTextBoxComponent } from './password-text-box/password-text-box.component';
import { PicturedItemSelectBoxComponent } from './pictured-item-select-box/pictured-item-select-box.component';
import { ProfileCardComponent } from './profile-card/profile-card.component';
import { ResetPasswordFormComponent } from './reset-password-form/reset-password-form.component';
import { SideNavigationMenuComponent } from './side-navigation-menu/side-navigation-menu.component';
import { StatusIndicatorComponent } from './status-indicator/status-indicator.component';
import { StatusSelectBoxComponent } from './status-select-box/status-select-box.component';
import { TaskListGridComponent } from './task-list-grid/task-list-grid.component';
import { ThemeSwitcherComponent } from './theme-switcher/theme-switcher.component';
import { TickerCardComponent } from './ticker-card/ticker-card.component';
import { UserAvatarComponent } from './user-avatar/user-avatar.component';
import { UserMenuSectionComponent } from './user-menu-section/user-menu-section.component';
import { UserPanelComponent } from './user-panel/user-panel.component';

const uiComponents = [
  AppFooterComponent,
  AppHeaderComponent,
  CardActivitiesComponent,
  CardAnalyticsComponent,
  CardAuthComponent,
  CardMenuComponent,
  CardMessagesComponent,
  CardNotesComponent,
  CardOpportunitiesComponent,
  CardTasksComponent,
  ChangePasswordFormComponent,
  ChangeProfilePasswordFormComponent,
  ContactPanelComponent,
  CreateAccountFormComponent,
  LicenseRegistrationComponent,
  LoginFormComponent,
  LoginOauthComponent,
  PasswordTextBoxComponent,
  PicturedItemSelectBoxComponent,
  ProfileCardComponent,
  ResetPasswordFormComponent,
  SideNavigationMenuComponent,
  StatusIndicatorComponent,
  StatusSelectBoxComponent,
  TaskListGridComponent,
  ThemeSwitcherComponent,
  TickerCardComponent,
  UserAvatarComponent,
  UserMenuSectionComponent,
  UserPanelComponent,
  ContactStatusComponent,
  FormPhotoComponent,
  FormPopupComponent,
  FormTextboxComponent,
  OpportunityTileComponent,
];

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    DxAccordionModule,
    DxButtonModule,
    DxDataGridModule,
    DxDateBoxModule,
    DxDropDownButtonModule,
    DxFileUploaderModule,
    DxFormModule,
    DxListModule,
    DxLoadIndicatorModule,
    DxLoadPanelModule,
    DxNumberBoxModule,
    DxPopupModule,
    DxScrollViewModule,
    DxSelectBoxModule,
    DxTabPanelModule,
    DxTextAreaModule,
    DxTextBoxModule,
    DxToolbarModule,
    DxTooltipModule,
    DxTreeViewModule,
    DxValidationGroupModule,
    DxValidatorModule,
    ApplyPipeModule,
  ],
  declarations: uiComponents,
  exports: uiComponents,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class LibraryModule {}
