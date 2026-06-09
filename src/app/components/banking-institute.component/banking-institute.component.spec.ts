import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BankingInstituteComponent } from './banking-institute.component';

describe('BankingInstituteComponent', () => {
  let component: BankingInstituteComponent;
  let fixture: ComponentFixture<BankingInstituteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [BankingInstituteComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BankingInstituteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
