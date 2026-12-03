import {
  Component, NgModule, Input,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Sales } from 'src/app/types/analytics';
import { LibraryModule } from 'src/app/components/library/library.module';

@Component({
  selector: 'revenue-total-ticker',
  templateUrl: 'revenue-total-ticker.component.html',
})

export class RevenueTotalTickerComponent {
  @Input() data: Sales = null;
}

@NgModule({
  imports: [
    CommonModule,
    LibraryModule,
  ],
  declarations: [RevenueTotalTickerComponent],
  exports: [RevenueTotalTickerComponent],
})
export class RevenueTotalTickerModule { }