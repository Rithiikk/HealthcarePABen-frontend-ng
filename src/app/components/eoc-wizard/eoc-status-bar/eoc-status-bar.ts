
import { Component } from '@angular/core';

@Component({
  selector: 'app-eoc-status-bar',
  standalone: true,
  imports: [],
  templateUrl: './eoc-status-bar.html',
  styleUrl: './eoc-status-bar.css'
})
export class EocStatusBar {

  readonly statusFields = [
    { label: 'EOC ID', value: '' },
    { label: 'Patient', value: '' },
    { label: 'HCS', value: '' },
    { label: 'Pharmacy', value: '' },
    { label: 'Prescriber', value: '' }
  ];

}
