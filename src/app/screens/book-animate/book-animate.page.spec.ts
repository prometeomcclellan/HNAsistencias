import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BookAnimatePage } from './book-animate.page';

describe('BookAnimatePage', () => {
  let component: BookAnimatePage;
  let fixture: ComponentFixture<BookAnimatePage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(BookAnimatePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
