import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { FinancialInstitution } from '../models/financial-institution';
import { catchError, delay, Observable, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class FinanceService {
  private readonly apiUrl = '/api/FI';
  // errorKey = 'FinancialInstitutionServiceError';

  constructor(private http: HttpClient) { }

  getFinancialInstitutions(): Observable<FinancialInstitution[]> {
    return this.http.get<FinancialInstitution[]>(this.apiUrl)
      .pipe(
        delay(500),
        catchError(error => this.errorHandler(error))
      );
  }

  getFinancialInstitutionById(id: number): Observable<FinancialInstitution> {
    return this.http.get<FinancialInstitution>(`${this.apiUrl}/${id}`)
      .pipe(
        catchError(error => this.errorHandler(error))
      );
  }

  createFinancialInstitution(financialInstitution: FinancialInstitution)
    : Observable<FinancialInstitution> {
    return this.http.post<FinancialInstitution>(this.apiUrl, financialInstitution)
      .pipe(
        catchError(error => this.errorHandler(error))
      );
  }

  updateFinancialInstitution(financialInstitution: FinancialInstitution)
    : Observable<FinancialInstitution> {
    if (!financialInstitution.recordID) {
      return throwError(() => new Error('Financial institution recordID is required for update'));
    }

    return this.http.put<FinancialInstitution>(`${this.apiUrl}/${financialInstitution.recordID}`, financialInstitution)
      .pipe(
        catchError(error => this.errorHandler(error))
      );
  }

  deleteFinancialInstitution(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`)
      .pipe(
        catchError(error => this.errorHandler(error))
      );
  }

  errorHandler(error: HttpErrorResponse) {
    console.error(`HTTP Error: ${error.message}`);
    return throwError(() => error)
  }


}
