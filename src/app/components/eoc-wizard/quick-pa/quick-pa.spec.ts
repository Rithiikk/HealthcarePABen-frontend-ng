import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuickPa } from './quick-pa';

describe('QuickPa', () => {
  let component: QuickPa;
  let fixture: ComponentFixture<QuickPa>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QuickPa],
    }).compileComponents();

    fixture = TestBed.createComponent(QuickPa);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
