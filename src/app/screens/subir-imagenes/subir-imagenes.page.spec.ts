import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SubirImagenesPage } from './subir-imagenes.page';

describe('SubirImagenesPage', () => {
  let component: SubirImagenesPage;
  let fixture: ComponentFixture<SubirImagenesPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(SubirImagenesPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
