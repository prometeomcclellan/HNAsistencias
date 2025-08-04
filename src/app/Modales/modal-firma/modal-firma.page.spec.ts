import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ModalFirmaPage } from './modal-firma.page';

describe('ModalFirmaPage', () => {
  let component: ModalFirmaPage;
  let fixture: ComponentFixture<ModalFirmaPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(ModalFirmaPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
