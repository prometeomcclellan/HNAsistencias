import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ModalColoniasPage } from './modal-colonias.page';

describe('ModalColoniasPage', () => {
  let component: ModalColoniasPage;
  let fixture: ComponentFixture<ModalColoniasPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(ModalColoniasPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
