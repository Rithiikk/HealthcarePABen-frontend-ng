
import { Component, Input } from '@angular/core';

export type WizardStage =
  | 'EOC'
  | 'Review'
  | 'Outcome'
  | 'Authorization'
  | 'Notifications'
  | 'Full Report'
  | 'Event Manager';

@Component({
  selector: 'app-wizard-chevron',
  standalone: true,
  imports: [],
  templateUrl: './wizard-chevron.html',
  styleUrl: './wizard-chevron.css'
})
export class WizardChevron {

  @Input() activeStage: WizardStage = 'EOC';

  readonly stages: WizardStage[] = [
    'EOC',
    'Review',
    'Outcome',
    'Authorization',
    'Notifications',
    'Full Report',
    'Event Manager'
  ];

}
