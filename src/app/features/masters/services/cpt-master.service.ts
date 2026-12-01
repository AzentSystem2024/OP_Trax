import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ConfigService } from 'src/app/services/config.service';
import { DateFormatService } from './date-format.service';

@Injectable({ providedIn: 'root' })
export class CptMasterService {
  constructor(
    private http: HttpClient,
    private config: ConfigService,
    private dateFormat: DateFormatService,
  ) {}

  private get BASE_URL(): string {
    return this.config.apiBaseUrl;
  }

  //==========================================CPT MASTER==========================================================
    //======Cpt Master List===========
    get_CptMaster_List() {
      const Url = `${this.BASE_URL}cptmaster/list`;
      const reqBody = {};
  
      return this.http.post(Url, reqBody);
    }
  
  Insert_CptMaster_Data(
      CPTTypeID: any,
      CPTCode: any,
      CPTName: any,
      CPTADOCMappings: any,
      ADOCApplicationID?: any,
      ServiceCategoryID?: any,
    ) {
      const url = `${this.BASE_URL}cptmaster/insert`;
  
      const reqBody = {
        CPTTypeID,
        CPTCode,
        CPTName,
        ADOCApplication: ADOCApplicationID ?? null,
        ServiceCategoryID: ServiceCategoryID ?? null,
        // Default values
        Description: '',
        CPTGroup: '',
        DepartmentID: null,
        CPTDepartmentID: null,
        CostDepartmentID: null,
        CostDriveID: 0,
        FixedQuantity: 0,
        IsDifferentCPTDepartment: 0,
        IsDifferentLedger: 0,
        SelectedLedgerID: null,
        CPTEncounterDepartments: [],
        ADOCClassID: null,
        ADOCGroupID: null,
        data: [],
        // New mapping table
        CPTADOC:
          ADOCApplicationID !== 0
            ? []
            : (CPTADOCMappings || []).filter(
                (x: any) =>
                  x.SpecialityID != null &&
                  x.ADOCClassID != null &&
                  x.ADOCCategoryID != null,
              ),
      };
  
      return this.http.post(url, reqBody);
    }
  
  //=====Update Cpt Master data======
    update_CptMaster_data(
      id: any,
      CPTTypeID: any,
      CPTCode: any,
      CPTName: any,
      CPTADOCMappings: any,
      ADOCApplicationID?: any,
      ServiceCategoryID?: any,
    ) {
      const url = `${this.BASE_URL}cptmaster/update`;
  
      const reqBody = {
        ID: id,
        CPTTypeID,
        CPTCode,
        CPTName,
        ADOCApplication: ADOCApplicationID ?? null,
        ServiceCategoryID: ServiceCategoryID ?? null,
        // Default values
        Description: '',
        CPTGroup: '',
        DepartmentID: null,
        CPTDepartmentID: null,
        CostDepartmentID: null,
        CostDriveID: 0,
        FixedQuantity: 0,
        IsDifferentCPTDepartment: 0,
        IsDifferentLedger: 0,
        SelectedLedgerID: null,
        CPTEncounterDepartments: [],
        data: [],
        // New mapping table
        CPTADOC:
          ADOCApplicationID !== 0
            ? []
            : (CPTADOCMappings || []).filter(
                (x: any) =>
                  x.SpecialityID != null &&
                  x.ADOCClassID != null &&
                  x.ADOCCategoryID != null,
              ),
      };
  
      return this.http.post(url, reqBody);
    }
  
  //=====Remove Cpt Master Data==========
    Remove_CptMaster_Row_Data(id: any) {
      return this.http.post(`${this.BASE_URL}cptmaster/delete/${id}`, {});
    }
  
  selectCptMaster(id: any) {
      return this.http.post(`${this.BASE_URL}cptmaster/select/${id}`, {});
    }
  
  //==========================================CPY TYPE MASTER==========================================================
    //======Cpt type List===========
    get_CptType_List() {
      const Url = `${this.BASE_URL}CPTtype/list`;
      const reqBody = {
        list: [],
      };
  
      return this.http.post(Url, reqBody);
    }
  
  //======Add Cpt type data========
    Insert_CptType_Data(CptType: any, description: any) {
      const url = `${this.BASE_URL}CPTtype/insert`;
      const reqBody = {
        CptType: CptType,
        Description: description,
      };
  
      return this.http.post(url, reqBody);
    }
  
  //=====Update Cpt type data======
    update_CptType_data(id: any, CptType: any, Description: any) {
      const url = `${this.BASE_URL}CPTtype/update`;
      const reqBody = {
        ID: id,
        CptType: CptType,
        Description: Description,
      };
  
      return this.http.post(url, reqBody);
    }
  
  //=====Remove Cpt type Data==========
    Remove_CPTType_Row_Data(id: any) {
      return this.http.post(`${this.BASE_URL}CPTtype/delete/${id}`, {});
    }
  
  //====================Cpt Costing Department Allocation Fetching==================
    getCptCostingDepartmentAllocationData() {
      return this.http.post<any>(
        `${this.BASE_URL}CptCostingDepartmentAllocation/list`,
        {},
      );
    }
  
  //====================Add Denials========================
    addCptCostingDepartmentAllocation(data: any) {
      return this.http.post(
        `${this.BASE_URL}CptCostingDepartmentAllocation/save`,
        data,
      );
    }
  
  //------------update Denial--------------------------
    updateCptCostingDepartmentAllocation(data: any) {
      return this.http.post(
        `${this.BASE_URL}CptCostingDepartmentAllocation/update`,
        data,
      );
    }
  
  //================REmove Denial=========================
    removeCptCostingDepartmentAllocation(id: any) {
      return this.http.post(
        `${this.BASE_URL}CptCostingDepartmentAllocation/delete/${id}`,
        {},
      );
    }
  
  selectCptCostingDepartmentAllocation(id: any) {
      return this.http.post(
        `${this.BASE_URL}CptCostingDepartmentAllocation/select/${id}`,
        {},
      );
    }
  
  // ===== Get CPT-Price List =====
    get_CPT_Weightage_List(facilityId: any) {
      const url = `${this.BASE_URL}cptweightage/cptlist`;
      const payload = {
        FacilityID: facilityId,
      };
      return this.http.post(url, payload);
    }
  
  // ================= Price Master =================
    // ===== Get Price Master List =====
    get_CPTWeightage_List() {
      const url = `${this.BASE_URL}CPTWeightage/list`;
      return this.http.post(url, {});
    }
  
  // ===== Add Price Master =====
    Insert_CPTWeightage_Data(payload: any) {
      const url = `${this.BASE_URL}CPTWeightage/save`;
      const reqBody = payload;
      return this.http.post(url, reqBody);
    }
  
  // ===== Update Price Master =====
    update_CPTWeightage_Data(
      ID: any,
      FacilityID: any,
      CPTCode: any,
      Weightage: any,
      EffectFrom: any,
      RevisedOn: any,
      IsInactive: any,
    ) {
      const url = `${this.BASE_URL}CPTWeightage/update`;
  
      const reqBody = {
        ID: ID,
        FacilityID: FacilityID,
        CPTID: CPTCode,
        Weightage: Weightage,
        EffectFrom: this.dateFormat.formatDate(EffectFrom),
        EffectTo: this.dateFormat.formatDate(RevisedOn),
        IsInactive: IsInactive,
      };
  
      return this.http.post(url, reqBody);
    }
  
  // ===== Delete Price Master =====
    Remove_CPTWeightage_Row_Data(id: any) {
      return this.http.post(`${this.BASE_URL}CPTWeightage/delete/${id}`, {});
    }
}
