import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ConfigService } from 'src/app/services/config.service';

@Injectable({ providedIn: 'root' })
export class CostReportService {
  constructor(
    private http: HttpClient,
    private config: ConfigService,
  ) {}

  private get BASE_URL(): string {
    return this.config.apiBaseUrl;
  }

  fetch_Cost_Reconciliation_Report_Data(formData: any) {
    const url = `${this.BASE_URL}costReconciliation/getReportData`;
    const reqBody = formData;
    return this.http.post(url, reqBody);
  }

  fetch_Cost_Discrepancy_Report_Data(formData: any) {
    const url = `${this.BASE_URL}costReconciliation/getCostDiscrepancyReportData`;
    const reqBody = formData;
    return this.http.post(url, reqBody);
  }

  fetch_Clinical_Costing_Summary_Data(formData: any) {
    const url = `${this.BASE_URL}ClinicalCostingProcess/clinicalCostingSummary`;
    const reqBody = formData;
    return this.http.post(url, reqBody);
  }

  fetch_Clinical_Costing_Summary_Data_Details(formData: any) {
    const url = `${this.BASE_URL}ClinicalCostingProcess/clinicalCostingSummaryDetails`;
    const reqBody = formData;
    return this.http.post(url, reqBody);
  }

  fetch_Claim_wise_Costing_Data(formData: any) {
    const url = `${this.BASE_URL}claimwisecosting/getReportData`;
    const reqBody = formData;
    return this.http.post(url, reqBody);
  }
}
