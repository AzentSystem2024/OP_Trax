import { Component, OnInit } from '@angular/core';
import validationEngine from 'devextreme/ui/validation_engine';
import { MasterLookupService } from 'src/app/features/masters/services/master-lookup.service';

@Component({
  selector: 'app-insurance-new-form',
  templateUrl: './insurance-new-form.component.html',
  styleUrls: ['./insurance-new-form.component.scss'],
})
export class InsuranceNewFormComponent implements OnInit {

  InsuranceData = {
    InsuranceID: '',
    InsuranceName: '',
    InsuranceShortName: '',
    ClassificationID: '',

  };
  
  insuranceClassificationList: any;


  newInsuranceData = this.InsuranceData;
  constructor(private masterLookupService: MasterLookupService) { }

  ngOnInit() {
    this.fetch_classification_Dropdown();
  }

  validateForm(): boolean {
    return validationEngine.validateGroup('InsuranceValidation').isValid || false;
  }

  fetch_classification_Dropdown() {
    this.masterLookupService.Get_GropDown('INSURANCECLASSIFICATION').subscribe({
      next: (res: any) => {
        if (res && Array.isArray(res)) {
          this.insuranceClassificationList = res;
        } else {
          this.insuranceClassificationList = [];
          console.warn(
            'Insurance Classification dropdown: Invalid response format',
            res
          );
        }
      },
      error: (err: any) => {
        this.insuranceClassificationList = [];
        console.error('Failed to load Insurance Classification dropdown', err);
      },
    });
  }

  getNewInsuranceData = () => ({ ...this.newInsuranceData });
}
