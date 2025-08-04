import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ModalVehiculosPage } from './modal-vehiculos.page';

describe('ModalVehiculosPage', () => {
  let component: ModalVehiculosPage;
  let fixture: ComponentFixture<ModalVehiculosPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(ModalVehiculosPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
