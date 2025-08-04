import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AlabanzasPage } from './alabanzas.page';

describe('AlabanzasPage', () => {
  let component: AlabanzasPage;
  let fixture: ComponentFixture<AlabanzasPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(AlabanzasPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
