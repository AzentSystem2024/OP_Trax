import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ConfigService } from 'src/app/services/config.service';

@Injectable({ providedIn: 'root' })
export class DepartmentMasterService {
  constructor(
    private http: HttpClient,
    private config: ConfigService,
  ) {}

  private get BASE_URL(): string {
    return this.config.apiBaseUrl;
  }

  //====================Department Fetching==================
    getDepartmentData() {
      return this.http.post<any>(`${this.BASE_URL}department/list`, {});
    }
  
  //====================Add Department========================
    addDepartment(
      DEPARTMENT: any,
      COST_BUCKET_ID: any,
      COST_CENTER_TYPE_ID: any,
      IS_INACTIVE: any,
      OverheadAllocationType: any,
      OverheadAllocationDepartmentID: any,
    ) {
      const DepartmentAddData = {
        DEPARTMENT,
        COST_BUCKET_ID,
        COST_CENTER_TYPE_ID,
        IS_INACTIVE,
        OverheadAllocationType,
        OverheadAllocationDepartmentID,
      };
  
      return this.http.post(`${this.BASE_URL}department/save`, DepartmentAddData);
    }
  
  //------------update Department--------------------------
    updateDepartment(
      ID: any,
      DEPARTMENT: any,
      COST_BUCKET_ID: any,
      COST_CENTER_TYPE_ID: any,
      IS_INACTIVE: any,
      OverheadAllocationType: any,
      OverheadAllocationDepartmentID: any,
    ) {
      const DepartmentUpdateData = {
        ID,
        DEPARTMENT,
        COST_BUCKET_ID,
        COST_CENTER_TYPE_ID,
        IS_INACTIVE,
        OverheadAllocationType,
        OverheadAllocationDepartmentID,
      };
  
      return this.http.post(
        `${this.BASE_URL}department/Update`,
        DepartmentUpdateData,
      );
    }
  
  //================REmove Denial=========================
    removeDepartment(id: any) {
      return this.http.post(`${this.BASE_URL}department/delete/${id}`, {});
    }
  
  selectDepartment(id: any) {
      return this.http.post(`${this.BASE_URL}department/select/${id}`, {});
    }
  
  //====================Sub-Department Fetching==================
    getSubDepartmentData() {
      return this.http.post<any>(`${this.BASE_URL}subdepartment/list`, {});
    }
  
  //====================Add Denials========================
    addSubDepartment(SUB_DEPARTMENT: any, DEPARTMENT_ID: any) {
      const DepartmentAddData = {
        SUB_DEPARTMENT,
        DEPARTMENT_ID,
      };
  
      return this.http.post(
        `${this.BASE_URL}subdepartment/save`,
        DepartmentAddData,
      );
    }
  
  //------------update Denial--------------------------
    updateSubDepartment(
      ID: any,
      SUB_DEPARTMENT: any,
      DEPARTMENT_ID: any,
      IS_INACTIVE: any,
    ) {
      const DepartmentUpdateData = {
        ID,
        SUB_DEPARTMENT,
        DEPARTMENT_ID,
        IS_INACTIVE,
      };
  
      return this.http.post(
        `${this.BASE_URL}subdepartment/Update`,
        DepartmentUpdateData,
      );
    }
  
  //================REmove Denial=========================
    removeSubDepartment(id: any) {
      return this.http.post(`${this.BASE_URL}subdepartment/delete/${id}`, {});
    }
  
  selectSubDepartment(id: any) {
      return this.http.post(`${this.BASE_URL}subdepartment/select/${id}`, {});
    }
  
  getSubDepartmentDropDownData(DepartmentID: any) {
      const Data = {
        DepartmentID,
      };
  
      return this.http.post(`${this.BASE_URL}cptmaster/getSubDepartment`, Data);
    }
}
