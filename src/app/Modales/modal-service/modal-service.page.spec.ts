import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ModalServicePage } from './modal-service.page';

describe('ModalServicePage', () => {
  let component: ModalServicePage;
  let fixture: ComponentFixture<ModalServicePage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(ModalServicePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
