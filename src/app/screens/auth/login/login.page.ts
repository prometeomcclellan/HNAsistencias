import { GauthPage } from './../../gauth/gauth.page';
import { BookAnimatePage } from './../../book-animate/book-animate.page';
import { Component, NgZone, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { IonRouterOutlet, Platform, ModalController, AlertController, IonInput } from '@ionic/angular';
import { Client } from 'src/app/environments/clients';
import * as intlTelInput from 'intl-tel-input';
import { Keyboard } from '@capacitor/keyboard';
import * as $ from 'jquery';
import { ToastService } from 'src/app/services/toast.service';
import { ApiService } from 'src/app/services/api.service';
//import { appVersion } from 'src/app/interfaces/variables';
import { finalize } from 'rxjs';
import { ScreenlockService } from 'src/app/services/screenlock.service';
import { Marca } from 'src/app/interfaces/marca';
import { LoginCards } from 'src/app/environments/login-cards';
import { ServicesList } from 'src/app/environments/services-list';
import { appVersion } from 'src/app/interfaces/variables';
import { anySignature } from 'src/app/environments/signatures';
import { emptySignatureWhite } from 'src/app/environments/signatures';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage implements OnInit {
  @ViewChild('passwordInput', { static: false }) inputEl: IonInput | undefined;
  item={
    user:'',
    password:''
  }
  slideOptions = {
    slidesPerView: 1.5,
    centeredSlides: true,
    loop:true,
    spaceBetween: 10,
    autoplay: true
  }

  LoginCards = LoginCards
  servicesList = ServicesList
  
  baseUrl:any='';
  screenWidh = window.innerWidth;  separateDialCode = false;  myForm: FormGroup;  phoneNumber: any;
  isRegistered:boolean=false; isAuthenticated:boolean=false; isEmail:boolean = false; isVisible:boolean=false;
  elTipo: any; elCel:any; elEmail:any; laPassword:any;  confirmed: boolean = false;
  isSesion?: string | null; user:any;  isKeyboard: boolean = false;  Usuarios: any = [];
  tipo: number = 1;  esMobile: boolean = true;  esAndroid: boolean = true;  plataforma: string | undefined;


  dominios:any=[];  screenlock:ScreenlockService | undefined;  credenciales: FormGroup;  marcasArray:Marca | undefined;  env:any;  isUsernameValid=true;  isPasswordValid = true;  isLoading: boolean=false;
  isLoginLogo:boolean=false;  isLogout:boolean=false;  loginInterval:any;  previousUrl:any;  currentUrl:any;  valorMarca:any=[];  onLogin=false;  isSwipe:boolean=false; 
  isLongPress:boolean=false; private zone:NgZone | undefined;  filtroAtenciones: any = [];  idAtencionInicial: any; 
  usuarioActual: any = [];  currentCliente: any = []; versionApp:any = appVersion; isIOS:boolean=true; isIPAD:boolean=false;
  margenIzquierdo: any;


  constructor(public platform: Platform, private routerOutlet: IonRouterOutlet, private router: Router, private fb: FormBuilder,
    private modalController:ModalController, private authService:GauthPage, private toaster:ToastService, 
  private api:ApiService, private alert: AlertController) {

    this.isIPAD = this.platform.is('ipad');

    this.myForm = this.fb.group({
      phone: [undefined, [Validators.required]],
    });

    this.credenciales = new FormGroup({
      user: new FormControl([''],[ Validators.required, Validators.email]),
      password: new FormControl([], Validators.required)
    });
  }

  ngOnInit() {
    
    console.log('Aqui consigo la sesion')
      this.isSesion = localStorage.getItem('isSesion');

      console.log('Mi sesion es '+this.isSesion);

      if (this.isSesion == 'true') {
        console.log('Adentro '+this.isSesion);
        let screen = 'home';
        this.goTo('/home');
      }else{
        console.log('Doña Nica es maje');
      }

    //if (Network) { this.connectivity.checkConnection(); }
    /*
    this.api.login().pipe(
      finalize(async () => {
      })
    ).subscribe(
      async (res) => {
        console.log('El usuario ');
        console.dir(res);
        console.log('Mi token '+this.api.currentAccessToken);
        console.dir(this.api.currentUser)

        setTimeout(() => {
          this.api.Usuarios().pipe(
            finalize(async () => {
            })
          ).subscribe(
            async (res) => {
              console.log('Mis usuarios son ');
              console.dir(res)
              this.Usuarios = res;
            }
          )
        }, 600);
      }
    )
    */

    setTimeout(() => {
          
      console.log('Aqui consigo la sesion')
      this.isSesion = localStorage.getItem('isSesion');
      console.log('Mi sesion es '+this.isSesion)
      
      
    }, 3000);

    

    let chipContainer = document.getElementsByTagName('ion-chip');
    //alert(chipContainer.length)
    this.platform.ready().then(() => {
      Keyboard.addListener('keyboardDidShow', info => {
        console.log('keyboard did show with height:', info.keyboardHeight)
        this.isKeyboard = true;

        setTimeout(() => {
          /*
          $('#arlequin').attr('style', 'position: absolute;'
                    +'right: 5px;'
                    +'top: 78px;'
                    +'font-size: 1.3rem;'
                    +'z-index: 5000;'
                    +'background: transparent;'
                    +'padding: 12px;'
                    +'width: 20px;'
                    +'height: 24px;'
                    +'border-top-left-radius: 0;'
                    +'border-bottom-left-radius: 0;'
                    +'border-top-right-radius: 20px;'
                    +'border-bottom-right-radius: 20px;'
                    +'display: flex;'
                    +'justify-content: center;'
                    +'align-items: center;');
                    */
          //$('#daEye').attr('style', 'display:none');
          this.hideRegister();
        }, 50);
        //$('#registerUser').fadeOut();
        //$('#isoFooter').attr('style', 'position:fixed; top: 0; left: 0; height: 90px; box-shadow: none;');
        //$('#recoverPass').attr('style', 'float: right; right: 2%; z-index: 90000; bottom: 10%; position: fixed;');
        //$('#registerUser').attr('style', 'float: right; left: 2%; z-index: 90000; bottom: 10%; position: fixed; width: 100%; padding-left: 10%;');
        //$('#recoverPass').attr('style', 'float: right; right: 2%; z-index: 90000; bottom: 10%; position: fixed; width: 100%; padding-left: 5%;');
        
      });
      Keyboard.addListener('keyboardDidHide', () => {
        console.log('el teclado se escondio keyboardDidHide');
        this.isKeyboard = false;
        $('.google-chip').eq(0).fadeIn();
        $('.register-chip').eq(0).fadeIn();
        $('#loginLogo_bottom').fadeIn();
        $('#isoFooterWaves').fadeIn();
        $('#registerUser').fadeIn();
        $('#loginSaludo').fadeIn();
        //$('#isoFooter').attr('style', 'position:fixed; top: 4%; left: 0; height: 90px; box-shadow: none;');
        //$('#registerUser').attr('style', 'float: right; left: 2%; z-index: 90000; bottom: 24%; position: fixed; width: 100%; padding-left: 10%;');
        //$('#recoverPass').attr('style', 'float: right; right: 2%; z-index: 90000; bottom: 24%; position: fixed; width: 100%; padding-left: 5%;');
      });

        
    });

    const inputElement = document.getElementById('phone');
    if (inputElement) {
      intlTelInput(inputElement, {
        initialCountry: 'HN',
        separateDialCode: true,

        customPlaceholder: function (selectedCountryPlaceholder, selectedCountryData) {
          return "Número de teléfono";
        },
        preferredCountries: ['hn', 'us'],
        utilsScript: "https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/11.0.0/js/utils.js"
      });
    }

    setTimeout(() => {
      $('.iti__selected-dial-code').eq(0).attr('style', 'color:black');
    }, 1000);

    //inputElement?.addEventListener('focusout', this.verifyUser)
    //let screen = 'bottom-tab-bar/search';
    
    //this.router.navigateByUrl(screen);
  }

  increasePower(i:any){
    
    setTimeout(() => {
      if (this.isLongPress && this.zone) {
        this.zone.run(() => {
          LoginCards[i].power++;
          this.increasePower(i);
        })
      }
    }, 200);
  }

  byPass(){
    this.isLoading = true;
    this.api.Enrolamiento('0101196700267').pipe(
      finalize(async () => {
        this.isLoading = false;
      })
    ).subscribe(
      async (res) => {
        this.currentCliente = res[0];
      localStorage.setItem('currentCliente', JSON.stringify(this.currentCliente));
      }
    )

    setTimeout(() => {
      localStorage.setItem('isSesion', 'true');
      this.isLoading = false;
      this.goTo('/home');
    }, 300);
  }
  
  goTo(screen: any) {
    this.router.navigateByUrl(screen);
  }

  marcarEsRegistro(esRegistro:any){
    if (esRegistro == 1) {
      localStorage.setItem('esRegistro', 'true');
    }else{
      localStorage.setItem('esRegistro', 'false');
    }
  }

  hideRegister(){
    //this.inputEl?.setFocus();
    $('.google-chip').eq(0).fadeOut();
    $('.register-chip').eq(0).fadeOut();
    $('#loginLogo_bottom').fadeOut();
    $('#isoFooterWaves').fadeOut();
    $('#registerUser').fadeOut();
    $('#loginSaludo').fadeOut();
  }

  showRegister(){
    $('.google-chip').eq(0).fadeIn();
    $('.register-chip').eq(0).fadeIn();
    $('#loginLogo_bottom').fadeIn();
    $('#isoFooterWaves').fadeIn();
    $('#registerUser').fadeIn();
    $('#loginSaludo').fadeIn();
  }

  readInput(event:any){
    console.log("El correo es "+this.item.user+', o bien'+event.detail.value)
  }

  async login(){
    this.isLoading =true;
    console.log(this.credenciales.value)
    let data = this.credenciales.value;
    let usuario = data.user;
    let conteo = usuario.length;

    
    let sendData = {
      Parametro: data.user,
      Password: data.password
    }


    console.log(sendData);
    setTimeout(() => {
      //this.isLoading = false;
    }, 3000);

    if (conteo>0) {
      
      this.api.login(sendData).pipe(
        finalize(async () => {
        })
      ).subscribe(
        async (res) =>{
          localStorage.setItem('isSesion', 'true');
          this.isLoading = false;
          console.log("la respuesta del login");
          console.dir(res)

          setTimeout(() => {
            console.log('La identidad del cliente es ');
            console.dir(res[0]);
            
            let usuario:any = localStorage.getItem('currentUser');
            this.usuarioActual = JSON.parse(usuario);
            console.dir(this.usuarioActual);
            let validMensaje = this.usuarioActual.DatosClienteApp[0].MensajeVerificado;
            let codigoMensaje = validMensaje.split(': ')[1];
            let codigoNumber = parseInt(codigoMensaje);
            if (codigoNumber && !isNaN(codigoNumber)) {
              let identificacion = this.usuarioActual.DatosClienteApp[0].Identificacion;
              
              this.api.Enrolamiento(identificacion).pipe(
                finalize(async () => {
                  this.isLoading = false;
                })
              ).subscribe(
                async (res) => {
                  this.currentCliente = res[0];
                localStorage.setItem('currentCliente', JSON.stringify(this.currentCliente));
                }
              )

              console.log('Paso 1');
              this.goTo('/home');  

              /**/

            }else{
              this.toaster.presentToastAlert('Ups! Algo salió mal. Vuelve a intentarlo', 'top', 'danger', 6000, true);
            }
           /* */
          }, 600);
        },
        async (error) => {
          this.isLoading = false;
          console.log(error);
          const alert = await this.alert.create({
            header:'Fallo inicio de sesión',
            message:error.error.Message,
            buttons:['Ok']
            
          });
          await alert.present();
        }
      )
      /**/
    }else{
      this.isLoading = false;
      this.toaster.presentToastAlert('Usuario no registrado', 'top', 'danger', 10000, true);
    }
  }

  toggleVisual(event: any){
    //alert(this.isVisible)

    event.preventDefault();  // Evita pérdida de focus
    event.stopPropagation(); // Evita burbujeo
    this.isVisible = !this.isVisible;

    // Forzar focus si se pierde
    setTimeout(() => {
      this.inputEl?.setFocus();
      
    }, 50); // Pequeño delay para asegurar DOM actualizado
  }

  walkEmail(event:any){
    let daEmail = event.target.value;
    for (let index = 0; index < this.dominios.length; index++) {
      const element = this.dominios[index];
      console.log(daEmail+', '+element+', '+daEmail.includes(element.toString()));
      if (daEmail.includes(element.toString())) {
        this.toaster.dismissToast();
        break;
      }
    }
  }

  validateEmail(): boolean {
    this.isUsernameValid = true;
    const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    // 
    if (!emailRegex.test(this.item.user)) {
      this.isUsernameValid = false;
      //this.toaster.presentToastNoButtonsRed('El correo no es válido', 'top', 'primary');
    }else{
      this.toaster.dismissToast();
    }
    return this.isUsernameValid;
  }

  validatePassword(): boolean {
    this.isPasswordValid = true;
    console.log(this.item.password+', '+this.item.password.length)
    if (!this.item.password || this.item.password.length === 0) {
      this.isPasswordValid = false;
      this.toaster.presentToastNoButtonsRed('La contraseña no es válida. Escribe tu contraseña para iniciar sesión.', 'bottom', 'login');
    }else{
      this.toaster.dismissToast();
    }

    console.log(this.item.password)
    return this.isPasswordValid;
  }

  openAnimation(){
    window.open('../../../app/3DBookShowcase/index.html');
  }

  async signIn(){
    this.user = await this.authService.googleSignIn();
    console.log('El usuario de google '+ this.user);
    console.dir(this.user)
    if (this.user) {
      
      this.goTo('/home');
    }
  }

  loginUsuario(){
    
  }

  setInputType(event:any){
    event.stopPropagation();
    console.dir(event.target.checked)
    this.isEmail = event.target.checked;
  }

  validateUser(){
    console.log('validateUser');
    let userArray:any=[];
    if (this.isEmail == true) {
      this.tipo = 2;
      userArray = {
        usuario: this.elEmail,
        password: this.laPassword
      }
      console.dir(userArray); 
    }else{
      this.tipo = 1;
      let phoneNumber = '+504'+this.elCel;
      userArray = {
        usuario: phoneNumber,
        password: this.laPassword
      }
      //console.dir(userArray);
    }
    
    setTimeout(() => {
      this.api.Usuario(this.tipo, userArray.usuario, userArray.password).pipe(
        finalize(async () => {
        })
      ).subscribe(
        async (res) => {
          this.confirmed = true;
          console.log('Supuestamente autenticado');
          console.dir(res);
          //localStorage.setItem('userId', res[0].userId);
          //localStorage.setItem('currentUser', JSON.stringify(res[0]));
          this.openModalAnimate();
        },
        async (error) => {
          this.confirmed = false;
          this.toaster.presentToastAlert('Algo salió mal. Confirma tus datos, checkea tu conexión e intenta nuevamente', 'top', 'primary', 9000, false);
        }
      )

      //this.confirmUser(userArray.usuario, userArray.password);
      setTimeout(() => {
        //this.openModalAnimate();
      }, 500);
    }, 600);
  }

  confirmUser(usuario:any, password:any){

    let daUser = '+504'+usuario;
    console.log('confirmUser');
    console.log(usuario+', '+daUser);
    
    console.log('Esta es la data de usuario que traigo '+usuario+', '+password+', isEmail '+this.isEmail);
    console.log('Y estos son todos los usuarios en DB ');
    console.dir(this.Usuarios);

    for (let index = 0; index < this.Usuarios.length; index++) {
      const element = this.Usuarios[index];
      let dbUser:any;
      let dbPass = element.userPassword;

      if (this.isEmail == true) {
        dbUser = element.userEmail;
      }else{
        dbUser = element.userPhoneNumber;
      }

      setTimeout(() => {
        console.log(dbUser)
        console.log('Esta es la verificación de usuario '+usuario+', '+dbUser+', confirmado? '+(usuario == dbUser));


        if (this.confirmed == false) {
          if (usuario == dbUser) {
            console.log('Verificado');
            this.confirmed = true;
            //localStorage.setItem('userId', element.userId);
            //localStorage.setItem('currentUser', JSON.stringify(element));
            this.verifyPassword(password, dbPass);
            return;
          }else{
            this.toaster.presentToastAlert('Usuario no registrado. 1', 'top', 'primary', 9000, true);
            this.confirmed = false;
            if (index == (Client.length-1)) {
              this.confirmed = false;
              console.log('NO Verificado');
              this.toaster.presentToastAlert('Usuario no registrado. 2', 'top', 'primary', 9000, true);
            }
          }  
        }else{
          //this.confirmed = true;
          //this.toaster.presentToastAlert('Usuario no registrado. 3', 'top', 'primary', 9000, true);
        }
        
      }, 600);
    }
  }

  verifyPassword(pass:any, dbPassword:any){
    if (pass == dbPassword) {
      this.openModalAnimate();
    }else{
      this.toaster.presentToastAlert('Contraseña incorrecta.', 'top', 'primary', 9000, true);
      this.confirmed = false;
    }
  }

  recoveryPassword(){
    this.router.navigateByUrl('recovery');
  }

  verifyUser(event: any){
    console.log('El tipo de input es '+this.elTipo)
    this.baseUrl = window.location.protocol+'//'+window.location.host;
    console.log(event.target.value)
    let numero = event.target.value;
    if(numero === '98051583'){
      console.log('Voy')
        localStorage.setItem('isAuthenticated', JSON.stringify(true));
        this.isAuthenticated = true;
    }else{
      console.log('Voy')
        this.isAuthenticated = false;
        localStorage.setItem('isAuthenticated', JSON.stringify(false));
    }
  }

  test(){}

  goRegister(){

  }

  verifyUserx(){
    let registered : any;
    if (localStorage.getItem('isRegistered')) {
      registered = localStorage.getItem('isRegistered');
       this.isRegistered = (/true/).test(registered);
       //alert(this.isRegisteder+' isRegisteder en search')
    }
    
    
    let authenticated : any;
    if (localStorage.getItem('isAuthenticated')) {
      authenticated = localStorage.getItem('isAuthenticated');
       this.isAuthenticated = (/true/).test(authenticated);
       if (this.isAuthenticated === true) {
        this.goTo('/auth/register');
       }else{
        localStorage.setItem('isAuthenticated', JSON.stringify(true));
        
        this.goTo('/home');
       }
       //alert(this.isAuthenticated+' isAuthenticated en search')
    }
  }

  ionViewDidEnter() {
    this.routerOutlet.swipeGesture = false;
    //alert(this.isIPAD)
    this.margenIzquierdo = '90px';
  }

  ionViewWillLeave() {
    this.routerOutlet.swipeGesture = true;
  }


  async openModalAnimate() {
    console.log('openModalAnimate');
    const modal = await this.modalController.create({
      component: BookAnimatePage,
      componentProps: { },
      breakpoints: [0, 0.3, 0.5, 0.8, 0.9, 1],
      initialBreakpoint: 1,
      cssClass: 'modal-libro'
    });
    
    setTimeout(() => {
      $('ion-modal').fadeIn('xslow');
      $('ion-modal').attr('style', '--height:100%; transition: height 0.25s ease-in;');
    }, 900);
    
    setTimeout(() => {
      
      this.closeAnimation();
      //alert(this.confirmed)
      if (this.confirmed == true) {
        localStorage.setItem('isSesion', 'true');
        
        this.goTo('/home');
      }else{
        this.toaster.presentToastAlert('Algo salió mal. Confirma tus datos, checkea tu conexió e intenta nuevamente', 'top', 'primary', 9000, false);
        this.goTo('/login');
      }
      
    }, 6000);
    return await modal.present();

    
    
  }


  closeAnimation(){
    this.modalController.dismiss();
  }

  getAppVersion(){
    this.esMobile = this.platform.is('mobile');
    if (this.esMobile == true) {
      this.esAndroid = this.platform.is('android');
      if (this.esAndroid == true) {
        this.plataforma = 'android';
      }else{
        this.plataforma = 'ios';
      }
    }else{
      this.plataforma = 'browser';
    }
  
    /*
    let datos:any={
      lat: null,
      lng: null,
      platform: this.plataforma,
      model: Device.model,
      version: Device.version,
      appVersion: appVersion
    }
    this.dispo=datos;
    //console.log('Esta version del app : ' + datos.appVersion);
    this.versionDelApp = datos.appVersion;
    //console.log(this.dispo,'dispo');
  
    const data1:any={
      //KeyAccess:'asd234ad2323dasd2s12d2sds',
      Plataform:this.plataforma
    }
  
    this.httpServise
      .consulta(data1, this.conexiones.urlVersion)
      .pipe(
        finalize(()=>{
          console.log('termino');
        })
      )
      .subscribe((res : GetVersion) =>{
        if(res.CodigoRespuesta == 1){
          var dbVersion=res.Data[0].Version.versionCode;
          console.log(res.Data[0].Version.versionCode);
  
          //alert('Esta es la versión en la base de datos : '+ dbVersion+', y esta es la del dispositivo : '+this.dispo.appVersion);
         
        if (dbVersion == '0') {}else{
         this.versionsMatch = (this.dispo.appVersion == dbVersion);
         //alert('Esta es la versión en la base de datos : '+ dbVersion+', y esta es la del dispositivo : '+this.dispo.appVersion+', son la misma versión? '+ this.versionsMatch + ' CanDismiss ' + this.canDismiss);
  
         if (this.versionsMatch == true) {
          //alert("Entra en true");
          //this.canDismiss = true;
         }else{
          //this.canDismiss = false;
          setTimeout(() => { 
            $("#open-modal-update").click();
          }, 600);
          
         }
        }
  
        }
        else{
          console.log(res);
        }
      },(err) => console.error(err)
      );
      */
  }

  /*
  async updateApp(){
        $("#terms").click();
        if(this.dispo.platform=='ios'){
          this.canDismiss = true;
        window.open('https://apps.apple.com/hn/app/m%C3%A9dico-24-7/id1435631561', "_system");
        }else {
          this.canDismiss = true;
          this.Browser.create('https://play.google.com/store/apps/details?id=net.porsalud.medico247&hl=es_HN&gl=US', "_system");
        }
      }
*/

}
