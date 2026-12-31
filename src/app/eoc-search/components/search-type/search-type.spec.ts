import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SearchType } from './search-type';

describe('SearchType', () => {
  let component: SearchType;
  let fixture: ComponentFixture<SearchType>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SearchType]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SearchType);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
