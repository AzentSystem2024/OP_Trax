import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ConfigService } from 'src/app/services/config.service';

@Injectable({ providedIn: 'root' })
export class ClinicianMasterService {
  constructor(
    private http: HttpClient,
    private config: ConfigService,
  ) {}

  private get BASE_URL(): string {
    return this.config.apiBaseUrl;
  }

  //========================================================CLINICIAN=========================================================
    //===========Get all data list========
    get_Clinian_Table_Data() {
      const Url = `${this.BASE_URL}clinician/list`;
      const reqBody = {
        list: [],
      };
      return this.http.post(Url, reqBody);
    }
  
  //=======insert data ==========
    Insert_Clinician_Data(
      ClinicianLicense: any,
      ClinicianName: any,
      ClinicianShortName: any,
      SpecialityID: any,
      MajorID: any,
      ProfessionID: any,
      CategoryID: any,
      Gender: any,
      PrivilegeSpecialtyID: any,
    ) {
      const url = `${this.BASE_URL}clinician/insert`;
      const reqBody = {
        ClinicianLicense: ClinicianLicense,
        ClinicianName: ClinicianName,
        ClinicianShortName: ClinicianShortName,
        SpecialityID: SpecialityID,
        MajorID: MajorID,
        ProfessionID: ProfessionID,
        CategoryID: CategoryID,
        Gender: Gender,
        PrivilegeSpecialtyID: PrivilegeSpecialtyID,
      };
  
      return this.http.post(url, reqBody);
    }
  
  //=====Update Denial category data======
    update_Clinician_data(
      id: any,
      ClinicianLicense: any,
      ClinicianName: any,
      ClinicianShortName: any,
      SpecialityID: any,
      MajorID: any,
      ProfessionID: any,
      CategoryID: any,
      Gender: any,
      PrivilegeSpecialtyID: any,
    ) {
      const url = `${this.BASE_URL}clinician/update`;
      const reqBody = {
        ID: id,
        ClinicianLicense: ClinicianLicense,
        ClinicianName: ClinicianName,
        ClinicianShortName: ClinicianShortName,
        SpecialityID: SpecialityID,
        MajorID: MajorID,
        ProfessionID: ProfessionID,
        CategoryID: CategoryID,
        Gender: Gender,
        PrivilegeSpecialtyID: PrivilegeSpecialtyID,
      };
  
      return this.http.post(url, reqBody);
    }
  
  //=====Remove Denial category Data==========
    Remove_Clinician_Row_Data(id: any) {
      return this.http.post(`${this.BASE_URL}clinician/delete/${id}`, {});
    }
  
  selectClinician(id: any) {
      return this.http.post(`${this.BASE_URL}clinician/select/${id}`, {});
    }
  
  //===================================================clinician profession============================================
    Get_ClinicianProfession_Data() {
      const Url = `${this.BASE_URL}clinicianprofession/list`;
      const reqBody = {
        list: [],
      };
  
      return this.http.post(Url, reqBody);
    }
  
  //=====Add clinicianprofession data=====
    Insert_ClinicianProfession_Data(Profession: any, description: any) {
      const url = `${this.BASE_URL}clinicianprofession/insert`;
      const reqBody = {
        Profession: Profession,
        Description: description,
      };
  
      return this.http.post(url, reqBody);
    }
  
  //=====Update clinicianprofession data====
    update_ClinicianProfession_data(id: any, Profession: any, description: any) {
      const url = `${this.BASE_URL}clinicianprofession/update`;
      const reqBody = {
        ID: id,
        Profession: Profession,
        Description: description,
      };
  
      return this.http.post(url, reqBody);
    }
  
  //===Remove clinician profession Data==========
    remove_ClinicianProfession(id: any) {
      return this.http.post(
        `${this.BASE_URL}clinicianprofession/delete/${id}`,
        {},
      );
    }
  
  //===================================================clinician Major============================================
    Get_ClinicianMajor_Data() {
      const Url = `${this.BASE_URL}clinicianmajor/list`;
      const reqBody = {
        list: [],
      };
  
      return this.http.post(Url, reqBody);
    }
  
  //=====Add clinician Major data=====
    Insert_ClinicianMajor_Data(Major: any, description: any) {
      const url = `${this.BASE_URL}clinicianmajor/insert`;
      const reqBody = {
        Major: Major,
        Description: description,
      };
  
      return this.http.post(url, reqBody);
    }
  
  //=====Update clinician Major data====
    update_ClinicianMajor_data(id: any, Major: any, description: any) {
      const url = `${this.BASE_URL}clinicianmajor/update`;
      const reqBody = {
        ID: id,
        Major: Major,
        Description: description,
      };
  
      return this.http.post(url, reqBody);
    }
  
  //===Remove clinicianMajor Data==========
    remove_ClinicianMajor(id: any) {
      return this.http.post(`${this.BASE_URL}clinicianmajor/delete/${id}`, {});
    }
  
  //===================================================clinician Category============================================
    Get_ClinicianCategory_Data() {
      const Url = `${this.BASE_URL}cliniciancategory/list`;
      const reqBody = {
        list: [],
      };
  
      return this.http.post(Url, reqBody);
    }
  
  //=====Add clinician Category data=====
    Insert_ClinicianCategory_Data(Category: any, description: any) {
      const url = `${this.BASE_URL}cliniciancategory/insert`;
      const reqBody = {
        Category: Category,
        Description: description,
      };
  
      return this.http.post(url, reqBody);
    }
  
  //=====Update clinician category data====
    update_ClinicianCategory_data(id: any, Category: any, description: any) {
      const url = `${this.BASE_URL}cliniciancategory/update`;
      const reqBody = {
        ID: id,
        Category: Category,
        Description: description,
      };
  
      return this.http.post(url, reqBody);
    }
  
  //===Remove cliniciancategory Data==========
    remove_ClinicianCategory(id: any) {
      return this.http.post(`${this.BASE_URL}cliniciancategory/delete/${id}`, {});
    }
}
