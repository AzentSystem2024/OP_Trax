import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ConfigService } from 'src/app/services/config.service';

@Injectable({ providedIn: 'root' })
export class ReportParametersService {
  constructor(
    private http: HttpClient,
    private config: ConfigService,
  ) {}

  private get BASE_URL(): string {
    return this.config.apiBaseUrl;
  }

  get_SearchParametrs_Data() {
    const userid = sessionStorage.getItem('UserID');
    const url = `${this.BASE_URL}reports/claimdetailswithactivity/parametervalues`;
    const reqBody = { userid: userid };
    return this.http.post(url, reqBody);
  }
}
