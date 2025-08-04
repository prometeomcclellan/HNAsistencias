import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PolizaDetallePage } from './poliza-detalle.page';

describe('PolizaDetallePage', () => {
  let component: PolizaDetallePage;
  let fixture: ComponentFixture<PolizaDetallePage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(PolizaDetallePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
