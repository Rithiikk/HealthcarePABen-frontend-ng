
// export interface EocDetail {
//   label: string;
//   value: string;
// }

// export interface EocSearchResult {
//   columns: EocDetail[][];
// }
export interface PatientSearchRequest {
  searchBy: string;
  eocId?: string;
  memberId?: string;
  mbiHicn?: string;
  dob?: Date | null;
  firstName?: string;
  lastName?: string;
  deaNumber?: string;
  npiNumber?: string;
  stateLicenseId?: string;
  gender?: string;
  tin?: string;
  address?: string;
  city?: string;
  state?: string;
  zip?: string;
  phoneNumber?: string;
  faxNumber?: string;
  startDateFrom?: Date | null;
  startDateTo?: Date | null;
  dateFrom?: Date | null;
  dateTo?: Date | null;
  clientName?: string;
  groupNumber?: string;
}

export interface EocSearchResults {
  eocId: string;
  patientName: string;
  dob: string | null;
  memberId: string;
  drugServiceName: string | null;
  productName: string | null;
  prescriberName: string | null;
  startDate: string | null;
  endDate: string | null;
  mbiHicn: string | null;
  client: string | null;
  planCode: string | null;
  eligibilityStatus: string | null;
}

export interface EocByIdResult {
  eocNumber: string;
  patientName: string;
  dob: string | null;
  memberId: string;
  phone: string | null;

  drugServiceName: string | null;
  productName: string | null;

  outcome: string | null;
  outcomePath: string | null;
  legalEntity: string | null;
  currentEvent: string | null;
  abortReason: string | null;

  client: string | null;
  group: string | null;
  plan: string | null;

  eocSource: string | null;
  appSource: string | null;

  authorizationStartDate: string | null;
  authorizationEndDate: string | null;

  eventStartDate: string | null;
  eventEndDate: string | null;
  requestDate: string | null;

  prescriber: string | null;
  npi: string | null;
  urgency: string | null;
  externalAuthId: string | null;
  heldBy: string | null;
  benefitType: string | null;
}


export interface ClientSearchResult {
  eocId: string;
  patientName: string;
  dob: string | null;
  memberId: string;

  drugServiceName: string | null;
  productName: string | null;
  prescriberName: string | null;

  startDate: string | null;
  endDate: string | null;

  eventType: string | null;
  abortReason: string | null;
  outcome: string | null;
  outcomePath: string | null;

  mbiHicn: string | null;
  client: string | null;
  groupNumber: string | null;
  planCode: string | null;
  planType: string | null;

  eligibilityStatus: string | null;
  eligibilityEffectiveDate: string | null;
  eligibilityStartDate: string | null;
  eligibilityEndDate: string | null;

  source: string | null;
}


export interface PrescriberSearchRequest {
  deaNumber?: string;
  npiNumber?: string;
  stateLicenseId?: string;
  firstName?: string;
  lastName?: string;
  gender?: string;
  tin?: string;
  address?: string;
  city?: string;
  state?: string;
  zip?: string;
  phoneNumber?: string;
  faxNumber?: string;
  startDateFrom?: string;
  startDateTo?: string;
}

export interface PrescriberSearchResult {
  prescriberId: number | string;

  deaNumber: string | null;
  npiNumber: string | null;
  stateLicenseId: string | null;

  firstName: string;
  lastName: string;
  gender: string | null;
  tin: string | null;

  address: string | null;
  city: string | null;
  state: string | null;
  zip: string | null;

  phoneNumber: string | null;
  faxNumber: string | null;
  startDate: string | null;
}



