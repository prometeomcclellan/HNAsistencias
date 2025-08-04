import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ModalLugaresPage } from './modal-lugares.page';

describe('ModalLugaresPage', () => {
  let component: ModalLugaresPage;
  let fixture: ComponentFixture<ModalLugaresPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(ModalLugaresPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
