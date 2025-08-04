import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ModalDepartamentosPage } from './modal-departamentos.page';

describe('ModalDepartamentosPage', () => {
  let component: ModalDepartamentosPage;
  let fixture: ComponentFixture<ModalDepartamentosPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(ModalDepartamentosPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
