import { Component, inject } from '@angular/core';
import { MatRadioModule } from '@angular/material/radio';

import { SearchCriteria } from './components/search-criteria/search-criteria';
import { SearchResults } from './components/search-results/search-results';

import {
  PatientSearchRequest,
  EocSearchResults,
  EocByIdResult,
  ClientSearchResult,
  PrescriberSearchResult
} from './models/eoc-search-result';
import { EocSearchService } from './services/eoc-search';

@Component({
  selector: 'app-eoc-search',
  standalone: true,
  imports: [
    MatRadioModule,
    SearchCriteria,
    SearchResults
  ],
  templateUrl: './eoc-search.html',
  styleUrl: './eoc-search.css'
})
export class EocSearch {
  private readonly searchService = inject(EocSearchService);

  selectedSearchType = 'fully-created';

  showResults = false;
  isLoading = false;
  errorMessage = '';

  currentSearchType = '';

  // Separate result collections for each search category
  searchResults: EocSearchResults[] = [];

  eocDetails: EocByIdResult | null = null;

  clientResults: ClientSearchResult[] = [];

  prescriberResults: PrescriberSearchResult[] = [];

  selectSearchType(type: string): void {
    this.selectedSearchType = type;
    this.clearResults();
  }

  onSearch(request: PatientSearchRequest): void {
    this.clearResults();
    this.isLoading = true;

    const isPatientSearch = request.searchBy === 'member-id' ||
      request.searchBy === 'mbi-hicn' ||
      request.searchBy === 'dob-last-name' ||
      request.searchBy === 'first-last-name';

    this.currentSearchType = isPatientSearch ? 'patient' : request.searchBy;

    switch (request.searchBy) {
      case 'eoc-id':
        this.searchService.searchById(request.eocId ?? '').subscribe({
          next: result => this.setResult(() => this.eocDetails = result),
          error: error => this.setError(error)
        });
        break;

      case 'member-id':
      case 'mbi-hicn':
      case 'dob-last-name':
      case 'first-last-name':
        this.searchService.searchByPatient({
          memberId: request.memberId,
          mbiHicn: request.mbiHicn,
          dob: request.dob ? this.formatDate(request.dob) : undefined,
          lastName: request.lastName,
          firstName: request.firstName
        }).subscribe({
          next: results => this.setResult(() => this.searchResults = results),
          error: error => this.setError(error)
        });
        break;

case 'client':
  this.searchService.searchByClient().subscribe({
    next: results => this.setResult(() => this.clientResults = results),
    error: error => this.setError(error)
  });
  break;

case 'prescriber':
  this.searchService.searchByPrescriber().subscribe({
    next: results => this.setResult(() => this.prescriberResults = results),
    error: error => this.setError(error)
  });
  break;

      default:
        this.setError(new Error('Unsupported search type'));
    }
  }

  private setResult(setValues: () => void): void {
    setValues();
    this.isLoading = false;
    this.showResults = true;
  }

  private setError(error: unknown): void {
    console.error(error);
    this.isLoading = false;
    this.showResults = false;
    this.errorMessage = 'The search request could not be completed. Please try again.';
  }

  private formatDate(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  private clearResults(): void {
    this.showResults = false;
    this.isLoading = false;
    this.errorMessage = '';
    this.currentSearchType = '';

    this.searchResults = [];
    this.eocDetails = null;
    this.clientResults = [];
    this.prescriberResults = [];
  }
}