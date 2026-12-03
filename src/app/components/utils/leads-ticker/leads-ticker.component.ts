import {
  Component, NgModule,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { LibraryModule } from 'src/app/components/library/library.module';

@Component({
  selector: 'leads-ticker',
  templateUrl: 'leads-ticker.component.html',
})

export class LeadsTickerComponent {
}

@NgModule({
  imports: [
    CommonModule,
    LibraryModule,
  ],
  declarations: [LeadsTickerComponent],
  exports: [LeadsTickerComponent],
})
export class LeadsTickerModule { }
