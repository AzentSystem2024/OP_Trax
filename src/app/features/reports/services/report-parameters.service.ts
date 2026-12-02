import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ConfigService } from 'src/app/services/config.service';

@Injectable({ providedIn: 'root' })
export class ReportParametersService {
  private months: { name: string; value: any }[] = [
    { name: 'All', value: '' },
    { name: 'January', value: 0 },
    { name: 'February', value: 1 },
    { name: 'March', value: 2 },
    { name: 'April', value: 3 },
    { name: 'May', value: 4 },
    { name: 'June', value: 5 },
    { name: 'July', value: 6 },
    { name: 'August', value: 7 },
    { name: 'September', value: 8 },
    { name: 'October', value: 9 },
    { name: 'November', value: 10 },
    { name: 'December', value: 11 },
  ];

  constructor(
    private http: HttpClient,
    private config: ConfigService,
  ) {}

  private get BASE_URL(): string {
    return this.config.apiBaseUrl;
  }

  getMonths(): { name: string; value: number }[] {
    return this.months;
  }

  formatDate(dateString: any) {
    const date = new Date(dateString);
    const year = date.getFullYear();
    const monthNames = [
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'May',
      'Jun',
      'Jul',
      'Aug',
      'Sep',
      'Oct',
      'Nov',
      'Dec',
    ];
    const month = monthNames[date.getMonth()];
    const day = date.getDate().toString().padStart(2, '0');
    return `${day}-${month}-${year}`;
  }

  get_SearchParametrs_Data() {
    const userid = sessionStorage.getItem('UserID');
    const url = `${this.BASE_URL}reports/claimdetailswithactivity/parametervalues`;
    const reqBody = { userid: userid };
    return this.http.post(url, reqBody);
  }
}
