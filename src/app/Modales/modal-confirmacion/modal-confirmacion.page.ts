import { Component, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { IonModal, NavParams } from '@ionic/angular';

@Component({
  selector: 'app-modal-confirmacion',
  templateUrl: './modal-confirmacion.page.html',
  styleUrls: ['./modal-confirmacion.page.scss'],
})
export class ModalConfirmacionPage implements OnInit {
  @ViewChild(IonModal, { static: true }) modal!: IonModal;
  estaDireccion:any; titulo:any; contenido:any;  latitud:any; longitud:any;
  constructor(private router:Router, private navParams:NavParams) { 
    this.titulo = 'Confirmar esta ubicación?'
    this.estaDireccion = this.navParams.get('nombreLugar');
    this.latitud = this.navParams.get('latitud');
    this.longitud = this.navParams.get('longitud');

    localStorage.setItem('nombreDireccionActual', this.estaDireccion);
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
    localStorage.setItem('isDisLocation', 'false');
    this.dismissModal();
  }

  goSolicitud(){
    localStorage.setItem('isDisLocation', 'true');
    localStorage.setItem('nombreDireccionActual', this.estaDireccion);
    this.dismissModal();
    this.router.navigateByUrl('/home', { replaceUrl: true });
  }
  

}
