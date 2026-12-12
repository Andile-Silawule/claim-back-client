import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  private http = inject(HttpClient);
  private apiUrl = 'https://claimback-api-abhehsgqh7d6ate5.southafricanorth-01.azurewebsites.net/api/Dashboard';

  getStats(): Observable<any> {
    return this.http.get<any>(this.apiUrl);
  }
}