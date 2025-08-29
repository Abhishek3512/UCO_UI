import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormviiiContainer } from './formviii-container';

describe('FormviiiContainer', () => {
  let component: FormviiiContainer;
  let fixture: ComponentFixture<FormviiiContainer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FormviiiContainer]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormviiiContainer);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
