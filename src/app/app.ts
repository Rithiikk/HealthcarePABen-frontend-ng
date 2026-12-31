import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SearchCriteria } from './eoc-search/components/search-criteria/search-criteria';
import { EocSearch } from './eoc-search/eoc-search';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SearchCriteria,EocSearch],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Pahub_ritthik');
}
