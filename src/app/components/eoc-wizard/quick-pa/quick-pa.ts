
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-quick-pa',
  standalone: true,
  imports: [],
  templateUrl: './quick-pa.html',
  styleUrl: './quick-pa.css'
})
export class QuickPa {

  isExpanded = signal(true);

  toggleQuickPa(): void {
    this.isExpanded.update(value => !value);
  }

}
