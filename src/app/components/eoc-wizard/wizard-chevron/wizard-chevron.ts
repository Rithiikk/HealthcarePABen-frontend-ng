
import { Component } from '@angular/core';

@Component({
  selector: 'app-wizard-chevron',
  standalone: true,
  imports: [],
  templateUrl: './wizard-chevron.html',
  styleUrl: './wizard-chevron.css'
})
export class WizardChevron {

  readonly stages = [
    'EOC',
    'Review',
    'Outcome',
    'Authorization',
    'Notifications',
    'Full Report',
    'Event Manager'
  ];

}
