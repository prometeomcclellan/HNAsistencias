import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ModalIndicadoresPage } from './modal-indicadores.page';

describe('ModalIndicadoresPage', () => {
  let component: ModalIndicadoresPage;
  let fixture: ComponentFixture<ModalIndicadoresPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(ModalIndicadoresPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
