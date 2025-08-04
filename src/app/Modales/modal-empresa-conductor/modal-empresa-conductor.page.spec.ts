import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ModalEmpresaConductorPage } from './modal-empresa-conductor.page';

describe('ModalEmpresaConductorPage', () => {
  let component: ModalEmpresaConductorPage;
  let fixture: ComponentFixture<ModalEmpresaConductorPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(ModalEmpresaConductorPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
