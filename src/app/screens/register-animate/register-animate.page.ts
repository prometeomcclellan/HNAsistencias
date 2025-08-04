import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register-animate',
  templateUrl: './register-animate.page.html',
  styleUrls: ['./register-animate.page.scss'],
})
export class RegisterAnimatePage implements OnInit {

  constructor(private router: Router) { }

  ngOnInit() {
    setTimeout(() => {
      this.router.navigateByUrl('bottom-tab-bar/home');
    }, 3000);
  }

}
