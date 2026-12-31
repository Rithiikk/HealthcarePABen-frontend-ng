import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { EocSummaryResponse } from '../models/eoc-summary.model';

@Injectable({
  providedIn: 'root'
})
export class EocService {

  private http = inject(HttpClient);

  // The GET method will be implemented once
  // the backend endpoint and response contract are available.
}