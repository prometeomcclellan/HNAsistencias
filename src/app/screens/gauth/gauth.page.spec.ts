import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GauthPage } from './gauth.page';

describe('GauthPage', () => {
  let component: GauthPage;
  let fixture: ComponentFixture<GauthPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(GauthPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
