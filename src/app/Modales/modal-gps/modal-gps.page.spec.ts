import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ModalGpsPage } from './modal-gps.page';

describe('ModalGpsPage', () => {
  let component: ModalGpsPage;
  let fixture: ComponentFixture<ModalGpsPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(ModalGpsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
