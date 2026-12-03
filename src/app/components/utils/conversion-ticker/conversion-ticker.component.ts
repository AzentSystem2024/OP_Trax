import {
  Component, NgModule,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { LibraryModule } from 'src/app/components/library/library.module';

@Component({
  selector: 'conversion-ticker',
  templateUrl: 'conversion-ticker.component.html',
})

export class ConversionTickerComponent {
}

@NgModule({
  imports: [
    CommonModule,
    LibraryModule,
  ],
  declarations: [ConversionTickerComponent],
  exports: [ConversionTickerComponent],
})
export class ConversionTickerModule { }