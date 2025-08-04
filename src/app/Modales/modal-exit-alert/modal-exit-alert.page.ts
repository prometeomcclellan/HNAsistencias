import { Router } from '@angular/router';
import { ModalController, NavController } from '@ionic/angular';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-modal-exit-alert',
  templateUrl: './modal-exit-alert.page.html',
  styleUrls: ['./modal-exit-alert.page.scss'],
})
export class ModalExitAlertPage implements OnInit {

  constructor(private miModal:ModalController, private navCtrl:NavController, private router:Router) { }

  ngOnInit() {
  }

  dismissModal(){
    if (this.miModal) {
      this.miModal.dismiss();
    }
  }

  volverLogin(){
    this.dismissModal();
    this.router.navigateByUrl('/login');
    //this.navCtrl.back()
  }
}
