import { ToastService } from './../../../services/toast.service';
import { ApiService } from 'src/app/services/api.service';
import { ModalController } from '@ionic/angular';
import { Component, OnInit } from '@angular/core';
import { ModalExitAlertPage } from 'src/app/Modales/modal-exit-alert/modal-exit-alert.page';
import { NgOtpInputConfig } from 'ng-otp-input';
import { finalize } from 'rxjs';
import { Router } from '@angular/router';
import { otpValidateResponse } from 'src/app/interfaces/variables';

@Component({
  selector: 'app-verification-pin-pass',
  templateUrl: './verification-pin-pass.page.html',
  styleUrls: ['./verification-pin-pass.page.scss'],
})
export class VerificationPinPassPage implements OnInit {
  public text: string | undefined;  public from: string | undefined;  public to: string | undefined;
  currentCliente: any = [];  showLoadingDialog = false;
  otpValue = '0';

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
    inputClass: 'each_input_pinpass',
    containerStyles: {
      'justify-content': 'space-between',
      'display': 'flex',
      'margin': '0 20px',
      'margin-top': '60px',
      'margin-bottom': '40px'
    }
  }

  constructor(private modalController:ModalController, private api:ApiService, private router:Router, private toaster:ToastService) { }

  ngOnInit() {
  }

  goBack() {
    this.openModalAnimate();
  }

  onContinue() {
    this.showLoadingDialog = true
    setTimeout(() => {
      this.showLoadingDialog = false;
      this.modalController.dismiss();
      this.validate();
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
    
    setTimeout(() => {}, 6000);
    return await modal.present();
  }

}
