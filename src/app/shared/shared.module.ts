import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DxDataGridModule } from 'devextreme-angular';
import {
  FormPhotoUploaderModule,
  FormPopupModule,
  FormTextboxModule,
} from 'src/app/components';
import { LibraryModule } from 'src/app/components/library/library.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    LibraryModule,
    FormPhotoUploaderModule,
    FormPopupModule,
    FormTextboxModule,
    DxDataGridModule,
  ],
  exports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    LibraryModule,
    FormPhotoUploaderModule,
    FormPopupModule,
    FormTextboxModule,
    DxDataGridModule,
  ],
})
export class SharedModule {}
