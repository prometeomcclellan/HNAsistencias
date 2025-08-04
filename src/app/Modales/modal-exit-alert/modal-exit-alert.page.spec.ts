import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ModalExitAlertPage } from './modal-exit-alert.page';

describe('ModalExitAlertPage', () => {
  let component: ModalExitAlertPage;
  let fixture: ComponentFixture<ModalExitAlertPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(ModalExitAlertPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
