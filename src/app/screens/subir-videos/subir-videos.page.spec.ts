import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SubirVideosPage } from './subir-videos.page';

describe('SubirVideosPage', () => {
  let component: SubirVideosPage;
  let fixture: ComponentFixture<SubirVideosPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(SubirVideosPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
