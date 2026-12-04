import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ConfigService } from 'src/app/services/config.service';

@Injectable({ providedIn: 'root' })
export class InsuranceMasterService {
  constructor(
    private http: HttpClient,
    private config: ConfigService,
  ) {}

  private get BASE_URL(): string {
    return this.config.apiBaseUrl;
  }

  //==========================================INSURANCE MASTER==========================================================
    //====Insurance List===========
    get_Speciality_List() {
      const Url = `${this.BASE_URL}speciality/list`;
      const reqBody = {
        list: [],
      };
  
      return this.http.post(Url, reqBody);
    }
  
  //=====Add Insurance data========
    Insert_Speciality_Data(
      SpecialityCode: any,
      SpecialityName: any,
      SpecialityShortName: any,
      Description: any,
      IsADOCExcluded: any,
    ) {
      const url = `${this.BASE_URL}speciality/insert`;
      const reqBody = {
        SpecialityCode: SpecialityCode,
        SpecialityName: SpecialityName,
        SpecialityShortName: SpecialityShortName,
        Description: Description,
        IsADOCExcluded: IsADOCExcluded,
      };
  
      return this.http.post(url, reqBody);
    }
  
  //=====Update Insurance data======
    update_Speciality_data(
      id: any,
      SpecialityCode: any,
      SpecialityName: any,
      SpecialityShortName: any,
      Description: any,
      IsADOCExcluded: any,
    ) {
      const url = `${this.BASE_URL}speciality/update`;
      const reqBody = {
        ID: id,
        SpecialityCode: SpecialityCode,
        SpecialityName: SpecialityName,
        SpecialityShortName: SpecialityShortName,
        Description: Description,
        IsADOCExcluded: IsADOCExcluded,
      };
  
      return this.http.post(url, reqBody);
    }
  
  //=====Remove Insurance Data=====
    Remove_Speciality_Row_Data(id: any) {
      return this.http.post(`${this.BASE_URL}speciality/delete/${id}`, {});
    }
  
  //==========================================INSURANCE MASTER==========================================================
    //====Insurance List===========
    get_Insurance_List() {
      const Url = `${this.BASE_URL}insurancecompany/list`;
      const reqBody = {
        list: [],
      };
  
      return this.http.post(Url, reqBody);
    }
  
  //=====Add Insurance data========
    Insert_Insurance_Data(
      InsuranceID: any,
      InsuranceName: any,
      InsuranceShortName: any,
    ) {
      const url = `${this.BASE_URL}insurancecompany/insert`;
      const reqBody = {
        InsuranceID: InsuranceID,
        InsuranceName: InsuranceName,
        InsuranceShortName: InsuranceShortName,
      };
  
      return this.http.post(url, reqBody);
    }
  
  //=====Update Insurance data======
    update_Insurance_data(
      id: any,
      InsuranceID: any,
      InsuranceName: any,
      InsuranceShortName: any,
      ClassificationID: any,
    ) {
      const url = `${this.BASE_URL}insurancecompany/update`;
      const reqBody = {
        ID: id,
        InsuranceID: InsuranceID,
        InsuranceName: InsuranceName,
        InsuranceShortName: InsuranceShortName,
        ClassificationID: ClassificationID,
      };
  
      return this.http.post(url, reqBody);
    }
  
  //=====Remove Insurance Data=====
    Remove_Insurance_Row_Data(id: any) {
      return this.http.post(`${this.BASE_URL}insurancecompany/delete/${id}`, {});
    }
  
  //===================================================INSURANCE CLASSIFICATION============================================
    Get_InsuranceClassification_Data() {
      const Url = `${this.BASE_URL}insuranceclassification/list`;
      const reqBody = {
        list: [],
      };
  
      return this.http.post(Url, reqBody);
    }
  
  //=====Add CLASSIFICATION data=====
    Insert_InsuranceClassification_Data(Classification: any, description: any) {
      const url = `${this.BASE_URL}insuranceclassification/insert`;
      const reqBody = {
        Classification: Classification,
        Description: description,
      };
  
      return this.http.post(url, reqBody);
    }
  
  //=====Update CLASSIFICATION data====
    update_InsuranceClassification_data(
      id: any,
      Classification: any,
      description: any,
    ) {
      const url = `${this.BASE_URL}insuranceclassification/update`;
      const reqBody = {
        ID: id,
        Classification: Classification,
        Description: description,
      };
  
      return this.http.post(url, reqBody);
    }
  
  //===Remove CLASSIFICATION Data==========
    Remove_InsuranceClassification_Data(id: any) {
      return this.http.post(
        `${this.BASE_URL}insuranceclassification/delete/${id}`,
        {},
      );
    }
}
