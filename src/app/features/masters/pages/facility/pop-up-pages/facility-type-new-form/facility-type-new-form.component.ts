import { Component } from '@angular/core';
@Component({
  selector: 'app-facility-type-new-form',
  templateUrl: './facility-type-new-form.component.html',
  styleUrls: ['./facility-type-new-form.component.scss']
})
export class FacilityTypeNewFormComponent {
  FacilityTypeData = {
    FacilityTypeValue: '',
    DescriptionValue: '',
  };

  newFacilityTypeData = this.FacilityTypeData;
  facilityTypeDatasource: any;
  constructor() {
   
  }

  getNewFacilityTypeData = () => ({ ...this.newFacilityTypeData });

 

}
