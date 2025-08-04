import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ModalLoadingPage } from './modal-loading.page';

describe('ModalLoadingPage', () => {
  let component: ModalLoadingPage;
  let fixture: ComponentFixture<ModalLoadingPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(ModalLoadingPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
