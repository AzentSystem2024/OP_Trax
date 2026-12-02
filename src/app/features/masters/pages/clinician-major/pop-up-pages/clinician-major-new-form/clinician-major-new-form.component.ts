import { Component } from '@angular/core';

@Component({
  selector: 'app-clinician-major-new-form',
  templateUrl: './clinician-major-new-form.component.html',
  styleUrls: ['./clinician-major-new-form.component.scss'],
})
export class ClinicianMajorNewFormComponent {
  clinicianMajor = {
    MajorValue: '',
    DescriptionValue: '',
  };

  newclinicianMajor = this.clinicianMajor;
  constructor() {}

  getNewclinicianMajor = () => ({
    ...this.newclinicianMajor,
  });

  reset_newclinicianMajorFormData() {
    this.newclinicianMajor.MajorValue = '';
    this.newclinicianMajor.DescriptionValue = '';
  }
}
