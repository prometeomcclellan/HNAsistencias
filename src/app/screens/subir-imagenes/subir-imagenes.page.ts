import { AlertController, NavController } from '@ionic/angular';
import { Component, OnInit } from '@angular/core';
import { alertInputs, foto } from 'src/app/environments/arrays';
import * as $ from 'jquery';

@Component({
  selector: 'app-subir-imagenes',
  templateUrl: './subir-imagenes.page.html',
  styleUrls: ['./subir-imagenes.page.scss'],
})
export class SubirImagenesPage implements OnInit {
  dArray:any=[]; fotos: foto[]=[];
  public alertButtons = ['OK'];
  public alertInputs = alertInputs

  constructor(private navCtrl:NavController, private alertController: AlertController) { 
    this.dArray = localStorage.getItem('dArray');
  }

  ngOnInit() {
    if (this.dArray) {
      console.log("El arreglo ");
      console.dir(JSON.parse(this.dArray));  
      this.fotos = JSON.parse(this.dArray);
    }
    
  }

  goBack() {
    this.navCtrl.back();
  }

  presentAlertClick(){
    $('#present-alert').click();
  }

  async presentAlert() {
    const alert = await this.alertController.create({
      header: 'A Short Title Is Best',
      subHeader: 'A Sub Header Is Optional',
      message: 'A message should be a short, complete sentence.',
      buttons: ['Action'],
    });

    await alert.present();
  }

}
