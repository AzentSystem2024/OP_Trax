import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ConfigService } from 'src/app/services/config.service';
import { DateFormatService } from './date-format.service';

@Injectable({ providedIn: 'root' })
export class AdocMasterService {
  constructor(
    private http: HttpClient,
    private config: ConfigService,
    private dateFormat: DateFormatService,
  ) {}

  private get BASE_URL(): string {
    return this.config.apiBaseUrl;
  }

  // ================= ADCO GROUP ============
    //====ADCO GROUP List===========
    get_adocGroup_List() {
      const Url = `${this.BASE_URL}ADOCGroup/list`;
      const reqBody = {
        list: [],
      };
  
      return this.http.post(Url, reqBody);
    }
  
  //=====Add ADCO GROUP data========
    Insert_adocGroup_Data(
      Code: any,
      Name: any,
      IsChargeable: any,
      IsInactive: any,
    ) {
      const url = `${this.BASE_URL}ADOCGroup/save`;
      const reqBody = {
        GroupCode: Code,
        GroupName: Name,
        IsChargeable: IsChargeable,
        IsInactive: IsInactive,
      };
  
      return this.http.post(url, reqBody);
    }
  
  //=====Update ADCO GROUP data======
    update_adocGroup_data(
      id: any,
      Code: any,
      Name: any,
      IsChargeable: any,
      IsInactive: any,
    ) {
      const url = `${this.BASE_URL}ADOCGroup/update`;
      const reqBody = {
        ID: id,
        GroupCode: Code,
        GroupName: Name,
        IsChargeable: IsChargeable,
        IsInactive: IsInactive,
      };
  
      return this.http.post(url, reqBody);
    }
  
  //=====Remove ADCO GROUP Data=====
    Remove_adocGroupList_Row_Data(id: any) {
      return this.http.post(`${this.BASE_URL}ADOCGroup/delete/${id}`, {});
    }
  
  // ================= ADCO Class ============
    //====ADCO Class List===========
    get_adocClass_List() {
      const Url = `${this.BASE_URL}ADOCClass/list`;
      const reqBody = {
        list: [],
      };
  
      return this.http.post(Url, reqBody);
    }
  
  //=====Add ADCO Class data========
    Insert_adocClass_Data(Code: any, Name: any, GroupID: any, IsInactive: any) {
      const url = `${this.BASE_URL}ADOCClass/save`;
      const reqBody = {
        ClassCode: Code,
        ClassName: Name,
        GroupID: GroupID,
        IsInactive: IsInactive,
      };
  
      return this.http.post(url, reqBody);
    }
  
  //=====Remove ADCO Class Data=====
    Select_adocClass_Row_Data(id: any) {
      return this.http.post(`${this.BASE_URL}ADOCClass/select/${id}`, {});
    }
  
  //=====Update ADCO Class data======
    update_adocClass_data(
      id: any,
      Code: any,
      Name: any,
      GroupID: any,
      IsInactive: any,
    ) {
      const url = `${this.BASE_URL}ADOCClass/update`;
      const reqBody = {
        ID: id,
        ClassCode: Code,
        ClassName: Name,
        GroupID: GroupID,
        IsInactive: IsInactive,
      };
  
      return this.http.post(url, reqBody);
    }
  
  //=====Remove ADCO Class Data=====
    Remove_adocClass_Row_Data(id: any) {
      return this.http.post(`${this.BASE_URL}ADOCClass/delete/${id}`, {});
    }
  
  //============ ADOC detailed data fetching ========
    fetch_ADOC_Detailed_data(Id: any) {
      const url = `${this.BASE_URL}ADOCClass/cptlist`;
      const reqBody = {
        ADOCClassID: Id,
      };
  
      return this.http.post(url, reqBody);
    }
  
  // ================= Price Master =================
    // ===== Get Price Master List =====
    get_PriceMaster_List() {
      const url = `${this.BASE_URL}price/list`;
      return this.http.post(url, {});
    }
  
  // ===== Get CPT-Price List =====
    get_ADOC_Price_List(version?: any) {
      const url = `${this.BASE_URL}ADOCPrice/cptlist`;
      const payload: any = { ADOCVersion: version };
  
      return this.http.post(url, payload);
    }
  
  // ===== Get Speciality ADOC Mapping List =====
    get_Speciality_ADOC_Mapping_List(version?: any) {
      const url = `${this.BASE_URL}SpecialityADOCMapping/GetSpecialityADOCMapping`;
      const payload: any = { ADOCVersion: version };
  
      return this.http.post(url, payload);
    }
  
  // ===== Add Price Master =====
    Insert_PriceMaster_Data(payload: any) {
      const url = `${this.BASE_URL}ADOCPrice/save`;
      const formatToIso = (val: any) => {
        if (!val) return new Date().toISOString();
        const d = new Date(val);
        return isNaN(d.getTime()) ? new Date().toISOString() : d.toISOString();
      };
  
      const reqBody = Array.isArray(payload)
        ? payload.map((item: any) => ({
            ...item,
            EffectFrom: formatToIso(item.EffectFrom),
            EffectTo: formatToIso(item.EffectTo || item.EffectFrom),
          }))
        : payload;
  
      return this.http.post(url, reqBody);
    }
  
  // ===== Get Price History =====
    get_Price_History_List(ADOCClassID: any) {
      const url = `${this.BASE_URL}ADOCPrice/history`;
      const payload = {
        ADOCClassID: ADOCClassID,
      };
      return this.http.post(url, payload);
    }
  
  // ===== Update Price Master =====
    update_PriceMaster_Data(
      ID: any,
      FacilityID: any,
      CPTCode: any,
      Price: any,
      EffectFrom: any,
      RevisedOn: any,
      IsInactive: any,
    ) {
      const url = `${this.BASE_URL}price/update`;
  
      const reqBody = {
        ID: ID,
        FacilityID: FacilityID,
        CPTID: CPTCode,
        Price: Price,
        EffectFrom: this.dateFormat.formatDate(EffectFrom),
        EffectTo: this.dateFormat.formatDate(RevisedOn),
        IsInactive: IsInactive,
      };
  
      return this.http.post(url, reqBody);
    }
  
  // ===== Delete Price Master =====
    Remove_PriceMaster_Row_Data(id: any) {
      return this.http.post(`${this.BASE_URL}price/delete/${id}`, {});
    }
  
  get_ADOC_CountingRule_List() {
      const Url = `${this.BASE_URL}ADOCGroup/adoc-rule-list`;
      return this.http.post(Url, {});
    }
}
