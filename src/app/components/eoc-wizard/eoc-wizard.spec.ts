import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EocWizard } from './eoc-wizard';

describe('EocWizard', () => {
  let component: EocWizard;
  let fixture: ComponentFixture<EocWizard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EocWizard],
    }).compileComponents();

    fixture = TestBed.createComponent(EocWizard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
