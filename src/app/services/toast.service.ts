import { Injectable } from '@angular/core';
import { ToastController,LoadingController } from '@ionic/angular';
import { ActivatedRoute, Router, NavigationExtras } from '@angular/router';
import { toasterButtons } from '../environments/servicio';

@Injectable({
  providedIn: 'root'
})
export class ToastService {

  lasAtenciones:any=[];
  siniestroTercero:any=[];
  toastMessage:any; toastPosition:any; toastClass:any
  editResponse: boolean = false;
  constructor(private toaster:ToastController, private loading: LoadingController, private router: Router ) { 
    this.toastMessage = 'ASISTENCIAS HN';
    this.toastPosition = 'top';
    this.toastClass ='por-salud';
  }
  async dismissToast(){
    const currentToast = document.getElementsByTagName('ion-toast');
    console.log('Tengo estos toasters : ' + currentToast.length);
    if(currentToast.length > 0){
      this.toaster.dismiss();
    }
  }
  
  async presentToastReload(message: any, position: any, clase: string) {
    const currentToast = document.getElementsByTagName('ion-toast');
    console.log('Tengo estos toasters : ' + currentToast.length);

    
    if(currentToast.length > 0){
      this.toaster.dismiss();
    }
    //await this.toast.dismiss();
    const toast = await this.toaster.create({
      message: message,
      color: 'primary',
      duration: 2000,
      position: position,
      cssClass: ['custom-toast', clase],
      buttons: [],
    });
  
  
    await toast.present();
  }

  async presentToastNoButtonsRed(message: string, position: any, clase: string) {
    const currentToast = document.getElementsByTagName('ion-toast');
    //console.log('Tengo estos toasters : ' + currentToast.length);

    
    if(currentToast.length > 0){
        this.toaster.dismiss();
    }
    //await this.toast.dismiss();
    const toast = await this.toaster.create({
      message: message,
      color: clase,
      duration: 6000,
      position: position,
      cssClass: ['custom-toast', clase],
      buttons: [],
    });
  
  
    await toast.present();
  }

  async presentToastSiniestroCancelado(message:any, position:any, clase:any) {
    const currentToast = document.getElementsByTagName('ion-toast');
    //console.log('Tengo estos toasters : ' + currentToast.length);
    if(currentToast.length > 0){
      this.toaster.dismiss();
    }
    const toast = await this.toaster.create({
      message: message,
      color: 'warning',
      duration: 30000,
      position: position,
      cssClass: ['custom-toast', clase],
      buttons: [
        {
          text: 'Ok',
          role: 'cancel',
        },
      ],
    });
  
    await toast.present();
  }

  async presentToastEditSig(message: any, position: any, clase: string) {
    this.editResponse;
    const currentToast = document.getElementsByTagName('ion-toast');
    //console.log('Tengo estos toasters : ' + currentToast.length);
    if(currentToast.length > 0){
      this.toaster.dismiss();
    }
    const toast = await this.toaster.create({
      message: message,
      color: 'danger',
      duration: 30000,
      position: position,
      cssClass: ['custom-toast', clase],
      buttons: [
        {
          text: 'CANCELAR',
          role: 'cancel',
          handler() {
            //this.editResponse = false;
            localStorage.setItem('editResponse', 'false');
          },
        },
        {
          text: 'EDITAR FIRMA',
          role: 'confirm',
          handler() {
            //this.editResponse = true;
            localStorage.setItem('editResponse', 'false');
          },
        },
      ],
    });
  
    await toast.present();
  }

  async presentToastNoButtons(message: any, position: any, clase: string) {
    const currentToast = document.getElementsByTagName('ion-toast');
    console.log('Tengo estos toasters : ' + currentToast.length);

    
    if(currentToast.length > 0){
      this.toaster.dismiss();
    }
    //await this.toast.dismiss();
    const toast = await this.toaster.create({
      message: message,
      color: 'primary',
      duration: 10000,
      position: position,
      cssClass: ['custom-toast', clase],
      buttons: [],
    });
  
  
    await toast.present();
  }

  async presentToaster(message: any, position: any, clase: string, duration: number, addButtons:boolean) {
    const currentToast = document.getElementsByTagName('ion-toast');
    console.log('Tengo estos toasters : ' + currentToast.length);

    let botones:any=[];

    if (addButtons == true) {
      botones = toasterButtons
    }else{
      botones = [];
    }
    
    if(currentToast.length > 0){
      this.toaster.dismiss();
    }
    //await this.toast.dismiss();

    setTimeout(async () => {
      const toast = await this.toaster.create({
        message: message,
        color: clase,
        duration: duration,
        position: position,
        buttons: [botones],
      });
    
    
      await toast.present();  
    }, 600);
    
  }

  async presentToast(message: any, position: any, clase: string) {
    const currentToast = document.getElementsByTagName('ion-toast');
    console.log('Tengo estos toasters : ' + currentToast.length);

    
    if(currentToast.length > 0){
      this.toaster.dismiss();
    }
    //await this.toast.dismiss();
    const toast = await this.toaster.create({
      message: message,
      color: 'primary',
      duration: 30000,
      position: position,
      cssClass: ['custom-toast', clase],
      buttons: [
        {
          text: 'NO',
          role: 'cancel',
        },
        {
          text: 'SI',
          role: 'confirm',
          handler: () => {
//            this.location.back()
            window.location.reload()
          }
        },
      ],
    });
  
  
    await toast.present();
  }


  async presentToastAlert(message: any, position: any, clase: string, duracion:number, esBotones:boolean) {
    const currentToast = document.getElementsByTagName('ion-toast');
    console.log('Tengo estos toasters : ' + currentToast.length);
    let botones:any = [];
    if (esBotones == true) {
      botones = [
        {text: 'OK',role: 'cancel',},
        //{text: 'SI',role: 'confirm',handler: () => {}},
      ]
    }else{botones = [];}
    
    if(currentToast.length > 0){
      this.toaster.dismiss();
    }
    //await this.toast.dismiss();
    const toast = await this.toaster.create({
      message: message,
      color: clase,
      duration: duracion,
      position: position,
      cssClass: ['custom-toast', clase],
      buttons: botones,
    });
  
  
    await toast.present();
  }

  async presentToastAlertResend(message: any, position: any, clase: string, duracion:number, esBotones:boolean) {
    const currentToast = document.getElementsByTagName('ion-toast');
    console.log('Tengo estos toasters : ' + currentToast.length);
    let botones:any = [];
    if (esBotones == true) {
      botones = [
        {text: 'Reenviar',role: 'confirm',
        handler() {
          //funcion de reenvio de código
        },},
        //{text: 'SI',role: 'confirm',handler: () => {}},
      ]
    }else{botones = [];}
    
    if(currentToast.length > 0){
      this.toaster.dismiss();
    }
    //await this.toast.dismiss();
    const toast = await this.toaster.create({
      message: message,
      color: clase,
      duration: duracion,
      position: position,
      cssClass: ['custom-toast', clase],
      buttons: botones,
    });
  
  
    await toast.present();
  }

  async presentToastAlertRegister(message: any, position: any, clase: string, duracion:number, esBotones:boolean) {
    const currentToast = document.getElementsByTagName('ion-toast');
    console.log('Tengo estos toasters : ' + currentToast.length);
    let botones:any = [];
    if (esBotones == true) {
      botones = [
        {text: 'OK',role: 'cancel',},
        {text: 'IR',role: 'confirm',handler: () => {window.location.replace('login')}},
      ]
    }else{botones = [];}
    
    if(currentToast.length > 0){
      this.toaster.dismiss();
    }
    //await this.toast.dismiss();
    const toast = await this.toaster.create({
      message: message,
      color: clase,
      duration: duracion,
      position: position,
      cssClass: ['custom-toast', clase],
      buttons: botones,
    });
  
  
    await toast.present();
  }

  //presentToastSaveCliente
  async presentToastSaveCliente(message: any, position: any, clase: string, data: any) {
    const currentToast = document.getElementsByTagName('ion-toast');
    console.log('Tengo estos toasters : ' + currentToast.length);
    //let laPlaca = data.NumeroPlaca;
    //let laAtencion = data.Id;
    
    if(currentToast.length > 0){
      this.toaster.dismiss();
    }
    //await this.toast.dismiss();
    const toast = await this.toaster.create({
      message: message,
      color: 'primary',
      duration: 30000,
      position: position,
      cssClass: ['custom-toast', clase],
      buttons: [
        {
          text: 'NO SALIR',
          role: 'cancel'
        },
        {
          text: 'SALIR SIN GUARDAR',
          role: 'reload',
          handler: () => {
            window.location.reload()
          }
        },
      ],
    });
    await toast.present();
  }


  async presentToastSiniestroGuardado(message: any, position: any, clase: string) {
    const currentToast = document.getElementsByTagName('ion-toast');
    console.log('Tengo estos toasters : ' + currentToast.length);
    //let idAtencion = data;
    
    if(currentToast.length > 0){
      this.toaster.dismiss();
    }
    //await this.toast.dismiss();
    const toast = await this.toaster.create({
      message: message,// + idAtencion,
      color: 'primary',
      duration: 30000,
      position: position,
      cssClass: ['custom-toast', clase],
      buttons: [
        {
          text: 'LISTO',
          role: 'cancel',
          handler: () => {
            
          }
        }
      ],
    });
    await toast.present();
  }

  async presentToastSave(message: any, position: any, clase: string, data: { NumeroPlaca: any; Id: any; }) {
    const currentToast = document.getElementsByTagName('ion-toast');
    console.log('Tengo estos toasters : ' + currentToast.length);
    let laPlaca = data.NumeroPlaca;
    let laAtencion = data.Id;
    
    if(currentToast.length > 0){
      this.toaster.dismiss();
    }
    //await this.toast.dismiss();
    const toast = await this.toaster.create({
      message: message,
      color: 'primary',
      duration: 30000,
      position: position,
      cssClass: ['custom-toast', clase],
      buttons: [
        {
          text: 'NO SALIR',
          role: 'cancel'
        },
        {
          text: 'SALIR SIN GUARDAR',
          role: 'reload',
          handler: () => {
            window.location.reload()
          }
        },
      ],
    });
    await toast.present();
  }
  

  async presentToastErrorConexion(message: any, position: any, clase: string) {
    const currentToast = document.getElementsByTagName('ion-toast');
    console.log('Tengo estos toasters : ' + currentToast.length);
    if(currentToast.length > 0){
      this.toaster.dismiss();
    }
    const toast = await this.toaster.create({
      message: message,
      color: 'dark',
      duration: 30000,
      position: position,
      cssClass: ['custom-toast', clase],
      buttons: [
        {
          text: 'Ok',
          role: 'cancel',
        },
      ],
    });
  
    await toast.present();
  }

  async presentToastSiniestroCerrado(message: any, position: any, clase: string) {
    const currentToast = document.getElementsByTagName('ion-toast');
    console.log('Tengo estos toasters : ' + currentToast.length);
    if(currentToast.length > 0){
      this.toaster.dismiss();
    }
    const toast = await this.toaster.create({
      message: message,
      color: 'danger',
      duration: 30000,
      position: position,
      cssClass: ['custom-toast', clase],
      buttons: [
        {
          text: 'Ok',
          role: 'cancel',
        },
      ],
    });
  
    await toast.present();
  }

  async presentToastEmailInvalid(message: any, position: any, clase: string) {
    const currentToast = document.getElementsByTagName('ion-toast');
    console.log('Tengo estos toasters : ' + currentToast.length);
    if(currentToast.length > 0){
      this.toaster.dismiss();
    }
    const toast = await this.toaster.create({
      message: message,
      color: 'danger',
      duration: 30000,
      position: position,
      cssClass: ['custom-toast', clase],
      buttons: [
        {
          text: 'Ok',
          role: 'cancel',
        },
      ],
    });
  
    await toast.present();
  }

  async presentToastDataMissing(message: any, position: any, clase: string) {
    const currentToast = document.getElementsByTagName('ion-toast');
    console.log('Tengo estos toasters : ' + currentToast.length);
    if(currentToast.length > 0){
      this.toaster.dismiss();
    }
    const toast = await this.toaster.create({
      message: message,
      color: 'danger',
      duration: 30000,
      position: position,
      cssClass: ['custom-toast', clase],
      buttons: [
        {
          text: 'SALIR SIN GUARDAR',
          role: 'cancel',
        },
        {
          text: 'AGREGAR DATOS',
          role: 'cancel',
        },
      ],
    });
  
    await toast.present();
  }

  async presentToastDataMissingExpediente(message: any, position: any, clase: string) {
    const currentToast = document.getElementsByTagName('ion-toast');
    console.log('Tengo estos toasters : ' + currentToast.length);
    if(currentToast.length > 0){
      this.toaster.dismiss();
    }
    const toast = await this.toaster.create({
      message: message,
      color: 'danger',
      duration: 30000,
      position: position,
      cssClass: ['custom-toast', clase],
      buttons: [
        {
          text: 'OK',
          role: 'cancel',
        },
      ],
    });
  
    await toast.present();
  }
}
