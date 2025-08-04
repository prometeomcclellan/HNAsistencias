import { IonModal, ModalController, NavParams, Platform } from '@ionic/angular';
import { Component, OnInit, ViewChild } from '@angular/core';
import * as $ from 'jquery';

@Component({
  selector: 'app-modal-cancelacion',
  templateUrl: './modal-cancelacion.page.html',
  styleUrls: ['./modal-cancelacion.page.scss'],
})
export class ModalCancelacionPage implements OnInit {
  @ViewChild(IonModal, { static: true }) modal!: IonModal;
  idAtencion: any;  tiempo: any; cancelReason:any;  servicio: any;
  isIPAD:boolean=false;

  constructor(
    private navParams:NavParams, private miModal:ModalController, private platform:Platform
  ) { 
    this.isIPAD = this.platform.is('ipad');
    this.idAtencion = navParams.get('idAtencion');
    this.tiempo = navParams.get('tiempo');
    this.servicio = navParams.get('servicio');
  }

  ngOnInit() {
  }

  discardCancel(){
    localStorage.setItem('isCancel', 'false');
    this.dismissModal();
  }

  validateCancel(cancelReason:any){
    
    if (cancelReason == undefined || cancelReason == null) {
      $('.cancelacion-data').eq(0).attr('style', 'border-color: red');
    }else{
      $('.cancelacion-data').eq(0).attr('style', 'border-color: lightgray');
      localStorage.setItem('isCancel', 'true');
      localStorage.setItem('cancelReason', cancelReason);
      this.dismissModal();
    }
    
  }

  dismissModal(){
    if (this.modal) {
      this.modal.canDismiss = true;
      this.modal.dismiss();
      //this.toaster.dismissToast();
    }
  }

}
