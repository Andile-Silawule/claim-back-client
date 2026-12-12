
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import {
  Purchase,
  CreatePurchaseRequest,
  PurchaseDocument
} from './purchase';

@Injectable({
  providedIn: 'root'
})
export class PurchaseService {
  private http = inject(HttpClient);
  private apiUrl = 'https://claimback-api-abhehsgqh7d6ate5.southafricanorth-01.azurewebsites.net/api/Purchases';

  getPurchases(): Observable<Purchase[]> {
    return this.http.get<Purchase[]>(this.apiUrl);
  }

  getArchivedPurchases(): Observable<Purchase[]> {
    return this.http.get<Purchase[]>(`${this.apiUrl}/archived`);
  }

  getPurchaseById(id: number): Observable<Purchase> {
    return this.http.get<Purchase>(`${this.apiUrl}/${id}`);
  }

  createPurchase(purchase: CreatePurchaseRequest): Observable<Purchase> {
    return this.http.post<Purchase>(this.apiUrl, purchase);
  }

  updatePurchase(
    id: number,
    purchase: CreatePurchaseRequest
  ): Observable<Purchase> {
    return this.http.put<Purchase>(`${this.apiUrl}/${id}`, purchase);
  }

  archivePurchase(id: number): Observable<void> {
    return this.http.patch<void>(`${this.apiUrl}/${id}/archive`, {});
  }

  restorePurchase(id: number): Observable<void> {
    return this.http.patch<void>(`${this.apiUrl}/${id}/restore`, {});
  }

  uploadDocument(id: number, file: File): Observable<PurchaseDocument> {
    const formData = new FormData();
    formData.append('file', file);

    return this.http.post<PurchaseDocument>(
      `${this.apiUrl}/${id}/documents`,
      formData
    );
  }

  getDocuments(id: number): Observable<PurchaseDocument[]> {
    return this.http.get<PurchaseDocument[]>(
      `${this.apiUrl}/${id}/documents`
    );
  }

  downloadDocument(id: number): Observable<Blob> {
    return this.http.get(
      `${this.apiUrl}/documents/${id}/download`,
      { responseType: 'blob' }
    );
  }
}
