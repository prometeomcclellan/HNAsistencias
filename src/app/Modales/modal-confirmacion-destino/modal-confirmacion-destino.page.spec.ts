import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ModalConfirmacionDestinoPage } from './modal-confirmacion-destino.page';

describe('ModalConfirmacionDestinoPage', () => {
  let component: ModalConfirmacionDestinoPage;
  let fixture: ComponentFixture<ModalConfirmacionDestinoPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(ModalConfirmacionDestinoPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
