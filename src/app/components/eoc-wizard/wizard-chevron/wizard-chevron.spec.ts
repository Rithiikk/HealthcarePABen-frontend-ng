import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WizardChevron } from './wizard-chevron';

describe('WizardChevron', () => {
  let component: WizardChevron;
  let fixture: ComponentFixture<WizardChevron>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WizardChevron],
    }).compileComponents();

    fixture = TestBed.createComponent(WizardChevron);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
