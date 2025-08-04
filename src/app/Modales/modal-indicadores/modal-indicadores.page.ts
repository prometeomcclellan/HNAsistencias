import { ToastService } from 'src/app/services/toast.service';
import { ApiService } from 'src/app/services/api.service';
import * as $ from 'jquery';
import { Component, OnInit, ViewChild } from '@angular/core';
import { IonModal, ModalController, NavParams, ToastController } from '@ionic/angular';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-modal-indicadores',
  templateUrl: './modal-indicadores.page.html',
  styleUrls: ['./modal-indicadores.page.scss'],
})
export class ModalIndicadoresPage implements OnInit {
  @ViewChild(IonModal, { static: true }) modal!: IonModal;

  idAtencion:any;  indicatorIndexCache: any | null;  seguimientos:any = [];  idSeguimiento: any;

  constructor(private modalController: ModalController, private navParams: NavParams,
    private api:ApiService, private toaster:ToastService
  ) {
    this.idAtencion = localStorage.getItem('idAtencion');
    //const recibido = this.navParams.get('valorEnviado');
    //console.log('Recibido del padre:', recibido);
  }

  ngOnInit() {
/*
    this.api.ObtenerLogsEstados(this.idAtencion).pipe(
      finalize(async () => {})
    ).subscribe(
      async (res) => {
        console.log('Estados para la atención '+this.idAtencion);
        console.dir(res);
      }
    )

    this.indicatorIndexCache = localStorage.getItem('currentIndicator');
    if (this.indicatorIndexCache) {
      this.setIndicatorCache(this.indicatorIndexCache);
    }
    */
  }

  setIndicatorCache(index:any){
    let contenedor = document.getElementsByClassName('indicador-chip');
    localStorage.setItem('currentIndicator', index);

    for (let indexElement = 0; indexElement < contenedor.length; indexElement++) {
      const element = contenedor[indexElement];
      $('.indicador-chip').eq(indexElement).removeClass('blinking');

      if (indexElement == (contenedor.length-1)) {
        $('.indicador-chip').eq(index).addClass('blinking');
      }
    }
    
  }

  setIndicator(index:any){
    let contenedor = document.getElementsByClassName('indicador-chip');
    localStorage.setItem('currentIndicator', index);

    for (let indexElement = 0; indexElement < contenedor.length; indexElement++) {
      const element = contenedor[indexElement];
      $('.indicador-chip').eq(indexElement).removeClass('blinking');

      if (indexElement == (contenedor.length-1)) {
        $('.indicador-chip').eq(index).addClass('blinking');
      }
    }

    setTimeout(() => {
      this.InsertLogEstadoServicio(index);
      this.dismissModal();
    }, 600);
    
  }

  dismissModal(){
    this.modal.dismiss();
  }

  InsertLogEstadoServicio(indIndex:any){
    const jsonEstado = {
      atencionId: this.idAtencion,
      fechaRegistro: new Date().toLocaleString(),
      estadoId: indIndex
    }

    this.api.InsertLogEstadoServicio(jsonEstado).pipe(
      finalize(async () => {
      })
    ).subscribe(
      async (res) => {
        this.toaster.presentToastAlert('Estado actualizado con éxito!', 'top', 'primary', 9000, true);
        this.idSeguimiento =  2;
        // enviar actualización de estado TomarOrCancelar
        //ObtenerSeguimientoAtencion

        /*
        this.api.ObtenerSeguimientoAtencion(this.idAtencion).pipe(
          finalize(async () => {
          })
        ).subscribe(
          async (res) => {
            this.seguimientos = res[0];

            for (let index = 0; index < this.seguimientos.length; index++) {
              const element = this.seguimientos[index];
              if (index == 0) {
                this.idSeguimiento =  element.IdServicio;  
                console.log('Mi id de servicio es '+this.idSeguimiento);
              }
              
            }
            
          }
        )
        */
        
      }
    )
  }


}
