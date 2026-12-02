import { exportDataGrid as exportDataGridToPdf } from 'devextreme/pdf_exporter';
import { exportDataGrid as exportDataGridToXLSX } from 'devextreme/excel_exporter';
import { jsPDF } from 'jspdf';
import { Workbook } from 'exceljs';
import { saveAs } from 'file-saver';

export function exportDataGrid(e: any, fileName: string): void {
  if (e.format === 'pdf') {
    e.cancel = true;
    const doc = new jsPDF();
    exportDataGridToPdf({
      jsPDFDocument: doc,
      component: e.component,
      customizeCell: ({ gridCell }) => {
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
          `${fileName}.csv`,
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
          `${fileName}.xlsx`,
        );
      });
    });
  }
}
