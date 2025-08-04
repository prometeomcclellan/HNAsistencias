import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ModalTransicionPage } from './modal-transicion.page';

describe('ModalTransicionPage', () => {
  let component: ModalTransicionPage;
  let fixture: ComponentFixture<ModalTransicionPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(ModalTransicionPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
