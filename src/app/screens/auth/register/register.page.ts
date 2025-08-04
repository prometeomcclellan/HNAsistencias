import { ModalOtpPage } from './../../../Modales/modal-otp/modal-otp.page';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ModalController, NavController, Platform } from '@ionic/angular';
import * as $ from 'jquery';
import { BookAnimatePage } from '../../book-animate/book-animate.page';
import { RegisterAnimatePage } from '../../register-animate/register-animate.page';
import { Api } from 'src/app/environments/api';
import { ApiService } from 'src/app/services/api.service';
import { finalize } from 'rxjs';
import { Prefijos } from 'src/app/environments/prefijos';
import { imagePrefix } from 'src/app/environments/arrays';
import { ImagenesPredeterminadas } from 'src/app/environments/imagenes-predeterminadas';
import { ToastService } from 'src/app/services/toast.service';
import { unlinkOutline } from 'ionicons/icons';
import { Keyboard } from '@capacitor/keyboard';
import { ModalEmpresaConductorPage } from 'src/app/Modales/modal-empresa-conductor/modal-empresa-conductor.page';


@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
})
export class RegisterPage implements OnInit {
  public text: any | undefined;  public from: any | undefined;  public to: any | undefined;
  countryCode:string='+504';  whatsappNumber:string='98051583';  urlWP:string='';
  registrarUsuario:any; registrarNombreApellido:any; registrarNombre:any; registrarApellido:any; 
  registrarTelefono:number | undefined;  registrarEmail:any; registrarPassword:any; 
  registrarConfirmarPassword:any; emptiesCount:any=[]; wrongCount:any=[]; canDismiss: boolean = false; 
  registrarIdentidad:any;  isVisible:boolean=false;  isKeyboard: boolean = false;
  isIOS:boolean=true; isIPAD:boolean=false;  soyChofer: boolean = false; registrarUnidad: any;
  empresas: any = [];empresaSeleccionada: any;  confirmado: boolean = false;  empresaId: any;

  constructor(public platform: Platform, public router: Router, private navCtrl: NavController,
    private myModal:ModalController, private api:ApiService, private toaster:ToastService
  ) { 
    this.isIPAD = this.platform.is('ipad');
  }

  ngOnInit() {
     this.platform.ready().then(() => {
      Keyboard.addListener('keyboardDidShow', info => {
        console.log('keyboard did show with height:', info.keyboardHeight)
        this.isKeyboard = true;

        setTimeout(() => {
          $('#warningText').fadeOut();
          
        }, 600);
        
      });
      Keyboard.addListener('keyboardDidHide', () => {
        console.log('el teclado se escondio keyboardDidHide');
        this.isKeyboard = false;
       $('#warningText').fadeIn();
      });  
    });
  }

  toggleVisual(){
    this.isVisible = !this.isVisible;
  }

  handleOTP(identidad:any, password:any, email:any){
    localStorage.setItem('email-recovery', email);
    
    
    this.api.Enrolamiento(identidad).pipe(
      finalize(async () => {
      })
    ).subscribe(
      async (res) =>{
        console.log('Enrolamiento completo ');
        console.dir(res);
        
        $('#loaderCard').fadeOut();
        $('#loaderViewSubmit').fadeOut();
        let userId = res[0].UserId;


        const driverJson = {
          IdUsuario: userId,
          EsChofer: 1,
          IdEmpresaChofer: this.empresaId,
          TokenEmpresa: '',
          NumeroDeUnidad: this.registrarUnidad
        }
        this.api.DatosDeChofer(driverJson).pipe(
          finalize(async () => {
          })
        ).subscribe(
          async (res) =>{
            console.log('Datos de chofer guardados');
            console.dir(res);
          },
          async (error) => {
            console.error('Error al guardar datos de chofer');
          }
        );


        let uNombre = res[0].DatosClienteApp[0].Nombre;
        this.openModalOTP(identidad, 'Ya casi!', 'Registra tu número telefónico para verificarlo. Enviaremos un código de verificación vía mensaje de texto', 'success', userId, password, email, uNombre);
      },
      async (error) => {
        this.openModalOTP(identidad, 'Ya casi!', 'Registra tu número telefónico para verificarlo. Enviaremos un código de verificación vía mensaje de texto', 'success', null, password, email, null);
      }
    )

    
  }

 /* 
 this.call.callNumber("+50422755456",true)
    .then(res => 
      console.log('')
      )
    .catch(err => 
      console.log('')
      );
 
 */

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

  async openModalEmmpresaConductor(empresas:any) {
    console.log('openModalEmmpresaConductor');
    const modal = await this.myModal.create({
      component: ModalEmpresaConductorPage,
      componentProps: {
        empresas:empresas
      },
      breakpoints: [0, 0.3, 0.5, 0.75, 0.8, 0.9, 1],
      initialBreakpoint: 0.75,
      cssClass: 'modal-empresa-conductor',
      canDismiss:this.canDismiss
    });
    
    setTimeout(() => {
      $('ion-modal').fadeIn('xslow');
      $('ion-modal').attr('style', '--height:100%; transition: height 0.25s ease-in;');
    }, 900);
    
    setTimeout(() => {}, 6000);

    modal.onDidDismiss().then(() => {
      console.log('Modal cerrado');
      let isConfirm = localStorage.getItem('isConfirm');
      this.confirmado = isConfirm === 'true' ? true : false;
      this.empresaSeleccionada = localStorage.getItem('empresaSeleccionada');
      this.empresaId = localStorage.getItem('empresaId');
      this.registrarUnidad = localStorage.getItem('registrarUnidad');
      console.log('isConfirm: ', isConfirm);

      if (isConfirm === 'true') {}
      else {
        $('#soyConductorCheckbox').prop('checked', false);
        this.soyChofer = false;
      }      
    });

    return await modal.present();

  }

  goTo(screen: any) {
    this.router.navigateByUrl(screen);
  }

  marcarSoyChofer(event:any){
    console.dir(event.detail.checked)
    this.soyChofer = event.detail.checked;

    if (this.soyChofer == true) {
      this.api.ListadoEmpresaFicohsa().pipe(
      finalize(async () => {
      })
      ).subscribe((res: any) => {
        
      });

      setTimeout(() => {
        this.empresas = JSON.parse(localStorage.getItem('empresasFicohsa') || '[]');
        console.log('Empresas Ficohsa');
        console.dir(this.empresas);
        this.openModalEmmpresaConductor(this.empresas);
      }, 600);
    }
  }

  goBack() {
    this.navCtrl.back()
  }

  sendSMS()
{
  console.log('Enviando mensaje ');
  this.urlWP='https://wa.me/'+this.countryCode+this.whatsappNumber+'?text=1234'; 
  $("#messageButton").click();
}




validateForm(){
  $('#loaderCard').fadeIn();
  $('#loaderViewSubmit').fadeIn();
  this.emptiesCount = [];
 if (this.registrarIdentidad == '' || this.registrarIdentidad == undefined) {
    this.emptiesCount.push(1);
    $('.register-data').eq(0).attr('style', 'border-color: red');
 }else{$('.register-data').eq(0).attr('style', 'border-color: lightgray');}
  if (this.registrarEmail == '' || this.registrarEmail == undefined) {
    this.emptiesCount.push(1);
    $('.register-data').eq(1).attr('style', 'border-color: red');
  }else{$('.register-data').eq(1).attr('style', 'border-color: lightgray');}
  if (this.registrarPassword == '' || this.registrarPassword == undefined) {
    this.emptiesCount.push(1);
    $('.register-data').eq(2).attr('style', 'border-color: red');
  }else{$('.register-data').eq(2).attr('style', 'border-color: lightgray');}
  if (this.registrarConfirmarPassword == '' || this.registrarConfirmarPassword == undefined) {
    this.emptiesCount.push(1);
    $('.register-data').eq(3).attr('style', 'border-color: red');
  }else{
    $('.register-data').eq(3).attr('style', 'border-color: lightgray');
  }

  setTimeout(() => {
    if (this.emptiesCount.length==0) {
      this.wrongCount = [];
      this.validateEmail(this.registrarEmail);
      this.validatePasswordMatch(this.registrarPassword, this.registrarConfirmarPassword);
      this.validateIdentity(this.registrarIdentidad.length);
      setTimeout(() => {
        if (this.wrongCount.length == 0) {
          this.handleOTP(this.registrarIdentidad, this.registrarPassword, this.registrarEmail);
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



validateIdentity(identity:any){
  
    if (identity < 13 || identity > 13) {
      this.toaster.presentToastAlert('Número de identidad no es válido.', 'top', 'warning', 10000, true);
      this.wrongCount.push(1);
    }else if(identity == 13){
      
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

register(){
  this.openModalAnimate();
  const jsonUsuario = {
    userName: this.registrarNombre,
    userPhoneNumber: this.countryCode+this.registrarTelefono,
    userEmail: this.registrarEmail,
    userPassword: this.registrarPassword,
    userTikTok: null,
    userPicture: ImagenesPredeterminadas[0].imagenPerfil,
    userUsuario: this.registrarUsuario,
    userLastName: this.registrarApellido
  }

  console.log('Mis datos de envio ');
  console.dir(jsonUsuario)

  setTimeout(() => {
    this.api.RegistrarUsuario(jsonUsuario).pipe(
      finalize(async () => {
      })
    ).subscribe((res: any) => {
      this.toaster.presentToastAlertRegister('Usuario registrado con éxito! Ya puedes iniciar sesión.', 'middle', 'primary', 10000, false);
      this.closeAnimation();
      //window.location.replace('login');
    });
  }, 5000);
}

async openModalAnimate() {
  
    console.log('openModalAnimate');
    const modal = await this.myModal.create({
      component: RegisterAnimatePage,
      componentProps: { },
      breakpoints: [0, 0.3, 0.5, 0.8, 0.9, 1],
      initialBreakpoint: 1,
      cssClass: 'modal-registro'
    });
    
    setTimeout(() => {
      $('ion-modal').fadeIn('xslow');
      $('ion-modal').attr('style', '--height:100%; transition: height 0.25s ease-in;');
    }, 900);

      return await modal.present();
  }

  closeAnimation(){
    this.myModal.dismiss();
  }

}
