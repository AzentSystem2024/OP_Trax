import {
  Component,
  Input,
} from '@angular/core';
import { SalesByState } from 'src/app/types/analytics';

@Component({
  selector: 'revenue-snapshot-by-states-card',
  templateUrl: './revenue-snapshot-by-states-card.component.html',
})
export class RevenueSnapshotByStatesCardComponent {
  @Input() data!: SalesByState;

  customizeSaleText(arg: { percentText: string }) {
    return arg.percentText;
  }
}
