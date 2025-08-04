import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ModalGpsDestinoPage } from './modal-gps-destino.page';

describe('ModalGpsDestinoPage', () => {
  let component: ModalGpsDestinoPage;
  let fixture: ComponentFixture<ModalGpsDestinoPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(ModalGpsDestinoPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
