
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  private http = inject(HttpClient);

  private apiUrl = 'http://localhost:5293/api/Dashboard';

  getStats(): Observable<any> {
    return this.http.get<any>(this.apiUrl);
  }
}
