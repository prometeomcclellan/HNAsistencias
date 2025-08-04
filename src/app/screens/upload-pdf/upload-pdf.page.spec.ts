import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UploadPdfPage } from './upload-pdf.page';

describe('UploadPdfPage', () => {
  let component: UploadPdfPage;
  let fixture: ComponentFixture<UploadPdfPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(UploadPdfPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
