import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ModalAlertAcceptPage } from './modal-alert-accept.page';

describe('ModalAlertAcceptPage', () => {
  let component: ModalAlertAcceptPage;
  let fixture: ComponentFixture<ModalAlertAcceptPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(ModalAlertAcceptPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
