import { ApiService } from 'src/app/services/api.service';
import { Router } from '@angular/router';
import { EsignaturePage } from './../../esignature/esignature.page';
import { Component, OnInit, ViewChild } from '@angular/core';
import { IonModal, NavParams, ModalController, AlertController } from '@ionic/angular';
import { finalize } from 'rxjs';
import { imagePrefix } from 'src/app/environments/arrays';
import { ModalImagenPage } from '../modal-imagen/modal-imagen.page';
import { legalTermsClienteInfo } from 'src/app/environments/legal';

@Component({
  selector: 'app-modal-service',
  templateUrl: './modal-service.page.html',
  styleUrls: ['./modal-service.page.scss'],
})
export class ModalServicePage implements OnInit {
  @ViewChild(IonModal, { static: true }) modal!: IonModal;
  isLoading: boolean = false;  atenciones: any;  lasAtenciones: any;
  results: any;  fHora: any;  atIndex: any;  elCliente: any;  elServicio: any;
  elColorEstado: any;  datosDeAtencion: any = [];  esClienteCompleto: boolean = false;
  user: any; usuario:any = []; canDismiss:boolean=true; footerHeight:any='120px';
  daFirma: any; isSignature:boolean=false; informacion:any=legalTermsClienteInfo;

  constructor(public navParams : NavParams, private disModal:ModalController, private router:Router,
    private api:ApiService, private alert:AlertController) { 
    this.user = navParams.get('user');
    this.usuario = JSON.parse(this.user);
    console.log('Mi uaurio ');
    console.dir(this.usuario);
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

  goFirma(){
    //this.router.navigateByUrl('esignature');
    this.dismissModal();
    this.router.navigate(['./esignature']);
  }

  usarFirma(){
    this.isSignature = false;
  }

  verFirma(){
    let ayo = this.usuario.NumeroIdentificacion;

    this.footerHeight = '10px';

    this.isSignature = true;

    
  
    this.api.FirmaFotoCliente(ayo).pipe( 
      finalize(async ()=>{
        this.isLoading = false;
      })
    ).subscribe(
      (res) =>{
        console.log('Imagenes ');
        console.dir(res)
  
        this.daFirma = imagePrefix + res[0].Firma;
        console.log('Mi firma '+this.daFirma);

        setTimeout(() => {
          //this.openModalImagen(this.daFirma, 3);  
        }, 900);
        
        //$('#open-modal-sign-aju').click();
      }
    )
    /**/
  }

  async showInfo(info:any) {
    localStorage.removeItem('isSesion');
    const alert = await this.alert.create({
      header: 'ASISTENCIAS HN',
      message: 'Asistencia de Seguros',
      buttons: [{
        text: info,
        handler: () => {
        }
      },
      {
        text: 'OK',
        role: 'confirm',
        handler: () => {}
      }
      ]
    });
    alert.present();
  }

  async openModalFirma() {
    console.log('openModalService');
    const modal = await this.disModal.create({
      component: EsignaturePage,
      componentProps: {user:JSON.stringify(this.user)},
      breakpoints: [0, 0.3, 0.5, 0.8, 0.9, 1],
      initialBreakpoint: 1,
      cssClass: 'modal-busqueda',
      canDismiss: this.canDismiss
    });
    

    setTimeout(() => {
      $('ion-modal').fadeIn('xslow');
      $('ion-modal').attr('style', '--height:100%; transition: height 0.25s ease-in;');
    }, 900);

    
    
    setTimeout(() => {
    }, 6000);
    await modal.present();
  }

  async openModalImagen(firma:string, tipo:number) {
    console.log('firma '+firma);

  // user.firmagrafia.split(',')[1], 0
    console.log('openModalImagen');
    const modal = await this.disModal.create({
      component: ModalImagenPage,
      componentProps: { foto:firma, tipo:tipo },
      breakpoints: [0, 0.3, 0.5, 0.8, 0.9, 1],
      initialBreakpoint: 1,
      cssClass: 'modal-firma',
      canDismiss: this.canDismiss
    });
    
    setTimeout(() => {
      $('ion-modal').fadeIn('xslow');
      $('ion-modal').attr('style', '--height:100%; transition: height 0.25s ease-in;');
      
    }, 900);

    setTimeout(() => {}, 6000);
    await modal.present();
    
  }

}
