import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ModalPopoverPage } from './modal-popover.page';

describe('ModalPopoverPage', () => {
  let component: ModalPopoverPage;
  let fixture: ComponentFixture<ModalPopoverPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(ModalPopoverPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
