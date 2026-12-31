import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { EocDetails } from '../models/eoc.model';

@Injectable({
  providedIn: 'root'
})
export class EocService {

  private http = inject(HttpClient);

  // API methods will be added after the .NET endpoints are available.

}