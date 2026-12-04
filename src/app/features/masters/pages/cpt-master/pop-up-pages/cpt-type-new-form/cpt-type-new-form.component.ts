import { Component } from '@angular/core';
import { CptMasterService } from 'src/app/features/masters/services/cpt-master.service';
@Component({
  selector: 'app-cpt-type-new-form',
  templateUrl: './cpt-type-new-form.component.html',
  styleUrls: ['./cpt-type-new-form.component.scss'],
})
export class CptTypeNewFormComponent {
  CpyTypeData = {
    CptTypeValue: '',
    DescriptionValue: '',
  };

  newCptTypeData = this.CpyTypeData;
  CptTypeDatasource: any;
  constructor(private cptMasterService: CptMasterService) {}

  getNewCptTypeData = () => ({ ...this.newCptTypeData });

  checkDuplicateCptType = (params: any): Promise<boolean> => {
  const inputValue = params.value?.toLowerCase().trim();

  if (!inputValue) {
    return Promise.resolve(true); // Allow if input is empty
  }

  return new Promise((resolve) => {
    this.cptMasterService.get_CptType_List().subscribe({
      next: (res: any) => {
        const exists = res?.data?.some(
          (item: any) =>
            item.CptType?.toLowerCase().trim() === inputValue
        );
        resolve(!exists); // true = valid, false = duplicate
      },
      error: () => {
        resolve(true); // Allow if error occurs
      }
    });
  });
};

}
