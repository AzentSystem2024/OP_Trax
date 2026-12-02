import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ConfigService } from 'src/app/services/config.service';

@Injectable({ providedIn: 'root' })
export class FacilityMasterService {
  constructor(
    private http: HttpClient,
    private config: ConfigService,
  ) {}

  private get BASE_URL(): string {
    return this.config.apiBaseUrl;
  }

  //===================================================FACILITY====================================================
    //=======Fetch All facility data========
    Get_Facility_List_Data() {
      const Url = `${this.BASE_URL}facility/list`;
      const reqBody = {
        list: [],
      };
      return this.http.post(Url, reqBody);
    }
  
  Get_All_Facility_List_Data() {
      const Url = `${this.BASE_URL}facility/allfacilitylist`;
      const reqBody = {
        list: [],
      };
      return this.http.post(Url, reqBody);
    }
  
  Get_User_Facility_List_Data(
    id: any = sessionStorage.getItem('UserID'),
  ) {
      const url = `${this.BASE_URL}facility/getAllUserFacility?userID=${id}`;
      return this.http.post(url, {});
    }

  get_Last_SyncDate_Details(facilityid: any) {
    const url = `${this.BASE_URL}Facility/getLastTransactionDate`;
    return this.http.post(url, { FacilityID: facilityid });
  }

  get_UserWise_FacilityList_Data() {
    const userid = sessionStorage.getItem('UserID');
    console.log(userid);
    const url = `${this.BASE_URL}facility/facilitydetails`;
    return this.http.post(url, { UserID: userid });
  }
  
  //=====Update Facility data====
    update_facility_data(
      id: any,
      FacilityLicense: any,
      FacilityName: any,
      FacilityShortName: any,
      Region: any,
      FacilityTypeID: any,
      FacilityAddress: any,
      PostOfficeID: any,
      RegionID: any,
      EmirateID: any,
      ZoneID: any,
      TypeID: any,
      CategoryID: any,
      KPI: any,
    ) {
      const url = `${this.BASE_URL}facility/update`;
      const reqBody = {
        ID: id,
        FacilityLicense: FacilityLicense,
        FacilityName: FacilityName,
        FacilityShortName: FacilityShortName,
        Region: Region,
        FacilityTypeID: FacilityTypeID,
        FacilityAddress: FacilityAddress,
        PostOfficeID: PostOfficeID,
        RegionID: RegionID,
        EmirateID: EmirateID,
        ZoneID: ZoneID,
        TypeID: TypeID,
        CategoryID: CategoryID,
        KPI: KPI,
      };
      return this.http.post(url, reqBody);
    }
  
  //=====Remove Facility Data=====
    Remove_Facility_Row_Data(id: any) {
      return this.http.post(`${this.BASE_URL}facility/delete/${id}`, {});
    }
  
  //================================================FACILITY TYPE=================================================
    //=====Fetch all Facility Type data======
    Get_Facility_Type_Data() {
      const Url = `${this.BASE_URL}facilitytype/list`;
      const reqBody = {
        list: [],
      };
  
      return this.http.post(Url, reqBody);
    }
  
  //====Add facility Type data=======
    Insert_FacilityType_Data(FacilityType: any, description: any) {
      const url = `${this.BASE_URL}facilitytype/insert`;
      const reqBody = {
        FacilityType: FacilityType,
        Description: description,
      };
  
      return this.http.post(url, reqBody);
    }
  
  //====Update Facility Type data====
    update_facilityTYPE_data(id: any, FacilityType: any, description: any) {
      const url = `${this.BASE_URL}facilitytype/update`;
      const reqBody = {
        ID: id,
        FacilityType: FacilityType,
        Description: description,
      };
  
      return this.http.post(url, reqBody);
    }
  
  //====Remove Facility Type Data=========
    Remove_FacilityType_Row_Data(id: any) {
      return this.http.post(`${this.BASE_URL}facilitytype/delete/${id}`, {});
    }
  
  //===================================================FACILITY GROUP============================================
    Get_Facility_Group_Data() {
      const Url = `${this.BASE_URL}facilitygROUP/list`;
      const reqBody = {
        list: [],
      };
  
      return this.http.post(Url, reqBody);
    }
  
  //=====Add facility group data=====
    Insert_FacilityGroup_Data(
      facilitygroup: any,
      FacilityCategoryValue: any,
      description: any,
    ) {
      const url = `${this.BASE_URL}facilitygroup/insert`;
      const reqBody = {
        FacilityGroup: facilitygroup,
        GroupCategory: FacilityCategoryValue,
        Description: description,
      };
  
      return this.http.post(url, reqBody);
    }
  
  //=====Update Facility Group data====
    update_facilityGroup_data(
      id: any,
      facilitygroup: any,
      FacilityCategoryValue: any,
      description: any,
    ) {
      const url = `${this.BASE_URL}facilitygROUP/update`;
      const reqBody = {
        ID: id,
        FacilityGroup: facilitygroup,
        GroupLevel: FacilityCategoryValue,
        Description: description,
      };
  
      return this.http.post(url, reqBody);
    }
  
  //===Remove Facility Data==========
    Remove_Facility_Group_Data(id: any) {
      return this.http.post(`${this.BASE_URL}facilitygroup/delete/${id}`, {});
    }
  
  //================================================FACILITY REGION=================================================
    //=====Fetch all Facility Type data======
    Get_Facility_Region_Data() {
      const Url = `${this.BASE_URL}facilityregion/list`;
      const reqBody = {
        list: [],
      };
  
      return this.http.post(Url, reqBody);
    }
  
  //====Add facility Type data=======
    Insert_FacilityRegion_Data(FacilityRegion: any, description: any) {
      const url = `${this.BASE_URL}facilityregion/insert`;
      const reqBody = {
        FacilityRegion: FacilityRegion,
        Description: description,
      };
  
      return this.http.post(url, reqBody);
    }
  
  //====Update Facility Type data====
    update_facilityRegion_data(id: any, FacilityRegion: any, description: any) {
      const url = `${this.BASE_URL}facilityregion/update`;
      const reqBody = {
        ID: id,
        FacilityRegion: FacilityRegion,
        Description: description,
      };
  
      return this.http.post(url, reqBody);
    }
  
  //====Remove Facility Type Data=========
    Remove_FacilityRegion_Row_Data(id: any) {
      return this.http.post(`${this.BASE_URL}facilityregion/delete/${id}`, {});
    }
  
  // ===== Facility Multiplier Master =====
    get_Facility_Multiplier_List(facilityId: string) {
      const payload = { FacilityID: facilityId || '' };
      const Url = `${this.BASE_URL}facilitymultiplier/list`;
      return this.http.post(Url, payload);
    }
  
  get_Facility_Multiplier_History_List(id: any, facilityId: any) {
      const payload = { ReceiverID: id, FacilityID: facilityId };
      const Url = `${this.BASE_URL}facilitymultiplier/history`;
      return this.http.post(Url, payload);
    }
  
  Insert_Facility_Multiplier_Data(payload: any) {
      const Url = `${this.BASE_URL}FacilityMultiplier/save`;
      return this.http.post(Url, payload);
    }
  
  Import_Facility_Multiplier_Data(payload: any) {
      const Url = `${this.BASE_URL}facilityMultiplier/import`;
      return this.http.post(Url, payload);
    }
}
