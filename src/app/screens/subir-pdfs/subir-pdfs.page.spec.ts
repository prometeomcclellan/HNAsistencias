import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SubirPdfsPage } from './subir-pdfs.page';

describe('SubirPdfsPage', () => {
  let component: SubirPdfsPage;
  let fixture: ComponentFixture<SubirPdfsPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(SubirPdfsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
