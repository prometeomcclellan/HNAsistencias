import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ModalPolizasPage } from './modal-polizas.page';

describe('ModalPolizasPage', () => {
  let component: ModalPolizasPage;
  let fixture: ComponentFixture<ModalPolizasPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(ModalPolizasPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
