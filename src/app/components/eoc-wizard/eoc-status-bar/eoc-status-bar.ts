
import { Component, Input } from '@angular/core';
import { EocDetails } from '../../../models/eoc.model';

@Component({
  selector: 'app-eoc-status-bar',
  standalone: true,
  imports: [],
  templateUrl: './eoc-status-bar.html',
  styleUrl: './eoc-status-bar.css'
})
export class EocStatusBar {

  @Input() eocDetails: EocDetails | null = null;

  get statusFields() {
    return [
      { label: 'EOC ID', value: this.eocDetails?.eocId ?? '' },
      { label: 'Patient', value: this.eocDetails?.patient ?? '' },
      { label: 'HCS', value: this.eocDetails?.hcs ?? '' },
      { label: 'Pharmacy', value: this.eocDetails?.pharmacy ?? '' },
      { label: 'Prescriber', value: this.eocDetails?.prescriber ?? '' }
    ];
  }

}
