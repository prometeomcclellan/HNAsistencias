import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ModalResultadoPage } from './modal-resultado.page';

describe('ModalResultadoPage', () => {
  let component: ModalResultadoPage;
  let fixture: ComponentFixture<ModalResultadoPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(ModalResultadoPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
