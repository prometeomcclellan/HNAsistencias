import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ModalCiudadesPage } from './modal-ciudades.page';

describe('ModalCiudadesPage', () => {
  let component: ModalCiudadesPage;
  let fixture: ComponentFixture<ModalCiudadesPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(ModalCiudadesPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
