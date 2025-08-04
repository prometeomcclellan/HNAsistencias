import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ModalPolizasEmergenciaPage } from './modal-polizas-emergencia.page';

describe('ModalPolizasEmergenciaPage', () => {
  let component: ModalPolizasEmergenciaPage;
  let fixture: ComponentFixture<ModalPolizasEmergenciaPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(ModalPolizasEmergenciaPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
