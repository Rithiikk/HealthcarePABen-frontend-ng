import { Component, Input } from '@angular/core';
import { DatePipe } from '@angular/common';

import { MatCardModule } from '@angular/material/card';
import { MatListModule } from '@angular/material/list';
import { MatDividerModule } from '@angular/material/divider';
import { MatButtonModule } from '@angular/material/button';

import {
  EocSearchResults,
  EocByIdResult,
  ClientSearchResult,
  PrescriberSearchResult
} from '../../models/eoc-search-result';

@Component({
  selector: 'app-search-results',
  standalone: true,
  imports: [
    DatePipe,
    MatCardModule,
    MatListModule,
    MatDividerModule,
    MatButtonModule
  ],
  templateUrl: './search-results.html',
  styleUrl: './search-results.css'
})
export class SearchResults {

  @Input() searchType = '';

  @Input() results: EocSearchResults[] = [];

  @Input() eocDetails: EocByIdResult | null = null;

  @Input() clientResults: ClientSearchResult[] = [];

  @Input() prescriberResults: PrescriberSearchResult[] = [];

}