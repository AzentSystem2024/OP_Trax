import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ConfigService } from 'src/app/services/config.service';

@Injectable({
  providedIn: 'root',
})
export class AccountService {
  constructor(
    private http: HttpClient,
    private config: ConfigService,
  ) {}

  private get BASE_URL(): string {
    return this.config.apiBaseUrl;
  }

  Get_Account_HeadDepartment() {
    const url = `${this.BASE_URL}accountHead/getDepartment`;
    return this.http.post(url, {});
  }

  getAccountGroupHeadList(): Observable<any> {
    return this.http.post(`${this.BASE_URL}listGroupHead/list`, {});
  }

  getGroupingList(): Observable<any> {
    return this.http.post(`${this.BASE_URL}grouplist/list`, {});
  }

  insertAccountHead(items: any) {
    const data = items;
    return this.http.post(`${this.BASE_URL}accountHead/Insert`, data);
  }

  insertAccountGroup(items: any) {
    const data = items;
    return this.http.post(`${this.BASE_URL}accountGroup/Insert`, data);
  }

  selectAccountHead(id: number) {
    return this.http.post<any>(`${this.BASE_URL}accountHead/select/${id}`, {});
  }

  updateAccountHead(items: any) {
    const data = items;
    return this.http.post(`${this.BASE_URL}accountHead/update`, data);
  }

  deleteAccountHeadlData(id: number) {
    return this.http.post<any>(`${this.BASE_URL}accountHead/delete/ ` + id, {});
  }

  get_Ledger_Group_List(): Observable<any> {
    return this.http.post(`${this.BASE_URL}accountHead/ledgerGrouplist`, {});
  }

  insert_Ledger_Group(payload: any) {
    const data = payload;
    return this.http.post(`${this.BASE_URL}accountHead/ledgerGroupInsert`, data);
  }

  update_Ledger_Group(payload: any) {
    const data = payload;
    return this.http.post(`${this.BASE_URL}accountHead/ledgerGroupUpdate`, data);
  }

  select_Ledger_Group(id: number) {
    return this.http.post<any>(
      `${this.BASE_URL}accountHead/ledgerGroupselect/${id}`,
      {},
    );
  }

  delete_Ledger_Group(id: number) {
    return this.http.post<any>(
      `${this.BASE_URL}accountHead/ledgerGroupdelete/${id}`,
      {},
    );
  }

  atteched_Ledger_list(payload: any) {
    const data = payload;
    return this.http.post(`${this.BASE_URL}accountHead/LedgersList`, data);
  }

  delete_Atteched_Ledger_Data(id: number) {
    return this.http.post<any>(
      `${this.BASE_URL}accountHead/deleteLedgerAttachedData/${id}`,
      {},
    );
  }
}
