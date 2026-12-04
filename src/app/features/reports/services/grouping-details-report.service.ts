import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ConfigService } from 'src/app/services/config.service';
import { exportDataGrid as exportDataGridFile } from 'src/app/services/report-export.util';

@Injectable({ providedIn: 'root' })
export class GroupingDetailsReportService {
  constructor(
    private http: HttpClient,
    private config: ConfigService,
  ) {}

  private get BASE_URL(): string {
    return this.config.apiBaseUrl;
  }

  exportDataGrid(e: any, fileName: string): void {
    exportDataGridFile(e, fileName);
  }

  fetch_Grouping_Details_Data(formData: any) {
    const url = `${this.BASE_URL}grouperdetails/getReportData`;
    const reqBody = formData;
    return this.http.post(url, reqBody);
  }
}
