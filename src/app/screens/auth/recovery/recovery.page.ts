import { ModalCancelacionPage } from './../../../Modales/modal-cancelacion/modal-cancelacion.page';
import { Observable, throwError } from 'rxjs';
import { AlertController, ToastController, LoadingController, NavController, Platform, ModalController } from '@ionic/angular';
import { ApiService } from '../../../services/api.service';
import { NavigationExtras, Router } from '@angular/router';
import { Component,  Output, EventEmitter, Input, OnChanges } from '@angular/core';
import { catchError, finalize } from 'rxjs/operators';
import { ToastService } from 'src/app/services/toast.service';
import { ModalOtpPage } from 'src/app/Modales/modal-otp/modal-otp.page';
import { Keyboard } from '@capacitor/keyboard';
import * as $ from 'jquery';

@Component({
  selector: 'app-recovery',
  templateUrl: './recovery.page.html',
  styleUrls: ['./recovery.page.scss'],
})
export class RecoveryPage implements OnChanges {

  @Input() data: any;

  @Output() onSend = new EventEmitter();
  oTP: any =  {
    first: '',
    second: '',
    third: '',
    forth: ''
  };
  isOtp= false;  isEmailValid = true;  load = false; recuperarTelefono:any; recuperarEmail:any; isVisible:boolean=false;
  recuperarPassword:any; recuperarConfirmarPassword:any; canDismiss: boolean= false; isKeyboard:boolean=false;
  emptiesCount:any=[]; wrongCount: any = []; 
  private regex = /^[a-zA-Z0-9.!#$%&’*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/; ///^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
  isIOS:boolean=true; isIPAD:boolean=false;

  item = {
    email: "",
    celular: "",
    userid:""
  };
  codigo: any;
  
  

  constructor(private router: Router,    private api: ApiService,    private alert: AlertController,    private loading: LoadingController,
    private navCtrl:NavController, public platform: Platform, private toaster:ToastService, private myModal:ModalController) {
      this.isIPAD = this.platform.is('ipad');
    }


    ngOnInit() {
      this.platform.ready().then(() => {
       Keyboard.addListener('keyboardDidShow', info => {
         console.log('keyboard did show with height:', info.keyboardHeight)
         this.isKeyboard = true;
 
         setTimeout(() => {
          let contenedor = document.getElementsByClassName('texto-info');
          //alert(contenedor.length)
           $('#warningRText').fadeOut();
           
         }, 2000);
         
       });
       Keyboard.addListener('keyboardDidHide', () => {
         console.log('el teclado se escondio keyboardDidHide');
         this.isKeyboard = false;
          $('#warningRText').fadeIn();
       });  
     });
   }

  ngOnChanges(changes: { [propKey: string]: any }) {
    this.data = changes["data"].currentValue;
  }

  onSendFunc(): void {
    if (event) {
      event.stopPropagation();
    }
    if (this.validate()) {
      this.load= true;
      this.onSend.emit(this.item);

      this.goTo('verification');

      
      
    }
  }
  
  toggleVisual(){
    this.isVisible = !this.isVisible;
  }

  goBack() {
    this.navCtrl.back()
  }

  goTo(screen: any) {
    this.router.navigateByUrl(screen);
  }
  async otpController(event:any, next:any, prev:any, index:any){


    if(index == 4) {
     
      const otp = this.oTP.first + this.oTP.second +  this.oTP.third + this.oTP.forth;
      console.log(otp);
      if (otp.length === 4 && this.oTP.forth != '' ){
        const loading = await  this.loading.create({
        })
        loading.present();
        let data ={
          clave: otp.toString(),
          user: this.item.email
        }
        this.api.validarOtp(otp, this.item.email).pipe(
          finalize(()=>{
            loading.dismiss();
          })
        ).subscribe((res)=>{
          const nav:  NavigationExtras={
            state: this.item
          }
          this.router.navigate(['./new-password'],nav);
        }, async (err)=> {
          console.log(err)
          const load = await  this.alert.create({
            header:"HELP",
            message:err.error.Message,
            buttons:['OK']
          }) 
          load.present();

        })
        
      }
    }
    if(event.target.value.length < 1 && prev){
      prev.setFocus();
      return 0;
    }
    else if(next && event.target.value.length>0){
      next.setFocus();
      return 0;
    }
    else {
     return 0;
    } 
    /**/
 }
  validate(): boolean {
    this.isEmailValid = this.regex.test(this.item.email);
    return this.isEmailValid;
   //return true;
  }

  validateForm(){
    $('#loaderCard').fadeIn();
    $('#loaderViewSubmit').fadeIn();
    this.emptiesCount = [];
   if (this.recuperarTelefono == '' || this.recuperarTelefono == undefined) {
      this.emptiesCount.push(1);
      $('.register-data').eq(0).attr('style', 'border-color: red');
   }else{$('.register-data').eq(0).attr('style', 'border-color: lightgray');}
    if (this.recuperarEmail == '' || this.recuperarEmail == undefined) {
      this.emptiesCount.push(1);
      $('.register-data').eq(1).attr('style', 'border-color: red');
    }else{$('.register-data').eq(1).attr('style', 'border-color: lightgray');}

    /*
    if (this.recuperarPassword == '' || this.recuperarPassword == undefined) {
      this.emptiesCount.push(1);
      $('.register-data').eq(2).attr('style', 'border-color: red');
    }else{$('.register-data').eq(2).attr('style', 'border-color: lightgray');}
    if (this.recuperarConfirmarPassword == '' || this.recuperarConfirmarPassword == undefined) {
      this.emptiesCount.push(1);
      $('.register-data').eq(3).attr('style', 'border-color: red');
    }else{
      $('.register-data').eq(3).attr('style', 'border-color: lightgray');
    }
    */
  
    setTimeout(() => {
      if (this.emptiesCount.length==0) {
        this.wrongCount = [];
        this.validateEmail(this.recuperarEmail);
        this.validatePhone(this.recuperarTelefono.length);
        setTimeout(() => {
          if (this.wrongCount.length == 0) {
            this.handleOTP(this.recuperarEmail, this.recuperarTelefono);
          }else{
            setTimeout(() => {
              $('#loaderCard').fadeOut();
              $('#loaderViewSubmit').fadeOut();
            }, 900);
          }
        }, 3000);
      }else{
        setTimeout(() => {
          $('#loaderCard').fadeOut();
          $('#loaderViewSubmit').fadeOut();
        }, 900);
        
      }
    }, 1500);
  
  }

  handleOTP( email:any, telefono:any,){
    localStorage.setItem('email-recovery', email);
    localStorage.setItem('telefono-recovery', telefono);
    this.api.RecuperarPassword(email, telefono).pipe(
      finalize(async () => {
      })
    ).subscribe(
      async (res) =>{
        this.codigo = res;
        console.log('Mi c´ødigo de activación es '+ this.codigo);
        console.dir(this.codigo);
        this.goTo('verification');
      }
    )
  }

  async openModalOTP(identidad:any, titulo:any, mensaje:any, clase:any, userId:any, password:any, email:any, nombre:any) {
    console.log('openModalOTP');
    const modal = await this.myModal.create({
      component: ModalOtpPage,
      componentProps: {
        identidad:identidad, 
        titulo:titulo,
        mensaje:mensaje, 
        clase:clase,
        userId:userId,
        password:password,
        email:email,
        nombre: nombre
      },
      breakpoints: [0, 0.3, 0.5, 0.8, 0.9, 1],
      initialBreakpoint: 0.5,
      cssClass: 'modal-otp',
      canDismiss:this.canDismiss
    });
    
    setTimeout(() => {
      $('ion-modal').fadeIn('xslow');
      $('ion-modal').attr('style', '--height:100%; transition: height 0.25s ease-in;');
    }, 900);
    
    setTimeout(() => {}, 6000);

    modal.onDidDismiss().then(() => {
      console.log('Modal cerrado');
    });

    return await modal.present();

  }
  
  
  
  validateIdentity(identity:any){
    
      if (identity < 8 || identity > 8) {
        this.toaster.presentToastAlert('El número telefónico no es válido.', 'top', 'warning', 10000, true);
        this.wrongCount.push(1);
      }else if(identity == 8){
        
      }
      
  }
  
  validatePhone(phone:any){
    let size = phone.length;
    console.log('El número de caracteres del teléfono es '+size);
    if (size < 8 || size > 8 ) {
      this.toaster.presentToastAlert('Ingrese un número de teléfono válido.', 'top', 'danger', 9000, true);
      this.wrongCount.push(1);
    }
    else{}
  }
  
  validateEmail(email:any){
    var emailPat = /^[a-zA-Z0-9.!#$%&’*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;
    if (!email.match(emailPat)) {
      this.toaster.presentToastAlert('Correo electrónico inválido.', 'top', 'danger', 9000, true);
      this.wrongCount.push(1);
    }
    else {}
  }
  
  validatePasswordMatch(password:any, confirmPassword:any){
    if (password == confirmPassword) {
      
    }else{
      this.toaster.presentToastAlert('Las contraseñas no coinciden.', 'top', 'danger', 9000, true);
      this.wrongCount.push(1);
    }
  }

}
