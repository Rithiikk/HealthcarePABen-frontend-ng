
import { Component, signal } from '@angular/core';

import { WizardChevron } from './wizard-chevron/wizard-chevron';
import { EocStatusBar } from './eoc-status-bar/eoc-status-bar';
import { QuickPa } from './quick-pa/quick-pa';

@Component({
  selector: 'app-eoc-wizard',
  standalone: true,
  imports: [
    WizardChevron,
    EocStatusBar,
    QuickPa
  ],
  templateUrl: './eoc-wizard.html',
  styleUrl: './eoc-wizard.css'
})
export class EocWizard {

  isWorkflowHeaderVisible = signal(true);

  // Future API integration
  source: string | null = null;
  urgent: boolean | null = null;
  timeLeft: string | null = null;

  toggleWorkflowHeader(): void {
    this.isWorkflowHeaderVisible.update(
      visible => !visible
    );
  }

}
