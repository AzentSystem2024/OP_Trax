import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ConfigService } from 'src/app/services/config.service';

@Injectable({ providedIn: 'root' })
export class RevenueReportService {
  constructor(
    private http: HttpClient,
    private config: ConfigService,
  ) {}

  private get BASE_URL(): string {
    return this.config.apiBaseUrl;
  }

  fetch_clinician_wise_revenue_Report_Data(formData: any) {
    const url = `${this.BASE_URL}clinicianwiserevenue/getReportData`;
    const reqBody = formData;
    return this.http.post(url, reqBody);
  }

  fetch_Department_Wise_Revenue_Data(formData: any) {
    const url = `${this.BASE_URL}departmentwise/getRevenueReportData`;
    const reqBody = formData;
    return this.http.post(url, reqBody);
  }

  fetch_Department_Wise_Expense_Data(formData: any) {
    const url = `${this.BASE_URL}departmentwise/getExpenseReportData`;
    const reqBody = formData;
    return this.http.post(url, reqBody);
  }

  fetch_CPT_Ledger_wise_summary_Data(formData: any) {
    const url = `${this.BASE_URL}cptLedgerWiseSummary/getReportData`;
    const reqBody = formData;
    return this.http.post(url, reqBody);
  }
}
