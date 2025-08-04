import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ModalTipoAsistenciasPage } from './modal-tipo-asistencias.page';

describe('ModalTipoAsistenciasPage', () => {
  let component: ModalTipoAsistenciasPage;
  let fixture: ComponentFixture<ModalTipoAsistenciasPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(ModalTipoAsistenciasPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
