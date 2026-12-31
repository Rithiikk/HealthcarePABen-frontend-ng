import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { QuickLinksComponent } from './components/quickLink/quick-links';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, QuickLinksComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
