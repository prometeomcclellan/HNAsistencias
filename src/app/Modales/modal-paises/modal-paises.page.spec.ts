import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ModalPaisesPage } from './modal-paises.page';

describe('ModalPaisesPage', () => {
  let component: ModalPaisesPage;
  let fixture: ComponentFixture<ModalPaisesPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(ModalPaisesPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
