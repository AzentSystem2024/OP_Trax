import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import {
  DxButtonModule,
  DxCalendarModule,
  DxChartModule,
  DxDateBoxModule,
  DxDropDownButtonModule,
  DxFileUploaderModule,
  DxToolbarModule,
} from 'devextreme-angular';
import { DxBulletModule } from 'devextreme-angular/ui/bullet';
import { DxDataGridModule } from 'devextreme-angular/ui/data-grid';
import { DxFunnelModule } from 'devextreme-angular/ui/funnel';
import { DxPieChartModule } from 'devextreme-angular/ui/pie-chart';
import { DxRangeSelectorModule } from 'devextreme-angular/ui/range-selector';
import { DxoValueAxisModule } from 'devextreme-angular/ui/nested';
import { DxVectorMapModule } from 'devextreme-angular/ui/vector-map';
import { LibraryModule } from '../library/library.module';
import { ContactStatusComponent } from './contact-status/contact-status.component';
import { ConversionCardComponent } from './conversion-card/conversion-card.component';
import { ConversionTickerComponent } from './conversion-ticker/conversion-ticker.component';
import { FormDateboxComponent } from './form-datebox/form-datebox.component';
import { FormPhotoComponent } from './form-photo/form-photo.component';
import { FormPhotoUploaderComponent } from './form-photo-uploader/form-photo-uploader.component';
import { FormPopupComponent } from './form-popup/form-popup.component';
import { FormTextboxComponent } from './form-textbox.component';
import { LeadsTickerComponent } from './leads-ticker/leads-ticker.component';
import { OpportunitiesTickerComponent } from './opportunities-ticker/opportunities-ticker.component';
import { OpportunityTileComponent } from './opportunity-tile/opportunity-tile.component';
import { RevenueAnalysisByStatesCardComponent } from './revenue-analysis-by-states-card/revenue-analysis-by-states-card.component';
import { RevenueAnalysisCardComponent } from './revenue-analysis-card/revenue-analysis-card.component';
import { RevenueCardComponent } from './revenue-card/revenue-card.component';
import { RevenueSnapshotByStatesCardComponent } from './revenue-snapshot-by-states-card/revenue-snapshot-by-states-card.component';
import { RevenueSnapshotCardComponent } from './revenue-snapshot-card/revenue-snapshot-card.component';
import { RevenueTotalTickerComponent } from './revenue-total-ticker/revenue-total-ticker.component';
import { SalesByRangeCardComponent } from './sales-by-range-card/sales-by-range-card.component';
import { SalesMapCardComponent } from './sales-map-card/sales-map-card.component';
import { SalesPerformanceCardComponent } from './sales-performance-card/sales-performance-card.component';
import { SalesRangeCardComponent } from './sales-range-card/sales-range-card.component';
import { ToolbarFormComponent } from './toolbar-form/toolbar-form.component';

@NgModule({
  imports: [LibraryModule],
  exports: [ContactStatusComponent],
})
export class ContactStatusModule {}

@NgModule({
  imports: [LibraryModule],
  exports: [FormTextboxComponent],
})
export class FormTextboxModule {}

@NgModule({
  imports: [LibraryModule],
  exports: [FormPhotoComponent],
})
export class FormPhotoModule {}

@NgModule({
  imports: [LibraryModule],
  exports: [FormPopupComponent],
})
export class FormPopupModule {}

@NgModule({
  imports: [LibraryModule],
  exports: [OpportunityTileComponent],
})
export class OpportunityTileModule {}

@NgModule({
  imports: [
    CommonModule,
    LibraryModule,
    DxFunnelModule,
  ],
  declarations: [ConversionCardComponent],
  exports: [ConversionCardComponent],
})
export class ConversionCardModule {}

@NgModule({
  imports: [CommonModule, LibraryModule],
  declarations: [ConversionTickerComponent],
  exports: [ConversionTickerComponent],
})
export class ConversionTickerModule {}

@NgModule({
  imports: [
    DxCalendarModule,
    DxDropDownButtonModule,
    DxDateBoxModule,
    CommonModule,
  ],
  exports: [FormDateboxComponent],
  declarations: [FormDateboxComponent],
})
export class FormItemDateModule {}

@NgModule({
  imports: [CommonModule, DxFileUploaderModule],
  declarations: [FormPhotoUploaderComponent],
  exports: [FormPhotoUploaderComponent],
})
export class FormPhotoUploaderModule {}

@NgModule({
  imports: [CommonModule, LibraryModule],
  declarations: [LeadsTickerComponent],
  exports: [LeadsTickerComponent],
})
export class LeadsTickerModule {}

@NgModule({
  imports: [CommonModule, LibraryModule],
  declarations: [OpportunitiesTickerComponent],
  exports: [OpportunitiesTickerComponent],
})
export class OpportunitiesTickerModule {}

@NgModule({
  imports: [
    LibraryModule,
    DxDataGridModule,
    DxBulletModule,
  ],
  declarations: [RevenueAnalysisByStatesCardComponent],
  exports: [RevenueAnalysisByStatesCardComponent],
})
export class RevenueAnalysisByStatesCardModule {}

@NgModule({
  imports: [
    LibraryModule,
    DxDataGridModule,
    DxBulletModule,
  ],
  declarations: [RevenueAnalysisCardComponent],
  exports: [RevenueAnalysisCardComponent],
})
export class RevenueAnalysisCardModule {}

@NgModule({
  imports: [LibraryModule, DxChartModule],
  declarations: [RevenueCardComponent],
  exports: [RevenueCardComponent],
})
export class RevenueCardModule {}

@NgModule({
  imports: [LibraryModule, DxPieChartModule],
  declarations: [RevenueSnapshotByStatesCardComponent],
  exports: [RevenueSnapshotByStatesCardComponent],
})
export class RevenueSnapshotByStatesCardModule {}

@NgModule({
  imports: [LibraryModule, DxPieChartModule],
  declarations: [RevenueSnapshotCardComponent],
  exports: [RevenueSnapshotCardComponent],
})
export class RevenueSnapshotCardModule {}

@NgModule({
  imports: [CommonModule, LibraryModule],
  declarations: [RevenueTotalTickerComponent],
  exports: [RevenueTotalTickerComponent],
})
export class RevenueTotalTickerModule {}

@NgModule({
  imports: [
    LibraryModule,
    DxPieChartModule,
    DxChartModule,
    DxoValueAxisModule,
  ],
  declarations: [SalesByRangeCardComponent],
  exports: [SalesByRangeCardComponent],
})
export class SalesByRangeCardModule {}

@NgModule({
  imports: [LibraryModule, DxVectorMapModule],
  declarations: [SalesMapCardComponent],
  exports: [SalesMapCardComponent],
})
export class SalesMapCardModule {}

@NgModule({
  imports: [
    LibraryModule,
    DxChartModule,
    DxDropDownButtonModule,
  ],
  declarations: [SalesPerformanceCardComponent],
  exports: [SalesPerformanceCardComponent],
})
export class SalesPerformanceCardModule {}

@NgModule({
  imports: [LibraryModule, DxRangeSelectorModule],
  declarations: [SalesRangeCardComponent],
  exports: [SalesRangeCardComponent],
})
export class SalesRangeCardModule {}

@NgModule({
  imports: [
    DxToolbarModule,
    DxButtonModule,
    CommonModule,
  ],
  exports: [ToolbarFormComponent],
  declarations: [ToolbarFormComponent],
})
export class ToolbarFormModule {}

@NgModule({
  imports: [
    ContactStatusModule,
    FormTextboxModule,
    FormPhotoModule,
    FormPopupModule,
    FormPhotoUploaderModule,
    OpportunityTileModule,
    ConversionCardModule,
    ConversionTickerModule,
    FormItemDateModule,
    LeadsTickerModule,
    OpportunitiesTickerModule,
    RevenueAnalysisByStatesCardModule,
    RevenueAnalysisCardModule,
    RevenueCardModule,
    RevenueSnapshotByStatesCardModule,
    RevenueSnapshotCardModule,
    RevenueTotalTickerModule,
    SalesByRangeCardModule,
    SalesMapCardModule,
    SalesPerformanceCardModule,
    SalesRangeCardModule,
    ToolbarFormModule,
  ],
  exports: [
    ContactStatusModule,
    FormTextboxModule,
    FormPhotoModule,
    FormPopupModule,
    FormPhotoUploaderModule,
    OpportunityTileModule,
    ConversionCardModule,
    ConversionTickerModule,
    FormItemDateModule,
    LeadsTickerModule,
    OpportunitiesTickerModule,
    RevenueAnalysisByStatesCardModule,
    RevenueAnalysisCardModule,
    RevenueCardModule,
    RevenueSnapshotByStatesCardModule,
    RevenueSnapshotCardModule,
    RevenueTotalTickerModule,
    SalesByRangeCardModule,
    SalesMapCardModule,
    SalesPerformanceCardModule,
    SalesRangeCardModule,
    ToolbarFormModule,
  ],
})
export class UtilsModule {}
