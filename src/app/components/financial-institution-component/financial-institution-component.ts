import { Component } from '@angular/core';
import { CustomStore } from 'devextreme/common/data';
import { lastValueFrom } from 'rxjs';
import { FinancialInstitution } from '../../models/financial-institution';
import { HttpErrorResponse } from '@angular/common/http';
import notify from 'devextreme/ui/notify';
import { confirm } from 'devextreme/ui/dialog';
import { FinanceService } from '../../services/finance-service';

@Component({
  selector: 'app-financial-institution-component',
  standalone: false,
  templateUrl: './financial-institution-component.html',
  styleUrl: './financial-institution-component.css',
})
export class FinancialInstitutionComponent {
  dataSource: CustomStore;
  cache: FinancialInstitution[] = [];
  isLoading = false;

  constructor(private fs: FinanceService) {

    this.dataSource = new CustomStore({

      // ✅ FIXED KEYS
      key: 'recordID',

      load: () => {
        // this.isLoading = true;  
        return lastValueFrom(this.fs.getFinancialInstitutions())
          .then((data) => {
            const normalized = data.map(d => this.normalizeFinancialInstitution(d));
            this.cache = normalized;
            return normalized;
          })
          .catch(err => this.handleStoreError(err));
      },

      insert: (values: FinancialInstitution) => {

        const newFi: FinancialInstitution = {
          ...values,
          addedBy: "pamn2704@gmail.com",
        };

        return lastValueFrom(this.fs.createFinancialInstitution(newFi))
          .then((created) => {
            const normalized = this.normalizeFinancialInstitution(created);
            this.cache.push(normalized);
            this.showToast('Created successfully', 'success');
            return normalized;
          })
          .catch(err => {
            this.showToast('Create failed', 'error');
            return this.handleStoreError(err);
          });
      },


      update: (key: any, values: FinancialInstitution) => {

        const existing = this.cache.find(x => x.recordID === key);

        if (!existing) {
          this.showToast('Record not found', 'error');
          return Promise.reject('Not found');
        }

        const updated: FinancialInstitution = {
          ...existing,
          ...values,
          recordID: key,
          lastModifiedBy: "pamn2704@gmail.com"
        };

        return lastValueFrom(this.fs.updateFinancialInstitution(updated))
          .then((res) => {
            const normalized = this.normalizeFinancialInstitution(res ?? updated);

            const index = this.cache.findIndex(x => x.recordID === key);
            if (index > -1) {
              this.cache[index] = normalized;
            }

            this.showToast('Updated successfully', 'success');
            return normalized;
          })
          .catch(err => {
            this.showToast('Update failed', 'error');
            return this.handleStoreError(err);
          });
      },

      remove: async (key: any) => {

        const result = await confirm(
          "Are you sure you want to delete this financial institution?",
          "Confirm Delete"
        );

        if (!result) {
          return Promise.reject('Delete cancelled');
        }

        return lastValueFrom(this.fs.deleteFinancialInstitution(key))
          .then(() => {
            this.cache = this.cache.filter(x => x.recordID !== key);

            this.showToast('Deleted successfully', 'success');
          })
          .catch((err) => {
            this.showToast('Delete failed', 'error');
            return this.handleStoreError(err);
          });
      }
    });
  }

  // 🔹 Normalizer (safe mapping)
  private normalizeFinancialInstitution(raw: any): FinancialInstitution {
    return {
      recordID: raw.recordID ?? raw.RecordID,
      fiName: raw.fiName ?? raw.FIName,
      fiCategory: raw.fiCategory ?? raw.FICategory,
      fiCode: raw.fiCode ?? raw.FICode,
      mnemonic: raw.mnemonic ?? raw.Mnemonic,
      dateAdded: raw.dateAdded ?? raw.DateAdded,
      dateLastModified: raw.dateLastModified ?? raw.DateLastModified,
      addedBy: raw.addedBy ?? raw.AddedBy,
      lastModifiedBy: raw.lastModifiedBy ?? raw.LastModifiedBy
    };
  }

  // ✅ helper methods here
  private showToast(message: string, type: 'success' | 'error' | 'info' = 'success') {
    notify({
      message,
      type,
      displayTime: 3000,
      position: {
        my: 'top right',
        at: 'top right'
      }
    });
  }

  // 🔹 FIXED ERROR HANDLER
  private handleStoreError(error: HttpErrorResponse) {
    const msg = error?.message || 'Unknown error occurred';
    console.error('FinancialInstitutionServiceError:', msg, error?.status);

    return Promise.reject(new Error(msg));
  }


}
