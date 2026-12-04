import { Injectable } from '@angular/core';
import { formatDate } from '@angular/common';

const version = '2.07';

@Injectable({
  providedIn: 'root',
})
export class DataService {
  get_version() {
    return version;
  }

  fetch_customer_name() {
    const logDataString = localStorage.getItem('logData');
    if (logDataString) {
      const logData = JSON.parse(logDataString);
      return {
        customerName: logData.CustomerName || '',
        version,
      };
    }
  }

  formatDateTime(date: string): string {
    return formatDate(new Date(date), 'dd-MMM-yyyy hh:mm a', 'en-US');
  }

  getMenuPrevilages(path: string) {
    try {
      const menuItems = JSON.parse(
        localStorage.getItem('sidemenuItems') || '[]',
      );
      const requestedPath = path.replace(/^\/+|\/+$/g, '').toLowerCase();
      const menuItem = menuItems.find((item: any) => {
        const menuPath = String(item.path || '')
          .replace(/^\/+|\/+$/g, '')
          .toLowerCase();

        return (
          menuPath === requestedPath ||
          menuPath.endsWith(`/${requestedPath}`)
        );
      });

      if (menuItem) {
        return {
          CanAdd: !!menuItem.CanAdd,
          CanEdit: !!menuItem.CanEdit,
          CanDelete: !!menuItem.CanDelete,
          CanExport: !!menuItem.CanExport,
        };
      }
      return null;
    } catch (err) {
      console.error(err);
      return null;
    }
  }
}
