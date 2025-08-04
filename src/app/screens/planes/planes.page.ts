import { Planes } from './../../environments/plan';
import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';

@Component({
  selector: 'app-planes',
  templateUrl: './planes.page.html',
  styleUrls: ['./planes.page.scss'],
})
export class PlanesPage implements OnInit {
  planes = Planes

  constructor(private navCtrl: NavController) { }

  ngOnInit() {
  }

  goBack() {
    localStorage.setItem('origen', window.location.pathname);
    //alert(window.location.pathname)
    this.navCtrl.back();
  }

}
