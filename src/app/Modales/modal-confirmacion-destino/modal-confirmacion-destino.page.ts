import { Component, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { IonModal, NavParams, NavController } from '@ionic/angular';

@Component({
  selector: 'app-modal-confirmacion-destino',
  templateUrl: './modal-confirmacion-destino.page.html',
  styleUrls: ['./modal-confirmacion-destino.page.scss'],
})
export class ModalConfirmacionDestinoPage implements OnInit {
  @ViewChild(IonModal, { static: true }) modal!: IonModal;
  estaDireccion:any; titulo:any; contenido:any;  latitud:any; longitud:any;
  constructor(private router:Router, private navParams:NavParams, private navController:NavController) { 
    this.titulo = 'Confirmar este destino?'
    this.estaDireccion = this.navParams.get('nombreLugar');
    this.latitud = this.navParams.get('latitud');
    this.longitud = this.navParams.get('longitud');
  }

  ngOnInit() {
  }

  dismissModal(){
    this.modal.canDismiss = true;
    console.log('jue '+this.modal.canDismiss)
    if (this.modal) {
      this.modal.dismiss();
    }
  }

  cancelConfirm(){
    localStorage.setItem('isDisLocationDestiny', 'false');
    this.dismissModal();
  }

  goSolicitud(){
    localStorage.setItem('isDisLocationDestiny', 'true');
    this.dismissModal();
    this.navController.back();
    //this.router.navigateByUrl('/expediente-solicitud', { replaceUrl: true });
  }

}
