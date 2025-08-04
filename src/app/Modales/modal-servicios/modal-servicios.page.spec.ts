import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ModalServiciosPage } from './modal-servicios.page';

describe('ModalServiciosPage', () => {
  let component: ModalServiciosPage;
  let fixture: ComponentFixture<ModalServiciosPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(ModalServiciosPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
