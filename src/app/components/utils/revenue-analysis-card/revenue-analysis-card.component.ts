import {
  Component,
  Input,
} from '@angular/core';
import { SalesByState } from 'src/app/types/analytics';

@Component({
  selector: 'revenue-analysis-card',
  templateUrl: './revenue-analysis-card.component.html',
  styleUrls: ['./revenue-analysis-card.component.scss'],
})
export class RevenueAnalysisCardComponent {
  @Input() data: SalesByState;
}
