import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ConfigService } from 'src/app/services/config.service';

@Injectable({ providedIn: 'root' })
export class IcdRulesService {
  constructor(
    private http: HttpClient,
    private config: ConfigService,
  ) {}

  private get BASE_URL(): string {
    return this.config.apiBaseUrl;
  }

  //==========================================ICD MASTER==========================================================
    //======Icd Master List===========
    Get_IcdMaster_Data() {
      const Url = `${this.BASE_URL}icdmaster/list`;
      const reqBody = {
        list: [],
      };
  
      return this.http.post(Url, reqBody);
    }
  
  //======Add Icd Master data========
    Insert_IcdMaster_Data(
      ICDCode: any,
      ICDName: any,
      ICDDescription: any,
      SpecialtyID: any,
    ) {
      const url = `${this.BASE_URL}icdmaster/save`;
      const reqBody = {
        ICDCode: ICDCode,
        ICDName: ICDName,
        ICDDescription: ICDDescription,
        SpecialtyID: SpecialtyID,
        UserID: 0,
      };
  
      return this.http.post(url, reqBody);
    }
  
  //=====Update Icd Master data======
    update_IcdMaster_data(
      id: any,
      ICDCode: any,
      ICDName: any,
      ICDDescription: any,
      IsInactive: any,
      SpecialtyID: any,
    ) {
      const url = `${this.BASE_URL}icdmaster/update`;
      const reqBody = {
        ID: id,
        ICDCode: ICDCode,
        ICDName: ICDName,
        ICDDescription: ICDDescription,
        SpecialtyID: SpecialtyID,
        IsInactive: IsInactive,
      };
  
      return this.http.post(url, reqBody);
    }
  
  //=====Remove Icd Master Data==========
    Remove_IcdMaster_Row_Data(id: any) {
      return this.http.post(`${this.BASE_URL}ICDMaster/delete/${id}`, {});
    }
  
  // ===== ICD-ADOC Mapping =====
    get_icdAdocMapping_List(version?: any) {
      const Url = `${this.BASE_URL}ICDADOCMapping/list`;
      const reqBody: any = { list: [] };
      if (version !== undefined && version !== null && version !== '') {
        reqBody.ADOCVersion = version;
      }
      return this.http.post(Url, reqBody);
    }
  
  insert_icdAdocMapping_Data(payload: any) {
      const Url = `${this.BASE_URL}ICDADOCMapping/save`;
      return this.http.post(Url, payload);
    }
  
  update_icdAdocMapping_data(payload: any) {
      const Url = `${this.BASE_URL}ICDADOCMapping/update`;
      return this.http.post(Url, payload);
    }
  
  Remove_icdAdocMapping_Row_Data(id: any) {
      return this.http.post(`${this.BASE_URL}ICDADOCMapping/delete/${id}`, {});
    }
  
  // ===== Custom Rules =====
    get_CustomRules_List() {
      const Url = `${this.BASE_URL}ADOCGroup/custom-rules-list`;
      const reqBody = {};
      return this.http.post(Url, reqBody);
    }
  
  Insert_CustomRules_Data(payload: any) {
      const Url = `${this.BASE_URL}ADOCGroup/custom-rules/save`;
      return this.http.post(Url, payload);
    }
  
  update_CustomRules_data(payload: any) {
      const Url = `${this.BASE_URL}ADOCGroup/custom-rules/update`;
      return this.http.post(Url, payload);
    }
  
  Remove_CustomRules_Row_Data(id: any) {
      return this.http.post(
        `${this.BASE_URL}ADOCGroup/custom-rules-delete/${id}`,
        {},
      );
    }
  
  // ===== Exclusion / Inclusion Rules =====
    get_ExclusionInclusion_List() {
      const Url = `${this.BASE_URL}ExclusionInclusion/list`;
      const reqBody = {};
      return this.http.post(Url, reqBody);
    }
  
  Insert_ExclusionInclusion_Data(payload: any) {
      const Url = `${this.BASE_URL}ExclusionInclusion/save`;
      return this.http.post(Url, payload);
    }
  
  update_ExclusionInclusion_data(payload: any) {
      const Url = `${this.BASE_URL}ExclusionInclusion/update`;
      return this.http.post(Url, payload);
    }
  
  Remove_ExclusionInclusion_Row_Data(id: any) {
      return this.http.post(
        `${this.BASE_URL}ExclusionInclusion/delete/${id}`,
        {},
      );
    }
}
