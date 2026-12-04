import { Component } from '@angular/core';
import validationEngine from 'devextreme/ui/validation_engine';

@Component({
  selector: 'app-speciality-new-form',
  templateUrl: './speciality-new-form.component.html',
  styleUrls: ['./speciality-new-form.component.scss'],
})
export class SpecialityNewFormComponent {
  SpecialityData = {
    SpecialityCode: '',
    SpecialityName: '',
    SpecialityShortName: '',
    Description: '',
    IsADOCExcluded: false,
  };
  IsADOCExcluded: boolean = true;

  newSpecialityData = this.SpecialityData;
  constructor() { }

  validateForm(): boolean {
    return validationEngine.validateGroup('specialityValidation').isValid || false;
  }

  getNewSpecialityData = () => ({
    ...this.newSpecialityData,
    IsADOCExcluded: this.IsADOCExcluded
  });

  resetForm() {
    this.newSpecialityData = {
      SpecialityCode: '',
      SpecialityName: '',
      SpecialityShortName: '',
      Description: '',
      IsADOCExcluded: false
    };

    this.IsADOCExcluded = true;
  }
}
