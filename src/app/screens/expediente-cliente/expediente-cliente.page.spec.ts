import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ExpedienteClientePage } from './expediente-cliente.page';

describe('ExpedienteClientePage', () => {
  let component: ExpedienteClientePage;
  let fixture: ComponentFixture<ExpedienteClientePage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(ExpedienteClientePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
