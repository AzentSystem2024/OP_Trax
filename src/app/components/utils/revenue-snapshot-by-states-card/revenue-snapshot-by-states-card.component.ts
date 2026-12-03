import {
  Component,
  NgModule,
  Input,
} from '@angular/core';
import { LibraryModule } from '../../library/library.module';
import { DxPieChartModule } from 'devextreme-angular/ui/pie-chart';
import { SalesByState } from 'src/app/types/analytics';

@Component({
  selector: 'revenue-snapshot-by-states-card',
  templateUrl: './revenue-snapshot-by-states-card.component.html',
})
export class RevenueSnapshotByStatesCardComponent {
  @Input() data: SalesByState;

  customizeSaleText(arg: { percentText: string }) {
    return arg.percentText;
  }
}

@NgModule({
  imports: [
    LibraryModule,
    DxPieChartModule,
  ],
  declarations: [RevenueSnapshotByStatesCardComponent],
  exports: [RevenueSnapshotByStatesCardComponent],
})
export class RevenueSnapshotByStatesCardModule { }
