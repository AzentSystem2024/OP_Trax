import {
  Component,
  NgModule,
  Input,
} from '@angular/core';
import { LibraryModule } from '../../library/library.module';
import { DxChartModule } from 'devextreme-angular/ui/chart';
import { Sales } from 'src/app/types/analytics';

@Component({
  selector: 'revenue-card',
  templateUrl: './revenue-card.component.html',
})
export class RevenueCardComponent {
  @Input() data: Sales;
}

@NgModule({
  imports: [
    LibraryModule,
    DxChartModule,
  ],
  declarations: [RevenueCardComponent],
  exports: [RevenueCardComponent],
})
export class RevenueCardModule { }
