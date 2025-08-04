import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ModalLoaderPage } from './modal-loader.page';

describe('ModalLoaderPage', () => {
  let component: ModalLoaderPage;
  let fixture: ComponentFixture<ModalLoaderPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(ModalLoaderPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
