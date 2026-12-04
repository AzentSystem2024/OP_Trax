import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ConfigService } from 'src/app/services/config.service';

const gender: Array<{ description: string }> = [
  { description: 'Male' },
  { description: 'Female' },
  { description: 'Others' },
];

@Injectable({ providedIn: 'root' })
export class MasterLookupService {
  constructor(
    private http: HttpClient,
    private config: ConfigService,
  ) {}

  private get BASE_URL(): string {
    return this.config.apiBaseUrl;
  }

  //======Fetch gender data======
    get_gender_Data() {
      return gender;
    }
  
  //====== Drop down data =======
    Get_GropDown(dropDownField: any) {
      const Url = `${this.BASE_URL}dropdown`;
      const reqBody = { name: dropDownField };
      return this.http.post(Url, reqBody);
    }
}
