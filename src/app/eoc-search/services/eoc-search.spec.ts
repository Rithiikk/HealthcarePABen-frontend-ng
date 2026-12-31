import { provideHttpClient } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';

import { EocSearchService } from './eoc-search';

describe('EocSearchService', () => {
  let service: EocSearchService;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient()] });
    service = TestBed.inject(EocSearchService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
