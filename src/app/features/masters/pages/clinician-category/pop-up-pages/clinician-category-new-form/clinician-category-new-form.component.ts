import { Component } from '@angular/core';

@Component({
  selector: 'app-clinician-category-new-form',
  templateUrl: './clinician-category-new-form.component.html',
})
export class ClinicianCategoryNewFormComponent {
  clinicianCategory = {
    CategoryValue: '',
    DescriptionValue: '',
  };

  newclinicianCategory = this.clinicianCategory;
  constructor() {}

  getNewclinicianCategory = () => ({
    ...this.newclinicianCategory,
  });

  reset_newclinicianCategoryFormData() {
    this.newclinicianCategory.CategoryValue = '';
    this.newclinicianCategory.DescriptionValue = '';
  }
}