import { IonModal, NavParams } from '@ionic/angular';
import { Component, OnInit, ViewChild } from '@angular/core';
import { iconosPolizas } from 'src/app/interfaces/polizas';
import * as $ from 'jquery';
import { Router } from '@angular/router';

@Component({
  selector: 'app-modal-polizas',
  templateUrl: './modal-polizas.page.html',
  styleUrls: ['./modal-polizas.page.scss'],
})
export class ModalPolizasPage implements OnInit {
  @ViewChild(IonModal, { static: true }) modal!: IonModal;
  polizasArray:any=[]; polizaActual:any=[];  polizasActivas:any=[]; polizasExpiradas:any=[];
  tipo: any; iconoPoliza: string | undefined;
  constructor(private navParams:NavParams, private router:Router) {
    this.iconoPoliza = '../../assets/iconos/help_usuario.svg'
    this.polizasArray = this.navParams.get('polizas');
    this.tipo = navParams.get('tipo');
    this.polizasArray = this.polizasArray.sort((a:any, b:any) => a.FechaExpiracion > b.FechaExpiracion)
    this.polizaActual = this.polizasArray[0];

    for (let index = 0; index < this.polizasArray.length; index++) {
      const element = this.polizasArray[index];
      if (element.IdEstado == 1) {
        this.polizasActivas.push(element);
      }else{
      }

      if (index==(this.polizasArray.length-1)) {
        //this.polizasActivas.sort((a:any, b:any) => a.FechaExpiracion > b.FechaExpiracion);
        //this.polizasExpiradas.sort((a:any, b:any) => a.FechaExpiracion > b.FechaExpiracion);
      }
    }
    console.log('Estas son mis polizas ');
    console.dir(this.polizasArray);
   }

  ngOnInit() {
  }
  ionViewDidEnter(){
    //alert('Estas son mis polizas '+this.polizasArray.length)
    setTimeout(() => {
      let iconoContenedor:any = document.getElementsByClassName('icono-contenedor');

      for (let index = 0; index < iconoContenedor.length; index++) {
        const element = iconoContenedor[index];
        let nombrePoliza = $('.nombre-poliza').eq(index).text();
        for (let indexI = 0; indexI < iconosPolizas.length; indexI++) {
          const elementI = iconosPolizas[indexI];
          if (nombrePoliza.indexOf(elementI.poliza) != -1) {
            let miImagen = document.createElement('img');
            miImagen.src = elementI.icono;

            if (elementI.poliza == 'PORSALUD') {
              miImagen.classList.add('icono-poliza-estilo-ps');
              element.appendChild(miImagen);  
            }else{
              miImagen.classList.add('icono-poliza-estilo');
              element.appendChild(miImagen);  
            }
            
            setTimeout(() => {
             
            }, 100);
            

            
          }else{}

          
        }
      }  
    }, 900);

    setTimeout(() => {
      let iconoContenedor:any = document.getElementsByClassName('icono-contenedor');
      for (let index = 0; index < iconoContenedor.length; index++) {
        $('.icono-poliza-estilo').eq(index).attr('style', 'position: relative; top: 0; right: 15px; width: 50px; float: right;margin:6px');
      }
      
    }, 1000);
    
  }

  openModalPolizas(){

  }

  dismissModal(){
    this.modal.canDismiss = true;
    console.log('jue '+this.modal.canDismiss)
    if (this.modal) {
      this.modal.dismiss();
    }
  }

  verExpedientePoliza(poliza:any, indexInput:any, tipo:any, polizaId:any){
    localStorage.setItem('polizaADetalle', poliza);
    localStorage.setItem('polizaId', polizaId);
    this.polizaActual = [];
    
    for (let index = 0; index < this.polizasArray.length; index++) {
      const element = this.polizasArray[index];
      if (element.Poliza == poliza) {
        this.polizaActual = element;
      }
    }

    localStorage.setItem('polizaActual', JSON.stringify(this.polizaActual));
    localStorage.setItem('origenTipo', tipo);

    this.dismissModal();
    this.goTo('poliza-detalle');
  }

  seleccionarPoliza(laPolizaId:any){
    localStorage.setItem('polizaId', laPolizaId);
    for (let index = 0; index < this.polizasArray.length; index++) {
      const element = this.polizasArray[index];
      if (element.Id.toString() == laPolizaId.toString()) {
        this.polizaActual = element;
        localStorage.setItem('polizaActual', JSON.stringify(this.polizaActual));
        localStorage.setItem('idPlanActual', this.polizaActual.IdPlan);
      }
    }

    
    this.dismissModal();
  }

  goTo(screen: any) {
    this.router.navigateByUrl(screen);
  }

  trackByFn(index: number, poliza: any): any {
    return poliza.Id; // o algo único como un timestamp
  }

}
