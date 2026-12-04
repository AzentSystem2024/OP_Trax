import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ConfigService } from './config.service';

@Injectable({
  providedIn: 'root',
})
export class DownloadSettingsService {
  constructor(
    private http: HttpClient,
    private config: ConfigService,
  ) {}

  private get BASE_URL(): string {
    return this.config.apiBaseUrl;
  }

  get_Download_Log_DataView(fromDate: any, endDate: any) {
    const userid = sessionStorage.getItem('UserID');
    const url = `${this.BASE_URL}downloadsettings/loglist`;
    const reqBody = {
      DATE_FROM: fromDate,
      DATE_TO: endDate,
    };
    return this.http.post(url, reqBody);
  }

  get_AutoDownload_Instance_Settings() {
    const userid = sessionStorage.getItem('UserID');
    const url = `${this.BASE_URL}downloadsettings/list`;
    return this.http.post(url, {});
  }

  autoDownload_Instance_Settings_insert(data: any) {
    const userid = sessionStorage.getItem('UserID');
    const url = `${this.BASE_URL}downloadsettings/insert`;
    const reqBody = data;
    return this.http.post(url, reqBody);
  }

  getServiceSynchStatus(): Observable<{ Flag: number; Message: string }> {
    console.trace('getServiceSynchStatus called');
    const url = `${this.BASE_URL}downloadsettings/ServiceSynch`;
    return this.http.post<{ Flag: number; Message: string }>(url, {});
  }
}
