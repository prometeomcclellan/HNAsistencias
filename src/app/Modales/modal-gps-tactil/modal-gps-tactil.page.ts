import { Component, OnInit, ViewChild } from '@angular/core';
import { IonModal, NavParams } from '@ionic/angular';
import { CoordsHandlerService } from 'src/app/services/coords-handler.service';

@Component({
  selector: 'app-modal-gps-tactil',
  templateUrl: './modal-gps-tactil.page.html',
  styleUrls: ['./modal-gps-tactil.page.scss'],
})
export class ModalGpsTactilPage implements OnInit {
  @ViewChild(IonModal, { static: true }) modal!: IonModal;
  nuevaDireccion: any;  nuevasCoordenadas: any = [];   tipo: any;
  userId: any; latlngOrigen:any=[]; latlngDestino:any=[];

  constructor(private navParams:NavParams, private coordsHandler:CoordsHandlerService) {
    let elCliente = localStorage.getItem('currentCliente');
  if (elCliente) {
    let clienteData = JSON.parse(elCliente);
    this.userId = clienteData.UserId;
  }
  this.nuevaDireccion = this.navParams.get('nombreLugar');
  this.nuevasCoordenadas = this.navParams.get('coordenadas');
  this.tipo = this.navParams.get('tipo'); }

  ngOnInit() {
  }

  handleGPS(){
    this.seleccionarOrigen();
    /*
    if (this.tipo==1) {
      this.seleccionarOrigen();
    }else{
      this.seleccionarDestino();
    }
    */
  }
  seleccionarOrigen(){
    //alert(this.nuevaDireccion)
    console.log('this.nuevasCoordenadas');
    console.dir(this.nuevasCoordenadas);
    localStorage.setItem('isNewAddress', 'false');
    localStorage.setItem('mismoOrigen', 'true');
    localStorage.setItem('nombreDireccionActual', this.nuevaDireccion);
    localStorage.setItem('direccionOrigen', this.nuevaDireccion);
    localStorage.setItem('esNuevaDireccion', 'true');
    this.coordsHandler.ubicarEnBusqueda(this.nuevasCoordenadas.lat, this.nuevasCoordenadas.lng, this.nuevaDireccion);
    this.dismissModal();
    /*
    const jsonPosition = {
      Latitud: this.nuevasCoordenadas.lat,
      Longitud: this.nuevasCoordenadas.lng,
      RefUsuarioId: this.userId,
      Tipo: 'CLT_ORIGEN',
      Contador: 0
    }

    this.latlngOrigen = { lat: this.nuevasCoordenadas.lat, lng: this.nuevasCoordenadas.lng };

    console.log('CLT_ORIGEN');
    console.dir(jsonPosition);

    localStorage.setItem('CLT_ORIGEN', JSON.stringify(jsonPosition));
    localStorage.setItem('latitudOrigen', this.nuevasCoordenadas.lat);
    localStorage.setItem('longitudOrigen', this.nuevasCoordenadas.lng);

    

    localStorage.setItem('direccionActual', this.nuevaDireccion);
    localStorage.setItem('nombreDireccionActual', this.nuevaDireccion);
    
    localStorage.setItem('newAddress', this.nuevaDireccion);
    localStorage.setItem('isNewAddress', 'true');
    
    localStorage.setItem('hayOrigen', 'true');
    this.dismissModal();
    */
  }

  corregirDestino(){
    //alert('Vamos a corregir '+this.nuevasCoordenadas.lat)
    localStorage.setItem('mismoOrigen', 'false');
    this.dismissModal();
  }

  corregirDestinoTactil(){
    //alert('Vamos a corregir '+this.nuevasCoordenadas.lat)
    localStorage.setItem('mismoOrigen', 'false');
    this.dismissModal();
  }

  seleccionarDestino(){
    const jsonPosition = {
      Latitud: this.nuevasCoordenadas.lat,
      Longitud: this.nuevasCoordenadas.lng,
      RefAtencionId: null,
      RefUsuarioId: this.userId,
      Tipo: 'CLT_DESTINO',
      Contador: 0
    }

    this.latlngDestino = { lat: this.nuevasCoordenadas.lat, lng: this.nuevasCoordenadas.lng };

    console.log('CLT_DESTINO');
    console.dir(jsonPosition);
    this.dismissModal();

    this.tipo = 2;
  }

  cancelDestiny(){
    localStorage.setItem('hayOrigen', 'false');
    this.dismissModal();
  }

  dismissModal(){
    this.modal.canDismiss = true;
    console.log('jue '+this.modal.canDismiss)
    if (this.modal) {
      this.modal.dismiss();
    }
  }

}
