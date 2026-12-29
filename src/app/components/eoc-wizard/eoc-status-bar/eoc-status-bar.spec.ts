import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EocStatusBar } from './eoc-status-bar';

describe('EocStatusBar', () => {
  let component: EocStatusBar;
  let fixture: ComponentFixture<EocStatusBar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EocStatusBar],
    }).compileComponents();

    fixture = TestBed.createComponent(EocStatusBar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
