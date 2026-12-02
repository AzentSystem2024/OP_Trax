import { Component } from '@angular/core';

@Component({
  selector: 'app-facility-region-new-form',
  templateUrl: './facility-region-new-form.component.html',
  styleUrls: ['./facility-region-new-form.component.scss'],
})
export class FacilityRegionNewFormComponent {
  FacilityRegionData = {
    FacilityregionValue: '',
    DescriptionValue: '',
  };

  newFacilityRegionData = this.FacilityRegionData;
  facilityregionDatasource: any;
  constructor() {}

  getNewFacilityRegionData = () => ({ ...this.newFacilityRegionData });
}
