import { ModalCancelacionPage } from './../../Modales/modal-cancelacion/modal-cancelacion.page';
import { AppComponent } from './../../app.component';
import { ModalServicePage } from './../../Modales/modal-service/modal-service.page';
import { ModalSearchPage } from './../../Modales/modal-search/modal-search.page';
import { calendarioEventos, imagePrefix, meses, coloresEstadosAceptacion } from './../../environments/arrays';
import { Component, ElementRef, OnDestroy, OnInit, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { NativePageTransitions, NativeTransitionOptions } from '@awesome-cordova-plugins/native-page-transitions/ngx';
import { NavigationExtras, Router } from '@angular/router';
import { Platform, ModalController, AlertController, LoadingController, ToastController, ActionSheetController, NavController } from '@ionic/angular';
import { GeolocationService } from 'src/app/services/geolocation.service';
import { bannerSliderList, citiesList, foodList, transportList, masList, homeButtons } from 'src/app/environments/arrays';
import { Client } from 'src/app/environments/clients';
import { Store, App } from 'src/app/environments/store';
import { Prefijos } from 'src/app/environments/prefijos';
import { ImagenesPredeterminadas } from 'src/app/environments/imagenes-predeterminadas';
import { InAppBrowser } from '@ionic-native/in-app-browser/ngx';
import { Social } from 'src/app/environments/social';
import * as $ from 'jquery';
import { ApiService } from 'src/app/services/api.service';
import { BehaviorSubject, finalize } from 'rxjs';
import { serviciosCategorias } from 'src/app/environments/legal';
import { Atenciones } from 'src/app/interfaces/atenciones';
import { tipofotos } from 'src/app/interfaces/formulario';
import { ConnectionStatus } from '@capacitor/network';
import { ScreenlockService } from 'src/app/services/screenlock.service';
import { FormBuilder } from '@angular/forms';
import { emptySignature, emptySignatureWhite } from 'src/app/environments/signatures';
import SignaturePad from 'signature_pad';
import { appId_Android, estadosAgente, versionAndroid, versionIOS } from 'src/app/interfaces/variables';
import { ToastService } from 'src/app/services/toast.service';
import { datosAtencionKeys } from 'src/app/environments/predeterminados';
import { CallNumber } from '@awesome-cordova-plugins/call-number/ngx';
import { fondos } from 'src/app/environments/default-images';
import { colorEstadosAtenciones } from 'src/app/interfaces/variables'; 
import { CoordsHandlerService } from 'src/app/services/coords-handler.service';
import { Keyboard } from '@capacitor/keyboard';
import { compassOutline, ellipse, locateOutline } from 'ionicons/icons';
import { IonAccordion, IonAccordionGroup, IonButton, IonItem, IonLabel } from '@ionic/angular';
//import fetch from 'node-fetch';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
})
export class HomePage implements OnInit {
  @ViewChild('accordionGroup', { static: true }) accordionGroup!: IonAccordionGroup;
isHome:boolean=true;
isCity:boolean=false;
isevent:boolean=false;
isActivity:boolean=false;
isSport:boolean=false;
isNightlife:boolean=false;
isEntertainment:boolean=false;
  @ViewChild('swiper') swiperRef: ElementRef | undefined;
  @ViewChildren("video") divs?: QueryList<any>

  @ViewChildren("horizontalVideo") horizontalDivs?: QueryList<any>
  @ViewChild('horizontalSwiper') horizontalSwiperRef: ElementRef | undefined;
  @ViewChild('datePicker') datePicker:ElementRef | undefined;

  contentUser:any=[];
  currentCliente: any = [];

  scrollValue = 0;  isFollow = false;  selectedTabIndex = 0;  showLogoutDialog=false;
  idUsuario: any;

  calendarioEventos = calendarioEventos;  bannerSliderList = bannerSliderList;  urlBase = Prefijos[0].urlBase;
  transportList = transportList;  currentMonthIndex:number = 0;  citiesListX = citiesList;
  botones = homeButtons;  foodList = foodList;  clientData = Client;  masList = masList;  meses = meses;
  
  horizontalCurrentIndex = 0; canDismiss = false; logoMeg:any; volume: number = 0.5;
  presentingElement!: HTMLIonDatetimeElement | null;  myDate:any; isModalOpen:boolean=false;
  currentIndex = 0; relatedPost = false; fechaActual: any=new Date().toISOString();
  currentEvents: { position:any; evento: string; fecha: string; hora: string; }[] | undefined;
  isAndroid:boolean | undefined; isPast:boolean=false; currentUser:any; isSearch:boolean=false;
  isLoading:boolean=false; isLogout:boolean=false;

  isAuthenticated: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);
  serviciosCategorioas = serviciosCategorias
  atenciones: Atenciones[] | undefined;public results:any = []; notifications:any=[]; notificationsResults:any=[]; notificationsCount:number = 0; notificationsFilter:any=[];
  tipoFotos: tipofotos[]=[];canvasAseguradoWidth: any = 0;openFoto = false;foto:string='';cardWidth: any;canvasInterval: any;firma: any = [];
  hoy: any = new Date().toISOString();firmaObtenida: any = [];tipoLicencia: any = [];lasFirmas: any = [];dateAt: number = Date.now();search: string = "";
  elCliente: string = "";elServicio: string = "";elColorEstado: string = "";textoEmergente1: string = "";textoEmergente2: string = "";
  firmaPrecargada: any;firmaPrecargadaAjustador: any;firmaDemo: any;firmaDemoAjustador: any = "";isSign: boolean = false;esAjustador: boolean = true;
  esClienteCompleto: boolean = false;address: any;laFecha: any;laImg: any;imagen:any;laImg2: any;laImg3: any;user: any = null;
  atIndex: any;atIndexId: any = 0;atIndexInit: any;laAtencion: any;firstInterval: any;geoInterval: any;email: any;isSignature: boolean = false;conexion: ConnectionStatus | undefined;
  screenlock: ScreenlockService | undefined;formBuilder: FormBuilder | undefined;emptySignature:any = emptySignature;stripeForm: any;conectividad:any;laLocalidad: any;
  latitud: any;longitud: any;miLocalidad: any;miPais: any;miPaisNombre: any;paisId: number = 0;paisIdentidad: any;codigoPais: any = 'hn';banderaPais: string | undefined;
  imagePrefix: any = 'data:image/jpeg;base64,'; currentAccessToken: any; notificationBadgeRight: any;
  notificationBadgeTop: any;filtroAtenciones:any=[]; geoloc: Geolocation | undefined; isAutomatic:boolean = true;
  atencionLatitud:any;atencionLongitud:any;fHora:any;fFecha:any; miFirma:any; readStatus:number = 0;  updateIcon:any; sourceInterval:any;
  //Firma
  @ViewChild("canvas2", { static: true }) canvas: ElementRef | undefined;
  sig: SignaturePad | undefined;  wait: any;  dataSiniestro: any;  lasAtenciones: any;  firstSegmentId: any;  datosDeAtencion: any = [];
  dbVersion: any;  store: string | undefined;  androidVersion: string | undefined;  proveedorLatitud: number | undefined;  proveedorLongitud: number | undefined;  currentStyles: { 'font-weight': string; 'color': string; } | undefined;  Identificacion: string | undefined;
  legalServices: any = [];  vialServices: any = []; currentAgents:any = [];  atencionesAgentes: any = [];  proveedorServicios: any = [];
  isSesion: any | undefined;  misNotificaciones: any = [];  modalInterval: any; informacion:any;
  maxArray: any = [];  datosGenerales: any = [];  identidades: any = [];  polizas: any = [];  polizaPredeterminada: any = [];
  telefonos: any = [];  datosClienteApp: any = [];  direcciones: any = [];  direccionActual: any = [];  vehiculosArray: any = [];
  vehiculoActual: any = [];  correos: any = [];  correoActual: any = []; atencionesTodas:any=[];
  inicioSemana: Date | undefined; inicioSemanaIso:any;  filtroAtencionesRefresh: any=[];  atencionesTodasRefresh: any=[];
  refreshInterval: any; pAtencionId:any; pendientesArray:any=[]; DatosClienteApp: any = [];

  countInterval: any; timeCount:number = 0; conteoDeTiempo:any;  seguimientos: any = [];  idSeguimiento: any;  hours: number = 0;  minutes: number = 0;  
  seconds: number = 0;  timerInterval: number | undefined;  routePointCount:number=0;  isOutOfLimit: boolean=false;  segundos: number = 0;  limite: number = 0;
  minSum: number = 0; pServicio: any;  nuevaAtencion: any;  atencionPID: any;

  elementoActivo = false;  eventoDisparado = false; nomostrar = false;  versionDB: any;
  titulo: any;  mensaje: any; notificationYPosition:any;  miOneSignalSuscriptionId: any;
  isUpdated: boolean = true; isCollapse:boolean=true;  saludoCerrado: boolean = false;
  isIOS:boolean=true; isIPAD:boolean=false; margenIconos:any; miUrlHttp:any;
  refreshIntervalIOnce: any;  seguimientosArray: any = [];
  
  
  
// private geoNO: NativeGeocoder, private locateIt: LocateService, private call:CallNumber
  constructor(public platform: Platform, private router: Router, private disModal:ModalController,
  private Browser: InAppBrowser, private alert:AlertController, private api:ApiService, private tostador:ToastService,
  private call:CallNumber, private navControl:NavController, private coordsHandler:CoordsHandlerService) 
  {
    //this.isLoading = true;
    this.isIPAD = this.platform.is('ipad');
    this.miUrlHttp = this.api.apiUrl;
    
    localStorage.setItem('esDeEmergencia', 'false');

    $('#loaderSpinner').fadeIn();
    $('#spinFooter').fadeIn();

    this.getAtencionesActivas();
  
    console.log('Paso 2');
    this.navControl.navigateRoot('/home');
    localStorage.setItem('esBitacora', 'false');
    this.countInterval = setInterval(()=>{
      this.seconds++;
      if (this.seconds === 60) {
        this.seconds = 0;
        this.minutes++;
        if (this.minutes === 60) {
          this.minutes = 0;
          this.hours++;
        }
      }
      //this.updateDisplay();
    }, 1000);

    this.isAndroid = platform.is('android');
    console.log('Es adroid '+this.isAndroid);

    
    let todas:any = localStorage.getItem('atencionesTodas');
    let atencionesTodas = JSON.parse(todas);

    if (atencionesTodas) {
      console.log('Mis atenciones todas');
      console.dir(atencionesTodas)

      for (let index = 0; index < atencionesTodas.length; index++) {
        const element = atencionesTodas[index];
        console.log('element todas '); console.dir(element);
        if (element.IdEstado == 1 || element.IdEstado == 2) {
          this.pServicio = element.Servicio;
          this.pendientesArray.push(
            {
              idAtencion: element.Id,
              servicio: element.Servicio
            }
          )
        }

        if (index==(atencionesTodas.length-1)) {
          console.dir(this.pendientesArray)

          if (this.pendientesArray.length == 0) {
            this.pAtencionId = null;
          }else{
            this.pAtencionId = this.pendientesArray[0]?.idAtencion;
              this.atencionPID = this.pendientesArray[0]?.idAtencion;
              //this.pServicio = this.filtroAtenciones[0]?.Servicio;
              //self.alert(this.pServicio)
          }
          
        }
      }
    }
    this.inicializarDatosDeUsuario();
    
  }

  encontrarDuplicados(arreglo: any[], claves: string[]) {
    const mapa = arreglo.reduce((map: { [key: string]: number }, objeto) => {
        const claveCompuesta = claves.map(clave => objeto[clave]).join('|');
        map[claveCompuesta] = (map[claveCompuesta] || 0) + 1;
        return map;
    }, {});

    return arreglo.filter(objeto => {
        const claveCompuesta = claves.map(clave => objeto[clave]).join('|');
        return mapa[claveCompuesta] > 1;
    });
}

eliminarDuplicados(arreglo: any[]) {
  const claves = ['Id', 'Categoria', 'Servicio'];
  const vistos = new Set<string>();

  return arreglo.filter(vehiculo => {
      const claveCompuesta = claves.map(campo =>
          (vehiculo[campo] || '').toString().trim().toUpperCase()
      ).join('|');

      if (vistos.has(claveCompuesta)) {
          return false; // Ya lo vimos
      }

      vistos.add(claveCompuesta);
      return true; // Primer vez que se ve este conjunto de campos
  });
}

  inicializarDatosDeUsuario() {
    setTimeout(() => {
      let elCliente:any = localStorage.getItem('currentCliente');
    this.user = JSON.parse(elCliente);
    console.log('Tengo arreglos de usuario ? '+this.user.length )

    if (this.user.DatosGeneral[0]) {
      this.datosGenerales = this.user.DatosGeneral[0];
    }
    if (this.user.DatosClienteApp[0]) {
      this.DatosClienteApp = this.user.DatosClienteApp[0];
    }
    if (this.user.Identidades[0]) {
      this.identidades = this.user.Identidades[0];
    }
    if (this.user.Polizas) {
      this.polizas = this.user.Polizas;
      if (this.polizas[0]) {
        this.polizaPredeterminada = this.polizas[0];
      }
    }
    if (this.user.Telefonos[0]) {
      this.telefonos = this.user.Telefonos[0];
    }
    if (this.user.DatosClienteApp[0]) {
      this.datosClienteApp = this.user.DatosClienteApp[0];
    }
    if (this.user.Direcciones) {
      this.direcciones = this.user.Direcciones;
    }
    if (this.direcciones[0]) {
      this.direccionActual = this.direcciones[0];
    }
    if (this.user.Vehiculos) {
      this.vehiculosArray = this.user.Vehiculos;
    }
    if (this.vehiculosArray[0]) {
      this.vehiculoActual = this.vehiculosArray[0];
    }
    
    if (this.user.Correos) {
      this.correos = this.user.Correos;
      if (this.correos[0]?.Correo) {
        this.correoActual = this.correos[0].Correo;  
      }else{
        this.correoActual = this.DatosClienteApp.Correo;
      }
    }
    }, 2000);
  }

  randomIntFromInterval(min: number, max: number) { // min and max included 
    return Math.floor(Math.random() * (max - min + 1) + min)
  }

  esperar(min: number, max: number): Promise<number> {
  const delay = Math.floor(Math.random() * (max - min + 1)) + min;
  return new Promise((resolve) => {
    setTimeout(() => resolve(delay), delay);
  });
}


async detenerLoader() {
  console.log('Esperando...');
  const waited = await this.esperar(7000, 10000); // espera entre 1 y 5 segundos
  console.log('Listo después de '+waited);

  $('#loaderSpinner').fadeOut();
  $('#spinFooter').fadeOut();
}

  collapseConnectIndicator(){
    $('#connectIndicator').fadeOut();
  }

  setMostrar(event:any){
    localStorage.setItem('nomostrar', event.detail.checked);
    console.log('El valor de muestra es '+this.nomostrar+', '+event.detail.checked);
  }

  setFirstSegment() {
    let daFirstSegmentsButton = document.getElementsByClassName('segment-item-atenciones');
    let howManySegments = daFirstSegmentsButton.length;
    if (howManySegments > 0) {
      clearInterval(this.firstInterval);
      //daFirstSegmentsButton[0].setAttribute('style', 'color:#7da1c4;border:1px solid #7da1c4');
      this.atIndex = this.filtroAtenciones[0].IdAtencion;
      this.atIndexId = 0;
      //$('.segment-item-atenciones').eq(0).click();
    }
  }


  toggleAccordion = () => {
    const nativeEl = this.accordionGroup;
    if (nativeEl.value === 'cero') {
      nativeEl.value = undefined;
    } else {
      nativeEl.value = 'primero';
    }
  };

goAgentProfile(agentId:any){
  const navigateExtras: NavigationExtras = 
  {
    state:{
      data: [
        {'agentId': agentId}
      ]
    }
  }
  localStorage.setItem('agentId', agentId);
  this.router.navigate(['./profile-agent'],navigateExtras);
}

  ionViewWillLeave() {
    if (this.relatedPost) {
      this.horizontalDivs?.map((div: any) => {
        if (div.nativeElement.id == `horizontalVideo${this.horizontalCurrentIndex}`) {
          div?.nativeElement.pause();
        }
      });
    }
    else {}
  }

  ionViewWillEnter() {
    if (this.relatedPost) {
      this.horizontalDivs?.map((div: any) => {
        if (div.nativeElement.id == `horizontalVideo${this.horizontalCurrentIndex}`) {
          div?.nativeElement.play();
        }
      });
    }
    else {}
  }

  ngAfterViewInit() {}

  whatsapp() {
    // 94397904
    const browser = this.Browser.create('https://api.whatsapp.com/send/?phone=50494397904&text&type=phone_number&app_absent=0', "_system");
    browser.show();
  }

  goFotos(){
    this.router.navigateByUrl('cargar-archivos');
  }

  goMap(atencionId:any){
    // coords handler handleCoords tipo 2
    this.coordsHandler.marcarTipo(2);
    localStorage.setItem('idAtencion', atencionId);
    localStorage.setItem('fromEmergencia', 'false');
    localStorage.setItem('fromHome', 'true');
    this.router.navigateByUrl('/home-map', { replaceUrl: true });
  }

  llamarCabina(){
    // 22805454
    // solo para autos 22802886
    // hacer validación para detectar tipo de servicio
    //window.open('tel:+50422802886', '_system');
    // 

    
    //Librería desactualizada y plugin descontinuado para ios
    // 
    // 22755456 nueva línea oficial definida en 30 de mayo de 2025
    
    if (this.platform.is('android')) {
      this.call.callNumber("+50422755456",true);
    }else{
      window.open('tel:+50422755456', '_system');
    }
      
  }

  goInfo(){
    localStorage.setItem('origen', window.location.pathname);
    this.router.navigate(['./app-info'])
    }

  goNotifications(){
    localStorage.setItem('origen', '1');
    this.router.navigateByUrl('notifications');
  }

  goNotificationsChat(){
    this.getAtenciones();

    setTimeout(() => {
      localStorage.setItem('origen', '2');
      this.router.navigateByUrl('notifications');  
    }, 300);
    
  }

  openContactModal(network:number){
    window.open(Social[network].netUrl);
  }

  changeVolume(video: HTMLVideoElement) {
    video.volume = this.volume;
  }

  getColorEstado(){
    let colorIndex:any; let estadoContenedor = document.getElementsByClassName('estado-input');
    for (let index = 0; index < estadoContenedor.length; index++) {
      const element = estadoContenedor[index];
      const IdEstado = $('.estado-input').eq(index).val();
      
      for (let indexB = 0; indexB < colorEstadosAtenciones.length; indexB++) {
        const elementB = colorEstadosAtenciones[indexB];
        if (elementB.estado==IdEstado) {
          $('.numero-atencion').eq(index).attr('style', 'color : '+colorEstadosAtenciones[indexB].color);   
        }
      }
        
      
    }
  }

  async cerrarSesion() {
    localStorage.removeItem('isSesion');
    const alert = await this.alert.create({
      header: 'ASISTENCIAS HN',
      message: 'Cerrar sesión?',
      buttons: [
      {
        text: 'SEGUIR EN APP'
      },{
        text: 'CERRAR SESION',
        handler: () => {
          this.isLogout = true;
          localStorage.setItem('isLogout', this.isLogout.toString());
          localStorage.setItem('previous', this.router.url);
          this.api.logout();
        }
      },
      ]
    });
    alert.present();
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

  limpiarCache() {
    localStorage.removeItem('dSignatureAsegurado');
    localStorage.removeItem('firmasAsegurados');
    localStorage.removeItem('miLocalidad');
    localStorage.removeItem('coordinates');
    localStorage.removeItem('codigoPais');
    localStorage.removeItem('nombrePais');
    localStorage.removeItem('esCompleto');
    window.location.reload();
  }



  onModalPresent() {
    setTimeout(() => {
    const modalContent:any = document.querySelector('ion-modal ion-content');
    
    const datetimeEl = modalContent.querySelector('ion-datetime');
    const shadowRoot = datetimeEl.shadowRoot;

    // Localizar los botones de navegación
    const prevButton = shadowRoot.querySelector('.previous-month');
    const nextButton = shadowRoot.querySelector('.next-month');

    if (prevButton && nextButton) {
      // Agregar listeners para detectar cuál botón fue presionado
      prevButton.addEventListener('click', () => this.onNavigateMonth('prev'));
      nextButton.addEventListener('click', () => this.onNavigateMonth('next'));
    }
    }, 4000);
    
  }

  tellMe(event:Event){
    console.log('tellMe');
    console.dir(event)
    this.fechaActual = event.target;
  }

  selectMonth(event: any){
    console.dir(event);
    let year = new Date().getFullYear().toString();
    let day = '01';
    let hora = new Date().toLocaleString().split(', ')[1];

    let daMes = event.detail.value;
    for (let index = 0; index < calendarioEventos.length; index++) {
      const element = calendarioEventos[index];
      let mesEvento = element.mesNombre;
      console.log(daMes===mesEvento);
      if (daMes===mesEvento) {
        let mesIndex = element.mes;
        this.currentMonthIndex = mesIndex;
        this.currentEvents = calendarioEventos[mesIndex].eventos;
        let fechaString = year+'-'+(mesIndex+1)+'-'+day;//+'T'+hora;
        let dateString = fechaString.split(' ')[0];
        console.log('La nueva fecha es '+new Date(fechaString));
        //console.log(dateString)
        //this.fechaActual = new Date(dateString);
        if (index == (calendarioEventos.length-1)) {
          setTimeout(() => {
            if (this.currentEvents) {
              for (let indexC = 0; indexC < this.currentEvents.length; indexC++) {
                const elementEvento = this.currentEvents[indexC];
                this.isPast = this.compararFechas(elementEvento.fecha);
                if (this.isPast == false) {
                  $('.evento-item').eq(index).prop('disabled', true);
                }
              }
            }
          }, 1000);
          
        }
      }

      
    }
  }

  // Función que se ejecuta al cambiar de mes
  onNavigateMonth(direction: 'prev' | 'next') {
    if (direction === 'prev') {
      console.log('Navegación: Mes anterior');
    } else if (direction === 'next') {
      console.log('Navegación: Mes siguiente');
    }
  }

  ionViewDidEnter() {

    if (this.isIPAD==true) {
      this.margenIconos = '-12px';
    }else{
      this.margenIconos = '-30px';
    }

    this.inicializarDatosDeUsuario();
    this.detenerLoader();
    this.enterView();


    let plataforma:any; let versionEnDispositivo:any; let evaluacion:any;
    let subscriptionID:any; let titulo:any; let mensaje:any; let URL:any;
    

      

      setTimeout(() => {
        //this.isUpdated = localStorage.getItem('isUpdated') == 'true';
        
        let suscripcionData:any = localStorage.getItem('suscriptionID'); 
        let sus = JSON.parse(suscripcionData); let store:any;
        console.log('sus.codigo '+sus.codigo);
        //console.dir(sus);

        this.GuardarTokenPush();

        if (sus) {
          ////alert('sus.codigo '+sus.codigo)
          subscriptionID = sus.codigo;
          if (this.platform.is('android') == true) {
            plataforma = 'android';
            versionEnDispositivo = versionAndroid.versionCodigo;
            store = 'Playstore';
            URL = 'https://testportal.porsalud.net/Outer/AppRepositorio/HELP/Clientes/HELP.apk';
          }else{
            plataforma = 'ios';
            versionEnDispositivo = versionIOS.versionCodigo;
            store = 'Appstore';
            URL = '';
          }
        }


        if (this.correos[0]?.Correo) {
          this.correoActual = this.correos[0].Correo;  
        }else{
          this.correoActual = this.DatosClienteApp.Correo;
        }
    
          console.log('Aqui consigo la sesion')
          this.isSesion = localStorage.getItem('isSesion');
          
          console.log('Mi sesion es '+this.isSesion);
    
          if (this.isSesion == 'true') {
            console.log('Adentro '+this.isSesion);
            let screen = 'home';
            
            this.api.GetAppVersion('android').pipe( 
              finalize(async ()=>{console.log('fin')})
            ).subscribe(
               async (res) =>{
                this.versionDB = res;
                console.log('GetAppVersion '+ this.versionDB)
                let versionDBsinComas = this.versionDB.toString().replaceAll(",", "");
                //alert('Misma versión? '+(versionEnDispositivo==versionDBsinComas)+', '+versionEnDispositivo+', '+this.versionDB+', '+versionDBsinComas);
                evaluacion = (versionEnDispositivo.toString()==versionDBsinComas.toString());
                this.isUpdated = (versionEnDispositivo==versionDBsinComas);

                console.log('evaluacion '+evaluacion)
                if (evaluacion == false) {
                  this.titulo = 'Nueva versión disponible';
                  this.mensaje = 'La versión '+versionDBsinComas+' ya está disponible en '+store+' para tu teléfono '+plataforma+'. Puedes descargarla haciendo click en esta notificación';
                  localStorage.setItem('isUpdated', 'false');

                  $('#pushIndicator').fadeIn();


                  setTimeout(() => {
                    //alert(isUpdated)
                    if (this.isUpdated == true) {
                      //$('#pushIndicator').fadeOut();
                    }  
                  }, 1800);
                  
                  setTimeout(() => {
                    //alert('Ahora '+subscriptionID)
                    this.api.EnviarNotificacion(subscriptionID, titulo, mensaje, URL).pipe( 
                      finalize(async ()=>{console.log('fin')})
                    ).subscribe(
                      async (res) =>{
                        //alert('Lo hice')
                        // levantar notificación interna
                      }
                    )

                   
                  }, 900);
                }else{
                  $('#pushIndicator').fadeOut();
                }
                
               }
            )
          }else{
            this.goTo('login');
            console.log('Doña Nica es maje');
          }
        }, 3000);
    
    
  }

appPauseHandler(){
  this.platform.ready().then(() => {
    if (this.platform.is('android')){
      this.platform.pause.subscribe(() => {
        //Hello pause
      });

      //Subscribe on resume i.e. foreground 
      this.platform.resume.subscribe(() => {
        //window['paused'] = 0;
      });
    }else{
      document.addEventListener("resume", this.inBackgroundResume, false);
      document.addEventListener("pause", this.inBackgroundPause, false);
    }
  });
}

inBackgroundResume(){
  this.isUpdated = localStorage.getItem('isUpdated') == 'true';
  console.log('He regresado');
  setTimeout(() => {
    //alert(isUpdated)
    if (this.isUpdated == true) {
      //$('#pushIndicator').fadeOut();
    }  
  }, 1800);
}

inBackgroundPause(){
  console.log('Me fui');
  
  let plataforma:any; let versionEnDispositivo:any; let evaluacion:any;
    let subscriptionID:any; let titulo:any; let mensaje:any; let URL:any;
  setTimeout(() => {
    let suscripcionData:any = localStorage.getItem('suscriptionID'); 
    let sus = JSON.parse(suscripcionData); let store:any;
    console.log('sus.codigo '+sus.codigo);
    //console.dir(sus);
    if (sus) {
      ////alert('sus.codigo '+sus.codigo)
      subscriptionID = sus.codigo;
      if (this.platform.is('android') == true) {
        plataforma = 'android';
        versionEnDispositivo = versionAndroid.versionCodigo;
        store = 'Playstore';
        URL = 'https://testportal.porsalud.net/Outer/AppRepositorio/HELP/Clientes/HELP.apk';
      }else{
        plataforma = 'ios';
        versionEnDispositivo = versionIOS.versionCodigo;
        store = 'Appstore';
        URL = '';
      }
    }


    if (this.correos[0]?.Correo) {
      this.correoActual = this.correos[0].Correo;  
    }else{
      this.correoActual = this.DatosClienteApp.Correo;
    }

      console.log('Aqui consigo la sesion')
      this.isSesion = localStorage.getItem('isSesion');
      
      console.log('Mi sesion es '+this.isSesion);

      if (this.isSesion == 'true') {
        console.log('Adentro '+this.isSesion);
        let screen = 'home';
        ////alert(plataforma)
        this.api.GetAppVersion('ios').pipe( 
          finalize(async ()=>{console.log('fin')})
        ).subscribe(
           async (res) =>{
            this.versionDB = res;
            console.log('GetAppVersion '+ this.versionDB)
            ////alert('Misma versión? '+(versionEnDispositivo==this.versionDB));
            evaluacion = (versionEnDispositivo==this.versionDB)
            console.log('evaluacion '+evaluacion)
            if (evaluacion == false) {
              titulo = 'Nueva versión disponible';
              mensaje = 'La versión '+this.versionDB+' ya está disponible en '+store+' para tu teléfono '+plataforma+'. Puedes descargarla haciendo click en esta notificación';

              setTimeout(() => {
                //alert('Ahora '+subscriptionID)
                this.api.EnviarNotificacion(subscriptionID, titulo, mensaje, URL).pipe( 
                  finalize(async ()=>{console.log('fin')})
                ).subscribe(
                  async (res) =>{
                    //alert('Lo hice')
                    // levantar notificación interna
                  }
                )
              }, 3000);
            }
            
           }
        )
      }else{
        this.goTo('login');
        console.log('Doña Nica es maje');
      }
    }, 3000);

}

sendPush(){
  let plataforma:any; let versionEnDispositivo:any; let evaluacion:any;
    let subscriptionID:any; let titulo:any; let mensaje:any; let URL:any;
  setTimeout(() => {
    let suscripcionData:any = localStorage.getItem('suscriptionID'); 
    let sus = JSON.parse(suscripcionData); let store:any;
    console.log('sus.codigo '+sus.codigo);
    //console.dir(sus);
    if (sus) {
      ////alert('sus.codigo '+sus.codigo)
      subscriptionID = sus.codigo;
      if (this.platform.is('android') == true) {
        plataforma = 'android';
        versionEnDispositivo = versionAndroid.versionCodigo;
        store = 'Playstore';
        URL = 'https://testportal.porsalud.net/Outer/AppRepositorio/HELP/Clientes/HELP.apk';
      }else{
        plataforma = 'ios';
        versionEnDispositivo = versionIOS.versionCodigo;
        store = 'Appstore';
        URL = '';
      }
    }


    if (this.correos[0]?.Correo) {
      this.correoActual = this.correos[0].Correo;  
    }else{
      this.correoActual = this.DatosClienteApp.Correo;
    }

      console.log('Aqui consigo la sesion')
      this.isSesion = localStorage.getItem('isSesion');
      
      console.log('Mi sesion es '+this.isSesion);

      if (this.isSesion == 'true') {
        console.log('Adentro '+this.isSesion);
        let screen = 'home';
        ////alert(plataforma)
        this.api.GetAppVersion('ios').pipe( 
          finalize(async ()=>{console.log('fin')})
        ).subscribe(
           async (res) =>{
            this.versionDB = res;
            console.log('GetAppVersion '+ this.versionDB)
            ////alert('Misma versión? '+(versionEnDispositivo==this.versionDB));
            evaluacion = (versionEnDispositivo==this.versionDB)
            console.log('evaluacion '+evaluacion)
            if (evaluacion == false) {
              this.titulo = 'Nueva versión disponible';
              this.mensaje = 'La versión '+this.versionDB+' ya está disponible en '+store+' para tu teléfono '+plataforma+'. Puedes descargarla haciendo click en esta notificación';


              setTimeout(() => {
                //alert('Ahora '+subscriptionID)
                this.api.EnviarNotificacion(subscriptionID, titulo, mensaje, URL).pipe( 
                  finalize(async ()=>{console.log('fin')})
                ).subscribe(
                  async (res) =>{
                    //alert('Lo hice')
                    // levantar notificación interna
                  }
                )
              }, 3000);
            }
            
           }
        )
      }else{
        this.goTo('login');
        console.log('Doña Nica es maje');
      }
    }, 3000);

}



goSolicitud(){
  //this.resetCache();
  localStorage.setItem('fromExpediente', 'false');
  localStorage.setItem('homeOrigen', 'true');
  this.router.navigateByUrl('expediente-solicitud');
}

goSolicitudEmergencia(){
  this.resetCache();
  localStorage.setItem('fromExpediente', 'false');
  localStorage.setItem('homeOrigen', 'true');
  this.router.navigateByUrl('expediente-emergencia');
}

resetCache(){
  localStorage.setItem('latitudOrigen', '');
  localStorage.setItem('longitudOrigen', '');
  localStorage.setItem('nombreDireccionActual', '');
  localStorage.setItem('newAddress', '');
  localStorage.setItem('isNewAddress', 'false');
  localStorage.setItem('direccionSearch', '');
  localStorage.setItem('coordType1', 'false');
  localStorage.setItem('fotos', JSON.stringify([]));
  localStorage.setItem('esNuevaDireccion', 'false');
  localStorage.removeItem('polizaActual');
  localStorage.removeItem('categoria-emergencia');
  localStorage.removeItem('laCategoria');  

  /*
 localStorage.removeItem('CLT_ORIGEN');
 localStorage.removeItem('CLT_DESTINO');
 localStorage.removeItem('direccionActual');
 localStorage.removeItem('nombreDireccionActual');
 localStorage.removeItem('latitudOrigen');
 localStorage.removeItem('longitudOrigen');
 localStorage.removeItem('esNuevaDireccion');
 localStorage.removeItem('esDestino');
 localStorage.removeItem('isNewDate');
 localStorage.removeItem('vehiculoId');
 localStorage.removeItem('selectedDate');
 localStorage.removeItem('formattedDate');
 localStorage.removeItem('servicioId');
 localStorage.removeItem('polizaActual');
 localStorage.removeItem('currentCategoryIndex');
 localStorage.removeItem('idCategoriaActual');
 localStorage.removeItem('polizaId');
 localStorage.removeItem('idPlanActual');
 localStorage.removeItem('direccionId');
 localStorage.removeItem('idOrigenDireccion');
 */
}

iniciarAtenciones(){
  this.getAtencionesRefresh();
  this.getAtencionesActivas();
  this.appPauseHandler();
  this.getColorEstado();
  this.miPais = 'HN';
  
}

handleCollapse(type:any){
 // alert(type+', '+this.isUpdated)
  
  if (this.isCollapse == true) {
    this.collapsePush();
    return;
  }else{
    this.updateApp();
      return;
    
  }
  
}

collapsePush(){
  $('#pushIndicator').fadeOut();
}

GuardarTokenPush(){
  let suscripcionData:any = localStorage.getItem('suscriptionID'); 
  let sus = JSON.parse(suscripcionData); let store:any;
  this.miOneSignalSuscriptionId = sus.codigo;
  const pushJson = {
        IdUsuario: this.user.UserId,
        TokenPush: this.miOneSignalSuscriptionId
      }

    this.api.ActualizarTokenPush(pushJson).pipe(
      finalize(async () => {
        //this.isLoading = false;
      })
    ).subscribe(
      (res) => {
        //alert('Lo hice')
        console.log('Se suponía que aca saliamos notificados ');
        console.log(res)
      }
    )
}


cerrarSaludo(){
  this.saludoCerrado = true;
  if (this.platform.is('android') == true) {
      $('#chipSaludo').removeClass('saludo-in-android');
      $('#chipSaludo').addClass('saludo-out-android');
      this.notificationYPosition = '35px'; 
    }else{
      $('#chipSaludo').removeClass('saludo-in');
      $('#chipSaludo').addClass('saludo-out');
      this.notificationYPosition = '120px';
    }
  
}

abrirSaludo(){
    this.saludoCerrado = false;
  if (this.platform.is('android') == true) {
    $('#chipSaludo').removeClass('saludo-out-android');
    $('#chipSaludo').addClass('saludo-in-android');
    this.notificationYPosition = '445px';
  }else{
    $('#chipSaludo').removeClass('saludo-out');
    $('#chipSaludo').addClass('saludo-in');
    this.notificationYPosition = '565px';
  }
  
}

async updateApp() {
  localStorage.setItem('isUpdated', 'true');
  if (this.platform.is('ios')) {
    this.canDismiss = true;
    const testflightURL = "https://testflight.apple.com";
    
    //window.open('https://apps.apple.com/hn/app/m%C3%A9dico-24-7/id1435631561', "_system");
    window.open(testflightURL, "_system");
  } else {
    this.canDismiss = true;
// https://play.google.com/store/apps/details?id=net.porsalud.medico247&hl=es_HN&gl=US   
    this.Browser.create('https://testportal.porsalud.net/Outer/AppRepositorio/HELP/Clientes/HELP.apk', "_system");
  }
}

enterView(){
  
  this.isAndroid = this.platform.is('android');
  let regresaDeEmergencia:boolean = localStorage.getItem('esDeEmergencia') == 'true';
  //this.isLoading = true;
  //alert(saludo-out)
  setTimeout(() => {

    let nomostrarmas = localStorage.getItem('nomostrar') == 'true';

    if (nomostrarmas == true) {
          $('#chipSaludo').addClass('saludo-out'); 

          if (this.isAndroid == true) {
            this.notificationYPosition = '35px';
          }else{
            this.notificationYPosition = '120px';
          }
               
    }else{

          if (regresaDeEmergencia == true && this.saludoCerrado == true) {
            if (this.isAndroid == true) {
              this.notificationYPosition = '35px';
            }else{
              this.notificationYPosition = '120px';
            }
          }else{
            if (this.isAndroid == true) {
              $('#chipSaludo').addClass('saludo-in-android');
              this.notificationYPosition = '442px';
            }else{
              $('#chipSaludo').addClass('saludo-in');
              this.notificationYPosition = '575px';
            }
          }
          
    }

    this.iniciarAtenciones();
  }, 900);
  this.platform.ready().then(() => {
     
    this.refreshIntervalIOnce = setInterval(() => {
      this.getAtencionesRefresh();
      setTimeout(() => {
        clearInterval(this.refreshIntervalIOnce);
      }, 6000); 
    }, 3000);

    this.refreshInterval = setInterval(() => {
      let connect:any = localStorage.getItem('conectividad');
      let conexion = (connect=='true');
      
      //this.isLoading = false;
    }, 30000);

    setTimeout(() => {
      if (this.isAndroid == false) {
        $('#welcomeAndroid').fadeOut();
        $('#welcomeIOS').fadeIn();
      }
    }, 3000);
  
    setTimeout(() => {
      this.getAtencionesActivas();
      this.appPauseHandler();
      this.miPais = 'HN';
      
    }, 600);
  
    
  });
  /**/
}



async getAtencionesActivas() {
  this.filtroAtenciones = [];  this.atencionesTodas = [];  this.results = [];
   let comparacion:any;

  // Obtener el inicio de semana
  this.inicioSemana = this.obtenerInicioDeSemana();
  this.inicioSemanaIso = new Date(this.inicioSemana).toISOString();
  console.log('Esta semana comenzó en '+this.inicioSemanaIso.split('Z')[0]);

  if (this.user) {
    let identidadCliente = this.identidades.NumeroIdentificacion;
    ////alert(identidadCliente)
    this.api.SinestralidadCliente(identidadCliente).pipe(
      finalize(async () => {
        //this.isLoading = false;
      })
    ).subscribe(
      (res) => {

        this.atencionesTodas = res;
        localStorage.setItem('atencionesTodas', JSON.stringify(this.atencionesTodas));

        for (let index = 0; index < res.length; index++) {
          const element = res[index];
          
          comparacion = (new Date(element.Fecha) >= new Date(this.inicioSemanaIso));
          //console.log('comparacion '+comparacion);

          if (element.IdEstado == 6 && comparacion==true) {
            this.filtroAtenciones.push(element);
          }

          if (index==(res.length-1)) {
            console.log('Las atenciones son ');
            let aten:any = localStorage.getItem('atencionesTodas');
            this.atencionesTodas = JSON.parse(aten);
            console.dir(this.filtroAtenciones);
            console.dir(this.atencionesTodas);

            setTimeout(() => {
              this.filtroAtenciones = this.eliminarDuplicados(this.filtroAtenciones);
              console.log('filtrados sin duplicados son ');
              console.log(this.filtroAtenciones);
              console.log('y su tamaño es '+this.filtroAtenciones.length);


              //self.alert(this.filtroAtenciones.length)
              for (let index = 0; index < this.filtroAtenciones.length; index++) {
                const element = this.filtroAtenciones[index];
                //this.marcarEstadosDeSeguimiento(element.Id);
              }
            }, 50);
          }
        }
      }
    )


  }

  

    /*
    this.api.MisAtencionesActivasCliente(currentCliente.NumeroIdentificacion).pipe(
      finalize(async () => {
        this.isLoading = false;
      })
    ).subscribe(
      (res) => {
        this.filtroAtenciones = res;
        this.atencionesAgentes = this.user.Agentes;
        this.proveedorServicios = this.user.Servicios;
        console.log('Los agentes ');
        console.dir(this.atencionesAgentes);
        console.dir(this.proveedorServicios);

        for (let indexMax = 0; indexMax < this.filtroAtenciones.length; indexMax++) {
          const element = this.filtroAtenciones[indexMax];
          this.maxArray.push(element.IdAtencion);

          if (indexMax==(this.filtroAtenciones.length-1)) {
            console.dir(this.maxArray);
            //let daMax = Math.max(this.maxArray);
            const maximo = this.maxArray.reduce((a: number, b: number) => Math.max(a, b), -Infinity);
            console.log('El valor máximo es '+maximo);    
          }
        }

        
  
        setTimeout(() => {
          for (let index = 0; index < this.atencionesAgentes.length; index++) {
            const element = this.atencionesAgentes[index];
            let status = element.EstadoId;
            console.log('El status es '+status+' y el color es '+estadosAgente[status-1]);
  
            // localStorage.setItem('actualizada-'+this.idAtencion
            $('.item-inner').eq(index).attr('style', 'border-block-color: '+estadosAgente[status-1]+';');
            $('.unit-status-mark').eq(index).attr('style', 'color : '+estadosAgente[status-1]+';');
          }  
          
          setTimeout(() => {
            ////alert('Voy')
            for (let index = 0; index < this.proveedorServicios.length; index++) {
              const element = this.proveedorServicios[index];
              //$('.servicio-tipo').eq(index).text(this.transformText(element.TipoAtencion)); //css('text-transform', 'capitalize;');
              console.log('No Transformado '+element.TipoAtencion);
              //console.log('Transformado '+this.transformText(element.TipoAtencion.toString()));
            }  
          }, 3000);
          
        }, 1000);
        
        
  
        this.filtroAtenciones.sort((a: { IdAtencion: number; },b: { IdAtencion: number; })=> b.IdAtencion-a.IdAtencion);
        atencionesCount = this.filtroAtenciones.length;
  
        for (let indexFilter = 0; indexFilter < this.filtroAtenciones.length; indexFilter++) {
          const element = this.filtroAtenciones[indexFilter];
          let fechaFormateada = this.formatearFecha(element.Fecha);
          this.filtroAtenciones[indexFilter].Fecha = fechaFormateada.fechaF;
          this.filtroAtenciones[indexFilter].Hora = fechaFormateada.horaF;
          if (indexFilter == 0) {
            this.atIndex = element.IdAtencion;
            this.firstSegmentId = element.IdAtencion;
          }
        }
    
        setTimeout(() => {
          $('#segmentId').text(this.firstSegmentId);
          setTimeout(() => {
            //this.verExpediente(this.atIndex);
          }, 2000);
        }, 1000);
    
        localStorage.setItem('atencionesCount', atencionesCount.toString());
      }
    )

    */
  
  
}

marcarEstadosDeSeguimiento(idAtencion:any){
  
    this.api.ObtenerSeguimientoAtencion(idAtencion).pipe(
      finalize(async () => {})
    ).subscribe(
      (res) => {console.log('Listado de seguimientos ');console.dir(res);}
    )

    setTimeout(() => {
      let atencionContenedor = document.getElementsByClassName('numero-atencion');
      let segs:any = localStorage.getItem('losSeguimientos-'+idAtencion);
      this.seguimientosArray = JSON.parse(segs);
      console.log('Mis seguimientos ahora son para atención '+idAtencion);
      console.dir(this.seguimientosArray);
      for (let index = 0; index < this.seguimientosArray.length; index++) {
        const element = this.seguimientosArray[index];
        if (element.TipoSeguimiento == 54) {
          for (let indexa = 0; indexa < atencionContenedor.length; indexa++) {
            let atencionFront = $('.numero-atencion').eq(indexa).text();
            const elementa = atencionContenedor[indexa];
            if (parseInt(atencionFront)==element.RefAtencionId) {
              localStorage.setItem('servicio-finalizado-atencion-'+idAtencion, indexa.toString());
              $('.marca-finalizada').eq(indexa).fadeIn();
            }

          }
        }
      }
    }, 900);
  }

ejecutarEventoUnaSolaVez() {
  console.log('¡Evento ejecutado solo una vez!');
  this.filtroAtenciones = this.filtroAtencionesRefresh;

  setTimeout(() => {
    this.filtroAtenciones = this.eliminarDuplicados(this.filtroAtenciones);
    console.log('filtrados sin duplicados son ');
    console.log(this.filtroAtenciones);
    console.log('y su tamaño es '+this.filtroAtenciones.length);
              
    for (let index = 0; index < this.filtroAtenciones.length; index++) {
      const element = this.filtroAtenciones[index];
      this.marcarEstadosDeSeguimiento(element.Id);
    }
  }, 300);
    

  localStorage.removeItem('nuevaAtencionCreada');


  this.elementoActivo = false;
}

async getAtencionesRefresh() {
  this.filtroAtencionesRefresh = [];  this.atencionesTodasRefresh = [];
  let comparacionRefresh:any; let compare:any; this.pendientesArray = [];
  this.nuevaAtencion = localStorage.getItem('nuevaAtencionCreada') == 'true';
  console.log('elementoActivo '+this.elementoActivo);

  if (!this.nuevaAtencion) {
    
  }
  

  // Obtener el inicio de semana
  this.inicioSemana = this.obtenerInicioDeSemana();
  this.inicioSemanaIso = new Date(this.inicioSemana).toISOString();
  console.log('Esta semana comenzó en '+this.inicioSemanaIso.split('Z')[0]);

  this.api.SinestralidadCliente(this.identidades.NumeroIdentificacion).pipe(
    finalize(async () => {})
  ).subscribe(
    (res) => {let atencionesTodas = res;console.log('Todas refresh');console.dir(res);

      for (let index = 0; index < atencionesTodas.length; index++) {
        const element = atencionesTodas[index];
        console.log('element todas '); console.dir(element);
        if (element.IdEstado == 1 || element.IdEstado == 2) {
          this.pServicio = element.Servicio;
          this.elementoActivo = true;
          this.pendientesArray.push(
            {
              idAtencion: element.Id
            }
          )
        }

        if (index==(atencionesTodas.length-1)) {
          console.log(this.pendientesArray.length)
          console.dir(this.pendientesArray)
          
        }
      }
    }
  )
  

  if (this.user) {
    let identidadCliente = this.identidades.NumeroIdentificacion;
    this.api.SinestralidadCliente(identidadCliente).pipe(
      finalize(async () => {})
    ).subscribe(
      (res) => {

        this.atencionesTodasRefresh = res;
        localStorage.setItem('atencionesTodasRefresh', JSON.stringify(this.atencionesTodasRefresh));

        for (let index = 0; index < res.length; index++) {
          const element = res[index];
          
          comparacionRefresh = (new Date(element.Fecha) >= new Date(this.inicioSemanaIso));

          if (element.IdEstado == 6 && comparacionRefresh==true) {
            this.filtroAtencionesRefresh.push(element);
          }

          if (index==(res.length-1)) {
            console.log('Las atenciones son ');
            console.dir(this.filtroAtencionesRefresh);
            
            let atencionesActivas = this.filtroAtenciones.length;
            let atencionesRefresh = this.filtroAtencionesRefresh.length;
            compare = atencionesRefresh!=atencionesActivas;
            console.log('Hay nuevas atenciones? '+compare);

            console.log('pendientesArray '+this.pendientesArray.length);
            console.dir(this.filtroAtencionesRefresh)
            if (this.pendientesArray.length == 0) {
              this.pAtencionId = null;
              this.eventoDisparado = true; // Asegura que ocurra una sola vez
              this.ejecutarEventoUnaSolaVez();
            }else{
              this.pAtencionId = this.pendientesArray[0]?.idAtencion;
              this.atencionPID = this.pendientesArray[0]?.idAtencion;
            }
          }
        }
      }
    )
  }  
}


  ngOnInit() {}

  getfondo(atencionId: any) {
    this.api.obtenerFotoPorAtencion(atencionId, 1).pipe( 
      finalize(async ()=>{console.log('fin')})
    ).subscribe(
       async (res) =>{
        this.laImg = imagePrefix+res[0].FotoFirma;
      },
      async (res) => {
        console.log(res.status)
        this.laImg = fondos[Math.floor(Math.random() * fondos.length)];
      }
    )
    
  }

  goSearch() {
    let identidadCliente = this.identidades.NumeroIdentificacion;
    this.api.SinestralidadCliente(identidadCliente).pipe(
      finalize(async () => {
      })
    ).subscribe(
      (res) => {

        this.atencionesTodas = res;
        localStorage.setItem('atencionesTodas', JSON.stringify(this.atencionesTodas));
        
        setTimeout(() => {
          this.getAtenciones();
          this.openModalSearch();
        }, 900);
        
        
      }
    )
    
  }

  alertMe(){
    
    setTimeout(() => {
      console.log('Me')  
      $('#menuPop').click();
    }, 600);
  }

  handleRefresh(event:any) {
    setTimeout(() => {
      this.iniciarAtenciones();
      event.target.complete();
    }, 500);
  };

  closeSearch(){
    $('#greenStat').fadeIn('xslow');
    $('#profile-toolbar').fadeIn('xslow');
    $('#anyStat').fadeOut('xslow');
    this.isSearch = false;
  }

  async getAtenciones() {
    this.atenciones = this.atencionesTodas; 
      this.lasAtenciones = this.atencionesTodas;
      this.results = this.atencionesTodas;
      localStorage.setItem('results', JSON.stringify(this.results));

    if (this.user) {
      //alert(this.user.UserId)
      let identidadCliente = this.identidades.NumeroIdentificacion;
      this.api.MisAtenciones(this.user.UserId).pipe(
        finalize(async () => {
          this.isLoading = false;
        })
      ).subscribe(
        (res) => {
          let indexAtenciones: any = 0;
          this.atenciones = res; 
          this.lasAtenciones = res;
          this.results = res;
  
          console.log('Las atenciones');
          console.dir(this.atenciones);
          localStorage.setItem('atenciones', JSON.stringify(this.atenciones));
  
  
          if (this.atenciones) {
            let products = this.atenciones.sort((a,b)=> b.IdAtencion-a.IdAtencion);
  
          if (products.length > 0) {
            for (let index = 0; index < products.length; index++) {
              const element = products[index];
              //console.log(element.Fecha)
              let fechaFormateada = this.formatearFecha(element.Fecha);
              this.results[index].Fecha = fechaFormateada.fechaF;
              this.results[index].Hora = fechaFormateada.horaF;
    
              if (index == (products.length-1)) {}
            }
    
            setTimeout(() => {
              const atencionesIds = document.getElementsByClassName('atencion-id');
              ////alert(atencionesIds.length)  
              if (this.atenciones) {
                for (let index = 0; index < this.atenciones.length; index++) {
                  const element = this.atenciones[index];
                  atencionesIds[index].setAttribute('style', 'color:'+element.ColorEstado);
                }
              }
              
            }, 1000);
    
            this.atenciones.forEach(item => {
              this.atIndex = item.IdAtencion;
              this.elCliente = item.Cliente;
              this.elServicio = item.Servicio;
              this.elColorEstado = item.ColorEstado;
            });
          }else{
  
          }
          }
          
          
        },
        async (res) => {}
      )
      /**/
    }
    
  }


  async getNotificaciones() {
    this.notificationsCount = 0;
    //this.isLoading = true;
    if (this.api.currentUser) {
      /*
      this.api.MisAtenciones(this.api.currentUser.ProveedorAgenteId).pipe(
        finalize(async () => {
          this.isLoading = false;
        })
      ).subscribe(
        (res) => {
          let estasAtenciones: any;
          estasAtenciones = res; 
          
          for (let index = 0; index < estasAtenciones.length; index++) {
            const element = estasAtenciones[index];
            this.api.ObtenerNotificacionesAgenteProveedor(element.IdAtencion).pipe(
              finalize(async () => {
              })
            ).subscribe(
              async (res) => {
                console.log('Esto va a notificaciones ');
                console.dir(res[0]);

                if (res[0].Estado == 1) {
                  this.misNotificaciones.push(res[0]);
                  this.notificationsCount+=1;
                  
                  console.log(this.notificationsCount);  
                }

                if (index == (estasAtenciones.length-1)) {
                  
                  console.log('El arreglo de notificaciones ');
                  console.dir(this.misNotificaciones);
                  if (this.notificationsCount == 0) {
                    $('#notificationCount').fadeOut();
                    $('#notificationCountTop').fadeOut();
                  }else{
                    $('#notificationCount').fadeIn();
                    $('#notificationCountTop').fadeIn();
                  }
                  localStorage.setItem('misNotificaciones', JSON.stringify(this.misNotificaciones));
                }
                
              }
            )

            
          }
          
          
        },
        async (res) => {}
      )
      */
    }
    
  }


  verExpedienteBusqueda(idAtencion: number, indexInput:any) {
    
    this.elColorEstado = this.results[indexInput].ColorEstado;
    
    localStorage.setItem('elColorEstado', this.elColorEstado);
    localStorage.setItem('idAtencion', idAtencion.toString());

    this.obtenerCacheCliente(idAtencion);

    this.api.DatosDeAtencion(idAtencion).pipe(
      finalize(async () => {
      })
    ).subscribe(
      async (res) => {
        this.datosDeAtencion  = res;
        let identidadAsegurado = res[0].IdentidadCliente;
        localStorage.setItem('datosDeAtencion', this.datosDeAtencion);
        localStorage.setItem('identidadAsegurado', identidadAsegurado);
      },
      async (res) => {}
    )
    this.results = [];
    this.router.navigate(['./expediente'], { queryParams: { Id: idAtencion, Source:2 } });
  }

  obtenerCacheCliente(AtencionId:any){
    this.api.ObtenercacheCliente(AtencionId).pipe(
      finalize(async () => {
        //this.isLoading = false;
      })
    ).subscribe(
      async (res) => {
        

        console.log("Detalles de cache en ver expediente: " + res.length);
        console.dir(res);
        if (res) {
          let indexFlag = 'no tiene';
        let respuesta = '';
        let verificacion:any;
        for (let index = 0; index < res.length; index++) {
          const element = res[index];
          respuesta = respuesta+element;
          
          if (index== (res.length-1)) {
            ////alert(respuesta) 
            ////alert(respuesta.indexOf(indexFlag))
            verificacion = respuesta.indexOf(indexFlag);
            ////alert(verificacion)
            if (verificacion != -1) {
              ////alert('Voy para cliente')
              this.esClienteCompleto = false;
            }else{
              ////alert('Voy para ajustador')
              this.esClienteCompleto == true;
            }
          }
        }

          //this.cacheCount = res.length;
          //if (this.cacheCount>0) {}else{}
          
        }else{
         this.esClienteCompleto = false;
        }
        
      },
      async (error) => {
        this.esClienteCompleto = false;
        //this.cacheCount = 0;
      }
    )
  }

  handleInput(event:any) {
    const query = event.target.value.toLowerCase();

    if (this.atenciones) {
      this.results = this.atenciones.filter((d) => 
        d.Cliente.toLowerCase().indexOf(query) > -1 ||
        d.Fecha.toString().toLowerCase().indexOf(query) > -1 ||
        d.IdAtencion.toString().toLowerCase().indexOf(query) > -1
      );
  
      setTimeout(() => {
        const atencionesIds = document.getElementsByClassName('atencion-id');
        ////alert(atencionesIds.length)  
        if (this.atenciones && (this.results.length == this.atenciones.length)) {
          for (let index = 0; index < this.atenciones.length; index++) {
            const element = this.atenciones[index];
            atencionesIds[index].setAttribute('style', 'color:'+element.ColorEstado);
          }  
        }
        
      }, 400);
    }
    
  }


  seleccionarAtencion(idAtencion: any, indexInput: any, origen:any, estadoId:any) {

    localStorage.setItem('estadoAtencion', estadoId);
    
    for (let index = 0; index < colorEstadosAtenciones.length; index++) {
      const element = colorEstadosAtenciones[index];
      if (element.id==estadoId) {
        ////alert(idAtencion+': any,'+ indexInput+': any,'+ origen+', idestado: '+estadoId+', color: '+colorEstadosAtenciones[index].color); 
        let elColorEstado:any =  colorEstadosAtenciones[index].color;
        localStorage.setItem('elColorEstado', elColorEstado);  
      }
    }

    this.atIndex = idAtencion;
    localStorage.setItem('idAtencion', idAtencion);
    //this.isLoading = true;

    localStorage.setItem('esSeguimiento', 'true');
    localStorage.setItem('fromEmergencia', 'false');
    this.verExpediente(this.atIndex);
    
    ////alert(idAtencion+', '+indexInput+', '+origen+', ');
    /*
    this.elColorEstado = this.filtroAtenciones[indexInput].ColorEstado;
    
    localStorage.setItem('elColorEstado', this.elColorEstado);
    
    ////alert(this.atIndex)
    this.atIndexId = indexInput;
    localStorage.setItem('idAtencion', idAtencion);
    localStorage.setItem('elCliente', this.filtroAtenciones[indexInput].Cliente);
    this.getfondo(idAtencion);

    if (this.elColorEstado == "green") {
      this.isLoading = true;

      this.verExpediente(this.atIndex);
      
      this.api.DatosDeAtencion(idAtencion).pipe(
        finalize(async () => {
          this.isLoading = false;
        })
      ).subscribe(
        async (res) => {
          console.log("Detalles de audiencia : " + res.length);
          console.dir(res);
          let identidadAsegurado = res[0].IdentidadCliente;
          ////alert(identidadAsegurado)
          this.datosDeAtencion = [];

          console.log("Los datos de atención")
          for (let indexa = 0; indexa < datosAtencionKeys.length; indexa++) {
            const elementa = datosAtencionKeys[indexa];
             //console.log(elementa.nombre)
             let daKey = elementa.nombre;
             this.datosDeAtencion.push(
              {key:elementa.nombre, value:res[0][daKey]}
             );
             if (indexa==(datosAtencionKeys.length-1)) {
              console.log('Atención '+idAtencion);
              ////alert(res[0].FechaInicio)
              //console.log('FechaHora'+res[0].FechaInicio.toString().split('T')[0]);
              let laFecha = res[0].FechaInicio.toString().split('T')[0];
              let laHora = res[0].HoraDeAccidente;
              console.log('FechaHora '+(laFecha+'T'+laHora))
              localStorage.setItem('FechaHora', laFecha+'T'+laHora);
              console.log('Mis datos de atención en home');
              console.dir(this.datosDeAtencion)
              this.verExpediente(this.atIndex);
             }
          }
        },
        async (res) => {}
      )
      

      this.api.obtenerFotoPorAtencion(idAtencion, 3).pipe(
        finalize(async () => {
          this.isLoading = false;
        })
      ).subscribe(
        async (res) => {
          console.log("Firmas para este usuario : " + res.length);
          console.dir(res);
          for (let index = 0; index < res.length; index++) {
            const element = res[index];
            if (index == (res.length - 1)) {
              this.firmaPrecargada = imagePrefix + element.FotoFirma;
              localStorage.setItem("dSignatureAsegurado", this.firmaPrecargada);
              this.isSignature = true;
            }

          }
        },
        async (res) => {
          this.firmaPrecargada = emptySignatureWhite;
          localStorage.setItem("dSignatureAsegurado", this.firmaPrecargada);
          this.isSignature = false;
        }
      );
      
    } else {
      this.firmaPrecargada = emptySignatureWhite;
      this.isSignature = false;
      this.textoEmergente1 = "Esta atención ya no puede editarse.\n\r"
      this.textoEmergente2 = 'Para mayor detalle, consulta a tu administrador de sistema.';
    }

    let daSegmentsContainer = document.getElementsByClassName('segment-item-atenciones');
    let daIndex = indexInput;
    for (let index = 0; index < daSegmentsContainer.length; index++) {
      const element = daSegmentsContainer[index];
      if (daIndex == index) {
        element.setAttribute('style', 'color:#7da1c4;border:2px solid #7da1c4;border-radius:10px;');
      } else {
        element.setAttribute('style', 'color:gray;border:none');
      }
    }

    for (let index = 0; index < this.filtroAtenciones.length; index++) {
      const element = this.filtroAtenciones[index];
      ////alert(element.LogEstado)
      if (idAtencion == element.IdAtencion) {
        this.atIndex = element.IdAtencion;
        this.elCliente = element.Cliente;
        this.elServicio = element.Servicio;
        this.elColorEstado = element.ColorEstado;
        this.laFecha = element.Fecha;

      }
    }

    if (this.sig) {
      this.sig.clear();
    }
    */
  }

  openAudios(){
    window.open('https://branham.org/es/home');
  }

  verExpediente(idAtencion: number) {
    localStorage.setItem('esBitacora', 'true');
    this.router.navigate(['./expediente-cliente'], { queryParams: { Id: idAtencion, Source:1}});
  }

updateDisplay(): void {
  this.conteoDeTiempo = 
    `${this.hours.toString().padStart(2, '0')}:${this.minutes.toString().padStart(2, '0')}:${this.seconds.toString().padStart(2, '0')}`;
  //console.log('Tiempo transcurrido : '+this.conteoDeTiempo);
}

ToTime = (segundos:any) => {
  let resultado:any = '';
  const minutos = Math.floor(segundos / 60)
  const segundos_restantes = segundos - (minutos * 60)
  const horas = Math.floor(minutos / 60)
  const minutos_restantes = minutos - (horas * 60)
  this.minSum = minutos_restantes+this.minutes;
  if (minutos_restantes > 0) {
    resultado = horas + ' horas, ' + (this.minSum) + ' minutos '+', algunos segundos : '+this.seconds;
  }else{
    resultado = horas + ' horas ';
  }
   
  return (resultado);
}

cancelarAtencion(idAtencion: number, fechaAtencion:any, servicio:any){
  let ahora = new Date().toISOString();
  let hoy = ahora.split('Z')[0];

  const date1 = new Date(fechaAtencion); // 3:30 PM
  const date2 = new Date(hoy); // 1:00 PM

  const diffMs = date1.getTime() - date2.getTime(); // Diferencia en milisegundos
  const difSeg = diffMs / 1000; // diferencia en segundos
  const diffMins = diffMs / (1000 * 60); // Diferencia en minutos
  const diffHours = diffMs / (1000 * 60 * 60); // Diferencia en horas

  let TiempoEspera = this.hours+':'+this.minSum+':'+this.seconds;


  this.openModalCancelacion(idAtencion, TiempoEspera, servicio);

  let horasMinutos = this.ToTime(difSeg);
  console.log(`Diferencia: ${diffHours} horas, `+`${diffMins} minutos`+', la diferencia en horas y minutos es '+horasMinutos);
  /////alert('Voy a cancelar '+idAtencion+', de esta hora '+fechaAtencion.split('.')[0]+', para esta hora '+hoy)
}

  setStore(){
    let store:any; let app:any;
    if (this.platform.is('ios')) {
      store = Store[0].appStore;
      app = App[0].appUriIos;
    }else{
      store = Store[0].playStore;
      app = App[0].appUriAndroid;
    }

    setTimeout(() => {
      this.openAppInStore(store, app);
    }, 600);
  }

  openAppInStore(store:any, app:any){
    window.open(store+app);
  }

  catchMonth(sum:number){
    if (!(sum<0)) {
      this.currentMonthIndex = (this.currentMonthIndex+sum);
      this.currentEvents = calendarioEventos[this.currentMonthIndex].eventos;  
    }
    
  }

  loadModal(){
    this.isModalOpen = true;

    console.log('Los eventos actuales ');
    console.dir(this.currentEvents);

    
    

    setTimeout(() => {
      $('ion-button').on('click', res =>{
        console.log($(this).text())
      })

      if (this.currentEvents) {
        for (let indexC = 0; indexC < this.currentEvents.length; indexC++) {
          const elementEvento = this.currentEvents[indexC];
          this.isPast = this.compararFechas(elementEvento.fecha);
          if (this.isPast == false) {
            $('.evento-item').eq(indexC).prop('disabled', true);
          }
        }
      }
    }, 1000);
  }

  getThisDate(){
    console.log('La fecha es '+this.fechaActual);
  }

  getMonth(datePicker: HTMLIonDatetimeElement) {
    const value = datePicker.value as string; // Ejemplo: "2025-01-19"
    const month = new Date(value).getMonth() + 1; // Los meses van de 0-11, por eso se suma 1
    console.log('Mes inicial:', month);
    //return month;
  }

  showdate(){console.log(this.myDate);}

  formatearFecha(mydate:any){
    //console.log("Esta es mi fecha :");
    //console.log(mydate);
    var dateFormat = mydate.split('T')[0]; 
    var timeFormat = mydate.split('T')[1];

    this.fHora = timeFormat.toString().substring(0,5);
    let anio = dateFormat.toString().substring(0,4);
    let mes = dateFormat.toString().substring(5, 7);
    let dia = dateFormat.toString().substring(8);

    let laFormateada = dia+'-'+mes+'-'+anio;// +' '+timeFormat.toString().substring(0, 5); 
     console.log(laFormateada);
     let fechaArray = {
      fechaF: laFormateada,
      horaF: this.fHora
     }
     return fechaArray;
  }

  obtenerInicioDeSemana() {
    const fechaActual = new Date();
    const diaDeLaSemana = fechaActual.getDay();
  
    // El inicio de la semana es lunes, que se representa como 1 en getDay()
    const diferenciaDeDias = (diaDeLaSemana === 0) ? 6 : diaDeLaSemana - 1;
  
    const inicioDeSemana = new Date(fechaActual.getFullYear(), fechaActual.getMonth(), fechaActual.getDate() - diferenciaDeDias);
  
    return inicioDeSemana;

    /*
    const inicio = obtenerInicioDeSemana();
    console.log(inicio); // Muestra la fecha de inicio de la semana
    */
  }
  
  

  compararFechas(fechaA:any) {
    // Convertimos las fechas a objetos Date para asegurarnos de que son comparables
    let fechaB = new Date();

    // aca '23/2/2025' 
    // alla "2025-01-01"
    let dia = fechaA.split('/')[0];
    let resto = fechaA.split('/')[1];
    let mes = resto.split('/')[0];
    let anio = fechaA.substring(5);
    let laFecha = anio+'-'+mes+'-'+dia;
    const dateA = new Date(laFecha);
    const dateB = new Date(fechaB);
    
    // Comparar fechas
    if (dateA > dateB) {
        return true;
    } else if (dateA < dateB) {
        return false;
    } else {
        return false;
    }
  }


  onTermsChanged(event: any){}

  goTo(screen: any) {if (screen=='eventos') {} this.router.navigateByUrl(screen);}

  goChatMessage(idAtencion:any, origen: any) {
    console.log(idAtencion);
    localStorage.setItem('chatIdAtencion', idAtencion);
    localStorage.setItem('origen', origen);
    this.router.navigateByUrl('message');
  }

  goRate(){
    this.router.navigateByUrl('rate');
  }



  goEvent(index:number, position:string){
    this.disModal.dismiss();
    this.router.navigateByUrl('eventos?id='+index+'&position='+position);
  }

  goProfileNO(screen: any, index:any) {
    this.router.navigateByUrl(screen+"?id=00");
  }

  goProfile() {
    this.router.navigateByUrl('/profile');
  }

  toggleVideo(index: any) {
    this.divs?.map((div: any) => {
    });
  }

  getStatus(index: any) {
    this.divs?.map((div: any) => {
      if (div.nativeElement.id == `video${index}`) {
        return div?.nativeElement.paused
      }
    });
  }

  onForYouSelected(type: any) {}
  toggleRelatedPost(val: boolean) {this.relatedPost = val;}
  playCurrentVideo() {}
  pauseCurrentVido() {}
  goGeo(){}

  slideChangeCall() {
    const prevIndex = this.swiperRef?.nativeElement.swiper.previousIndex;
    const newIndex = this.swiperRef?.nativeElement.swiper.activeIndex;
    this.currentIndex = this.swiperRef?.nativeElement.swiper.activeIndex;
  }

  horizontalSlideChangeCall() {
    const prevIndex = this.horizontalSwiperRef?.nativeElement.swiper.previousIndex;
    const newIndex = this.horizontalSwiperRef?.nativeElement.swiper.activeIndex;
    this.horizontalCurrentIndex = this.horizontalSwiperRef?.nativeElement.swiper.activeIndex;
    this.horizontalDivs?.map((div: any) => {
      if (div.nativeElement.id == `horizontalVideo${prevIndex}`) {
        div?.nativeElement.pause();
      }
      if (div.nativeElement.id == `horizontalVideo${newIndex}`) {
        div?.nativeElement.play();
      }
    });
  }

  playTrendyVideo() {
    setTimeout(() => {
      this.horizontalDivs?.map((div: any) => {
        if (div.nativeElement.id == `horizontalVideo${this.horizontalCurrentIndex}`) {
          div?.nativeElement.play();
        }
      });
    },);

  }

  pauseTrendyVideo() {
    this.horizontalDivs?.map((div: any) => {
      if (div.nativeElement.id == `horizontalVideo${this.horizontalCurrentIndex}`) {
        div?.nativeElement.pause();
      }
    });
  }

  async openModalCancelacion(idAtencion:any, TiempoEspera:any, servicio:any) {
    console.log('openModalCancelacion');
    const modal = await this.disModal.create({
      component: ModalCancelacionPage,
      componentProps: {idAtencion:idAtencion, tiempo:TiempoEspera, servicio:servicio},
      breakpoints: [0, 0.3, 0.5, 0.8, 0.9, 1],
      initialBreakpoint: 0.5,
      cssClass: 'modal-cancelacion',
      canDismiss: this.canDismiss
    });
    

    setTimeout(() => {
      $('ion-modal').fadeIn('xslow');
      $('ion-modal').attr('style', '--height:100%; transition: height 0.25s ease-in;');
      
    }, 900);

    modal.onDidDismiss().then(() => {
      let isCancel = localStorage.getItem('isCancel') == 'true';
      
      if (isCancel == true) {
        let cancelReason = localStorage.getItem('cancelReason');

        const cancelacionJson = {
          IdAtencion: idAtencion,
          TiempoEspera: TiempoEspera,
          MotivoCancelacion: cancelReason
        }

        this.api.CancelarAtencion(cancelacionJson).pipe(
          finalize(async () => {
            //this.isLoading = false;
          })
        ).subscribe(
          (res) => {
            //this.tostador.presentToastAlert('Su servicio ha sido cancelado con éxito!', 'top', 'danger', 10000, true);
            this.getAtencionesRefresh();
          }
        )  
      }
    });
    
    setTimeout(() => {
      //this.closeAnimation();
    }, 6000);
    await modal.present();
  }

  async openModalService() {
    console.log('openModalService');
    const modal = await this.disModal.create({
      component: ModalServicePage,
      componentProps: {user:JSON.stringify(this.user)},
      breakpoints: [0, 0.3, 0.5, 0.8, 0.9, 1],
      initialBreakpoint: 1,
      cssClass: 'modal-busqueda',
      canDismiss: this.canDismiss
    });
    

    setTimeout(() => {
      $('ion-modal').fadeIn('xslow');
      $('ion-modal').attr('style', '--height:100%; transition: height 0.25s ease-in;');
      this.modalInterval = setInterval(() => {
        let isDismiss = localStorage.getItem('canDismiss');
        if (isDismiss) {
          console.log('isDismiss', isDismiss);

          if (isDismiss == 'true') {
            this.canDismiss = true;//(isDismiss == 'true');
            console.log('canDismiss', this.canDismiss);

            if (this.disModal) {
              this.disModal.dismiss();  
              clearInterval(this.modalInterval);
            }
            
            
          }else{
            //console.log('canDismiss', this.canDismiss);
          }
        }
        
      }, 1000);
    }, 900);

    
    
    setTimeout(() => {
      //this.closeAnimation();
    }, 6000);
    await modal.present();
  }

  async openModalSearch() {
  
    console.log('openModalRoute');
    const modal = await this.disModal.create({
      component: ModalSearchPage,
      componentProps: {},
      breakpoints: [0, 0.3, 0.5, 0.8, 0.9, 1],
      initialBreakpoint: 1,
      cssClass: 'modal-busqueda',
      canDismiss: this.canDismiss
    });
    

    setTimeout(() => {
      $('ion-modal').fadeIn('xslow');
      $('ion-modal').attr('style', '--height:100%; transition: height 0.25s ease-in;');
      this.modalInterval = setInterval(() => {
        let isDismiss = localStorage.getItem('canDismiss');
        if (isDismiss) {
          console.log('isDismiss', isDismiss);

          if (isDismiss == 'true') {
            this.canDismiss = true;//(isDismiss == 'true');
            console.log('canDismiss', this.canDismiss);

            if (this.disModal) {
              this.disModal.dismiss();  
              clearInterval(this.modalInterval);
            }
            
            
          }else{
            //console.log('canDismiss', this.canDismiss);
          }
        }
        
      }, 1000);
    }, 900);

    
    
    setTimeout(() => {
      //this.closeAnimation();
    }, 6000);
    await modal.present();

    //const { data, role } = await modal.onDidDismiss();
    //this.handleModalClosed(data, role);
    
  }

  handleModalClosed(data: any, role: string | undefined) {
    console.log("Modal cerrado con datos:", data);
    console.log("Rol del cierre:", role);
  
    if (role === 'confirm') {
      console.log("Se confirmó algo en el modal.");
    } else {
      console.log("El modal se cerró sin confirmar.");
    }
  }
  

}

