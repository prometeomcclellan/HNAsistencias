import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ModalConfirmacionPage } from './modal-confirmacion.page';

describe('ModalConfirmacionPage', () => {
  let component: ModalConfirmacionPage;
  let fixture: ComponentFixture<ModalConfirmacionPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(ModalConfirmacionPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
