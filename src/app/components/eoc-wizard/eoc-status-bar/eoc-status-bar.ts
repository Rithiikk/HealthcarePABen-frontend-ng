import { Component, Input } from '@angular/core';
import { EocSummaryResponse, SummaryValue } from '../../../models/eoc-summary.model';

type SectionKey = keyof EocSummaryResponse;

interface StatusField {
  label: string;
  key: string;
}

interface StatusSection {
  id: SectionKey;
  title: string;
  fields: StatusField[];
}

@Component({
  selector: 'app-eoc-status-bar',
  standalone: true,
  imports: [],
  templateUrl: './eoc-status-bar.html',
  styleUrl: './eoc-status-bar.css'
})
export class EocStatusBar {

  @Input() summaryData: EocSummaryResponse | null = null;

  expandedSections = new Set<SectionKey>([
    'eoc',
    'patient',
    'hcs',
    'pharmacy',
    'prescriber'
  ]);

  sections: StatusSection[] = [
    {
      id: 'eoc',
      title: 'EOC ID',
      fields: [
        { label: 'Event Type', key: 'eventType' },
        { label: 'Event ID', key: 'eventId' }
      ]
    },
    {
      id: 'patient',
      title: 'Patient',
      fields: [
        { label: 'Patient Name', key: 'patientName' },
        { label: 'Member ID', key: 'memberId' },
        { label: 'Person Number', key: 'personNumber' },
        { label: 'Language Preference', key: 'languagePreference' },
        { label: 'Group Name', key: 'groupName' },
        { label: 'Group', key: 'groupNumber' },
        { label: 'Group Type', key: 'groupType' },
        { label: 'Client', key: 'client' },
        { label: 'Client Code', key: 'clientCode' },
        { label: 'Client Type', key: 'clientType' },
        { label: 'Plan', key: 'planName' },
        { label: 'Plan Code', key: 'planCode' },
        { label: 'Plan Type', key: 'planType' },
        { label: 'DOB', key: 'dob' },
        { label: 'Gender', key: 'gender' },
        { label: 'Sold in State', key: 'soldInState' },
        { label: 'Legal Entity', key: 'legalEntity' },
        { label: 'State of Residence', key: 'stateOfResidence' },
        { label: 'Source', key: 'source' },
        { label: 'Migration Date', key: 'migrationDate' },
        { label: 'Member Phone Number', key: 'memberPhoneNumber' },
        { label: 'Language Assistance', key: 'languageAssistance' },
        { label: 'Patient Residence Code', key: 'patientResidenceCode' },
        { label: 'Formulary Coverage Code', key: 'formularyCoverageCode' },
        { label: 'Base Formulary Coverage Code', key: 'baseFormularyCoverageCode' },
        { label: 'Enrollment Source', key: 'enrollmentSource' },
        { label: 'Eligibility Effective Date', key: 'eligibilityEffectiveDate' },
        { label: 'Eligibility End Date', key: 'eligibilityEndDate' }
      ]
    },
    {
      id: 'hcs',
      title: 'HCS',
      fields: [
        { label: 'NDC', key: 'ndc' },
        { label: 'GPI', key: 'gpi' },
        { label: 'New/Ongoing', key: 'newOngoing' },
        { label: 'Dispensing Location', key: 'dispensingLocation' },
        { label: 'HCS Type', key: 'hcsType' },
        { label: 'Service Start Date', key: 'serviceStartDate' },
        { label: 'Product Name', key: 'productName' },
        { label: 'IA Eligible', key: 'iaEligible' },
        { label: 'Policy Document', key: 'policyDocument' },
        { label: 'Benefit Type', key: 'benefitType' },
        { label: 'HCPCS Code', key: 'hcpcsCode' },
        { label: 'Protected Class', key: 'protectedClass' }
      ]
    },
    {
      id: 'pharmacy',
      title: 'Pharmacy',
      fields: [
        { label: 'NPI', key: 'npi' },
        { label: 'Facility Name', key: 'facilityName' },
        { label: 'Work Phone', key: 'workPhone' },
        { label: 'Mobile Phone', key: 'mobilePhone' },
        { label: 'Fax1', key: 'fax1' },
        { label: 'Fax1 Secure', key: 'fax1Secure' },
        { label: 'Fax2', key: 'fax2' },
        { label: 'Fax2 Secure', key: 'fax2Secure' },
        { label: 'External System Provider ID', key: 'externalSystemProviderId' },
        { label: 'Non Par', key: 'nonPar' }
      ]
    },
    {
      id: 'prescriber',
      title: 'Prescriber',
      fields: [
        { label: 'NPI', key: 'npi' },
        { label: 'Work Phone', key: 'workPhone' },
        { label: 'Extension', key: 'extension' },
        { label: 'Mobile Phone', key: 'mobilePhone' },
        { label: 'Fax1', key: 'fax1' },
        { label: 'Fax1 Secure', key: 'fax1Secure' },
        { label: 'Fax2', key: 'fax2' },
        { label: 'Fax2 Secure', key: 'fax2Secure' },
        { label: 'Specialty', key: 'specialty' },
        { label: 'External System Provider ID', key: 'externalSystemProviderId' }
      ]
    }
  ];

  toggleSection(sectionId: SectionKey): void {
    const updated = new Set(this.expandedSections);

    if (updated.has(sectionId)) {
      updated.delete(sectionId);
    } else {
      updated.add(sectionId);
    }

    this.expandedSections = updated;
  }

  isExpanded(sectionId: SectionKey): boolean {
    return this.expandedSections.has(sectionId);
  }

  getValue(sectionId: SectionKey, fieldKey: string): string {
    const value: SummaryValue | undefined =
      this.summaryData?.[sectionId]?.[fieldKey];

    return value === null || value === undefined
      ? ''
      : String(value);
  }
}