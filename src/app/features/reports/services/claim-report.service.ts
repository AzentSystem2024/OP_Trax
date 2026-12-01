import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ConfigService } from 'src/app/services/config.service';

@Injectable({ providedIn: 'root' })
export class ClaimReportService {
  constructor(
    private http: HttpClient,
    private config: ConfigService,
  ) {}

  private get BASE_URL(): string {
    return this.config.apiBaseUrl;
  }

  fetch_Single_Claim_Details_Data(formData: any) {
    const url = `${this.BASE_URL}singleclaimdetails/getReportData`;
    const reqBody = formData;
    return this.http.post(url, reqBody);
  }

  fetch_Claim_Details_Data(formData: any) {
    const url = `${this.BASE_URL}claimdetails/getReportData`;
    const reqBody = formData;
    return this.http.post(url, reqBody);
  }

  fetch_Claim_Details_With_Activity_Data(formData: any) {
    const url = `${this.BASE_URL}ClaimDetailsWithActivity/getReportData`;
    const reqBody = formData;
    return this.http.post(url, reqBody);
  }
}
