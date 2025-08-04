import { Platform, ModalController } from '@ionic/angular';
import { Component, ElementRef, OnInit, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { GoogleAuth } from '@codetrix-studio/capacitor-google-auth';

@Component({
  selector: 'app-gauth',
  templateUrl: './gauth.page.html',
  styleUrls: ['./gauth.page.scss'],
})
export class GauthPage implements OnInit {
  user: any;

  constructor(private platform:Platform){
      GoogleAuth.initialize();
  }

  ngOnInit() {}

  async googleSignIn() {
  this.user = await GoogleAuth.signIn();
  return await this.user;
  }

}
