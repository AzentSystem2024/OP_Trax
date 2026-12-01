import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ConfigService } from 'src/app/services/config.service';

@Injectable({ providedIn: 'root' })
export class DenialMasterService {
  constructor(
    private http: HttpClient,
    private config: ConfigService,
  ) {}

  private get BASE_URL(): string {
    return this.config.apiBaseUrl;
  }

  //==========================================Denia MASTER==========================================================
  
    //====================denials Fetching==================
    getDenialsData() {
      return this.http.post<any>(`${this.BASE_URL}DenialMaster/List`, {});
    }
  
  //====================Add Denials========================
    addDenial(
      DenialCode: any,
      Description: any,
      DenialTypeID: any,
      DenialCategoryID: any,
    ) {
      const DenialAddData = {
        DenialCode,
        Description,
        DenialTypeID,
        DenialCategoryID,
      };
  
      return this.http.post(`${this.BASE_URL}DenialMaster/Insert`, DenialAddData);
    }
  
  //------------update Denial--------------------------
    updateDenial(
      ID: any,
      DenialCode: any,
      Description: any,
      DenialTypeID: any,
      DenialCategoryID: any,
    ) {
      const UpdateData = {
        ID,
        DenialCode,
        Description,
        DenialTypeID,
        DenialCategoryID,
      };
  
      return this.http.post(`${this.BASE_URL}DenialMaster/Update`, UpdateData);
    }
  
  //================REmove Denial=========================
    removeDenial(id: any) {
      return this.http.post(`${this.BASE_URL}DenialMaster/delete/${id}`, {});
    }
  
  //==========================================Denial TYPE MASTER==========================================================
    //======Denial type List===========
    get_DenialType_List() {
      const Url = `${this.BASE_URL}denialtype/list`;
      const reqBody = {
        list: [],
      };
  
      return this.http.post(Url, reqBody);
    }
  
  //======Add Denial type data========
    Insert_DenialType_Data(DenialType: any, description: any) {
      const url = `${this.BASE_URL}denialtype/insert`;
      const reqBody = {
        DenialType: DenialType,
        Description: description,
      };
  
      return this.http.post(url, reqBody);
    }
  
  //=====Update Denial type data======
    update_DenialType_data(id: any, DenialType: any, Description: any) {
      const url = `${this.BASE_URL}denialtype/update`;
      const reqBody = {
        ID: id,
        DenialType: DenialType,
        Description: Description,
      };
  
      return this.http.post(url, reqBody);
    }
  
  //=====Remove Denial type Data==========
    Remove_DenialType_Row_Data(id: any) {
      return this.http.post(`${this.BASE_URL}denialtype/delete/${id}`, {});
    }
  
  //==========================================Denial TYPE MASTER==========================================================
    //======Denial category List===========
    get_DenialCategory_List() {
      const Url = `${this.BASE_URL}denialcategory/list`;
      const reqBody = {
        list: [],
      };
  
      return this.http.post(Url, reqBody);
    }
  
  //======Add Denial category data========
    Insert_DenialCategory_Data(DenialCategory: any, description: any) {
      const url = `${this.BASE_URL}denialcategory/insert`;
      const reqBody = {
        DenialCategorys: DenialCategory,
        Description: description,
      };
  
      return this.http.post(url, reqBody);
    }
  
  //=====Update Denial category data======
    update_DenialCategory_data(id: any, DenialCategory: any, Description: any) {
      const url = `${this.BASE_URL}denialcategory/update`;
      const reqBody = {
        ID: id,
        DenialCategorys: DenialCategory,
        Description: Description,
      };
  
      return this.http.post(url, reqBody);
    }
  
  //=====Remove Denial category Data==========
    Remove_DenialCategory_Row_Data(id: any) {
      return this.http.post(`${this.BASE_URL}denialcategory/delete/${id}`, {});
    }
}
