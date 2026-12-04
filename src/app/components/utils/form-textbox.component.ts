import {Component, EventEmitter, Input, Output} from '@angular/core';
import { ValidationRule } from 'devextreme-angular/common';

@Component({
  selector: 'form-textbox',
  templateUrl: './form-textbox/form-textbox.component.html',
  styleUrls: ['./form-textbox/form-textbox.component.scss'],
})
export class FormTextboxComponent {
  @Input() isEditing = false;

  @Input() text: string = '';

  @Input() label = '';

  @Input() mask: string | null = null;

  @Input() icon: string | null = null;

  @Input() validators: ValidationRule[] = [{ type: 'required' }];

  @Input() value!: string;

  @Output() valueChange = new EventEmitter<string>();

  valueChanged(e: any) {
    this.valueChange.emit(e.value);
  }

}
