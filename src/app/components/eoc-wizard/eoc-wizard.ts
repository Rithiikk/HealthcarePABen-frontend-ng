
import { Component, signal } from '@angular/core';

import {
  WizardChevron,
  WizardStage
} from './wizard-chevron/wizard-chevron';

import { EocStatusBar } from './eoc-status-bar/eoc-status-bar';
import { QuickPa } from './quick-pa/quick-pa';
import { EocDetails } from '../../models/eoc.model';
import { EocSummaryResponse } from '../../models/eoc-summary.model';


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

  activeStage: WizardStage = 'EOC';

  // API integration states
  eocDetails = signal<EocDetails | null>(null);

  eocSummary = signal<EocSummaryResponse | null>(null);

  isLoading = signal(false);

  errorMessage = signal('');

  toggleWorkflowHeader(): void {
    this.isWorkflowHeaderVisible.update(
      visible => !visible
    );
  }

}
