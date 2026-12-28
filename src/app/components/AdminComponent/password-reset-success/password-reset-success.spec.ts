
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { vi, describe, it, expect, beforeEach } from 'vitest';

import { PasswordResetSuccess } from './password-reset-success';

describe('PasswordResetSuccess', () => {
  let component: PasswordResetSuccess;
  let fixture: ComponentFixture<PasswordResetSuccess>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PasswordResetSuccess],
      providers: [
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: convertToParamMap({}),
              queryParamMap: convertToParamMap({})
            },
            params: { subscribe: vi.fn() },
            queryParams: { subscribe: vi.fn() }
          }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(PasswordResetSuccess);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });
});
