import { Component, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DxDataGridComponent } from 'devextreme-angular';
import { DataSource } from 'devextreme/common/data';
import { DataService } from 'src/app/services';
import { MasterReportService } from 'src/app/features/masters/services/master-report.service';
import { AdocMasterService } from 'src/app/features/masters/services/adoc-master.service';
@Component({
  selector: 'app-adoc-counting-rules',
  templateUrl: './adoc-counting-rules.component.html',
  styleUrl: './adoc-counting-rules.component.scss',
  providers: [MasterReportService, DataService],
})
export class AdocCountingRulesComponent {
  @ViewChild(DxDataGridComponent, { static: false })
  dataGrid!: DxDataGridComponent;

  readonly allowedPageSizes: any = [5, 10, 'all'];
  displayMode: any = 'full';
  showPageSizeSelector = true;
  showInfo = true;
  showNavButtons = true;

  isFilterRowVisible = false;
  isAddPopupVisible = false;
  menuPrevilage: any;

  dataSource = new DataSource<any>({
    load: () =>
      new Promise((resolve, reject) => {
        this.adocMasterService.get_ADOC_CountingRule_List().subscribe({
          next: (response: any) => resolve(response.data),
          error: (error: any) => reject(error.message),
        });
      }),
  });

  constructor(
    private service: MasterReportService,
    private adocMasterService: AdocMasterService,
    private route: ActivatedRoute,
    private dataService: DataService,
  ) {
    this.route.url.subscribe((segments) => {
      const fullUrl = segments.map((s) => s.path).join('/');
      this.menuPrevilage = this.dataService.getMenuPrevilages(fullUrl);
    });
  }

  toggleFilterRow = () => {
    this.isFilterRowVisible = !this.isFilterRowVisible;
  };

  refresh = () => {
    this.dataGrid.instance.refresh();
  };

  //========================Export data ==========================
  onExporting(event: any) {
    const fileName = 'ADOC-counting-rules';
    this.service.exportDataGrid(event, fileName);
  }

    isFilterApplied: boolean = false;

    onGridOptionChanged(e: any) {

            if (e.fullName && e.fullName.toLowerCase().includes('filter')) {
              setTimeout(() => {
                if (this.dataGrid && this.dataGrid.instance) {
                  this.isFilterApplied = !!this.dataGrid.instance.getCombinedFilter();
                }
              });
            }
                    
    }
}

