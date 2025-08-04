import { alert } from 'ionicons/icons';
import { Component, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { IonModal, ModalController, NavController, NavParams } from '@ionic/angular';
import { finalize } from 'rxjs';
import { ApiService } from 'src/app/services/api.service';
import { ToastService } from 'src/app/services/toast.service';
import { coloresEstadosAceptacion } from 'src/app/environments/arrays';
import * as $ from 'jquery';

@Component({
  selector: 'app-modal-alert-accept',
  templateUrl: './modal-alert-accept.page.html',
  styleUrls: ['./modal-alert-accept.page.scss'],
})
export class ModalAlertAcceptPage implements OnInit {
  @ViewChild(IonModal, { static: true }) modal!: IonModal;
  
  
  idAtencion: any; elEstadoRechazo:any; esOtras:boolean=false; estadosAceptacion:any=[];
  estadoAceptacion:any;

  razonesRechazo:any = [
    {Id:0, razon: 'Zona de riesgo'},
    {Id:1, razon: 'Paso obstruído'},
    {Id:2, razon: 'Sin autorización'},
    {Id:3, razon: 'Otras'}
  ]
  colorEstado: any;

  constructor(private miModal:ModalController, private navCtrl:NavController, private router:Router, private toaster:ToastService,
    public navParams : NavParams, private api:ApiService
  ) { 
    this.idAtencion = this.navParams.get('idAtencion');
    this.colorEstado = this.navParams.get('color');
    this.estadoAceptacion = this.navParams.get('estado');

    //alert(this.idAtencion)
  }

  ngOnInit() {
    setTimeout(() => {
      this.api.ObtenerEstadosAceptacionAtenciones().pipe(
        finalize(async () => {
        })
      ).subscribe(
        async (res) => {
          console.log('Los estados de aceptación');
          console.dir(res[0]);
          this.estadosAceptacion = res[0];
        }
      )
    }, 600);

    setTimeout(() => {
      console.log('colorEstado '+this.colorEstado)
      if (this.colorEstado == 'green') {
        //$('#acceptButton').prop('disabled', true);
      }
    }, 1000);
  }

  resizeModal(nuevoValor: number){
    if (this.modal) {
      this.modal.setCurrentBreakpoint(nuevoValor);
    }
  }

  setFadesOther(){
    let daReasonsContainer = document.getElementsByClassName('razon-input');

    let checkedValue = $('.razon-input').eq(3).prop('checked'); //$('.razon-input:checked').eq(daReasonsContainer.length-1).val();
    console.log('El input esta checado? '+checkedValue);

    $('#acceptCard').fadeOut();
    $('#rejectReasons').fadeIn();
    $('#rejectReasonsLabel').fadeIn();

    if (checkedValue == true) {
      $('#rejectReasonsInput').fadeIn();
      $('#sendButton').fadeIn();
      $('#cancelRejectButton').fadeIn();
    }else{
      $('#rejectReasonsInput').fadeOut();
      $('#sendButton').fadeOut();
      $('#cancelRejectButton').fadeOut();
    }
    

  }

  setFadesOtherNot(){
    $('#acceptCard').fadeIn();
    $('#rejectReasons').fadeOut();
    $('#rejectReasonsLabel').fadeOut();
    $('#rejectReasonsInput').fadeOut();
    $('#sendButton').fadeOut();
    $('#cancelRejectButton').fadeOut();
  }

  dismissModal(){
    if (this.miModal) {
      this.miModal.dismiss();
      this.toaster.dismissToast();
    }
  }

  completeReject(){
    let estadoData = {
      idAtencion: this.idAtencion,
      estado: 2
    }
    this.resizeModal(0.8);
    this.setFadesOther();

    //this.openSelect();

    /*
    this.api.ActualizaEstadoLogAtencion(estadoData).pipe(
            finalize(async () => {
            })
          ).subscribe(
            async (res) => {
              this.toaster.presentToastAlert('La atención ha entrado a un proceso de solicitud de cancelación. Será reasignada y se eliminará de sus atenciones activas. Sin embargo, seguirá apareciendo en tu historial de asignaciones anuladas.', 'top', 'danger', 6000, false);
            }
          )
          */
    
  }

  handleSelectReject(event:any){
    console.log('elEstadoRechazo '+event.detail.value);
  }

  handleReason(event:any,indexInput:any){
    console.dir(event);
    let isCheked = event.detail.checked;
    console.log(isCheked);

    console.log('indexInput '+indexInput)
    if (indexInput == 3) {
      if (isCheked == true) {
        $('#reasonOtherInput').fadeIn();
        $('#rejectReasonsInput').fadeIn();
        $('#sendButton').fadeIn();
        $('#cancelRejectButton').fadeIn();
        this.resizeModal(1);  
      }else{
        $('#reasonOtherInput').fadeOut();
        $('#rejectReasonsInput').fadeOut();
        $('#sendButton').fadeOut();
        $('#cancelRejectButton').fadeOut();
        this.resizeModal(0.8); 
      }
      
    }
  }

  openSelect(){
    $('#razonRechazoExpedienteSelect').click();
  }

  cancelReject(){
    this.resizeModal(0.8);
    this.setFadesOtherNot();
  }

  handleCancel(){
    console.log('elEstadoRechazo '+this.elEstadoRechazo);
  }

  completeAccept(){
    this.estadoAceptacion = coloresEstadosAceptacion[0].estadoAceptacion;
    this.colorEstado = coloresEstadosAceptacion[0].colorEstado;

    localStorage.setItem('currentIndicator', '0');
    localStorage.setItem('elColorEstado', this.colorEstado);

    let estadoData = {
      idAtencion: this.idAtencion,
      estado: 0,
      observacion : this.estadoAceptacion
    }

    console.log('Esto enviaré ');
    console.dir(estadoData);

    this.dismissModal();
    this.api.ActualizaEstadoLogAtencion(estadoData).pipe(
      finalize(async () => {
      })
    ).subscribe(
      async (res) => {
        this.toaster.presentToastAlert('Atención aceptada exitosamente!', 'top', 'primary', 6000, false);
      }
    )
  }

}
