import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EscuelaDominicalPage } from './escuela-dominical.page';

describe('EscuelaDominicalPage', () => {
  let component: EscuelaDominicalPage;
  let fixture: ComponentFixture<EscuelaDominicalPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(EscuelaDominicalPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
