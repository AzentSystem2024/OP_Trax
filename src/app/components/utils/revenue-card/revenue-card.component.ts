import {
  Component,
  Input,
} from '@angular/core';
import { Sales } from 'src/app/types/analytics';

@Component({
  selector: 'revenue-card',
  templateUrl: './revenue-card.component.html',
})
export class RevenueCardComponent {
  @Input() data!: Sales;
}
