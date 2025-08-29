import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormxContainer } from './formx-container.component';

describe('FormxContainer', () => {
  let component: FormxContainer;
  let fixture: ComponentFixture<FormxContainer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FormxContainer]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormxContainer);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
