import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HomeMapPage } from './home-map.page';

describe('HomeMapPage', () => {
  let component: HomeMapPage;
  let fixture: ComponentFixture<HomeMapPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(HomeMapPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
