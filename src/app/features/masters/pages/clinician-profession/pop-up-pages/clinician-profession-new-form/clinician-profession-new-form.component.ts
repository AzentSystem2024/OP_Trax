import { Component } from '@angular/core';

@Component({
  selector: 'app-clinician-profession-new-form',
  templateUrl: './clinician-profession-new-form.component.html',
})
export class ClinicianProfessionNewFormComponent {
  clinicianProfession = {
    ProfessionValue: '',
    DescriptionValue: '',
  };

  newclinicianProfession = this.clinicianProfession;
  constructor() {}

  getNewclinicianProfession = () => ({
    ...this.newclinicianProfession,
  });

  reset_newclinicianProfessionFormData() {
    this.newclinicianProfession.ProfessionValue = '';
    this.newclinicianProfession.DescriptionValue = '';
  }
}
