import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ModalOtpPage } from './modal-otp.page';

describe('ModalOtpPage', () => {
  let component: ModalOtpPage;
  let fixture: ComponentFixture<ModalOtpPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(ModalOtpPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
