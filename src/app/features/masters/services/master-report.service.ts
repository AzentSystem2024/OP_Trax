import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ConfigService } from '../../../services/config.service';
import { exportDataGrid as exportDataGridFile } from 'src/app/services/report-export.util';

@Injectable({ providedIn: 'root' })
export class MasterReportService {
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
}
