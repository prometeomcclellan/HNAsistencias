import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ModalCategoriasPage } from './modal-categorias.page';

describe('ModalCategoriasPage', () => {
  let component: ModalCategoriasPage;
  let fixture: ComponentFixture<ModalCategoriasPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(ModalCategoriasPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
