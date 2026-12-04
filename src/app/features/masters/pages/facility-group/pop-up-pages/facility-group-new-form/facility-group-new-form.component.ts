import { Component, OnInit } from '@angular/core';
import { MasterLookupService } from 'src/app/features/masters/services/master-lookup.service';
@Component({
  selector: 'app-facility-group-new-form',
  templateUrl: './facility-group-new-form.component.html',
  styleUrls: ['./facility-group-new-form.component.scss'],
})
export class FacilityGroupNewFormComponent implements OnInit {
  FacilityGroupData = {
    FacilityGroupValue: '',
    FacilityCategoryValue: '',
    DescriptionValue: '',
  };

  FacilityLevelDatasource: any;

  GroupNameCaption: any;
  isFacilityGroupVisible: boolean = false;

  newFacilityGroupData = this.FacilityGroupData;
  facilityGroupDatasource: any;
  constructor(private masterLookupService: MasterLookupService) {
    this.get_FacilityGroup_DropDown();
  }

  ngOnInit(): void {
    this.get_FacilityGroup_DropDown();
  }

  getNewFacilityGroupData = () => ({ ...this.newFacilityGroupData });

  onGroupCategoryChange(selectedValue: any) {
    const captionValue = this.FacilityLevelDatasource.find(
      (data: any) => data.ID === selectedValue
    );
    this.GroupNameCaption = `Enter Your ${captionValue.DESCRIPTION}`;
    this.isFacilityGroupVisible = true;
  }

  //==================== Facility group dropdown data loading ========================
  //====================get Facility group category dropdown ==============
  get_FacilityGroup_DropDown() {
    this.masterLookupService
      .Get_GropDown('FACILITY_GROUP_CATEGORY')
      .subscribe((response: any) => {
        this.FacilityLevelDatasource = response;
      });
  }
}
