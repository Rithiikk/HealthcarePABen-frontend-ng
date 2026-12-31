
import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { MatRadioModule } from '@angular/material/radio';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatSelectModule } from '@angular/material/select';

import { SearchCriteriaType } from '../../models/search-criteria-type';
import { PatientSearchRequest } from '../../models/eoc-search-result';

@Component({
  selector: 'app-search-criteria',
  standalone: true,
  imports: [FormsModule,MatRadioModule,MatFormFieldModule,MatInputModule,MatDatepickerModule,MatNativeDateModule,
  MatButtonModule,MatIconModule,MatTooltipModule,MatSelectModule],
  templateUrl: './search-criteria.html',
  styleUrl: './search-criteria.css'
})
export class SearchCriteria {

  selectedCriteria: SearchCriteriaType = 'eoc-id';

  memberId = '';
  mbiHicn = '';
  dob: Date | null = null;
  firstName = '';
  eocId = '';
  lastName = '';
  deaNumber = '';
  npiNumber = '';
  stateLicenseId = '';
  gender = '';
  tin = '';
  address = '';
  city = '';
  state = '';
  zip = '';
  phoneNumber = '';
  faxNumber = '';
  startDateFrom: Date | null = null;
  startDateTo: Date | null = null;
  dateFrom: Date | null = null;
  dateTo: Date | null = null;
  clientName = '8499- Western NY Essential Plan';
  groupNumber = '';

  @Output() searchRequested =
    new EventEmitter<PatientSearchRequest>();

  selectCriteria(criteria: SearchCriteriaType): void {
    this.selectedCriteria = criteria;
  }

  searchByEocId(): void {

  if (!this.eocId.trim()) {
    return;
  }

  const request: PatientSearchRequest = {
    searchBy: 'eoc-id',
    eocId: this.eocId.trim()
  };

  this.searchRequested.emit(request);
}

  searchByPatient(searchBy: string): void {

  const request: PatientSearchRequest = {
    searchBy
  };

  if (searchBy === 'member-id') {
    if (!this.memberId.trim()) {
      return;
    }

    request.memberId = this.memberId.trim();
  }

  if (searchBy === 'mbi-hicn') {
    if (!this.mbiHicn.trim()) {
      return;
    }

    request.mbiHicn = this.mbiHicn.trim();
  }

  if (searchBy === 'dob-last-name') {
    if (!this.dob || !this.lastName.trim()) {
      return;
    }

    request.dob = this.dob;
    request.lastName = this.lastName.trim();
  }

  if (searchBy === 'first-last-name') {
    if (!this.firstName.trim() || !this.lastName.trim()) {
      return;
    }

    request.firstName = this.firstName.trim();
    request.lastName = this.lastName.trim();
  }

  this.searchRequested.emit(request);
}

  searchByClient(): void {
    this.searchRequested.emit({
      searchBy: 'client',
      clientName: this.clientName,
      groupNumber: this.groupNumber,
      dateFrom: this.dateFrom,
      dateTo: this.dateTo
    });
  }

  searchByPrescriber(): void {
    this.searchRequested.emit({
      searchBy: 'prescriber',
      deaNumber: this.deaNumber.trim(),
      npiNumber: this.npiNumber.trim(),
      stateLicenseId: this.stateLicenseId.trim(),
      firstName: this.firstName.trim(),
      lastName: this.lastName.trim(),
      gender: this.gender.trim(),
      tin: this.tin.trim(),
      address: this.address.trim(),
      city: this.city.trim(),
      state: this.state.trim(),
      zip: this.zip.trim(),
      phoneNumber: this.phoneNumber.trim(),
      faxNumber: this.faxNumber.trim(),
      startDateFrom: this.startDateFrom,
      startDateTo: this.startDateTo
    });
  }
}
