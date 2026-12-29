
import { Component } from '@angular/core';
import { EocWizard } from './components/eoc-wizard/eoc-wizard';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [EocWizard],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}
