import { Component, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { IonModal, NavParams } from '@ionic/angular';
import { modalTransicionAcciones, modalTransicionContenido, modalTransicionData, modalTransicionIconos, modalTransicionTitulos } from 'src/app/interfaces/variables';

@Component({
  selector: 'app-modal-transicion',
  templateUrl: './modal-transicion.page.html',
  styleUrls: ['./modal-transicion.page.scss'],
})
export class ModalTransicionPage implements OnInit {
  @ViewChild(IonModal, { static: true }) modal!: IonModal;
  nuevaDireccion: any;  nuevasCoordenadas: any = [];   tipo: any;
  userId: any; latlngOrigen:any=[]; latlngDestino:any=[]; titulo:any; contenido:any; icono:any; accion:any;

  constructor(private navParams:NavParams, private router:Router) { 
    let elCliente = localStorage.getItem('currentCliente');
    if (elCliente) {
      let clienteData = JSON.parse(elCliente);
      this.userId = clienteData.UserId;
    }
    this.nuevaDireccion = this.navParams.get('nombreLugarDestino');
    this.nuevasCoordenadas = this.navParams.get('coordenadasDestino');
    this.tipo = this.navParams.get('tipo');
    this.titulo = modalTransicionData[this.tipo].titulo;
    this.contenido = modalTransicionData[this.tipo].contenido;
    this.icono = modalTransicionData[this.tipo].icono;
    this.accion = modalTransicionData[this.tipo].accion;
    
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

  goSolicitud(){
    this.dismissModal();
    this.router.navigateByUrl('expediente-solicitud');
  }

}
