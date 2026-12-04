import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ConfigService } from 'src/app/services/config.service';

@Injectable({ providedIn: 'root' })
export class UserMasterService {
  constructor(
    private http: HttpClient,
    private config: ConfigService,
  ) {}

  private get BASE_URL(): string {
    return this.config.apiBaseUrl;
  }

  //==========================================USER LEVEL MASTER======================================================
    //============List of User Level==============
    get_userLevel_List() {
      const Url = `${this.BASE_URL}userrole/list`;
      const reqBody = {
        list: [],
      };
  
      return this.http.post(Url, reqBody);
    }
  
  get_userLevel_menuList() {
      const Url = `${this.BASE_URL}userrole/menulist`;
      const reqBody = {
        list: [],
      };
  
      return this.http.post(Url, reqBody);
    }
  
  //=============insert user level data=========
    insert_userLevel_Data(ObjData: any) {
      const Url = `${this.BASE_URL}userrole/insert`;
      const reqBody = {
        UserRoles: ObjData[0].userLevelname,
        canVerifyCostingData: ObjData[0].canVerifyCostingData,
        canApproveCostingData: ObjData[0].canApproveCostingData,
        canUploadCostingData: ObjData[0].canUploadCostingData,
        canReprocessCostingData: ObjData[0].canReprocessCostingData,
        UserMenuList: ObjData[0].Menus,
      };
      return this.http.post(Url, reqBody);
    }
  
  //=============update user level data=========
    update_userLevel_Data(ObjData: any) {
      const Url = `${this.BASE_URL}userrole/update`;
      const reqBody = {
        ID: ObjData[0].userLevelID,
        UserRoles: ObjData[0].userLevelname,
        canVerifyCostingData: ObjData[0].canVerifyCostingData,
        canApproveCostingData: ObjData[0].canApproveCostingData,
        canUploadCostingData: ObjData[0].canUploadCostingData,
        canReprocessCostingData: ObjData[0].canReprocessCostingData,
        UserMenuList: ObjData[0].Menus,
      };
      return this.http.post(Url, reqBody);
    }
  
  //=====Remove Insurance Data=====
    Remove_userLevel_Row_Data(id: any) {
      return this.http.post(`${this.BASE_URL}userrole/delete/${id}`, {});
    }
  
  getUserSecurityPolicityData() {
      return this.http.post(`${this.BASE_URL}usersecurity/usersecuritylist`, {});
    }
  
  getCountryList() {
      return this.http.post(
        `http://103.180.120.134/veztaretail/api/country/list`,
        {},
      );
    }
  
  get_User_data() {
      return this.http.post(`${this.BASE_URL}user/list`, {});
    }
  
  get_User_Data_By_Id(id: number) {
      return this.http.post(`${this.BASE_URL}user/select/` + id, {});
    }
  
  insert_User_Data(data: any) {
      const url = `${this.BASE_URL}user/insert`;
      const reqBody = {
        UserName: data.UserName,
        LoginName: data.LoginName,
        Password: data.Password,
        UserRoleID: data.UserRoleID,
        DateofBirth: data.DateofBirth,
        GenderID: data.GenderID,
        Email: data.Email,
        Mobile: data.Mobile,
        Whatsapp: data.Whatsapp,
        LoginExpiryDate: data.LoginExpiryDate,
        IsInactive: data.IsInactive,
        InactiveReason: data.InactiveReason,
        IsLocked: data.IsLocked,
        LockDateFrom: data.LockDateFrom,
        LockDateTo: data.LockDateTo,
        LockReason: data.LockReason,
        PhotoFile: data.PhotoFile,
        user_facility: data.user_facility,
        changePasswordOnLogin: data.changePasswordOnLogin,
        LoginExpiryReason: '',
        Date_Format: data.Date_Format,
        Time_Format: data.Time_Format,
        // Decimal_Points:data.Decimal_Points,
        // Currency_Symbol:data.Currency_Symbol
      };
  
      return this.http.post(url, reqBody);
    }
  
  update_User_Data(data: any) {
      const url = `${this.BASE_URL}user/update`;
      const reqBody = {
        UserID: data.UserID,
        UserName: data.UserName,
        LoginName: data.LoginName,
        Password: data.Password,
        UserRoleID: data.UserRoleID,
        DateofBirth: data.DateofBirth,
        GenderID: data.GenderID,
        Email: data.Email,
        Mobile: data.Mobile,
        Whatsapp: data.Whatsapp,
        LoginExpiryDate: data.LoginExpiryDate,
        IsInactive: data.IsInactive,
        InactiveReason: data.InactiveReason,
        IsLocked: data.IsLocked,
        LockDateFrom: data.LockDateFrom,
        LockDateTo: data.LockDateTo,
        LockReason: data.LockReason,
        PhotoFile: data.PhotoFile,
        user_facility: data.user_facility,
        changePasswordOnLogin: data.changePasswordOnLogin,
        LoginExpiryReason: '',
        Date_Format: data.Date_Format,
        Time_Format: data.Time_Format,
        // Decimal_Points:data.Decimal_Points,
        // Currency_Symbol:data.Currency_Symbol
      };
  
      return this.http.post(url, reqBody);
    }
  
  remove_User_Data(id: any) {
      return this.http.post(`${this.BASE_URL}user/delete/` + id, {});
    }
  
  reset_Password(data: any): Observable<any> {
      // Ensure the function returns an Observable<any>
      const url = `${this.BASE_URL}changepassword/password`;
  
      return this.http.post(url, data);
    }
  
  getOtp(data: any): Observable<any> {
      const url = `${this.BASE_URL}changepassword/forpassword`;
  
      return this.http.post(url, data);
    }
}
