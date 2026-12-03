import {
  Component, Input,
} from '@angular/core';
import { Sales } from 'src/app/types/analytics';

@Component({
  selector: 'revenue-total-ticker',
  templateUrl: 'revenue-total-ticker.component.html',
})

export class RevenueTotalTickerComponent {
  @Input() data: Sales | null = null;
}
