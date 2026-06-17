import { Injectable } from '@angular/core';
import { IFinancialInstitution } from '../interfaces/i-financial-institution';
import { Observable } from 'rxjs/internal/Observable';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { FinancialInstitution } from '../models/financial-institution';
import { throwError } from 'rxjs/internal/observable/throwError';
import { catchError } from 'rxjs/internal/operators/catchError';
import { delay, of } from 'rxjs';

@Injectable()
export class FinancialInstitutionService {
  private readonly apiUrl = 'http://208.87.129.129:5005/api/FI';
  // errorKey = 'FinancialInstitutionServiceError';

  constructor(private http: HttpClient) { }

  // private readonly errorKey = 'FinancialInstitutionServiceError';

  // // ✅ Mock database
  // private financialInstitutions: FinancialInstitution[] = [
  //   {
  //     recordID: 1,
  //     fiName: 'Zenith Bank',
  //     fiCategory: 'Commercial Bank',
  //     fiCode: 'O54',
  //     mnemonic: 'ZEN',
  //     dateAdded: '2026-06-03T15:42:48.1811894',
  //     dateLastModified: '2026-06-03T15:44:47.7424959',
  //     addedBy: 'Peace',
  //     lastModifiedBy: 'Peace'
  //   },
  //   {
  //     recordID: 3,
  //     fiName: 'Opay Digital Services',
  //     fiCategory: 'Microfinance Bank',
  //     fiCode: '999992',
  //     mnemonic: 'Opay',
  //     dateAdded: '2026-06-05T09:43:17.1522368',
  //     dateLastModified: null,
  //     addedBy: 'Sydney',
  //     lastModifiedBy: null
  //   },
  //   {
  //     recordID: 4,
  //     fiName: 'Guaranty Trust Bank',
  //     fiCategory: 'Commercial Bank',
  //     fiCode: '058',
  //     mnemonic: 'GTB',
  //     dateAdded: '2026-06-05T09:44:28.6386818',
  //     dateLastModified: null,
  //     addedBy: 'Sydney',
  //     lastModifiedBy: null
  //   },
  //   {
  //     recordID: 5,
  //     fiName: 'First Bank Nigeria',
  //     fiCategory: 'Commercial Bank',
  //     fiCode: '00011',
  //     mnemonic: 'FBN',
  //     dateAdded: '2026-06-05T09:45:40.210967',
  //     dateLastModified: null,
  //     addedBy: 'Sydney',
  //     lastModifiedBy: null
  //   }
  // ];

  // getFinancialInstitutions(): Observable<FinancialInstitution[]> {
  //   return of(this.financialInstitutions).pipe(
  //     delay(500),
  //     catchError(this.errorHandler)
  //   );
  // }


  // getFinancialInstitutionById(id: number): Observable<FinancialInstitution> {
  //   const data = this.financialInstitutions.find(x => x.recordID === id);

  //   if (!data) {
  //     return throwError(() => new Error('Financial Institution not found'));
  //   }

  //   return of(data).pipe(
  //     delay(300),
  //     catchError(this.errorHandler)
  //   );
  // }

  // createFinancialInstitution(financialInstitution: FinancialInstitution): Observable<FinancialInstitution> {

  //   const nextRecordId = this.financialInstitutions.length
  //     ? Math.max(...this.financialInstitutions.map(x => x.recordID ?? 0)) + 1
  //     : 1;

  //   const newRecord: FinancialInstitution = {
  //     ...financialInstitution,
  //     recordID: nextRecordId,
  //     dateAdded: new Date().toISOString()
  //   };

  //   this.financialInstitutions.push(newRecord);

  //   return of(newRecord).pipe(
  //     delay(300),
  //     catchError(this.errorHandler)
  //   );
  // }

  // updateFinancialInstitution(financialInstitution: FinancialInstitution): Observable<FinancialInstitution> {

  //   const index = this.financialInstitutions.findIndex(
  //     x => x.recordID === financialInstitution.recordID
  //   );

  //   if (index === -1) {
  //     return throwError(() => new Error('Record not found'));
  //   }

  //   const updated = {
  //     ...this.financialInstitutions[index],
  //     ...financialInstitution,
  //     dateLastModified: new Date().toISOString()
  //   };

  //   this.financialInstitutions[index] = updated;

  //   return of(updated).pipe(
  //     delay(300),
  //     catchError(this.errorHandler)
  //   );
  // }

  // deleteFinancialInstitution(id: number): Observable<FinancialInstitution[]> {

  //   this.financialInstitutions = this.financialInstitutions.filter(
  //     x => x.recordID !== id
  //   );

  //   return of(this.financialInstitutions).pipe(
  //     delay(300),
  //     catchError(this.errorHandler)
  //   );
  // }




  getFinancialInstitutions(): Observable<FinancialInstitution[]> {
    return this.http.get<FinancialInstitution[]>(this.apiUrl)
      .pipe(
        catchError(this.errorHandler)
      );
  }

  getFinancialInstitutionById(id: number)
    : Observable<FinancialInstitution> {
    return this.http.get<FinancialInstitution>(`${this.apiUrl}/${id}`)
      .pipe(
        catchError(this.errorHandler)
      );
  }

  createFinancialInstitution(financialInstitution: FinancialInstitution)
    : Observable<FinancialInstitution> {
    return this.http.post<FinancialInstitution>(this.apiUrl, financialInstitution)
      .pipe(
        catchError(this.errorHandler)
      );
  }

  updateFinancialInstitution(financialInstitution: FinancialInstitution)
    : Observable<FinancialInstitution> {
    return this.http.put<FinancialInstitution>(this.apiUrl, financialInstitution)
      .pipe(
        catchError(this.errorHandler)
      );
  }

  deleteFinancialInstitution(id: number)
    : Observable<FinancialInstitution> {
    return this.http.delete<FinancialInstitution>(`${this.apiUrl}/${id}`)
      .pipe(
        catchError(this.errorHandler)
      );
  }

  errorHandler(error: HttpErrorResponse) {
    console.error(`HTTP Error: ${error.message}`);
    return throwError(() => error)
  }

}
