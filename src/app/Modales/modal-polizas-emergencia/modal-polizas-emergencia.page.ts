import { Component, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { IonModal, NavParams } from '@ionic/angular';

@Component({
  selector: 'app-modal-polizas-emergencia',
  templateUrl: './modal-polizas-emergencia.page.html',
  styleUrls: ['./modal-polizas-emergencia.page.scss'],
})
export class ModalPolizasEmergenciaPage implements OnInit {
  @ViewChild(IonModal, { static: true }) modal!: IonModal;
  polizasArray:any=[]; polizaActual:any=[];  polizasActivas:any=[]; polizasExpiradas:any=[];
  tipo: any; iconoPoliza: string | undefined;
  constructor(private navParams:NavParams, private router:Router) { 
    this.iconoPoliza = '../../assets/iconos/help_usuario.svg'
    this.polizasArray = this.navParams.get('polizas');
    this.polizasActivas = this.navParams.get('polizas');
    this.tipo = navParams.get('tipo');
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


}
