
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import {
  Claim,
  ClaimActivity,
  CreateClaimRequest,
  UpdateClaimStatusRequest
} from './claim';

@Injectable({
  providedIn: 'root'
})
export class ClaimService {

  private http = inject(HttpClient);
  private apiUrl = 'https://claimback-api-abhehsgqh7d6ate5.southafricanorth-01.azurewebsites.net/api/Claims';

  getClaims(): Observable<Claim[]> {
    return this.http.get<Claim[]>(this.apiUrl);
  }

  getClaimById(id: number): Observable<Claim> {
    return this.http.get<Claim>(`${this.apiUrl}/${id}`);
  }

  createClaim(claim: CreateClaimRequest): Observable<Claim> {
    return this.http.post<Claim>(this.apiUrl, claim);
  }

  updateClaimStatus(
    id: number,
    request: UpdateClaimStatusRequest
  ): Observable<any> {
    return this.http.patch(
      `${this.apiUrl}/${id}/status`,
      request
    );
  }

  getClaimActivities(id: number): Observable<ClaimActivity[]> {
    return this.http.get<ClaimActivity[]>(
      `${this.apiUrl}/${id}/activities`
    );
  }
}
