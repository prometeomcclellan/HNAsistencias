import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ModalTipoServicioPage } from './modal-tipo-servicio.page';

describe('ModalTipoServicioPage', () => {
  let component: ModalTipoServicioPage;
  let fixture: ComponentFixture<ModalTipoServicioPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(ModalTipoServicioPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
