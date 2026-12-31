
import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import {
  ClientSearchResult,
  EocByIdResult,
  EocSearchResults,
  PrescriberSearchResult
} from '../models/eoc-search-result';

@Injectable({
  providedIn: 'root'
})
export class EocSearchService {

  private readonly http = inject(HttpClient);

  private readonly baseUrl =
    'https://192.168.250.120:7197/api/eoc';

  // 1. Search by EOC Number
  searchById(eocNumber: string): Observable<EocByIdResult> {

    return this.http.get<EocByIdResult>(
      `${this.baseUrl}/search/by-id/${encodeURIComponent(eocNumber)}`
    );
  }

  // 2. Search by Patient
  searchByPatient(params: {
    memberId?: string;
    mbiHicn?: string;
    dob?: string;
    lastName?: string;
    firstName?: string;
  }): Observable<EocSearchResults[]> {

    return this.http.get<EocSearchResults[]>(
      `${this.baseUrl}/search`,
      {
        params: this.createParams(params)
      }
    );
  }

  // 3. Search by Client
  searchByClient(): Observable<ClientSearchResult[]> {

    return this.http.get<ClientSearchResult[]>(
      `${this.baseUrl}/search/clients`
    );
  }

  // 4. Search by Prescriber
  searchByPrescriber(): Observable<PrescriberSearchResult[]> {

    return this.http.get<PrescriberSearchResult[]>(
      `${this.baseUrl}/search-by-prescriber`
    );
  }

  // Create query parameters
  private createParams(values: {
    memberId?: string;
    mbiHicn?: string;
    dob?: string;
    lastName?: string;
    firstName?: string;
  }): HttpParams {

    let params = new HttpParams();

    for (const [key, value] of Object.entries(values)) {

      if (value?.trim()) {
        params = params.set(key, value.trim());
      }
    }

    return params;
  }
}
