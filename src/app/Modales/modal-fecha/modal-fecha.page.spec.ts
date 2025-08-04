import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ModalFechaPage } from './modal-fecha.page';

describe('ModalFechaPage', () => {
  let component: ModalFechaPage;
  let fixture: ComponentFixture<ModalFechaPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(ModalFechaPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
