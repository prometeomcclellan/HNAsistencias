import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RecoveryInAppPage } from './recovery-in-app.page';

describe('RecoveryInAppPage', () => {
  let component: RecoveryInAppPage;
  let fixture: ComponentFixture<RecoveryInAppPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(RecoveryInAppPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
