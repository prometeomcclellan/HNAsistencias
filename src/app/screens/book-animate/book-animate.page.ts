import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-book-animate',
  templateUrl: './book-animate.page.html',
  styleUrls: ['./book-animate.page.scss'],
})
export class BookAnimatePage implements OnInit {

  constructor(private router: Router) { }

  ngOnInit() {
    setTimeout(() => {
      this.router.navigateByUrl('bottom-tab-bar/home')
    }, 3000);
  }

}
