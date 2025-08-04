import { Router } from '@angular/router';
import { IonAccordionGroup, NavController, NavParams } from '@ionic/angular';
import { Component, OnInit, ViewChild } from '@angular/core';

@Component({
  selector: 'app-poliza-detalle',
  templateUrl: './poliza-detalle.page.html',
  styleUrls: ['./poliza-detalle.page.scss'],
})
export class PolizaDetallePage implements OnInit {
  @ViewChild('accordionGroup', { static: true }) accordionGroup?: IonAccordionGroup;
  poliza:any='1234'; scrollValue = 0; polizaActual:any=[];
  colorEstado: any;  estado: any;  tipo: string | null;

  constructor(private navCtrl:NavController, private router:Router) { 
    this.poliza = localStorage.getItem('polizaADetalle');
    this.tipo = localStorage.getItem('origenTipo');
    let stringPoliza:any= localStorage.getItem('polizaActual');
    this.polizaActual = JSON.parse(stringPoliza);
    this.colorEstado = this.polizaActual.LbEstadoColor;
    this.estado = this.polizaActual.LbEstado;

    console.log('La poliza '+this.poliza)
  }

  ngOnInit() {
  }

  goBack() {
    this.navCtrl.back();
  }

  handleScroll(ev: CustomEvent) {
    this.scrollValue = ev.detail.scrollTop;
  }

  openAccordionData = (position:any) => {
    const nativeEl:any = this.accordionGroup;
    nativeEl.value = position;
  };

  seleccionarPoliza(){
    this.navCtrl.back();
    //this.router.navigateByUrl('expediente-solicitud');
  }

  preventClose(event: any) {
    // Si intentan cerrar el acordeón, reestablece su valor
    if (event.detail.value !== 'alwaysOpen') {
      if (event.target) {
        event.target.value = 'alwaysOpen';  
      }
      
    }
  }

}
