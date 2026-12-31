import { provideHttpClient } from '@angular/common/http';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EocSearch } from './eoc-search';

describe('EocSearch', () => {
  let component: EocSearch;
  let fixture: ComponentFixture<EocSearch>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EocSearch],
      providers: [provideHttpClient()]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EocSearch);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
