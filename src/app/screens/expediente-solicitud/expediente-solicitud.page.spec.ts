import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ExpedienteSolicitudPage } from './expediente-solicitud.page';

describe('ExpedienteSolicitudPage', () => {
  let component: ExpedienteSolicitudPage;
  let fixture: ComponentFixture<ExpedienteSolicitudPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(ExpedienteSolicitudPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
