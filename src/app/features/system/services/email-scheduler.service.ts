import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ConfigService } from 'src/app/services/config.service';

@Injectable({
  providedIn: 'root',
})
export class EmailSchedulerService {
  constructor(
    private http: HttpClient,
    private config: ConfigService,
  ) {}

  private get BASE_URL(): string {
    return this.config.apiBaseUrl;
  }

  get_email_Log_data() {
    const url = `${this.BASE_URL}emailscheduler/list`;
    const reqBody = {};
    return this.http.post(url, reqBody);
  }

  insert_Email_alert_Data(formData: any) {
    const userid = sessionStorage.getItem('UserID');
    const url = `${this.BASE_URL}emailscheduler/insert`;
    const reqBody = {
      UserID: userid,
      ReportID: formData.reportID,
      SearchOn: formData.searchOn,
      DatePeriod: formData.datePeriod,
      EncounterType: formData.encounterType,
      FacilityID: formData.facilities,
      EmailUserID: formData.userEmailID,
    };
    return this.http.post(url, reqBody);
  }

  update_Email_alert_Data(formData: any) {
    const userid = sessionStorage.getItem('UserID');
    const url = `${this.BASE_URL}emailscheduler/update`;
    const reqBody = {
      UserID: userid,
      ID: formData.ID,
      ReportID: formData.ReportIDList.join(','),
      SearchOn: formData.SearchOn,
      DatePeriod: formData.DatePeriod,
      EncounterType: formData.EncounterType,
      FacilityID: formData.FacilityIDList.join(','),
      EmailUserID: formData.EmailUserIDList.join(','),
    };
    return this.http.post(url, reqBody);
  }
}
