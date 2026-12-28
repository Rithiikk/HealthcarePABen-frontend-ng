import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StartNewEoc } from './start-new-eoc';

describe('StartNewEoc', () => {
  let component: StartNewEoc;
  let fixture: ComponentFixture<StartNewEoc>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StartNewEoc],
    }).compileComponents();

    fixture = TestBed.createComponent(StartNewEoc);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
