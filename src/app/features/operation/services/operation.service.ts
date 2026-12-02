import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ConfigService } from 'src/app/services/config.service';

@Injectable({
  providedIn: 'root',
})
export class OperationService {
  constructor(
    private http: HttpClient,
    private config: ConfigService,
  ) {}

  private get BASE_URL(): string {
    return this.config.apiBaseUrl;
  }

  import_Local_folder_Claim_data(
    facilityID: any,
    fileName: any,
    fileData: any,
  ) {
    const userid = sessionStorage.getItem('UserID');
    const url = `${this.BASE_URL}facility/importclaim`;
    const reqBody = {
      userID: userid,
      facilityID,
      fileName,
      fileData,
    };
    return this.http.post(url, reqBody);
  }

  import_Local_folder_Remittance_data(
    facilityID: any,
    fileName: any,
    fileData: any,
  ) {
    const userid = sessionStorage.getItem('UserID');
    const url = `${this.BASE_URL}facility/importremittance`;
    const reqBody = {
      userID: userid,
      facilityID,
      fileName,
      fileData,
    };
    return this.http.post(url, reqBody);
  }

  get_Claim_SyncData_Details(facilityID: any, DateFrom: any, DateTo: any) {
    const userid = sessionStorage.getItem('UserID');
    const url = `${this.BASE_URL}facility/synchclaim`;
    const reqBody = {
      UserID: userid,
      DateFrom,
      DateTo,
      FacilityID: facilityID,
    };
    return this.http.post(url, reqBody);
  }

  get_Remittance_SyncData_Details(
    facilityID: any,
    DateFrom: any,
    DateTo: any,
  ) {
    const userid = sessionStorage.getItem('UserID');
    const url = `${this.BASE_URL}facility/synchremittance`;
    const reqBody = {
      UserID: userid,
      DateFrom,
      DateTo,
      FacilityID: facilityID,
    };
    return this.http.post(url, reqBody);
  }

  get_Process_ReportData_Details(facilityID: any) {
    const userid = sessionStorage.getItem('UserID');
    const url = `${this.BASE_URL}facility/process`;
    const reqBody = {
      UserID: userid,
      DateFrom: '',
      DateTo: '',
      FacilityID: facilityID,
    };
    return this.http.post(url, reqBody);
  }

  get_facility_download_Data(inputdata: any) {
    const url = `${this.BASE_URL}ClinicalCostingProcess/viewCostingXml`;
    const reqBody = inputdata;
    return this.http.post(url, reqBody);
  }

  get_facility_File_Data(inputdata: any) {
    const url = `${this.BASE_URL}ClinicalCostingProcess/viewXml`;
    const reqBody = inputdata;
    return this.http.post(url, reqBody);
  }
}
