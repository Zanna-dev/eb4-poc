import { Injectable } from '@angular/core';
import { IFinancialInstitution } from '../interfaces/i-financial-institution';
import { Observable } from 'rxjs/internal/Observable';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { FinancialInstitution } from '../models/financial-institution';
import { throwError } from 'rxjs/internal/observable/throwError';
import { catchError } from 'rxjs/internal/operators/catchError';

@Injectable()
export class FinancialInstitutionService {
  private readonly apiUrl = 'http://localhost:8080/api/financial-institutions';
  errorKey = 'FinancialInstitutionServiceError';

  constructor(private http: HttpClient) { }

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
    console.error(`${this.errorKey}: ${error.message}`);
    return throwError(() => error)
  }

}
