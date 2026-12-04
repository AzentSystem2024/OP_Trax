import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ConfigService } from 'src/app/services/config.service';

@Injectable({
  providedIn: 'root',
})
export class HomeService {
  constructor(
    private http: HttpClient,
    private config: ConfigService,
  ) {}

  private get BASE_URL(): string {
    return this.config.apiBaseUrl;
  }

  fetch_chart_data_List(payload: any) {
    const url = `${this.BASE_URL}Dashboard/getDashboardData`;
    const reqBody = payload;
    return this.http.post(url, reqBody);
  }
}
