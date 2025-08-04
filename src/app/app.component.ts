import { ToastService } from './services/toast.service';
import { Location } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { App } from '@capacitor/app';
import { StatusBar, Style } from '@capacitor/status-bar';
import { NavController, Platform, ToastController } from '@ionic/angular';
import { register } from 'swiper/element/bundle';
import { ScreenOrientation } from '@ionic-native/screen-orientation/ngx';
import { Geolocation } from '@capacitor/geolocation';
import { TranslateService } from '@ngx-translate/core';
import OneSignal from 'onesignal-cordova-plugin';
import { GoogleAuth } from '@codetrix-studio/capacitor-google-auth';
import { Client } from './environments/clients';
import { ConnectionStatus, Network } from '@capacitor/network';
import { ConnectionServiceService } from './services/connection.service.service';
import { NetworkInfo } from 'src/app/environments/network'
import * as $ from 'jquery';
import { appId_Android, appId_iOS, appId } from './interfaces/variables';
import { ApiService } from './services/api.service';
import { finalize } from 'rxjs';

register();

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
})
export class AppComponent {
  tap = 0; isAuthenticated:boolean=false; isRegistered:boolean=false; user:any;
  connectivity:ConnectionServiceService |undefined;conexion: ConnectionStatus | undefined;
  conectividad?: boolean;  conectividadStat: string | undefined;

  rtlSide = "left";
  data$:any=[];
  device:any={};
  appId: string | undefined;

  constructor(
    private platform: Platform,
    private router: Router,
    private location: Location,
    private navCtrl: NavController,
    private so: ScreenOrientation,
    private toast:ToastController,
    private toaster:ToastService,
    private translate: TranslateService,
    private api:ApiService
  ) {
    
          this.initializeApp();      
    

    this.backButtonEvent();
  }

  ngOnInit() {
    //alert(this.isRegistered)
   // alert('Aqui' + )

    if (Network) { 
      this.checkConnection();
      if (this.connectivity) {
        this.connectivity.checkConnection(); 
      }
    }
    localStorage.setItem('isAuthenticated', JSON.stringify(this.isAuthenticated));
    localStorage.setItem('isRegistered', JSON.stringify(this.isRegistered));
  }

  backButtonEvent() {
    this.platform.backButton.subscribeWithPriority(10, (processNextHandler) => {
      if (
        this.location.isCurrentPathEqualTo('/bottom-tab-bar/home') ||
        this.location.isCurrentPathEqualTo('/bottom-tab-bar/search') ||
        this.location.isCurrentPathEqualTo('/bottom-tab-bar/notifications')||
        this.location.isCurrentPathEqualTo('/bottom-tab-bar/profile')||
        this.location.isCurrentPathEqualTo('/auth/login')
      ) {
        this.tap++;
        if (this.tap == 2) {
          App.exitApp();
        }
        else {
          setTimeout(() => {
            this.tap = 0;
          }, 2000);
        }
      }
      else {
        if (this.location.isCurrentPathEqualTo('/subscription-done')) {
          this.router.navigateByUrl('/bottom-tab-bar/home')
        }
        else {
          this.navCtrl.back()
        }
      }
    });
  }


  globalize(languagePriority:any) {
    this.translate.setDefaultLang("es");
    let defaultLangCode = 'es'//this.config.availableLanguages[0].code;
    this.translate.use(languagePriority && languagePriority.length ? languagePriority : defaultLangCode);
    this.setDirectionAccordingly(languagePriority && languagePriority.length ? languagePriority : defaultLangCode);
  }

  setDirectionAccordingly(lang: string) {
    switch (lang) {
      case 'ar': {
        this.rtlSide = "rtl";
        break;
      }
      default: {
        this.rtlSide = "ltr";
        break;
      }
    }
  }

  Verficar(){}

  initializeApp() {

    this.platform.ready().then(() => {
      console.log('llega hasta aqui')
      let defaultLang = "es";
      this.globalize(defaultLang);
      this.OneSignalInit();               
      
      this.Verficar();
      this.geolocation();

    });

    this.platform.ready().then(() => {
      this.geolocation();
      
      

      StatusBar.setBackgroundColor({ color: '#000000' });
      StatusBar.setStyle({ style: Style.Dark });
      this.so.lock(this.so.ORIENTATIONS.PORTRAIT_PRIMARY);

      this.so.onChange().subscribe(
        () => {
            console.log("Orientation changed to " + this.so.type);
            if (this.so.type == 'LANDSCAPE_PRIMARY') {
              this.so.type = this.so.ORIENTATIONS.PORTRAIT_PRIMARY;
            }
        }
     ); 
    })
  }

  OneSignalInit() {
    
console.log('Llevo esta app Id de Onesignal '+appId)
      OneSignal.initialize(appId);

      OneSignal.Notifications.requestPermission(true).then(async (accepted: boolean) => {
        console.log("User accepted notifications: " + accepted);
        if (accepted) {
          OneSignal.User.pushSubscription.getTokenAsync();


          const token:any = await OneSignal.User.pushSubscription.getTokenAsync();
          localStorage.setItem('tokenPush', token);
          console.log("Push token:", token);

          const playerId:any = await OneSignal.User.getOnesignalId();   //.getId();
          console.log("OneSignal player ID:", playerId);
          localStorage.setItem("oneSignalPlayerID", playerId);

          // Variantes
          OneSignal.User.getExternalId();
          const suscriptionID:any = OneSignal.User.pushSubscription.getIdAsync().then(codigo =>{
            console.log('Mi id de suscripcion '+codigo);
            console.dir(codigo);
            let suscripcionData = {
              codigo:codigo
            }
            localStorage.setItem('suscriptionID', JSON.stringify(suscripcionData));
            //alert(codigo)
          });
          
          const deviceState = await OneSignal.User.pushSubscription.getOptedInAsync().then(suscripcion =>{
            console.log('Mi id de suscripcion '+suscripcion);
            console.dir(suscripcion);
            let suscripcionSData = {
              suscripcion:suscripcion
            }
            localStorage.setItem('suscriptionEstate', JSON.stringify(suscripcionSData));
            //alert('Suscrito? '+suscripcion)
          });
          
          /*
                    ;  //.getState();
          console.log("Is subscribed to push:", deviceState); // 👉 debería ser true
          */

          

          setTimeout(() => {
            //let misuscripcion:any = localStorage.getItem('suscriptionID');
            //console.log('misuscripcion '+misuscripcion)
           // alert(misuscripcion)
          }, 600);
          

        }
      });

      let myPermissionListener = function(granted: any) {
        console.log("Has permission: " + granted);
      };

      OneSignal.Notifications.addEventListener("permissionChange", myPermissionListener);

  }

  async geolocation(){
    const permissionResult = await Geolocation.checkPermissions();
    if (permissionResult.location === 'granted') {
      // El usuario ha dado permisos de geolocalización
      const coordenadas=  await Geolocation.getCurrentPosition({
        enableHighAccuracy: true,
      //timeout: 10000,
      maximumAge: 1
      });
      localStorage.setItem('lasCoordenadas', JSON.stringify(coordenadas));
      localStorage.setItem('laLatitud', coordenadas.coords.latitude.toString());
      localStorage.setItem('laLongitud', coordenadas.coords.longitude.toString());
      localStorage.setItem('laPrecision', coordenadas.coords.accuracy.toString());
    } else if (permissionResult.location === 'denied') {
      // El usuario ha denegado los permisos de geolocalización
    } else {
      const permissionResult = await Geolocation.requestPermissions();
      if (permissionResult.location === 'granted') {
        // El usuario ha otorgado los permisos de geolocalización
        const coordenadas=  await Geolocation.getCurrentPosition({
          enableHighAccuracy: true,
      //timeout: 10000,
      maximumAge: 1
        });
        localStorage.setItem('lasCoordenadas', JSON.stringify(coordenadas));
        localStorage.setItem('laLatitud', coordenadas.coords.latitude.toString());
        localStorage.setItem('laLongitud', coordenadas.coords.longitude.toString());
        localStorage.setItem('laPrecision', coordenadas.coords.accuracy.toString());
      } else if (permissionResult.location === 'denied') {
        // El usuario ha denegado los permisos de geolocalización
      } else if (permissionResult.location === 'prompt') {
        // El usuario aún no ha tomado una decisión sobre los permisos de geolocalización
      }
    }
    
}




async presentToastErrorConexion(message: string, position: any, clase: string) {
  const currentToast = document.getElementsByTagName('ion-toast');
  //console.log('Tengo estos toasters : ' + currentToast.length);
  if (currentToast.length > 0) {
    this.toast.dismiss();
  }
  const toast = await this.toast.create({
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

checkConnection(){
  //alert('Voy')
  if(Network){
    Network.getStatus().then((status)=>{
    this.conexion=status;
    console.log('status.connected');
    console.log(status.connected);
    this.conectividad = status.connected;

    for (let index = 0; index < NetworkInfo.status.length; index++) {
      const element = NetworkInfo.status[index];
      if (element.bool==this.conectividad) {
        this.conectividadStat = element.stat;
      }
    }

    if(this.conectividad == false){
      this.toaster.toastMessage = 'No hay conexión a internet';
      this.toaster.toastClass = 'conectividad';
      //this.toaster.presentToastErrorConexion(this.toaster.toastMessage, this.toaster.toastPosition, this.toaster.toastClass);
    }
    })
  }else{
    this.conectividad = false;
  }

  Network.addListener("networkStatusChange", status=>{
    this.conexion=status;
    this.conectividad = status.connected;

    for (let index = 0; index < NetworkInfo.status.length; index++) {
      const element = NetworkInfo.status[index];
      if (element.bool==this.conectividad) {
        this.conectividadStat = element.stat;
        localStorage.setItem('conectividad', this.conectividad.toString());
      }
    }

    localStorage.setItem('conectividad', this.conectividad.toString());
    if(this.conectividad == false){
      $('#connectIndicator').fadeIn();
      this.toaster.toastMessage = 'No hay conexión a internet';
      this.toaster.toastClass = 'conectividad';
      //this.toaster.presentToastErrorConexion(this.toaster.toastMessage, this.toaster.toastPosition, this.toaster.toastClass);
    }else{
      $('#connectIndicator').fadeOut();
    }
  })
}




}
