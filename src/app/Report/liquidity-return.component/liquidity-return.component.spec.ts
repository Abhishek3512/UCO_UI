import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LiquidityReturnComponent } from './liquidity-return.component';

describe('LiquidityReturnComponent', () => {
  let component: LiquidityReturnComponent;
  let fixture: ComponentFixture<LiquidityReturnComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LiquidityReturnComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LiquidityReturnComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
