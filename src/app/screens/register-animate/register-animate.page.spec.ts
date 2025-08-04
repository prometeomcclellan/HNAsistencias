import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RegisterAnimatePage } from './register-animate.page';

describe('RegisterAnimatePage', () => {
  let component: RegisterAnimatePage;
  let fixture: ComponentFixture<RegisterAnimatePage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(RegisterAnimatePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
