import { ComponentFixture, TestBed } from '@angular/core/testing';
import { VerificationPinPassPage } from './verification-pin-pass.page';

describe('VerificationPinPassPage', () => {
  let component: VerificationPinPassPage;
  let fixture: ComponentFixture<VerificationPinPassPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(VerificationPinPassPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
