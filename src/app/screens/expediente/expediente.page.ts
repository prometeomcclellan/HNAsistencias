import { ModalIndicadoresPage } from './../../Modales/modal-indicadores/modal-indicadores.page';
import { InfoPagePage } from './../info-page/info-page.page';
import { ajustadorHn, clienteHn, culpable, personaHn, propiedaPrivadaHn, tipoLicencia } from '../../interfaces/formulario';
import { Ajustador } from '../../interfaces/ajustador';
import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { ActivatedRoute, Router, NavigationExtras } from '@angular/router';
import {  AlertController, LoadingController, ToastController, Platform, PickerController, RangeCustomEvent, IonModal } from '@ionic/angular';
import { finalize } from 'rxjs/operators';
import { Expedientes } from '../../interfaces/expedientes';
import { ApiService } from '../../services/api.service';
//import { CallNumber } from '@awesome-cordova-plugins/call-number/ngx';
import { coloresEstadosAceptacion } from 'src/app/environments/arrays';
import { ModalController } from '@ionic/angular';
import { ToastService } from '../../services/toast.service';
import { ConnectionStatus } from '@capacitor/network';
import { ScreenOrientation } from '@ionic-native/screen-orientation/ngx';
import { NativeGeocoder} from '@ionic-native/native-geocoder/ngx';
import * as introJs from 'intro.js/src/intro';
import { GoogleMap } from '@capacitor/google-maps';
import { iconColors, crashIcons } from '../../environments/mapas';
import { gruasTipos, gruasTipoListaProveedor, marcasVehiculos, tiposChasis } from '../../environments/vehicles';
import { arrivalStatus, markerType, arrivalStatusTop } from '../../environments/predeterminados';
import { MaskitoElementPredicate, MaskitoOptions, maskitoTransform } from '@maskito/core';
import { timer, Subject } from 'rxjs';
import { map, takeUntil, takeWhile } from 'rxjs/operators';
import { barbell, basket, call, globe, heart, home, person, pin, star, trash, alert } from 'ionicons/icons';
import { Location } from '@angular/common';
import * as $ from 'jquery';
import { segments } from '../../environments/segments';
import { personaTipos } from '../../interfaces/variables';
import { rangoAnios, Talleres } from '../../environments/talleres';
import { addIcons } from 'ionicons';
import { ModalLoadingPage } from 'src/app/Modales/modal-loading/modal-loading.page';
import { ModalExitAlertPage } from 'src/app/Modales/modal-exit-alert/modal-exit-alert.page';
import { ModalAlertAcceptPage } from 'src/app/Modales/modal-alert-accept/modal-alert-accept.page';

@Component({
  selector: 'app-expediente',
  templateUrl: './expediente.page.html',
  styleUrls: ['./expediente.page.scss'],
})
export class ExpedientePage implements OnInit {
  @ViewChild('mapExpediente') mapRef: ElementRef<HTMLElement> | undefined;
  @ViewChild('#modalInfo') modalInfo: ElementRef | undefined;
  @ViewChild(IonModal, { static: true }) modal!: IonModal;

  newMaP: GoogleMap | undefined;
  readonly predicate: MaskitoElementPredicate = async (el) =>(el as HTMLIonInputElement).getInputElement();
  readonly counterMask: MaskitoOptions = {
    mask: [/\d/],
  }

  //readonly predicateCliente: MaskitoElementPredicate = async (el) =>(el as HTMLIonInputElement).getInputElement();
  readonly idMask: MaskitoOptions = {
    mask: [/\d/, /\d/,/\d/, /\d/, '-', /\d/, /\d/,/\d/, /\d/, '-', /\d/, /\d/,/\d/, /\d/,/\d/,],
  }


  readonly currencyMask: MaskitoOptions = {
    mask: ['L', '.', /\d/,   /\d/,  /\d/,  ',', /\d/,/\d/, /\d/, '.', /\d/, /\d/,],
  }

  readonly currency1: MaskitoOptions = {
    mask: ['L', '.', /\d/,  ',', /\d/,/\d/, /\d/, '.', /\d/, /\d/,],
  }

  readonly currency2: MaskitoOptions = {
    mask: ['L', '.', /\d/, /\d/, ',', /\d/,/\d/, /\d/, '.', /\d/, /\d/,],
  }

  readonly currency3: MaskitoOptions = {
    mask: ['L', '.', /\d/, /\d/,  /\d/, ',', /\d/,/\d/, /\d/, '.', /\d/, /\d/,],
  }

  readonly currency4: MaskitoOptions = {
    mask: ['L', '.',  /\d/, ',', /\d/, /\d/,  /\d/, ',', /\d/,/\d/, /\d/, '.', /\d/, /\d/,],
  }
  
  readonly cardMask: MaskitoOptions = {
    mask: [
      ...Array(4).fill(/\d/),
      ' ',
      ...Array(4).fill(/\d/),
      ' ',
      ...Array(4).fill(/\d/),
      ' ',
      ...Array(4).fill(/\d/),
      ' ',
      ...Array(3).fill(/\d/),
    ],
  };


  readonly idMaskFechaVencimiento: MaskitoOptions = {
    mask: [/\d/, /\d/, '/', /\d/, /\d/, '/', /\d/, /\d/, /\d/, /\d/,],
  }

  readonly phoneMask: MaskitoOptions = {
    mask: ['(', '5', '0', '4', ')', ' ', /\d/, /\d/,/\d/, /\d/, ' ', /\d/, /\d/,/\d/, /\d/,],
  }
  readonly yearMask: MaskitoOptions = {
    mask: [/\d/, /\d/,/\d/, /\d/,],
  }
  readonly kmMask: MaskitoOptions = {
    mask: [/\d/, /\d/,/\d/, /\d/, /\d/, /\d/, /\d/,],
  }
  readonly emailMask: MaskitoOptions = {
    mask: [/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$/,],
  }

  razonesRechazo:any = [
    {Id:0, razon: 'Zona de riesgo'},
    {Id:1, razon: 'Paso obstruído'},
    {Id:2, razon: 'Sin autorización'},
    {Id:3, razon: 'Otras'}
  ]

  culpable: culpable={};  modelosMarca:any=[];  elExpediente:any=[];  reconocimientoDeuda:any=[];  tipoLicencia: tipoLicencia[]=[];  dataSiniestro:any=[];
  deuda:any=[];  poliza:any;  telFijo:any;  fechaFirma:any;  atencionId:number | undefined;  marcasVehiculos:any=marcasVehiculos; chasisTipo:any=tiposChasis;
  culpableCorreo:any;  culpableTrabajo:any;  culpableContacto:any;  culpableContactoNumero:any;  culpableIdentidad:any;  culpableEsPropiertario:boolean=true;

  expediente: Expedientes[] | undefined;miExpediente: Expedientes[] | undefined;laLocalidad:any=[];miLocalidad:any=[];latitud:any;longitud:any;openModal: boolean = false;esClienteCompleto:boolean = false;
  clienteCompleto:any= 'false';copmleteByCase:any=[];isLoading: boolean=false;isLoadingData:boolean=false; leido:boolean=false;conexion: ConnectionStatus | undefined;conectividad: boolean | undefined;coordinates:any;
  geoInterval:any;miPais:any;miPaisNombre:any;miPaisBandera:any;miPaisLocalidad:any;miPaisLocalidadSub:any;idAtencion:string | undefined;elColorEstado:any;user:any=null; isTypeSelected:boolean=false;
  formulario=false;asignacion=false;nombreAjustador:string | undefined;message:string | undefined;position!: string;class!: string;idAgente!: number;ajustadores!: Ajustador[];agentes:any=[]; gruaTipoNombre!: string;
  clienteHn: clienteHn={};ajustadorHN: ajustadorHn={};ajustadoresList: ajustadorHn[]=[]; moveLatitud: any;  moveLongitud: any;miMoneda:any;moneda:any; tipoGruaList:any=[];
  markerId!: string; esAjustadorCompleto: boolean=false; isTrack: boolean=false;latitudAju!: string;longitudAju!: string;distancia: any; mapa!: google.maps.Map; tiposGruas:any= gruasTipos
  directionsService!: google.maps.DirectionsService; directionsDisplay!: google.maps.DirectionsRenderer;trackInterval!: any; moveCoords: any; moverCoordenadas!: string;
  diferencia!: string;  distanciaFinal!: string;  distanciaInicialMetros!: number;  distanciaMetros: any;  diferenciaMetros!: number;  rutaInicial: any;  mediaLatitud!: string;
  mediaLongitud!: string; ajuMarker!: google.maps.Marker;  pointsArray: any;  puntos!: string;  firstInterval!: any;  crashMarker!: google.maps.Marker;
  bounds!: google.maps.LatLngBounds;  marcadorAju: any; routeString:any; ajustadorId:any; watcher:any;  geoloc!: Geolocation;  distanciaConvert!: string;  distanciaString!: string;
  mapInfoText: any; anyInterval:any; isArrived:boolean = false; isTracking:boolean=false;  arrayString!: string;  elCliente: any;  atenciones: any;  bpmFicohsa: any;breakpoint:number = 1;
  coordsLat!: string; iaPrepared:boolean=false;  source: any;  cacheCount: any; idProveedor:number=0;  misUnidadesSon: any = [];  misServiciosSon: any=[]; serviciosGrua:any=[];
  uniTipo!: number; acceptStatus:boolean=true; razonesAsignacion:any=[]; laRazon:any; idServicio:number=1;  dataAsignacion: any=[]; aceptacion:number=1;  datosDeAceptacionLog: any=[];
  estadoAceptacion!: boolean;  proveedorLatitud!: number;  proveedorLongitud!: number; aceptacionEstado:any; esAceptada:boolean=false; stampPrefix:any; fabIcon:any; arrivalStatus:any=[]; 
  arrivalStatusTop:any=[]; buttonsTop:any=[]; statusIcon:any;
  counter1:any; counter2:any; counter3:any; markerType:any=[];   horasInput: string;  minsInput: string;  stampSufix: string;  markType: any;persona: personaHn = {};
  showPersona: boolean = false; esOtras:boolean=false;

  Personal:any = 'Personal';
  Comercial:any = 'Comercial';

  acompaniante: personaHn[] = []; // idpersona 1
  testigos: personaHn[] = []; //idpersona 2
  lesionados: personaHn[] = []; // idpersona 3
  ajustador: ajustadorHn = {};  propiedadPrivada: propiedaPrivadaHn = {};  propiedadesprivadas: propiedaPrivadaHn[] = []; 
  tallerOtroArray: any = [];  elTipoLicencia: any;  tipoConductor: any = [];  validaNulos:any=[];  clienteFiltro:any=[];  ajustadorFiltro:any=[];
  deviceWidth: any;  segments: any = segments;  cantidadNulos:any;  indexPersona: any;  editar: boolean = false;  guardar: boolean = true;
  personaTipo!: string;  showPropiedad: boolean = false; indexPropiedad!: number;
  taller: any;  tallerId: any;  tallerNombreDisplay: any;  TallerMecanicoId: any;  talleresFiltrados:any = [];  tallerCategoriaA: any = [];  tallerCategoriaB: any = [];
  tallerCategoriaC: any = [];  tallerCategoria: any = []; valorReserva:any; detalleInspeccion:any;  MarcaCulpable: any;  tipoChasis: any;  Vigencia: any;  TipoLicencia: any;  
  Licencia: any;  Edad: any;  generoConductor: any;  jsonContraparte!: {
    conductorNombre: string; placa: string; marca: any; modelo: string; color: string; anio: string;
    tipoVehiculo: any; chasis: string; motor: string; uso: string; IdAtencion: number;
  };  nombreAsegurado!: string; serviceRange:any; mapIcon:any; isGruaPan:boolean=false;
  tipo: any = 1;  daDistance: any;  daTime: any; isTime:boolean=false; timer:any=360000; counter:number=0;
  daHoras!: any;  recalcLatitud!: number;  recalcLongitud!: number;  tiempoEstimado!: number;  daMinutes: any;  daSeconds: any;
  elEstadoRechazo:any;  estado: any;  elEstado: string | undefined;  serviceStatusIndex: number | undefined;


  constructor(private router: Router,private loading: LoadingController,private alert: AlertController,private toaster: ToastController,private toastr: ToastService,
    private api: ApiService,private routeActive: ActivatedRoute,private myModal: ModalController,private platform:Platform,
    private so: ScreenOrientation,private geo:NativeGeocoder, private location:Location, private pickerCtrl: PickerController) {
      console.log('Aqui estoy')
      addIcons({ barbell, basket, globe, heart, home, person, pin, star, trash });
      this.arrivalStatus = arrivalStatus; this.buttonsTop = arrivalStatusTop; this.counter1 = ''; this.markerType = markerType;
      this.stampPrefix = 'Su tiempo estimado es de : '; this.horasInput = '0'; this.minsInput = '0'; this.fabIcon = arrivalStatusTop[0].icon; this.mapIcon = '../../assets/img/mapa-vial-2.svg';
      this.stampSufix = 'minutos'; this.getCountry();

      
      /*
      this.api.ObtenerRazonesAsignacion(1).pipe(
        finalize(async () => {
          this.isLoading = false;
        })
      ).subscribe(
        async (res) => {
          console.log('razones');
          console.dir(res)

          for (let index = 0; index < res.length; index++) {
            const element = res[index];
            if (index!=0) {
              this.razonesAsignacion.push(element);    
            }
          }
          
        }
      )
      */

        localStorage.setItem('clienteCompleto', 'false');
      this.elColorEstado = localStorage.getItem('elColorEstado');
    }

  ionViewDidEnter(){
   this.getExpediente();
   this.getAtenciones();

   /*
   let indicatorIndexCache = localStorage.getItem('currentIndicator');
    if (indicatorIndexCache) {
      this.changeIndicator(indicatorIndexCache);
    }
    */
  }

  changeIndicator(indexIndicator:any){
    const indicatorsContainer = document.getElementsByClassName('indicator');
    console.log('ngOnInit log');
    for (let index = 0; index < indicatorsContainer.length; index++) {
      
      $('.indicator').eq(index).removeClass('blinking');

      if (index == (indicatorsContainer.length-1)) {

        $('.indicator').eq(indexIndicator).addClass('blinking');
        this.fabIcon = arrivalStatusTop[indexIndicator].icon;

      }
    }
  }

  ngOnInit() {

    const indicatorsContainer = document.getElementsByClassName('indicator');
    console.log('ngOnInit log');
    for (let index = 0; index < indicatorsContainer.length; index++) {
      const element = indicatorsContainer[index];
      console.dir(element)
      let isBlinkingIndex = $('.indicator').eq(index).hasClass('blinking');
      if (isBlinkingIndex) {
        this.serviceStatusIndex = index;
        this.statusIcon = arrivalStatusTop[this.serviceStatusIndex].icon;
        console.log('Está activo? el index '+index+' : '+isBlinkingIndex);  
      }
    }

    this.platform.backButton.subscribe(()=>{
      this.clearIntervals();
      this.toastr.dismissToast();
      this.myModal.dismiss();
      window.location.reload();
    });

    this.platform.ready().then(() => {
      this.so.lock(this.so.ORIENTATIONS.PORTRAIT);
    });
    // Maneo de carga de atenciones y características de logística
    this.user= this.api.currentUser; this.routeActive.queryParams.subscribe(params => {
      this.idAtencion= params['Id'];

      this.api.ObtenerLogsEstados(this.idAtencion).pipe(
        finalize(async () => {})
      ).subscribe(
        async (res) => {
          console.log('Estados para la atención '+this.idAtencion);
          console.dir(res);
          console.log(res.length)
          if (res.length > 0) {
            for (let index = 0; index < res.length; index++) {
              const element = res[index];

              if (element.estadoId > 0) {
                console.log('El estado es '+element.estadoId);
                if (element.estadoId == 1) {
                  $('.indicator').eq(1).prop('disabled', true);
                  this.changeIndicator(1);
                  return;
                }
                if (element.estadoId == 2) {
                  $('.indicator').eq(1).prop('disabled', true);
                  $('.indicator').eq(2).prop('disabled', true);
                  this.changeIndicator(2);
                  return;
                }
              }else{
                console.log('Aún no pasa de '+element.estadoId);
              }
              
              //$('.indicator').eq(element.estadoId).prop('disabled', true);
            }
          }
        },
        async (error) => {

        }
      )
      
      let atencionId:any = this.idAtencion?.toString();
      localStorage.setItem('idAtencion', atencionId);

      this.source = params['Source'];

      this.api.ObtenerLogAsignacionProveedorUnidadAgente(this.idAtencion).pipe(
        finalize(async () => {
          this.isLoading = false;
        })
      ).subscribe(
        async (res) => {
          console.log('Mis datos en log');
          this.datosDeAceptacionLog = res[0];
          console.dir(this.datosDeAceptacionLog);
          console.log(res.length)

          if (res.length>0) {
            if (res[0].RefEstadoId == 1) {
              this.acceptStatus = true; 
              this.esAceptada = true;
              this.aceptacionEstado = 'Aceptada'; 
              
              
            }else{
              this.acceptStatus = false;
              this.esAceptada = false;
              this.aceptacionEstado = 'Rechazada';
              $('#estadoTexto').attr('style', 'color:red;');
            }
          }else{
            this.acceptStatus = true;
            this.esAceptada = true;
            this.aceptacionEstado = 'Aceptada';
            $('#estadoTexto').attr('style', 'color:green;');
          }
          
        },
        async (error) => {
          console.log('El error es '+error);
          console.dir(error)
          this.acceptStatus = true;
          this.esAceptada = true;
          this.aceptacionEstado = 'Aceptada';
          $('#estadoTexto').attr('style', 'color:green;');
        }
      )

      this.obtenerCacheCliente(this.idAtencion);
      this.getTalleres();
      
      this.api.ActualizaLogAtencion(this.idAtencion).pipe(
        finalize(async () => {
          this.isLoading = false;

          if (this.idAtencion) {
            localStorage.setItem('actualizada-'+this.idAtencion, this.idAtencion);  
          }
          
        })
      ).subscribe(
        async (res) => {
          console.log(res)
        }
      );
/**/
      this.api.DatosDeAtencion(this.idAtencion).pipe(
        finalize(async () => {
          this.isLoading = false;
        })
      ).subscribe(
        async (res) => {
          console.log("Detalles de audiencia en ver expediente: " + res.length);
          console.dir(res);
          if (res) {
            let identidadAsegurado = res[0].IdentidadCliente;
            this.bpmFicohsa = res[0].CodigoBPMFicohsa;
            localStorage.setItem('identidadAsegurado', identidadAsegurado);  
          }
          
        }
      )

      
    }
    );
    let jsonProveedor = {
      IdPais: this.user.IdPais,
      IdCiudad: this.user.IdCiudad
    }
    this.api.Proveedores(jsonProveedor).pipe( 
      finalize(async ()=>{
        console.log('fin');
      })
    ).subscribe(
       (res) =>{
        this.agentes = JSON.parse(res);
        console.log(this.agentes[0].IdAjustador, 'mi respuesta');
        this.ajustadorId = this.agentes[0].IdAjustador;
      },
      async (res) => {
        
        this.router.navigate(['./home'])
        const alert = await this.alert.create({
          header:'HELP',
          message:res.error.Message,
          buttons:['Ok']
          
        });
        await alert.present();
      }
    )
  }

  showTimeIndicator(){
    $('#timeIndicator').fadeIn();
    //$('#timeButton').fadeOut();
  }

  collapseTimeIndicator(){
    $('#timeIndicator').fadeOut();
    //$('#timeButton').fadeIn();
  }

  handleCancel(){
      this.acceptStatus = this.estadoAceptacion;
      if (this.estadoAceptacion == true) {
        this.aceptacionEstado = 'Aceptada';
        $('#estadoTexto').attr('style', 'color:green;');
      }else{
        this.aceptacionEstado = 'Rechazada';
        $('#estadoTexto').attr('style', 'color:red;');
      }
  }

  

  setStatusAccept(status:any){
    this.aceptacion = status;
    //alert(this.aceptacion)
    if (status==2) {
      this.acceptStatus = false;
      
      $('#razonesSelect').click();
    }else{
      this.acceptStatus = true;
    }

    if (status==1) {
      setTimeout(() => {
        this.laRazon = 1;
        this.InsertarAsignacion();
       }, 1000);
    }
    
  }

  setCurrencyState(state:any){

  }

  convertCurrency(valorReserva:any){
    console.log(valorReserva.length)
    let contador = valorReserva.length;

    if (contador > 10) {
      if (contador > 11) {
        if (contador > 12) {
          this.valorReserva = maskitoTransform(valorReserva, this.currency4);
        }else{
          this.valorReserva = maskitoTransform(valorReserva, this.currency3);
        }
      }else{
        this.valorReserva = maskitoTransform(valorReserva, this.currency2);
      }
    }else{
      this.valorReserva = maskitoTransform(valorReserva, this.currency1);
    }

  }

  handleArrival(arrState:any){
    //alert(arrState)
    this.fabIcon = arrivalStatusTop[arrState].icon;
    this.presentToastAlert('Usted ha seleccionado '+arrivalStatus[arrState].title, 'top', 'tertiary');

    if (arrState == 0) {
      this.router.navigate(['./materiales']);
    }

    if (arrState == 1) {
      //localStorage.setItem('origen', '2');
      //this.router.navigateByUrl('message');
      let atencionId = localStorage.getItem('idAtencion');
      this.goChatMessage(atencionId, 2);
    }

    if (arrState == 2) {
      this.router.navigateByUrl('rate');
    }

    if (arrState == 3) {
      $('#open-modal-info-arrival').click();
      setTimeout(() => {
        $('.ion-accordion-toggle-icon').eq(0).click();
      }, 1000);
    }

    if (arrState == 4) {
      let now = new Date().toISOString();
      let ahora = new Date().toLocaleString();
      let jsonArribo = {
        IdAtencion: this.idAtencion,
        fechaHora: now
      }

      this.api.InsertarLogArriboProveedor(jsonArribo).pipe( 
        finalize(async ()=>{
          this.isLoading = false;
        })
      ).subscribe(
         async (res) =>{
          console.log(res)
          this.presentToastAlert('Arribo guardado con éxito! a las '+ahora.split(', ')[1]+', del '+ahora.split(', ')[0], 'middle', 'primary');
         }
      )
    }

    if (arrState == 5) {
      $('#open-modal-info').click();
    }

    setTimeout(() => {
      this.toastr.dismissToast();
    }, 6000);
  }

  addPersona() {
    switch (this.persona.TipoPersona) {
      case 1:
        this.acompaniante.push(this.persona);
        console.dir(this.acompaniante)
        for (let index = 0; index < this.acompaniante.length; index++) {
          const element = this.acompaniante[index];
          localStorage.setItem('acompaniante-'+index, JSON.stringify(element));
        }
        break;
      case 2:
        this.testigos.push(this.persona);
        console.dir(this.testigos)
        for (let index = 0; index < this.testigos.length; index++) {
          const element = this.testigos[index];
          localStorage.setItem('testigos-'+index, JSON.stringify(element));
        }
        break;
      case 3:
        this.lesionados.push(this.persona);
        console.dir(this.lesionados)
        for (let index = 0; index < this.lesionados.length; index++) {
          const element = this.lesionados[index];
          localStorage.setItem('lesionados-'+index, JSON.stringify(element));
        }
        break;
      default:
        break;
    }
    this.persona = {};
    this.showPersona = false;
  }

  editPersona(i?: any, tipo?: any) {
    switch (tipo) {
      case 1:
        this.persona = this.acompaniante[i];
        break;
      case 2:
        this.persona = this.testigos[i];
        break;
      case 3:
        this.persona = this.lesionados[i];
        break;
      default:
        break;
    }
    this.indexPersona = i;
    this.editar = true;
    this.guardar = false;
    this.showPersona = true;
  }

  updatePersona() {
    switch (this.persona.TipoPersona) {
      case 1:
        this.acompaniante[this.indexPersona] = this.persona;
        localStorage.setItem('acompaniante-'+this.indexPersona, JSON.stringify(this.persona));
        break;
      case 2:
        this.testigos[this.indexPersona] = this.persona;
        localStorage.setItem('testigos-'+this.indexPersona, JSON.stringify(this.persona));
        break;
      case 3:
        this.lesionados[this.indexPersona] = this.persona;
        localStorage.setItem('lesionados-'+this.indexPersona, JSON.stringify(this.persona));
        break;
      default:
        break;
    }
    this.persona = {};
    this.editar = false;
    this.guardar = true;
    this.showPersona = false;
  }

  deletePersona(i?: any, tipo?: any) {
    //console.log(i)
    switch (tipo) {
      case 1:
        this.acompaniante.splice(i, 1);
        localStorage.removeItem('acompaniante-'+i);
        break;
      case 2:
        this.testigos.splice(i, 1);
        localStorage.removeItem('testigos-'+i);
        break;
      case 3:
        this.lesionados.splice(i, 1);
        localStorage.removeItem('lesionados-'+i);
        break;
      default:
        break;
    }
  }

  handleCounters(index:any, counter:any, countValue:any){
    let counterLength:any= countValue.toString().length;
    counter.setFocus();
    localStorage.setItem('counter'+index, countValue);
    if (counterLength > 0) {
      
      if(counterLength < 1){
        $('.counter-input').eq(index).attr('style', 'border:1px solid lightgray');
      }else{
        $('.counter-input').eq(index).attr('style', 'border:1px solid #007CDC');
      }
    }
    if (counterLength == 0 || counterLength == undefined) {
      $('.counter-input').eq(index).attr('style', 'border:1px solid lightgray');
    }
  }

  selectMarkType(event:any){
    this.markType = event.detail.value;
    //alert(event.detail.value)
  }

  entraNombreCulpable(event:any){
    this.culpable.NombreCulpable = event.target.value;
    this.culpable.NombreDireccionPropietarioCulpable = event.target.value;
  }

  seleccionarMarcaCulpable(idMarca:any){
    this.modelosMarca = [];
    let elIndex = idMarca.target.value;
    //alert(elIndex)
    this.MarcaCulpable = marcasVehiculos[elIndex].nombre;

        for (let index = 0; index < marcasVehiculos.length; index++) {
          const element = marcasVehiculos[index];
          if(element.id == elIndex){
            //console.log("Estos son los modelos de esta marca ");
            this.modelosMarca = element.modelos;
            //console.dir(this.modelosMarca)
          }
        }
  }

  seleccionarTipoChasisCulpable(event:any){
    let elIndex = event.target.value;
    this.setChasisNombre(elIndex);
    console.dir(event)
    console.log(this.culpable.TipoChasis)
  }

  setChasisNombre(chIndex:any){
    for (let index = 0; index < this.chasisTipo.length; index++) {
      const element = this.chasisTipo[index];
      if (chIndex == element.id) {
        this.tipoChasis = element.nombre;  
      }
      
    }
  }

  entraColorCulpable(event:any){
    console.log(event.target.value)
  }

  hasNonDigit(str:any){
    return /\D/g.test(str.toString());
  }

  handleSelectReject(){

  }

  seleccionarModeloCulpable(idModelo:any){
    this.culpable.ModeloCulpable = idModelo.target.value;
    console.log(this.culpable.ModeloCulpable)
  }

  guardaContraparte(){
    
    if (this.idAtencion) {
      this.isLoading = true;
    let nombreCulpa:any = this.culpable.NombreCulpable;
    let placaCulpa:any = this.culpable.NoPlacaCulpable;
    let modeloCulpa:any = this.culpable.ModeloCulpable;
    let colorCulpa:any = this.culpable.Color;
    let anioCulpa:any = this.culpable.AnioCulpable;
    let chasisCulpa:any = this.culpable.Chasis;
    let motorCulpa:any = this.culpable.MotorNoCulpable;
    let usoCulpa:any = this.culpable.Uso;
    
      let idAtencion:any | undefined = parseInt(this.idAtencion);

      this.jsonContraparte = {
        conductorNombre: nombreCulpa,
        placa: placaCulpa,
        marca: this.MarcaCulpable,
        modelo: modeloCulpa,
        color: colorCulpa,
        anio: anioCulpa,
        tipoVehiculo: this.tipoChasis,
        chasis: chasisCulpa,
        motor: motorCulpa,
        uso: usoCulpa,
        IdAtencion: idAtencion
      }
  
      this.api.InsertarLogContraparteProveedor(this.jsonContraparte).pipe( 
        finalize(async ()=>{
          this.isLoading = false;
        })
      ).subscribe(
         async (res) =>{
          console.log(res)
          this.presentToastAlert('Cpontraparte guardada con éxito!', 'top', 'primary');
         }
      )
    }
    
    
  }

  guardarReporte(){
    if (this.api.currentUser) {
      let data = {
        ValorRecupera: this.valorReserva,
          Detalle: this.detalleInspeccion,
          IdAtencion: this.idAtencion,
          IdAgente: this.api.currentUser.ProveedorAgenteId
      }
  
      this.api.GuardarReinspeccionProveedor(data).pipe( 
        finalize(async ()=>{
          //await load.dismiss();
        })
      ).subscribe(
        async (res) =>{
        },
        async (res) => {
          //this.presentToastAlert(res.error.Message, 'top', 'reporte');
        }
  
      )
    }
    
  }

  guardarTerceros(arrayType:any){
    let daArray:any;
    if (arrayType == 1) {daArray = this.acompaniante;}
    if (arrayType == 3) {daArray = this.lesionados;}
    if (arrayType == 2) {daArray = this.testigos;}
    

    setTimeout(() => {
      if (this.api.currentUser) {
        console.log('Terceros');
      console.dir(daArray);  
      for (let index = 0; index < daArray.length; index++) {
        const element = daArray[index];
  
        let data = {
          Nombre: element.Nombre,
            Telefono: element.Telefono,
            Direccion: element.Direccion,
            TipoTerceroId: arrayType,
            IdAtencion: this.idAtencion,
            IdAgente: this.api.currentUser.ProveedorAgenteId
        }

        this.api.GuardarTerceroProveedor(data).pipe( 
          finalize(async ()=>{
            //await load.dismiss();
          })
        ).subscribe(
          async (res) =>{
          },
          async (res) => {
            //this.presentToastAlert(res.error.Message, 'top', 'terceros');
          }
        )
      }
      }
      
    }, 2000);
    
  }

  graficar(){
    this.cerrarModal();
    this.router.navigateByUrl('grafica');
  }

  firmar(){
    this.cerrarModal();
    localStorage.setItem('origin', window.location.pathname);
    const navigateExtras: NavigationExtras = 
    {
      state:{
        data: [
          {'origen': window.location.pathname},
          {'Id':this.atencionId}
        ]
      }
    }

    this.router.navigateByUrl('esignature');
  }

  marcarArribo(){

    if (this.idAtencion) {
      this.counter1 = localStorage.getItem('counter1');
    this.counter2 = localStorage.getItem('counter2');
    this.counter3 = localStorage.getItem('counter3');
    let code = this.counter1.toString()+this.counter2.toString()+this.counter3.toString();
    let marcadorData = {
      "code": code,
      "idAtencion": parseInt(this.idAtencion),
      "tipo": this.markType
    }

    this.api.GuardaMarcaArribo(marcadorData).pipe( 
      finalize(async ()=>{
        this.isLoading = false;
      })
    ).subscribe(
       async (res) =>{
        console.log(res)
        this.presentToastAlert('Excelente! Has marcado contacto.', 'top', 'primary');
       }
    )
    }
    
    
  }

  InsertarAsignacion(){

    if (this.api.currentUser && this.expediente) {
      this.dataAsignacion = {
        "RefAtencionId": this.idAtencion,
        "RefProveedorId": this.api.currentUser.ProveedorId,
        "RefIdServicio": this.idServicio,
        "FechaSiniestro": this.expediente[0].FechaRegistro,
        "FechaRegistro": new Date().toISOString(),
        "RefAgenteId": this.api.currentUser.ProveedorAgenteId,
        "RefEstadoId": this.aceptacion,
        "razonId": this.laRazon,
        "Observaciones": "Log de aceptación/rechazo de asignación"
      }
  
      this.api.InsertarAsignacionProveedorUnidadAgente(this.dataAsignacion).pipe(
        finalize(async () => {
          this.isLoading = false;
          if (this.aceptacion==1) {
            this.toastr.presentToastNoButtons('Asignación aceptada!', 'top', 'aceptacion');
            this.estadoAceptacion = true;
            this.esAceptada = true;
            this.aceptacionEstado = 'Aceptada';
            $('#estadoTexto').attr('style', 'color:green;');
          }else{
            this.toastr.presentToastNoButtonsRed('Asignación rechazada!', 'top', 'aceptacion');
            this.estadoAceptacion = false;
            this.esAceptada = false;
            this.aceptacionEstado = 'Rechazada';
            $('#estadoTexto').attr('style', 'color:red;');
          }
        })
      ).subscribe(
        async (res) => {}
      )
    }
    
  }

  obtenerCacheCliente(AtencionId:any){
    this.api.ObtenercacheCliente(AtencionId).pipe(
      finalize(async () => {
        this.isLoading = false;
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
              verificacion = respuesta.indexOf(indexFlag);
              console.log('verificacion '+ verificacion)
              if (verificacion != -1) {
                this.esClienteCompleto = false;
              }

              if (verificacion == -1 || verificacion == '-1') {
                this.esClienteCompleto = true;
              }
            }
          }

          this.cacheCount = res.length;
          
        }else{}
        
      },
      async (error) => {
        console.log('Nou')
      }
    )

    setTimeout(() => {
      //alert(this.esClienteCompleto)
    }, 1000);
  }

  selectGruasListType(type:any){
    //alert(type)
    console.log('mis unidades son');
    console.dir(this.misUnidadesSon)
    this.tipoGruaList = [];
    this.isTypeSelected = true;
    for (let index = 0; index < gruasTipos.length; index++) {
      const element = gruasTipos[index];
      // refServicioCategoriaId
      if (type == element.tipoId) {
        this.gruaTipoNombre = element.tipo;
        for (let indexL = 0; indexL < this.misUnidadesSon.length; indexL++) {
          const elementL = this.misUnidadesSon[indexL];

          if (elementL.refServicioCategoriaId==type) {
            this.tipoGruaList.push(elementL);  
          }
          if (indexL==(this.misUnidadesSon.length-1)) {
            //console.dir(this.tipoGruaList)
          }
        }
      }
      
    }
    
    
  }

  async openPicker() {
    const picker = await this.pickerCtrl.create({
      columns: [
        {
          name: 'Horas',
          options: [
            {
              text: '1',
              value: '1',
            },
            {
              text: '2',
              value: '2',
            },
            {
              text: '3',
              value: '3',
            },
            {
              text: '3',
              value: '3',
            },
          ],
        },
        {
          name: 'Minutos',
          options: [
            {
              text: '1',
              value: '1',
            },
            {
              text: '2',
              value: '2',
            },
            {
              text: '3',
              value: '3',
            },
            {
              text: '4',
              value: '4',
            },
          ],
        },
      ],
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel',
        },
        {
          text: 'Confirm',
          handler: (value) => {
            console.log(`You selected: ${value.languages.value}`);
          },
        },
      ],
    });

    await picker.present();
  }

  /*
  moveTo(breakpoint: number) {
    const nativeElement = this.modalInfo;
    if (!nativeElement) {
      return;
    }
    nativeElement.setCurrentBreakpoint(breakpoint);
  }
  */

  goAdeuda(){
    this.router.navigate(['./adeuda'])
  }

  goCulpable(){
    this.openModal = false;
    this.myModal.dismiss();
    this.router.navigate(['./culpable']);
  }

  goBeneficiario(){
    this.openModal = false;
    this.myModal.dismiss();
    this.router.navigate(['./beneficiario']);
  }

  goFiniquito(){
    //this.Torval();
    let elFiniquito = {
      NumeroReclamo: "string", // despues de crear el reclamo
      FechaDesde: "2023-11-14T19:55:55.849Z", // Input directo
      FechaHasta: "2023-11-14T19:55:55.849Z", // Input directo
      NombreCliente: this.elCliente, // de la info del asegurado
      TipoCoberturaFicohsa: "string", // Input directo
      FechaFirma: "2023-11-14T19:55:55.849Z", // Input directo
      FirmaCliente: "string", // Desde el canvas
      NombreQuienRecibe: "string", // Input directo
      IdentidadQuienRecibe: "string", // Input directo
      NumeroCheque: "string", // Input directo
      FechaDelCheque: "2023-11-14T19:55:55.849Z", // Input directo
      ValorDelCheque: 0, // Input directo
      NombreAFavor: "string", // Input directo
      Poliza: "string", // de la info del asegurado
      RefAtencionId: 0, // de la info del asegurado
      Marca: "string", // de la info del asegurado
      Modelo: "string", // de la info del asegurado
      Anio: 0, // de la info del asegurado
      Placa: "string", // de la info del asegurado
      Chasis: "string", // de la info del asegurado
      Motor: "string", // de la info del asegurado

      beneficiarioTipo: 'string', // falta
      fechaSiniestro: 'string'
    }

    localStorage.setItem('finiquito', JSON.stringify(elFiniquito));

    this.router.navigate(['./finiquito']);
  }

  async getAtenciones() {
    if (this.api.currentUser) {
      let atencionesCount = 0;
    localStorage.setItem('atencionesCount', atencionesCount.toString());
    this.isLoading = true;
    this.api.MisAtenciones(this.api.currentUser.ProveedorAgenteId).pipe(
      finalize(async () => {
        this.isLoading = false;
      })
    ).subscribe(
      (res) => {
        let indexAtenciones: any = 0;
        this.atenciones = res; 
        let products = this.atenciones.sort((a: { IdAtencion: number; },b: { IdAtencion: number; })=> b.IdAtencion-a.IdAtencion);
        console.log('las atenciones son ')
        console.dir(products);

        this.atenciones.forEach((item: { Cliente: any; ColorEstado: any; }) => {
          this.elCliente = item.Cliente;
          this.elColorEstado = item.ColorEstado;
        });
        
      },
      async (res) => {
      }
    )
    }
    
  }
  

  goBack(){
    this.clearIntervals();
    this.toastr.dismissToast();
    this.Torval();
    window.location.reload();
    //this.location.back();
    //this.router.navigate(['./tab1']);
  }

  centroDeImpresion(){
    if (this.idAtencion) {
      localStorage.setItem('idAtencion', this.idAtencion);
    this.router.navigate(['./printer']);
    }
    
  }

  /*
  intro() {
    introJs(document.querySelector('app-expediente')).setOptions({
      steps: [{
        intro: "Hello world!"
      }, {
        element: document.querySelector('#introjs-text'),
        intro: "Click here to login!"
      }]
    }).start();
  }
  */

  getServiciosPorProveedor(){
    //alert(this.idProveedor)
    this.api.ServiciosPorProveedor(this.idProveedor).pipe( 
      finalize(async ()=>{
        this.isLoading = false;
      })
    ).subscribe(
       (res) =>{
        console.log('Los Servicios');
        console.dir(res, 'respuesta');
        this.misServiciosSon = res;
        for (let indexS = 0; indexS < this.misServiciosSon.length; indexS++) {
          const elementS = this.misServiciosSon[indexS];
          let RefIdServicio = elementS.RefIdServicio;
          let TipoAtencion = elementS.TipoAtencion;
          //alert(elementS.RefIdServicio)
          if (elementS.RefIdServicio!=32) {
            if (elementS.RefIdServicio==4) {
              this.serviciosGrua.push(
                  {servicio: TipoAtencion, servicioId: RefIdServicio, icono:gruasTipos[0].tipoIcon}
                ) 
            }
            if (elementS.RefIdServicio==5) {
              this.serviciosGrua.push(
                  {servicio: TipoAtencion, servicioId: RefIdServicio, icono:gruasTipos[1].tipoIcon}
                ) 
            }
            if (elementS.RefIdServicio==6) {
              this.serviciosGrua.push(
                  {servicio: TipoAtencion, servicioId: RefIdServicio, icono:gruasTipos[2].tipoIcon}
                ) 
            }
            if (elementS.RefIdServicio==10) {
              this.serviciosGrua.push(
                  {servicio: TipoAtencion, servicioId: RefIdServicio, icono:gruasTipos[3].tipoIcon}
                ) 
            }
          }
          // serviciosGrua
          if (indexS==(this.misServiciosSon.length-1)) {
            console.dir(this.serviciosGrua)
          }
        }
       }
    )
  }

  getUnidadesPorProveedor(){
    //alert(this.idProveedor)
    this.api.UnidadesPorProveedor(this.idProveedor).pipe( 
      finalize(async ()=>{
        this.isLoading = false;
      })
    ).subscribe(
       (res) =>{
        console.log('Las unidades');
        console.dir(res, 'respuesta');
        this.misUnidadesSon = res;
       }
    )
  }

  enviarCoordenadasUnidad(){
    if (this.api.currentUser) {
      const jsonPosition = {
        Latitud: parseFloat(this.moveLatitud),
        Longitud: parseFloat(this.moveLongitud),
        RefAtencionId: this.idAtencion,
        RefUsuarioId: this.api.currentUser.ProveedorAgenteId,
        Tipo: 'UNI_MOV',
        Contador: 0
      }
  
      this.api.setPositionNRoute(jsonPosition).pipe( 
        finalize(async ()=>{
          console.log('fin');
        })
      ).subscribe(
         (res) =>{
        },
        async (res) => {
          const alert = await this.alert.create({
            header:'HELP',
            message:res.error.Message,
            buttons:['Ok']
            
          });
          await alert.present();
        }
      )
    }
    
  }

  async getExpediente(){
    
    this.isLoading = true;
    this.api.Expediente(this.idAtencion).pipe( 
      finalize(async ()=>{
        this.isLoading = false;
      })
    ).subscribe(
       (res) =>{

        
        console.log(res, 'respuesta expediente');
        console.dir(res);
        
        this.expediente= res;

        if (this.expediente) {
          /*
        
        this.idProveedor = this.expediente[0].RefProveedorId;
        this.getUnidadesPorProveedor();
        this.getServiciosPorProveedor();
        console.log('El expediente es ');
        console.dir(this.expediente);
        console.log('la zona es : '+ this.expediente[0].Zona);

        this.nombreAsegurado = this.expediente[0].Cliente;
        localStorage.setItem('nombreAsegurado', this.nombreAsegurado);

        this.latitud = this.expediente[0].LatitudCliente;
        this.longitud = this.expediente[0].LongitudCliente;

        let direccionCabina = this.expediente[0].Direccion;
        localStorage.setItem('direccionCabina', direccionCabina);

        //this.createMap();

        if (this.platform.is('android')) {
          if (this.expediente[0].Ciudad == null || this.expediente[0].Ciudad == '') {
            this.expediente[0].Ciudad = this.laLocalidad[0].locality;
          }
          if (this.expediente[0].Zona == null || this.expediente[0].Zona == '') {
            this.expediente[0].Zona = this.laLocalidad[0].subAdministrativeArea;
          }
          if (this.expediente[0].Direccion == null || this.expediente[0].Direccion == '') {
            this.expediente[0].Direccion = this.laLocalidad[0].subLocality;
          }
          if (this.expediente[0].DireccionDestino == null || this.expediente[0].DireccionDestino == '') {
            this.expediente[0].DireccionDestino = this.laLocalidad[0].administrativeArea;
          }
        }
        this.miExpediente = res[0];
        this.moneda = this.expediente[0].Moneda;
        

//alert(this.moneda)
        if (this.moneda == null) {
          this.miMoneda = "Lempiras";
        }else{
          this.miMoneda = "Dolares";
        }

          console.log("Este expediente es ");
          console.dir(this.miExpediente);
          localStorage.setItem('elExpediente', JSON.stringify(this.miExpediente));
          */
        }
        
      },
      async (error) => {
        
        this.router.navigate(['./home'])
        const alert = await this.alert.create({
          header:'HELP',
          message:error.error.Message,
          buttons:['Ok']
          
        });
        await alert.present();
      }
    )
  }
  async listarAjustadores(){
    this.isLoading = true;
    this.api.Ajustadores(3).pipe(
      finalize(async () =>  {
        this.isLoading = false;
      })
    ).subscribe(
      (res) =>{
        console.log(res);
        this.ajustadores = res;
      }
    )
  }
  async reasignarAjustador(){
    this.isLoading = true;
    const data ={
      IdAtencion : this.idAtencion,
      IdAgenteProveedor: this.idAgente

    }
    console.log(data);
    this.api.Reasignar(data).pipe(
      finalize( async () => {
        this.isLoading = false;
      })
    ).subscribe(async (res) => {
      console.log(res);
      this.asignacion= false;
      const alert = await this.alert.create({
        header:'HELP',
        message:'La atención '+ this.idAtencion+ ' fue reasignada con éxito.',
        buttons:[{
          text:'Ok',
          role:'cancel'
        }]
      });
      await alert.present();
      this.router.navigate(['./home']);
    } )
  }
  async alertReasignar(){
    const alert = await this.alert.create({
      header:'HELP',
      message:'¿Está seguro de que desea reasignar? Una vez se reasignar al hacerlo esta no estara en tu lista.',
      buttons:[
        {
          text:'No',
          role:'cancel'
        },
        {
          text:'Si',
          handler: ()=>{
            this.asignacion=!this.asignacion;
          }
        }
    ]
    });
    await alert.present();

  }
  async confirmar(){
    this.message = "¿Está seguro de que desea aceptar la asignación?";
    this.position="middle";
    this.class = "alertador";
    
    if (this.elColorEstado == 'green' || this.elColorEstado == 'success') {
      this.presentToast(this.message, this.position, this.class);
    }else{
      if (this.elColorEstado == 'red'){
        this.toastr.presentToastSiniestroCerrado("Este registro ya fue finalizado con éxito. Para mayor información, contacte a su administrador de sistema", 'middle', 'expediente');
      }else{
        this.toastr.presentToastSiniestroCancelado("Este registro ya fue anulado o cancelado. Para mayor información, contacte a su administrador de sistema", 'middle', 'expediente');
      }
    }
  }
  limpiarCache() {
    window.location.reload();
  }

  goTerceros(){
    this.router.navigate(['./terceros']);
  }

  goChatMessage(idAtencion:any, origen: any) {
    console.log(idAtencion);
    localStorage.setItem('chatIdAtencion', idAtencion);
    localStorage.setItem('origen', origen);
    this.router.navigateByUrl('message');
  }

  personaModal(tipo: number) {
    this.persona.TipoPersona = tipo;
    this.personaTipo = personaTipos[tipo-1];
    this.showPersona = !this.showPersona;

  }

  openModalPropiedad() {
    this.propiedadPrivada = {};
    this.personaTipo = personaTipos[3];
    this.showPropiedad = !this.showPropiedad;
  }

  addPropiedad() {
    this.showPropiedad = !this.showPropiedad;
    this.propiedadesprivadas.push(this.propiedadPrivada);
    for (let index = 0; index < this.propiedadesprivadas.length; index++) {
      const element = this.propiedadesprivadas[index];
      localStorage.setItem('propiedadesprivadas-'+index, JSON.stringify(element));
    }
  }
  editPropiedad(i: number) {
    this.propiedadPrivada = this.propiedadesprivadas[i];
    this.indexPersona = i;
    this.editar = true;
    this.guardar = false;
    this.showPropiedad = true;
  }
  updatePropiedad() {
    this.propiedadesprivadas[this.indexPropiedad] = this.propiedadPrivada;
    localStorage.setItem('propiedadesprivadas-'+this.indexPropiedad, JSON.stringify(this.propiedadPrivada));
    this.propiedadPrivada = {};
    this.editar = false;
    this.guardar = true;
    this.showPropiedad = false;
  }
  deletePropiedad(i: number) {
    this.propiedadesprivadas.splice(i, 1);
    localStorage.removeItem('propiedadesprivadas-'+i);
  }
  PropiedadModal(tipo: number) {
    this.showPropiedad = !this.showPersona;
  }

  entraNombreTaller(event:any) {
    console.log(event)
    this.taller = event.detail.value[0];
    this.tallerId = event.detail.value[1];
  }

  async getTalleres(){
    //alert('obteniendo los talleres');

    setTimeout(() => {
      this.talleresFiltrados = Talleres;  
    }, 1000);
    


    for (let indexT = 0; indexT < this.talleresFiltrados.length; indexT++) {
      const elementT = this.talleresFiltrados[indexT];
      if (elementT.Categoria == 'A') {
        this.tallerCategoriaA.push(elementT);
      }
      if (elementT.Categoria == 'B') {
        this.tallerCategoriaB.push(elementT);
      }
      if (elementT.Categoria == 'C') {
        this.tallerCategoriaC.push(elementT);
      }
      if (elementT.Categoria == '') {
        this.tallerCategoria.push(elementT);
      }
      //alert(elementT.NombreTaller)
    }

  }

  between(x: number, min: number, max: number) {
    return x >= min && x <= max;
  }

  filtrarTalleres(anio: number, pesado: string){
    this.talleresFiltrados.push(Talleres[0]);
    if (pesado == '2') {
      if (this.between(anio, rangoAnios[0].min10, rangoAnios[0].max) == true) {
        console.log(this.between(anio, 2019, rangoAnios[0].max));
        if(this.between(anio, 2019, rangoAnios[0].max)==true){
          // agregar al filtro talleres categoria A
          this.talleresFiltrados.push(Talleres[1]);
          this.talleresFiltrados.push(Talleres[2]);
        }else if(this.between(anio, 2015, 2018)==true){
          // agregar al filtro talleres categoria B
          this.talleresFiltrados.push(Talleres[3]);
          this.talleresFiltrados.push(Talleres[4]);
        }else{
          // agregar al filtro talleres categoria C
          this.talleresFiltrados.push(Talleres[5]);
          this.talleresFiltrados.push(Talleres[6]);
          this.talleresFiltrados.push(Talleres[7]);
          this.talleresFiltrados.push(Talleres[8]);
        }
      }
    }else{
      this.talleresFiltrados.push(Talleres[9]);
      this.talleresFiltrados.push(Talleres[10]);
      console.dir(this.talleresFiltrados)
    }
  }

  entraTaller(event:any){
    this.TallerMecanicoId = event.target.value;

    if (this.idAtencion) {
      console.log(event.target.value);
    console.dir(this.talleresFiltrados)
    for (let index = 0; index < this.talleresFiltrados.length; index++) {
      const element = this.talleresFiltrados[index];
      if (element.Id == event.target.value) {
        this.tallerNombreDisplay = element.NombreTaller;
        localStorage.setItem('elTallerId', this.idAtencion.toString()+'-'+event.target.value);
        localStorage.setItem('elTallernombre', this.idAtencion.toString()+'-'+this.tallerNombreDisplay);
        localStorage.setItem('datos-TallerMecanicoId', event.target.value);
      }
    }
    }
    
  }
  
  goCliente(){
    this.clearIntervals();
    this.openModal = false;
    this.toastr.dismissToast();
    const navigateExtras: NavigationExtras = 
    {
      state:{
        data: [
          {'forma': this.expediente},
          {'latitud': this.latitud},
          {'longitud' : this.longitud}
        ]
      }
    }
    
    this.router.navigate(['./clientehn'],navigateExtras);
    
  }

  comenzarFormulario(){
    const navigateExtra: NavigationExtras={
      state:{
        data: this.expediente
      }
    };
    this.router.navigate(['./mapa'],navigateExtra );
  }
  clientehond(){
    this.openModal = false;
    this.myModal.dismiss();
    const navigateExtra: NavigationExtras={
      state:{
        data: this.expediente
      }
    };
    this.router.navigate(['./mapa'],navigateExtra );
  }

  modalDismissListener(){
    //alert('Aheyyyy')
  }

  ajustadorHn(){
    //this.Torval();
    this.openModal = false;
    this.myModal.dismiss();
    this.router.navigate(['./ajustadorhn'])
  }
  async getCambiarEstado(estado:number){
    this.openModal = true;
    this.isLoading = true;

    if (this.expediente) {
      const data={
        id: this.expediente[0].Id,
        estado:estado
      }
      this.api.cambiarEstadoOrden(data).pipe( 
        finalize(async ()=>{
          this.isLoading = false;
        })
      ).subscribe(
         (res) =>{
          console.log(res, 'respuesta');
          if(estado === 8){
          this.formulario=true;
          }
          if (estado === 9){
            this.router.navigate(['./home'])
          }
        },
        async (res) => {
          this.router.navigate(['./home'])
          const alert = await this.alert.create({
            header:'HELP',
            message:res.error.Message,
            buttons:['Ok']
          });
          await alert.present();
        }
      )
    }
    
  }
  grua(){
    /*
    this.openModal = false;
    this.myModal.dismiss();
    this.call.callNumber('22802886',true)
    .then(res => console.log('Llamada realizada', res))
    .catch(err => console.log('Error Realizando la llamada', err));
    */
  }
  async rechazar(){
    const alert = await this.alert.create({
      header:'HELP',
      cssClass: 'ion-alerta',
      message:'¿Está seguro de que desea rechazar esta orden?',
      buttons:[{
                  text:'No',
                  role: 'cancel',
              },
              {
                text:'Si',
                handler: () => {
                  this.getCambiarEstado(9)
                }
              }
            ]
    });
    await alert.present();
  }

  cerrarModal(){
    this.myModal.dismiss();
  }

  async presentToast(message: string, position: any, clase: string) {
    const currentToast = document.getElementsByTagName('ion-toast');
    console.log('Tengo estos toasters : ' + currentToast.length);
    if(currentToast.length > 0){
      this.toaster.dismiss();
    }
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
            if (!this.leido) {
              this.toaster
            }else{}
            this.getCambiarEstado(6)
          }
        },
      ],
    });
    await toast.present();
  }

  async presentToastTimer(message: string, position: any, clase: string) {
    const currentToast = document.getElementsByTagName('ion-toast');
    console.log('Tengo estos toasters : ' + currentToast.length);
    if(currentToast.length > 0){
      this.toaster.dismiss();
    }
    const toast = await this.toaster.create({
      message: message,
      color: clase,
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

            if (this.idAtencion) {
              let timeData = 
            {
              "FechaRegistro": new Date().toISOString(),
              "hours": parseInt(this.horasInput),
              "minutes": parseInt(this.minsInput),
              "IdAtencion": parseInt(this.idAtencion) 
            }

            console.dir(timeData);
            this.api.GuardarTiempoEstimadoConductor(timeData).pipe( 
              finalize(async ()=>{
                this.isLoading = false;
              })
            ).subscribe(
              (res) =>{
                console.log('Tiempo Estimado Guardado con éxito');
                this.toastr.presentToastNoButtons('Tiempo Estimado Guardado con éxito', 'top', 'tertiary');
                console.dir(res);
              }
            )
            }
            
          }
        },
      ],
    });
    await toast.present();
  }

  async presentToastAlert(message: string, position: any, clase: string) {
    const currentToast = document.getElementsByTagName('ion-toast');
    console.log('Tengo estos toasters : ' + currentToast.length);
    if(currentToast.length > 0){
      this.toaster.dismiss();
    }
    const toast = await this.toaster.create({
      message: message,
      color: clase,
      duration: 30000,
      position: position,
      cssClass: ['custom-toast', clase],
      buttons: [],
    });
    await toast.present();
  }

  async getCountry(){
    if (this.platform.is('android')) {
      this.laLocalidad = localStorage.getItem('miLocalidad');
      this.miLocalidad = JSON.stringify(this.laLocalidad);
      this.latitud = this.laLocalidad[0].latitude;
      this.longitud = this.laLocalidad[0].longitude;
      localStorage.setItem('expedienteLatitud', this.latitud);
      localStorage.setItem('expedienteLongitud', this.longitud);
      //alert(this.latitud+', '+this.longitud)
      this.miPais = this.laLocalidad[0].countryCode;
      localStorage.setItem('codigoPais', this.miPais);
      this.miPaisLocalidad = this.laLocalidad[0].locality;
      this.miPaisNombre = this.laLocalidad[0].countryName;
      localStorage.setItem('nombrePais', this.miPaisNombre);
      this.miPaisLocalidadSub = this.laLocalidad[0].subLocality;
      localStorage.setItem('latitud', this.laLocalidad[0].latitude);
      localStorage.setItem('longitud', this.laLocalidad[0].longitud);
      this.isLoading = false;
      if(this.miPais == "HN"){
        this.miPaisBandera = '../../assets/img/flag-hn.png';
      }else if(this.miPais == "GT"){
        this.miPaisBandera = '../../assets/img/flag-gt.png';
      }
      this.isLoading = false;
    }else{
      this.coordinates = localStorage.getItem('coordinates');
      this.miPaisBandera = '../../assets/img/flag-hn.png';
      this.latitud = this.laLocalidad[0].latitude;
      this.longitud = this.laLocalidad[0].longitude;

      this.miPais = 'HN';
      localStorage.setItem('codigoPais', this.miPais);
      this.miPaisLocalidad = 'Tegucigalpa';
      this.miPaisNombre = 'Honduras';
      localStorage.setItem('nombrePais', this.miPaisNombre);
      this.miPaisLocalidadSub = 'Colonia Hato de Enmedio';
      localStorage.setItem('latitud', this.latitud);
      localStorage.setItem('longitud', this.longitud);
      this.isLoading = false;
    }
    
  }

  createMap() {
    let latitud = localStorage.getItem('expedienteLatitud');
    $('#mapFooter').fadeIn('slow');

    setTimeout(async () => {
      let coodernadas;
      coodernadas = {lat: this.latitud, lng: this.longitud}

      localStorage.setItem('clienteLatitud', this.latitud);
      localStorage.setItem('clienteLongitud', this.longitud);

      console.log("Las coordenadas");
      console.dir(coodernadas);
      
      let mapOptions = {
        zoom:11,
        mapTypeId: google.maps.MapTypeId.ROADMAP,
        mapTypeControl: false,
        streetViewControl: false,
        fullscreenControl: false
      }
  
      let mapContainer:any = document.getElementById("mapExpediente"); 
      this.mapa = new google.maps.Map(mapContainer, mapOptions);

      this.directionsService = new google.maps.DirectionsService;
      this.directionsDisplay = new google.maps.DirectionsRenderer;
      this.directionsDisplay.setMap(this.mapa);

      this.isTracking = true;
      this.isLoadingData = true;
      this.isTrack = true;
      setTimeout(() => {
        this.displayDirectionInit(this.directionsService,this.directionsDisplay, this.latitud, this.longitud, this.latitud, this.longitud);
      }, 1000);
      setTimeout(() => {
        this.mapa.setZoom(18);

        // localStorage.setItem('idAtencion'
        let atencionId:any = localStorage.getItem('idAtencion');
        let idAtencion = parseInt(atencionId);

        let jsonEstado = {
          idAtencion: idAtencion
        }

        this.api.ObtenerEstadoAtencion(jsonEstado).pipe( 
          finalize(async ()=>{
            this.isLoading = false;
          })
        ).subscribe(
          (res) =>{
            console.log('El estado de mi atencion es ');
            console.dir(res[0].status)
            this.estado = res[0].status;
            this.elColorEstado = coloresEstadosAceptacion[this.estado-1].colorEstado;
            this.elEstado = coloresEstadosAceptacion[this.estado-1].estadoAceptacion;
            if (res.length > 0) {
              if (res[0].status == 5 && res[0].mostrar == 1) {
                localStorage.setItem('currentIndicator', '5');
                this.openModalAlertAccept(this.elColorEstado);
              }else{
                localStorage.setItem('currentIndicator', this.estado);
              }
            }else{
              localStorage.setItem('currentIndicator', '5');
              this.openModalAlertAccept(this.elColorEstado);
            }
          }
        )

      }, 2500);
    }, 2000);
    
  }

  trackON(){
    

    this.isTracking = true;
    this.isLoadingData = true;
    this.geoloc = navigator.geolocation;

    this.anyInterval = this.trackInterval;
    this.trackInterval = setInterval(()=>{
      this.geoloc.getCurrentPosition(pos=>{
        this.proveedorLatitud = pos.coords.latitude;
        this.proveedorLongitud = pos.coords.longitude;

        localStorage.setItem('latitudCheck', this.proveedorLatitud.toString());

        //console.log('trazaRutaRecal 1 '+this.proveedorLatitud);

        let moveCoords = new google.maps.LatLng(this.proveedorLatitud, this.proveedorLongitud);
        //console.log('nuevas coordenadas '+this.proveedorLatitud);
        this.moveMarker(moveCoords, this.proveedorLatitud, this.proveedorLongitud);
        //this.displayDirectionRecal(this.directionsService, this.directionsDisplay, this.proveedorLatitud, this.proveedorLongitud);
        
      })
      this.trazaRutaRecal(this.directionsService, this.directionsDisplay, 1);  
    }, 1000);


    /*
    this.trackInterval = setInterval(()=>{
      
    }, 30000);
    */

  } // trackONInit

  moveMarker(location: google.maps.LatLng, mLat: number | google.maps.LatLng | google.maps.LatLngLiteral, mLng: number | boolean | null | undefined) {
    this.bounds = new google.maps.LatLngBounds();
    if (this.ajuMarker) {
      this.ajuMarker.setMap(null);
    }

    if (this.marcadorAju) {
        this.marcadorAju.setPosition( new google.maps.LatLng(  mLat,  mLng ) );
        //alert(this.tipo)
        //console.log(this.daDistance+', '+this.daTime+', '+this.daHoras)
        if (this.tipo == 2) {
          this.mapa.setZoom(16);
          this.mapa.panTo( new google.maps.LatLng( mLat, mLng ) );
        }else{}
        
    }else{
      const ajuIconUrl = '../../assets/img/gruaicon1purple.svg';
      const ajuIcon = {
        url: ajuIconUrl,
        color: 'orange',
        scaledSize: new google.maps.Size(45,45),
        origin: new google.maps.Point(0, 0),
        anchor: new google.maps.Point(0, 0)
      }

      this.marcadorAju = new google.maps.Marker({
          position: location,
          map: this.mapa,
          icon: ajuIcon,
      });
      this.marcadorAju.setPosition(location);
    }
    
  }

  goFotos(){
    //alert('goFotos - Expediente');
    this.router.navigate(['./fotoshn']);
  }

  displayDirectionRecal(directionsService: { route: (arg0: { origin: { lat: any; lng: any; }; destination: { lat: any; lng: any; }; travelMode: string; }, arg1: (response: any, status: any) => void) => void; }, directionsDisplay: any, latI: any, lngI: any){
    let coordenadas;
    coordenadas = {lat: latI, lng: lngI}
    directionsService.route({
      origin: coordenadas,
      destination: coordenadas,
      travelMode: 'DRIVING',
    }, (response, status) => {
      if (status === 'OK') {
        //directionsDisplay.setDirections(response);
        let meters:any = response?.routes[0].legs[0].distance?.value;
        let kilometers = meters/1000;
          
          let seconds = response.routes[0].legs[0].duration.value;
          console.log('1 Los segundos '+ seconds)
          let preHoras = new Date(seconds * 1000).toISOString().split('T')[1];
          let horas = preHoras.substring(0,2);
          let timeBit = new Date(seconds * 1000).toISOString().substring(14, 19);
          let minutesBit = timeBit.split(':')[0]; //seconds/60;
          let secondsBit = timeBit.split(':')[1]; //seconds/60;



          this.daDistance = kilometers.toFixed(1) + ' Km';
          this.daHoras = horas;
          this.daMinutes = minutesBit;
          this.daSeconds = secondsBit;
          localStorage.setItem('daHoras', this.daHoras);
          localStorage.setItem('daMinutes', this.daMinutes);
          this.daTime =  this.daHoras + ' horas, ' + minutesBit + ' minutos, ' + secondsBit + ' segundos'; //new Date(seconds * 1000).toISOString().substring(14, 19);
          console.log('El tiempo estimado recalculado');

      }
    })
  
  }

  displayDirectionInit(directionsService: google.maps.DirectionsService, directionsDisplay: google.maps.DirectionsRenderer, latI: any, lngI: any, latF: any, lngF: any) {
    let coordenadas:any;
      coordenadas = {lat: latI, lng: lngI}
      this.trackON();


    directionsService.route({
     origin: coordenadas,
     destination: coordenadas,
     travelMode: google.maps.TravelMode.DRIVING,
   }, (response, status) => {
   // let distancia = response.trips[0].routes[0].distance.value;
       
       //alert('directionsDisplay.setDirections(response)'+ response.legs.length)
       console.log('la ruta inicial es ');
      // console.log('La distancia es '+ distancia)


     if (this.expediente && status === 'OK') {
       directionsDisplay.setDirections(response);

      let title = 'LUGAR DE LA ASISTENCIA : ';
      let subtitle =  this.expediente[0].Ciudad +', '+ this.expediente[0].Direccion;
      let distanceText = 'A una distancia de : '+ this.daDistance;
      let timeText = 'Tiempo estimado de llegada : '+ this.daTime;

       const contentString =
        '<div id="dInfoWindow">' +
        '<h5 id="firstHeading" class="firstHeading">'+title+'</h5>' +
        '<div id="bodyContent">' +
        "<p><b>"+subtitle+"</b>.</p>" +
        "</div>" +
        "</div>";

        var infowindow2:any = new google.maps.InfoWindow();
        infowindow2?.setContent(contentString);
        infowindow2?.setPosition(coordenadas);
        infowindow2?.open(this.mapa);
        
        setTimeout(() => {
          let miElemento = document.getElementById('dInfoWindow');//document.querySelectorAll('[role="dialog"]');
          console.dir(miElemento)  
          $('#dInfoWindow').click(function(){
            $('#open-modal-info').click();
            setTimeout(() => {
              infowindow2.close();
              //$('.ion-accordion-toggle-icon').eq(2).click();
             }, 300);
          })
        }, 3000);
       
       this.isLoadingData = false;
     }
   });
  }

  scrollToElement() {
    $('#ele').animate({scrollTop:100}, 1000);
  }
  
  triggerModalInfo(){
    this.router.navigateByUrl('info-page');
    /*
    let estadoColor:any;
    if (this.acceptStatus == true) {
     estadoColor = 'green'; 
    }else{
      estadoColor = 'red';
    }
    setTimeout(() => {
      $('.ion-accordion-toggle-icon').eq(0).click();
      $('#estadoTexto').attr('style', 'color:'+estadoColor);
      $('ion-accordion').eq(3).click(function(){
        $('#buttonsTop').fadeOut('slow');
        $('#ele').animate({scrollTop:300}, 1000);

      });

      $('ion-accordion').eq(4).click(function(){
        $('#buttonsTop').fadeOut('slow');
        $('#ele').animate({scrollTop:900}, 1000);

      });

      $('ion-accordion').eq(0).click(function(){
        $('#buttonsTop').fadeIn();
      });

      $('ion-accordion').eq(1).click(function(){
        $('#buttonsTop').fadeIn();
      });

      $('ion-accordion').eq(2).click(function(){
        $('#buttonsTop').fadeIn();
      });
      
     }, 300);
     */
  }

  tiempoEstimadoPorConductor(){
    this.isLoading = true;
    if (this.horasInput && !this.minsInput) {
      this.minsInput = '0';
    }
    if (this.minsInput && !this.horasInput) {
      this.horasInput = '0';
    }
    if (this.horasInput && this.minsInput) {
      
    }
    
    setTimeout(() => {
      if (parseInt(this.horasInput) == 0 && parseInt(this.minsInput) == 0) {
        this.presentToastTimer('El tiempo estimado es 0. Eso indica que estás en el lugar de los hechos. Guardar este valor?', 'middle', 'tertiary');
      }else{

        if (this.idAtencion) {
          let timeData = 
        {
          "FechaRegistro": new Date().toISOString(),
          "hours": parseInt(this.horasInput),
          "minutes": parseInt(this.minsInput),
          "IdAtencion": parseInt(this.idAtencion) 
        }

        console.dir(timeData);
        this.api.GuardarTiempoEstimadoConductor(timeData).pipe( 
          finalize(async ()=>{
            this.isLoading = false;
          })
        ).subscribe(
          (res) =>{
            console.log('Tiempo Estimado Guardado con éxito');
            this.toastr.presentToastNoButtons('Tiempo Estimado Guardado con éxito', 'top', 'tertiary');
            console.dir(res);
          }
        )
        }
        
      }
    }, 1000);
  }

  checkInput(entry:any){
    console.log(entry)
    if (entry == 1) {
      console.log(this.horasInput==null);
      let evaluaHInput = this.horasInput==null;
      if (evaluaHInput == true) {
        this.horasInput = '0';
      }else{
        console.log('Horas :'+ this.horasInput);
      }
    }else{
      let evaluaMInput = this.minsInput==null;
      if (evaluaMInput == true) {
        this.minsInput = '0';
      }else{
        console.log('Minutos :'+ this.minsInput);
      }
      
    }
  }
  
  handlePan(tipo:any){
    
    this.tipo = tipo;
    if (tipo == 2) {
      this.trackON();
    }else{
      this.trazaRuta(this.directionsService, this.directionsDisplay, tipo);
    }
  }

  trazaRuta(directionsService: google.maps.DirectionsService, directionsDisplay: google.maps.DirectionsRenderer, tipo: any){

    if (this.myModal) {
      this.myModal.dismiss();
    }

    this.isLoading = true;
    this.tipo = tipo;
    this.bounds = new google.maps.LatLngBounds();
    this.geoloc = navigator.geolocation;

    //alert('Hasta aqui todo bien')
    console.log('geoloc test'); console.dir(this.geoloc);
    this.geoloc.getCurrentPosition(pos=>{
      setTimeout(() => {
        this.isLoading = false;
      }, 3000);
      
      this.proveedorLatitud = pos.coords.latitude;
      this.proveedorLongitud = pos.coords.longitude;

      console.log('Obteniendo las coordenadas tenemos '+this.proveedorLatitud)

      const ajuIconUrl = '../../assets/img/gruaicon1purple.svg';
      const ajuIcon = {
        url: ajuIconUrl,
        color: 'orange',
        scaledSize: new google.maps.Size(45,45),
        origin: new google.maps.Point(0, 0),
        anchor: new google.maps.Point(0, 0)
      }

      let coordenadas = {lat: this.latitud, lng: this.longitud}
      let coordenadasAju = {lat: this.proveedorLatitud, lng: this.proveedorLongitud}

      this.ajuMarker = new google.maps.Marker({
        map: this.mapa,
        position: coordenadasAju,
        icon: ajuIcon
      });
      this.ajuMarker.setMap(this.mapa);
      directionsService.route({
        origin: coordenadasAju,
        destination: coordenadas,
        travelMode: google.maps.TravelMode.DRIVING,
      }, (response, status) => {
        if (status === 'OK') {
          directionsDisplay.setDirections(response);
          let meters:any = response?.routes[0].legs[0].distance?.value;
          let kilometers = meters/1000;
          
          
          let seconds = response?.routes[0].legs[0].duration?.value; //.routes[0].legs[0].duration.value;
          if (seconds) {
            console.log('2 Los segundos '+ seconds)
          let preHoras = new Date(seconds * 1000).toISOString().split('T')[1];
          let horas = preHoras.substring(0,2);
          let timeBit = new Date(seconds * 1000).toISOString().substring(14, 19);
          let minutesBit = timeBit.split(':')[0]; //seconds/60;
          let secondsBit = timeBit.split(':')[1]; //seconds/60;

          this.daDistance = kilometers.toFixed(1) + ' Km';
          this.daHoras = horas;
          this.daHoras = horas;
          this.daMinutes = minutesBit;
          this.daSeconds = secondsBit;
          localStorage.setItem('daHoras', this.daHoras);
          localStorage.setItem('daMinutes', this.daMinutes);
          this.daTime =  this.daHoras + ' horas, ' + minutesBit + ' minutos, ' + secondsBit + ' segundos'; //new Date(seconds * 1000).toISOString().substring(14, 19);
          
          }
          
          const trafficLayer = new google.maps.TrafficLayer();
          trafficLayer.setMap(this.mapa);
        }
      });
      $('#botonCerrarModal').click();

      
    })
  }

  trazaRutaRecal(directionsService: google.maps.DirectionsService, directionsDisplay: google.maps.DirectionsRenderer, tipo: number){

    this.tipo = tipo;
    
    this.bounds = new google.maps.LatLngBounds();
    this.geoloc = navigator.geolocation;
    this.geoloc.getCurrentPosition(pos=>{
      this.recalcLatitud = pos.coords.latitude;
      this.recalcLongitud = pos.coords.longitude;
      let coordenadas = {lat: this.latitud, lng: this.longitud}
      let coordenadasRecalc = {lat: this.recalcLatitud, lng: this.recalcLongitud}

      //localStorage.setItem('latitudCheck', this.recalcLatitud.toString());
      //console.log('trazaRutaRecal 2 '+this.recalcLatitud);

      let latitudCheck:any = localStorage.getItem('latitudCheck');

      if (latitudCheck) {
        let checkLat = (latitudCheck == this.recalcLatitud);

        //console.log('checkLat '+checkLat);

        if (checkLat == false) {
          //alert('Cambio');
          directionsService.route({
            origin: coordenadasRecalc,
            destination: coordenadas,
            travelMode: google.maps.TravelMode.DRIVING,
          }, (response, status) => {
            if (status === 'OK') {
              let meters:any = response?.routes[0].legs[0].distance?.value;
              let kilometers = meters/1000;
              let timer = 360000;
    
              this.counter+=1000;
              timer = timer - this.counter;
    
              this.tiempoEstimado = timer;
              
              let seconds:any = response?.routes[0].legs[0].duration?.value;
              let preHoras = new Date(seconds * 1000).toISOString().split('T')[1];
              let horas = preHoras.substring(0,2);
              let timeBit = new Date(seconds * 1000).toISOString().substring(14, 19);
              let minutesBit = timeBit.split(':')[0]; //seconds/60;
              let secondsBit = timeBit.split(':')[1]; //seconds/60;
    
              this.daDistance = kilometers.toFixed(1) + ' Km';
              this.daHoras = horas;
              this.daHoras = horas;
              this.daMinutes = minutesBit;
              this.daSeconds = secondsBit;
              localStorage.setItem('daHoras', this.daHoras);
              localStorage.setItem('daMinutes', this.daMinutes);
              this.daTime =  this.daHoras + ' horas, ' + minutesBit + ' minutos, ' + secondsBit + ' segundos'; //new Date(seconds * 1000).toISOString().substring(14, 19);
    
              if (meters < 101) {
                this.toastr.presentToastNoButtons('Estás a '+meters+' metros de distancia del lugar del siniestro.', 'top', 'tertiary');
              }
              if (meters < 11) {
                this.toastr.presentToastNoButtons('Has llegado al lugar del siniestro.', 'top', 'tertiary');
              }

              if (meters == 0) {
                this.clearIntervals();
              }
              console.log('3 Los segundos : '+ timer+', el tiempo estimado : '+this.daTime+', la distancia : '+meters);
            }
          })
        }
      }
    })
    
  }
  

  displayDirection(directionsService: { route: (arg0: { origin: { lat: number; lng: number; }; destination: { lat: any; lng: any; }; travelMode: string; }, arg1: (response: any, status: any) => void) => void; }, directionsDisplay: { setDirections: (arg0: any) => void; }, latI: any, lngI: any, latF: string, lngF: string) {
    const ajuIconUrl = '../../assets/img/gruaicon1purple.svg';
    const ajuIcon = {
      url: ajuIconUrl,
      color: 'orange',
      scaledSize: new google.maps.Size(45,45),
      origin: new google.maps.Point(0, 0),
      anchor: new google.maps.Point(0, 0)
    }

    let coordenadas;
      coordenadas = {lat: latI, lng: lngI}

    let coordenadasAju = {lat: parseFloat(latF), lng: parseFloat(lngF)}

    this.ajuMarker = new google.maps.Marker({
      map: this.mapa,
      position: coordenadasAju,
      icon: ajuIcon
    });

    
    this.ajuMarker.setMap(this.mapa);

    this.setCrashIcon();

    directionsService.route({
     origin: coordenadasAju,
     destination: coordenadas,
     travelMode: 'DRIVING',
   }, (response: { routes: { legs: any[]; }[]; }, status: string) => {
    //alert(status)
     if (status === 'OK') {
       directionsDisplay.setDirections(response);
       this.rutaInicial = response.routes[0];
       this.pointsArray = response.routes[0].legs[0];
       this.routeString = JSON.stringify(response)

       localStorage.setItem('rutaInicial', JSON.stringify(this.rutaInicial));
       localStorage.setItem('routeString', JSON.stringify(this.routeString));
       this.puntos = JSON.stringify(this.rutaInicial);
     }
   });
  }


  async openModalInfo() {
  
    console.log('openModalRoute');
    const modal = await this.myModal.create({
      component: InfoPagePage,
      componentProps: {},
      breakpoints: [0, 0.3, 0.5, 0.8, 0.9, 1],
      initialBreakpoint: 0.9,
      cssClass: 'modal-info'
    });
    
    setTimeout(() => {
      $('ion-modal').fadeIn('xslow');
      $('ion-modal').attr('style', '--height:100%; transition: height 0.25s ease-in;');
    }, 900);
    
    setTimeout(() => {
      //this.closeAnimation();
    }, 6000);
    return await modal.present();

    
    
  }

  async openModalIndicators() {
  
    console.log('openModalIndicators');
    const modal = await this.myModal.create({
      component: ModalIndicadoresPage,
      componentProps: {},
      breakpoints: [0, 0.3, 0.5, 0.8, 0.9, 1],
      initialBreakpoint: 0.9,
      cssClass: 'modal-info'
    });
    
    setTimeout(() => {
      $('ion-modal').fadeIn('xslow');
      $('ion-modal').attr('style', '--height:100%; transition: height 0.25s ease-in;');
    }, 900);
    
    setTimeout(() => {
      //this.closeAnimation();
    }, 6000);

    

    modal.onDidDismiss().then(() => {
      console.log('Modal cerrado');
      console.log('Mi modal envía : '+localStorage.getItem('currentIndicator'));
      let indicadorIndex = localStorage.getItem('currentIndicator');
      this.changeIndicator(indicadorIndex);
    });

    return await modal.present().then(() => {
      
        console.log('Modal mostrado');
     
    });;
  }

  
async openModalRoute() {
  
    console.log('openModalRoute');
    const modal = await this.myModal.create({
      component: ModalLoadingPage,
      componentProps: {},
      breakpoints: [0, 0.3, 0.5, 0.8, 0.9, 1],
      initialBreakpoint: 1,
      cssClass: 'modal-ruta'
    });
    
    setTimeout(() => {
      $('ion-modal').fadeIn('xslow');
      $('ion-modal').attr('style', '--height:100%; transition: height 0.25s ease-in;');
    }, 900);
    
    setTimeout(() => {
      //this.closeAnimation();
    }, 6000);
    return await modal.present();

    
    
  }


  async openModalAnimate() {
    console.log('openModalAnimate');
    const modal = await this.myModal.create({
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

  async openModalAlertAccept(ColorEstado:any) {
    let atencionId = localStorage.getItem('idAtencion');
    let estadoActual:any;

    if (ColorEstado == 'success') {
      estadoActual = 'Aceptada por el agente';
    }else{
      estadoActual = this.elEstado;
    }
    console.log('openModalAlertAccept');
    const modal = await this.myModal.create({
      component: ModalAlertAcceptPage,
      componentProps: {idAtencion: atencionId, color:ColorEstado, estado:estadoActual},
      breakpoints: [0, 0.3, 0.5, 0.8, 0.9, 1],
      initialBreakpoint: 0.5,
      cssClass: 'modal-aceptar'
    });
    
    setTimeout(() => {
      $('ion-modal').fadeIn('xslow');
      $('ion-modal').attr('style', '--height:100%; transition: height 0.25s ease-in;');
    }, 900);
    
    setTimeout(() => {
      
      
      
    }, 6000);


    // debug
    modal.onDidDismiss().then(() => {
      console.log('Modal cerrado');
      console.log('Mi modal envía : '+localStorage.getItem('currentIndicator'));
      let indicadorIndex = localStorage.getItem('currentIndicator');
      if (indicadorIndex == '0') {
        $('#buttonGoIndicadores').fadeIn();
        this.esAceptada = true;
        this.elColorEstado = localStorage.getItem('elColorEstado');
      }
      //this.changeIndicator(indicadorIndex);
    });

    return await modal.present();

    
    
  }

  closeAnimation(){
    if (this.myModal) {
      this.myModal.dismiss();
    }
    
  }

  setCrashIconInit(){
    if (this.expediente) {
      
    
    let coordenadas;
    let title = 'LUGAR DEL SINIESTRO : ';
    let subtitle =  this.expediente[0].Ciudad +', '+ this.expediente[0].Direccion;

    coordenadas = {lat: this.latitud, lng: this.longitud}
    const crashIconUrl = crashIcons[3].url;
        const crashIcon = {
          url: crashIconUrl,
          color: 'green',
          scaledSize: new google.maps.Size(50,50),
          origin: new google.maps.Point(0, 0),
          anchor: new google.maps.Point(20, 88)
        }

        this.crashMarker = new google.maps.Marker({
          map: this.mapa,
          position: coordenadas,
          icon: crashIcon
        });

        const contentString =
        '<div id="content">' +
        '<div id="siteNotice">' +
        "</div>" +
        '<h5 id="firstHeading" class="firstHeading">'+title+'</h5>' +
        '<div id="bodyContent">' +
        "<p><b>"+subtitle+"</b>.</p>" +
        "</div>" +
        "</div>";

        const infowindow = new google.maps.InfoWindow({
          content: contentString,
          ariaLabel: "Lugar del siniesstro",
        });

        infowindow.open({
          anchor: this.crashMarker
        });
      }
  }

  setCrashIcon(){
    if (this.expediente) {
    let coordenadas;
    let title = 'LUGAR DEL SINIESTRO : ';
    let subtitle =  this.expediente[0].Ciudad +', '+ this.expediente[0].Direccion;

    coordenadas = {lat: this.latitud, lng: this.longitud}
    const crashIconUrl = crashIcons[3].url;
        const crashIcon = {
          url: crashIconUrl,
          color: 'green',
          scaledSize: new google.maps.Size(50,50),
          origin: new google.maps.Point(0, 0),
          anchor: new google.maps.Point(0, 0)
        }

        this.crashMarker = new google.maps.Marker({
          map: this.mapa,
          position: coordenadas,
          icon: crashIcon
        });
        this.crashMarker.setMap(this.mapa);

        const contentString =
        '<div id="content">' +
        '<div id="siteNotice">' +
        "</div>" +
        '<h5 id="firstHeading" class="firstHeading">'+title+'</h5>' +
        '<div id="bodyContent">' +
        "<p><b>"+subtitle+"</b>.</p>" +
        "</div>" +
        "</div>";

        const infowindow = new google.maps.InfoWindow({
          content: contentString,
          ariaLabel: "Lugar del siniesstro",
        });

        infowindow.open({
          anchor: this.crashMarker
        });
      }
  }

  randomTimer(min: number, max: number) { // min and max included 
    return Math.floor(Math.random() * (max - min + 1) + min).toFixed(2);
  }

  getDistanceFromLatLonInKm(lat1: number,lon1: number,lat2: number,lon2: number) {
    var R = 6371; // Radius of the earth in km
    var dLat = this.deg2rad(lat2-lat1);  // this.deg2rad below
    var dLon = this.deg2rad(lon2-lon1); 
    var a =
        Math.sin(dLat/2) * Math.sin(dLat/2) +
        Math.cos(this.deg2rad(lat1)) * Math.cos(this.deg2rad(lat2)) * 
        Math.sin(dLon/2) * Math.sin(dLon/2);
        var c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a)); 
        var d = R * c; // Distance in km
        return d;
    }

    deg2rad(deg: number) {
      return deg * (Math.PI/180)
    }

    testItOut(){
      
    }

    goPrinter(){
      //this.Torval();
      this.clearIntervals();
      if (this.myModal) {
        this.myModal.dismiss();
        this.openModal = false;
      }
      
      if (this.toastr) {
        this.toastr.dismissToast();
      }
      
      this.router.navigate(['./printer'])
    }

    savePosition(pos: { coords: { latitude: string; longitude: string; }; }){
      console.log('GPS posicion actual');
      console.dir(pos);
      console.log('mis coordenadas '+'lat: '+pos.coords.latitude+', lng: '+pos.coords.longitude);
      this.latitudAju = pos.coords.latitude;
      this.longitudAju = pos.coords.longitude;
      localStorage.setItem('latitudAju', this.latitudAju);
      localStorage.setItem('longitudAju', this.longitudAju);
    }

    positionError(err: any){
      //alert(`ERROR ${err.code}: ${err.message}`);
    }

  cerrarMapa(){
    $('#expedienteContent').fadeIn('slow');
    $('#mapaContent').fadeOut('slow');
    $('#mapFooter').fadeOut('slow');
  }

  async addMapMarker(coordenates: any){
    if (this.newMaP && this.expediente) {
      console.log(coordenates.lat+', '+coordenates.lng)
    const markerId = await this.newMaP.addMarker({
      coordinate: {
      lat: coordenates.lat,
      lng: coordenates.lng
      },
      title: 'LUGAR DEL SINIESTRO : ' +this.expediente[0].Ciudad +', '+ this.expediente[0].Direccion
  });
  
    this.markerId = markerId;
    }
    
  }
  async clickInMap(){
    const click = await this.newMaP?.setOnMapClickListener(click => {
      this.newMaP?.removeMarker(this.markerId);
      let coodernadas;
      coodernadas = {lat: click.latitude, lng: click.longitude}
      this.latitud = click.latitude;
      this.longitud = click.longitude;
      this.addMapMarker(coodernadas);
      })
  }
  async Torval(){
    if (this.newMaP) {
      const putin = this.newMaP.destroy();
      this.newMaP.destroy();
      
      if(this.newMaP === undefined || this.newMaP === null){
      
      }else{
        const putin = this.newMaP.destroy();
      }
    }
    

    if (this.mapa) {
      google.maps.event.clearInstanceListeners(window);
        google.maps.event.clearInstanceListeners(document);
        google.maps.event.clearInstanceListeners(this.mapa);
        
      if(this.mapa === undefined){
        google.maps.event.clearInstanceListeners(window);
        google.maps.event.clearInstanceListeners(document);
        google.maps.event.clearInstanceListeners(this.mapa[0]);
      }
    }
    
    this.clearIntervals();
  }

  clearIntervals(){
    if (this.firstInterval) {
      clearInterval(this.firstInterval);
    }

    if (this.trackInterval) {
      clearInterval(this.trackInterval);
    }
    
  }

  rangeIt(event:any){
    console.dir(event)
  }
  

}
