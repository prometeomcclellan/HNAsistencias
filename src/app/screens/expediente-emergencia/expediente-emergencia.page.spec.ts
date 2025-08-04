import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ExpedienteEmergenciaPage } from './expediente-emergencia.page';

describe('ExpedienteEmergenciaPage', () => {
  let component: ExpedienteEmergenciaPage;
  let fixture: ComponentFixture<ExpedienteEmergenciaPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(ExpedienteEmergenciaPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
