import { Injectable } from '@angular/core';
import { exportDataGrid as exportDataGridToPdf } from 'devextreme/pdf_exporter';
import { exportDataGrid as exportDataGridToXLSX } from 'devextreme/excel_exporter';
import { jsPDF } from 'jspdf';
import { Workbook } from 'exceljs';
import { saveAs } from 'file-saver';


@Injectable()
export class ReportService {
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

  //============Share months to component ================
  getMonths(): { name: string; value: number }[] {
    return this.months;
  }

  //==============Export function==================
  exportDataGrid(e: any, fileName: string): void {
    if (e.format === 'pdf') {
      e.cancel = true;
      const doc = new jsPDF();
      exportDataGridToPdf({
        jsPDFDocument: doc,
        component: e.component,
        customizeCell: ({ gridCell }) => {
          // Skip group/footer summary rows
          if (
            gridCell?.rowType === 'groupFooter' ||
            gridCell?.rowType === 'totalFooter'
          ) {
            return false;
          }
        },
      }).then(() => {
        doc.save(`${fileName}.pdf`);
      });
    } else if (e.format === 'csv') {
      e.cancel = true;
      const workbook = new Workbook();
      const worksheet = workbook.addWorksheet(fileName);
      exportDataGridToXLSX({
        component: e.component,
        worksheet,
        keepColumnWidths: false,
        autoFilterEnabled: true,
        customizeCell: ({ gridCell, excelCell }) => {
          // Skip summary rows in CSV
          if (
            gridCell?.rowType === 'groupFooter' ||
            gridCell?.rowType === 'totalFooter'
          )
            return;
        },
      }).then(() => {
        workbook.csv.writeBuffer().then((buffer) => {
          saveAs(
            new Blob([buffer], { type: 'text/csv;charset=utf-8;' }),
            `${fileName}.csv`
          );
        });
      });
    } else {
      e.cancel = true;
      const workbook = new Workbook();
      const worksheet = workbook.addWorksheet(fileName);
      exportDataGridToXLSX({
        component: e.component,
        worksheet,
        keepColumnWidths: false,
        autoFilterEnabled: true,
        customizeCell: ({ gridCell, excelCell }) => {
          // Skip summary rows in Excel
          if (
            gridCell?.rowType === 'groupFooter' ||
            gridCell?.rowType === 'totalFooter'
          )
            return;
        },
      }).then(() => {
        workbook.xlsx.writeBuffer().then((buffer) => {
          saveAs(
            new Blob([buffer], { type: 'application/octet-stream' }),
            `${fileName}.xlsx`
          );
        });
      });
    }
  }

  //===============Format the data needful================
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
}
