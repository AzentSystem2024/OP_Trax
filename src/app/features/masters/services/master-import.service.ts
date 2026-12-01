import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ConfigService } from 'src/app/services/config.service';

@Injectable({ providedIn: 'root' })
export class MasterImportService {
  constructor(
    private http: HttpClient,
    private config: ConfigService,
  ) {}

  private get BASE_URL(): string {
    return this.config.apiBaseUrl;
  }

  get_Importing_Master_Log_List() {
      const Url = `${this.BASE_URL}importmaster/listimport`;
      const reqBody = {
        list: [],
      };
  
      return this.http.post(Url, reqBody);
    }
  
  get_Importing_Master_List() {
      const Url = `${this.BASE_URL}importmaster/importmasterlist`;
      const reqBody = {
        list: [],
      };
  
      return this.http.post(Url, reqBody);
    }
  
  Insert_Imported_Data(data: any) {
      const url = `${this.BASE_URL}importmaster/insert`;
      return this.http.post(url, data);
    }
  
  get_Imported_Data_By_Id(id: number) {
      return this.http.post(`${this.BASE_URL}importmaster/select/` + id, {});
    }
  
  ImportClinicalData(files: any[]) {
      // files is expected to be an array of { fileName, fileData }
      return this.http.post(
        `${this.BASE_URL}ClinicalData/saveImportedFile`,
        files,
      );
    }
  
  exportReport(payload: any) {
      return this.http.post(`${this.BASE_URL}exportreport/export`, payload, {
        responseType: 'blob', // VERY IMPORTANT
      });
    }
}
