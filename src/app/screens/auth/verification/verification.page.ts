import { ApiService } from 'src/app/services/api.service';
import { ModalExitAlertPage } from './../../../Modales/modal-exit-alert/modal-exit-alert.page';
import { ToastService } from 'src/app/services/toast.service';
import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpParams, HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import { ModalController, NavController, Platform, ToastController } from '@ionic/angular';
import { NgOtpInputConfig } from 'ng-otp-input';
import * as $ from 'jquery';
import { finalize } from 'rxjs';
import { otpValidateResponse } from 'src/app/interfaces/variables';
import { ModalPolizasPage } from 'src/app/Modales/modal-polizas/modal-polizas.page';

@Component({
  selector: 'app-verification',
  templateUrl: './verification.page.html',
  styleUrls: ['./verification.page.scss'],
})
export class VerificationPage implements OnInit {
  public text: string | undefined;
  public from: string | undefined;
  public to: string | undefined;
  currentCliente: any = [];
  showLoadingDialog = false;
  otpValue = '0'; marginTop:any;
  config: NgOtpInputConfig = {
    length: 4, allowNumbersOnly: true,
    inputStyles: {
      'height': '58px',
      'width': '58px',
      'border-radius': '5px',
      'color': 'var(--blackColor)',
      'background': 'rgba(255, 255, 255, 0.6)',
      'border': '1px solid lightgray',
      'border-color': 'lightgray',
      'font-size': '22px',
      'font-weight': '700'
    },
    inputClass: 'each_input',
    containerStyles: {
      'justify-content': 'space-between',
      'display': 'flex',
      'margin': '0 20px',
      'margin-top': '60px',
      'margin-bottom': '40px'
    }
  }

  esRegistro:boolean=true;  correo: any | undefined;  clave: any | undefined;
  isIOS:boolean=true; isIPAD:boolean=false;  codigo: any;   conteoDeTiempo: any;
  hours: number = 0;  minutes: number = 0;  seconds: number = 0;  timerInterval: number | undefined;
  limite:number=30;  countInterval: any;

  constructor(public platform: Platform, public router: Router,
    private navCtrl: NavController,
    private modalController: ModalController,
    private toaster:ToastService,
    private api:ApiService,
    private myModal: ModalController
  ) { 
    this.esRegistro = localStorage.getItem('esRegistro') == 'true';
    this.currentCliente = this.api.currentCliente;
    this.isIPAD = this.platform.is('ipad');
  }

  ionViewDidEnter(){
    if (this.isIPAD==true) {
      $('.otp-inputs').eq(0).attr('style', 'width: 70%; position: absolute; margin-left: 15%;');
    }
   
    this.countInterval = setInterval(()=>{
      this.updateDisplay();
    }, 1000);
  }
  ngOnInit() {
    setTimeout(() => {
      //alert('Esto es un registro? '+this.esRegistro)
    }, 300);
  }

  goTo(screen: any) {
    this.router.navigateByUrl(screen);
  }

  goBack() {
    this.openModalAnimate();
    //this.toaster.presentToaster('Estás a punto de salir de la verificación de tu cuenta. Salir?', 'top', 'primary', 10000, true);
    //this.navCtrl.back()
  }

  resendOTP(){
    this.limite = 30;
    let email:any = localStorage.getItem('email-recovery');
    let telefono:any = localStorage.getItem('telefono-recovery');
    this.api.RecuperarPassword(email, telefono).pipe(
      finalize(async () => {
      })
    ).subscribe(
      async (res) =>{
        this.codigo = res;
        console.log('Mi código de activación es '+ this.codigo);
        console.dir(this.codigo);
        this.goTo('verification');
      }
    )
  }

  updateDisplay(): void {
    console.log('Conteo : '+this.limite)
    this.limite--;
    /*
    this.conteoDeTiempo = 
      `${this.hours.toString().padStart(2, '0')}:${this.minutes.toString().padStart(2, '0')}:${this.seconds.toString().padStart(2, '0')}`;
      
    console.log('Tiempo transcurrido : '+this.conteoDeTiempo+', cuenta :'+this.limite);
    */
  }

  onContinue() {
    this.showLoadingDialog = true
    setTimeout(() => {
      this.showLoadingDialog = false;
      this.modalController.dismiss();
      this.validate();
    }, 2000);
  }

  onContinuePinPass(){
    this.showLoadingDialog = true
    setTimeout(() => {
      this.showLoadingDialog = false;
      this.modalController.dismiss();
      this.validatePinPass();
    }, 2000);
  }
  

  onChange(event: any) {
    this.otpValue = event;
    if (event.length === 4) {
      //alert('Mi otp es '+this.otpValue)
      this.showLoadingDialog = true
      setTimeout(() => {
        this.showLoadingDialog = false;
        this.modalController.dismiss();
        this.validate();
      }, 2000);
    }
  }

  onChangePinPass(event: any) {
    this.otpValue = event;
    if (event.length === 4) {
      //alert('Mi otp es '+this.otpValue)
      this.showLoadingDialog = true
      setTimeout(() => {
        this.showLoadingDialog = false;
        this.modalController.dismiss();
        this.validatePinPass();
      }, 2000);
    }
  }

  validatePinPass() {
    this.clave = this.otpValue;
    this.correo = localStorage.getItem('email-recovery');
    //alert('Mi clave : '+this.clave+', Mi usuario '+this.correo)
    // llamada al api
    this.api.ValidarClave(this.correo, this.clave).pipe(
      finalize(async () => {
      })
    ).subscribe(
      async (res) =>{
        console.log('He validado tu clave y '+res);
        console.dir(res);
        this.router.navigateByUrl('passwords');
      }
    )
  }

  validate(){
    const otpData = {
      UsuarioId: this.currentCliente.UserId,
      OTPToken: this.otpValue
    }

    this.api.ValidarOTP(otpData).pipe(
      finalize(async () => {
      })
    ).subscribe(
      async (res) =>{
        console.log('Validación de otp ');
        console.log(res);
        localStorage.setItem('isSesion', 'true');
        this.router.navigateByUrl('/home');
      },
      async (error) =>{
        this.toaster.presentToastAlertResend(otpValidateResponse.responseError+'. Asegurate de ingresar el correcto e intenta de nuevo o solicita uno nuevo en la opción de reenviar.', 'top', 'danger', 600000, true);
      }
    )
  }


  async openModalAnimate() {
    console.log('openModalAnimate');
    const modal = await this.modalController.create({
      component: ModalExitAlertPage,
      componentProps: { },
      breakpoints: [0, 0.3, 0.5, 0.8, 0.9, 1],
      initialBreakpoint: 0.3,
      cssClass: 'modal-salir'
    });
    
    setTimeout(() => {
      $('ion-modal').fadeIn('xslow');
      $('ion-modal').attr('style', '--height:100%; transition: height 0.25s ease-in;');
    }, 900);
    
    setTimeout(() => {
      
      
      
    }, 6000);
    return await modal.present();

    
    
  }

  async openModalPoliza() {
    console.log('openModalAlertAccept');
    const modal = await this.myModal.create({
      component: ModalPolizasPage,
      componentProps: {},
      breakpoints: [0, 0.3, 0.5, 0.8, 0.9, 1],
      initialBreakpoint: 0.5,
      cssClass: 'modal-aceptar'
    });
    
    setTimeout(() => {
      $('ion-modal').fadeIn('xslow');
      $('ion-modal').attr('style', '--height:100%; transition: height 0.25s ease-in;');
    }, 900);
    
    setTimeout(() => {}, 6000);

    modal.onDidDismiss().then(() => {
      console.log('Modal cerrado');
      console.log('Mi modal envía : '+localStorage.getItem('currentIndicator'));
      let indicadorIndex = localStorage.getItem('currentIndicator');
      if (indicadorIndex == '0') {}
    });

    return await modal.present();

    
    
  }

}
