import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ModalGpsTactilPage } from './modal-gps-tactil.page';

describe('ModalGpsTactilPage', () => {
  let component: ModalGpsTactilPage;
  let fixture: ComponentFixture<ModalGpsTactilPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(ModalGpsTactilPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
