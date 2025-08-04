import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ModalCancelacionPage } from './modal-cancelacion.page';

describe('ModalCancelacionPage', () => {
  let component: ModalCancelacionPage;
  let fixture: ComponentFixture<ModalCancelacionPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(ModalCancelacionPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
