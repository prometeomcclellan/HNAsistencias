import { ToastService } from './../../services/toast.service';
import { ApiService } from 'src/app/services/api.service';
import { Component, OnInit, ViewChild } from '@angular/core';
import { IonModal, NavParams, AlertController } from '@ionic/angular';
import * as $ from 'jquery';
import { finalize } from 'rxjs';
import { Router } from '@angular/router';

@Component({
  selector: 'app-modal-tipo-servicio',
  templateUrl: './modal-tipo-servicio.page.html',
  styleUrls: ['./modal-tipo-servicio.page.scss'],
})
export class ModalTipoServicioPage implements OnInit {
@ViewChild(IonModal, { static: true }) modal!: IonModal;
  servicios: any = []; serviciosSinCobertura:any = [];
  categoriaSeleccionada: any;  servicioNombre: any;
  constructor(private navParams:NavParams, private api:ApiService, private toaster:ToastService, 
    private alert:AlertController, private router:Router) {
    this.servicios = this.navParams.get('servicios');
    this.categoriaSeleccionada = this.navParams.get('categoriaSeleccionada');
  //alert('openModalTipoServicio '+this.servicios.length)

    this.api.ServiciosConCostoFicohsa(753).pipe(
      finalize(async () => {
      })
    ).subscribe(
      async (res) => {
        console.log('Las categorias ');
        localStorage.setItem('categorias', JSON.stringify(res));
        localStorage.setItem('ServiciosConCostoFicohsa', JSON.stringify(res));
        console.dir(res)
        this.serviciosSinCobertura = res;
      }
    )
  
   }

  ngOnInit() {
  }

  esconderPrincipales() {
    let coberturaContainer:any = document.getElementsByClassName('con-cobertura');
    $('#ele').animate({scrollTop:60}, 3000);
    for (let index = 0; index < coberturaContainer.length; index++) {
      const element = coberturaContainer[index];
      $('.con-cobertura').eq(index).fadeOut();
    }
  }

  mostrarPrincipales(){
    let coberturaContainer:any = document.getElementsByClassName('con-cobertura');
    for (let index = 0; index < coberturaContainer.length; index++) {
      const element = coberturaContainer[index];
      $('.con-cobertura').eq(index).fadeIn();
    }
  }

  getTipoServicio(tipoServicioId:any){
    localStorage.setItem('servicioId', tipoServicioId);
    this.modal.canDismiss = true;
    for (let index = 0; index < this.servicios.length; index++) {
      const element = this.servicios[index];
      if (tipoServicioId==element.Id) {
        this.servicioNombre = element.Nombre;
      }
    }
    this.dismissModal();
  }

  async cancelarSolicitud(){
    const alert = await this.alert.create({
      header: 'ASISTENCIAS HN',
      message: 'Cancelar solicitud? Saldrá sin enviar los datos.',
      buttons: [
      {
        text: 'CONTINUAR'
      },{
        text: 'SALIR SIN ENVIAR',
        handler: () => {
          this.modal.canDismiss = true;
          this.dismissModal();
          this.router.navigateByUrl('home', { replaceUrl: true });
        }
      },
      ]
    });
    alert.present();
  }

  dismissModal(){
    let esSelect:any = this.modal.canDismiss;
    
    console.log('jue '+this.modal.canDismiss)

    if (esSelect == false) {
      this.toaster.presentToastAlert('Debe seleccionar al menos un tipo de servicio para continuar.', 'top', 'danger', 6000, false);
    }else{
      if (this.modal) {
        this.modal.dismiss();
      }
    }
    
  }

}
