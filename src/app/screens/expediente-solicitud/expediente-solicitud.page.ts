import { ModalColoniasPage } from './../../Modales/modal-colonias/modal-colonias.page';
import { ModalCiudadesPage } from './../../Modales/modal-ciudades/modal-ciudades.page';
import { ModalDepartamentosPage } from './../../Modales/modal-departamentos/modal-departamentos.page';
import { banderasPaisesHelp } from 'src/app/environments/imagenes-predeterminadas';
import { ModalPaisesPage } from './../../Modales/modal-paises/modal-paises.page';
import { ModalResultadoPage } from './../../Modales/modal-resultado/modal-resultado.page';
import { ModalFechaPage } from './../../Modales/modal-fecha/modal-fecha.page';
import { ModalServiciosPage } from './../../Modales/modal-servicios/modal-servicios.page';
import { ModalServicePage } from './../../Modales/modal-service/modal-service.page';
import { ModalDireccionesPage } from './../../Modales/modal-direcciones/modal-direcciones.page';
import { ModalCategoriasPage } from './../../Modales/modal-categorias/modal-categorias.page';
import { ApiService } from 'src/app/services/api.service';
import { ModalController, NavController, AlertController } from '@ionic/angular';
import { Component, ElementRef, OnInit, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { banderaPais, imagePrefix } from 'src/app/environments/default-images';
import { foto } from 'src/app/environments/arrays';
import { ToastService } from 'src/app/services/toast.service';
import { indexCategoriasDireccion } from 'src/app/interfaces/variables';
import { CallNumber } from '@awesome-cordova-plugins/call-number/ngx';
import * as $ from 'jquery';
import { finalize } from 'rxjs';
import { Router } from '@angular/router';
import { locateOutline, removeCircle } from 'ionicons/icons';
import { ModalVehiculosPage } from 'src/app/Modales/modal-vehiculos/modal-vehiculos.page';
import { ModalPolizasPage } from 'src/app/Modales/modal-polizas/modal-polizas.page';

@Component({
  selector: 'app-expediente-solicitud',
  templateUrl: './expediente-solicitud.page.html',
  styleUrls: ['./expediente-solicitud.page.scss'],
})
export class ExpedienteSolicitudPage implements OnInit {
  @ViewChildren("horizontalVideo") horizontalDivs?: QueryList<any>
  @ViewChild('horizontalSwiper') horizontalSwiperRef: ElementRef | undefined;
  @ViewChild('horizontalVideo') horizontalVideo: HTMLVideoElement | undefined;
  @ViewChild('swiper') swiperRef: ElementRef | undefined;
  horizontalCurrentIndex = 0; currentBannerIndex=0;
  
  nombreReportante:any; user:any=null;
  id:number | undefined;  videoUrl:any;  profilePicture:any;  postLikes:any;  isLike: boolean=false;  postComments:any;
  postUserName:any;  postDescription:any;  postSongName:any;  postSongImage:any;  isPlay: boolean=true;  clientTikTok:any;
  clientFollowers:any | undefined;  clientFollowing:any | undefined;  clientLocation:any;  clientLatitude:number | undefined;
  clientlongitude:number | undefined;  currentUsuario: any; fotoTipo?: string; fotos: foto[]=[];  img: foto={};  dataFoto:any=[];
  foto?:string=''; openFoto = false; elEstado:any; elEstadoUnidad:any; razonesAsignacion:any=[]; agentStatus?:boolean;
  razonesAsignacionUnidad: any = []; isStart:boolean = true; agentStatusColor:any; unitStatusColor:any; canDismiss:boolean=false;  
  tipo?: number;  agentEstado: any; unitStatus:boolean=true; miUnidad: any = []; imagePrefix = imagePrefix; isLoading:boolean=false;
  miPais:any; carFoto:string | undefined; carFotoRender:string='';  codigoPais :any;  
  banderaPais:string=banderaPais;  deviceWidth:any;  deviceHeight:any;  laLocalidad:any;
  polizaPredeterminada: any = [];  direcciones: any = []; direccionActual:any=[];
  vehiculosArray: any = [];  vehiculoActual: any = []; currentUser:any=[];  contentUser:any=[];  datosGenerales:any=[];  identidades:any=[];
  polizas:any=[]; telefonos:any=[]; datosClienteApp:any=[]; categorias:any=[]; categoriaPredeterminada:any=[]; indexCategoriasDireccion:any = indexCategoriasDireccion;
  categoriasConDireccion:any=[]; servicios:any = []; servicioActual:any = []; paddingLeft:any='20%'; banderasPaisesHelp=banderasPaisesHelp

  geoloc!: Geolocation;
  clienteLatitudInicial: number | undefined;
  clienteLongitudInicial: number | undefined;

  scrollValue = 0;  isFollow = false;  selectedTabIndex = 0;  showLogoutDialog=false;  idUsuario: any;
  requestTexto: string = 'Desliza hacia los lados'; requestStatusColor: string = '';

  // fechas
  fechaInicio:any = new Date().toISOString(); fechaIso:any = new Date().toISOString(); fechaLocal:any= new Date().toLocaleString();
  fechaDeAccidente:any = new Date().toLocaleString(); fechaInicio2:any = new Date().toISOString();
  fechaCut:any;  horaInicio: any; clientIsDriver:boolean=true; reporterIsDriver:boolean=true;
  conductorNombre:any; reportanteNombre:any;

  estadoClase: any;  countInterval: any; timeCount:number = 0; conteoDeTiempo:any;  seguimientos: any = [];  idSeguimiento: any;
  hours: number = 0;  minutes: number = 0;  seconds: number = 0;  timerInterval: number | undefined;
  routePointCount:number=0;  isOutOfLimit: boolean=false;  segundos: number = 0;  limite: number = 0;
  fechaDeAccidenteEnvio: any;  correos: any = [];  correoActual: any; observaciones:any;
  
  telefonoReportante:any;  taller: any; paisSeleccionado:any; paisActual:any=[]; paises:any = [];
  indexSeleccionado: number = 0; deptSeleccionado:any; departamentoSeleccionado:any; departamentoActual:any=[]; departamentos:any = [];
  indexSeleccionadoDep: number = 0; ciudadSeleccionada:any; ciudadActual:any=[]; ciudades: any = [];
  indexSeleccionadoCiudad: number = 0; coloniaSeleccionada:any;
  colonias: any; isSelectCountry:boolean=false;  isSelectedDept: boolean = false;  isSelectedCiudad: boolean = false;
  coordenadasArray: any = []; esEmergencia:boolean = false;

  constructor(private navCtrl:NavController, private api:ApiService, private myModal:ModalController, private tostador:ToastService, 
    private alert:AlertController, private router:Router, private call: CallNumber) { 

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
        this.updateDisplay();
      }, 1000);
      
    let elusuario:any = localStorage.getItem('currentUser');
    let elCliente:any = localStorage.getItem('currentCliente');
    let paisesHelp:any = localStorage.getItem('paisesHelpInit');
    
    let paisesArray = JSON.parse(paisesHelp);
    console.log('paisesArray');
    console.dir(paisesArray);

    if (paisesArray) {
      this.paises = paisesArray.Paises;
      this.paisActual = this.paises[0];
      this.paisSeleccionado = this.paisActual.Pais;

      console.log('paises');
      console.dir(this.paises);

      console.log('El país ');
      console.dir(this.paises[0]);
    }
    

    this.currentUsuario = this.api.currentUser;//JSON.parse(elusuario);

    this.fechaInicio = this.fechaIso.split('T')[0];
    let horaInit = this.fechaLocal.split(', ')[1];
    this.horaInicio = horaInit.split(' ')[0];
    console.log('fechaInicio '+this.fechaInicio+', Iso '+this.fechaIso+',local '+this.fechaLocal);

    this.inicializarDatosDeUsuario();

    /*
    this.user = JSON.parse(elCliente);
    this.datosGenerales = this.user.DatosGeneral[0];
    this.identidades = this.user.Identidades[0];
    this.polizas = this.user.Polizas;
    this.polizaPredeterminada = this.polizas[0];
    this.telefonos = this.user.Telefonos[0];
    this.datosClienteApp = this.user.DatosClienteApp[0];
    this.direcciones = this.user.Direcciones;
    this.direccionActual = this.direcciones[0];
    this.vehiculosArray = this.user.Vehiculos;
    this.vehiculoActual = this.vehiculosArray[0];
    this.correos = this.user.Correos;
    this.correoActual = this.correos[0].Correo;
    */
   

    

    setTimeout(() => {
      this.telefonoReportante = this.datosClienteApp.Celular;


    localStorage.setItem('misPolizas', JSON.stringify(this.polizas));
    

    this.geoloc = navigator.geolocation;

    //this.trackInterval = setInterval(()=>{
    this.geoloc.getCurrentPosition(pos=>{
      this.clienteLatitudInicial = pos.coords.latitude;
      this.clienteLongitudInicial = pos.coords.longitude;
      localStorage.setItem('latitudOrigen', JSON.stringify(this.clienteLatitudInicial));
      localStorage.setItem('longitudOrigen', JSON.stringify(this.clienteLongitudInicial));

      const geocoder = new google.maps.Geocoder();
      const latlng:any = { lat: this.clienteLatitudInicial, lng: this.clienteLongitudInicial };

      geocoder.geocode({ location: latlng }, (results, status) => {
        if (results && status === "OK") {
          if (results[0]) {
            const nombreLugar = results[0].formatted_address;
            this.direccionActual.Direccion = nombreLugar;
            localStorage.setItem('nombreDireccionActual', nombreLugar);

            const CLT_ORIGEN = {
              "Latitud": this.clienteLatitudInicial,
              "Longitud": this.clienteLongitudInicial,
              "RefUsuarioId": this.datosGenerales.Id,
              "Tipo": "CLT_ORIGEN",
              "Contador": 0
            }

      
            const CLT_ORIGEN_MORE = {
              "Latitud": this.clienteLatitudInicial,
              "Longitud": this.clienteLongitudInicial,
              "RefUsuarioId": this.datosGenerales.Id,
              "Tipo": "CLT_ORIGEN",
              "Contador": 0,
              "nombreDireccionActual": nombreLugar,
            }

            localStorage.setItem('direccionActual', JSON.stringify(CLT_ORIGEN_MORE));
            localStorage.setItem('CLT_ORIGEN', JSON.stringify(CLT_ORIGEN));

            $('#loaderView').fadeOut();
            $('#loaderText').fadeOut();
            $('#direccionActual').fadeIn();
          }
        }
      })
    })

      console.log('El vehículo actual es ');
      console.dir(this.vehiculoActual)
      if (this.vehiculoActual) {
        $('#vehiculoActual').fadeIn();
      }
    }, 900);

    
    

    console.log('Aca estoy cargando el usuario ');
    console.log('El usuario en perfil ');
    console.dir(this.user);

    this.api.ObtenerCategorias(this.polizaPredeterminada.IdPlan).pipe(
      finalize(async () => {
        this.isLoading = false;
      })
    ).subscribe(
      async (res) => {
        console.log('Las categorias ');
        console.dir(res)
        this.categorias = res;
        this.categoriaPredeterminada = res[4];
        localStorage.setItem('lasCategorias', JSON.stringify(this.categorias));
        for (let index = 0; index < this.categorias.length; index++) {
          const element = this.categorias[index];
          if (indexCategoriasDireccion.includes(index)) {
            this.categoriasConDireccion.push(element.Id);
          }
        }

      }
    )

    
    this.api.ListadoPais().pipe(
      finalize(async () => {
        this.isLoading = false;
      })
    ).subscribe(
      async (res) => {
        /*
        console.log('Los países ');
        console.dir(res)
        this.paises = res;
        this.paisActual = res[0];
        localStorage.setItem('paisesHelp', JSON.stringify(this.paises));
        */
      }
    )
    
  }


  llamarCabina(){
    this.call.callNumber('22802886',true)
    .then(res => 
      console.log('')
      )
    .catch(err => 
      console.log('')
      );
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
      this.datosClienteApp = this.user.DatosClienteApp[0];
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
        this.correoActual = this.datosClienteApp.Correo;
      }
    }
    }, 2000);
  }


  ionViewDidEnter(){
   setTimeout(() => {
    const ionInput = document.querySelector('ion-input.custom-placeholder');
    const nativeInput = ionInput?.shadowRoot?.querySelector('input');
    
    if (nativeInput) {
      nativeInput.style.setProperty('--placeholder-font-size', '8px'); // opcional
      nativeInput.style.fontSize = '8px'; // afecta el input y placeholder
    }
    
    // Cambiar solo el placeholder (estilo directo):
    nativeInput?.style.setProperty('font-size', '8px');
   }, 2000);
  }
  ngOnInit() {
    
  }

  setTelefonoRFeportante(telefonoDelReportante:any){
    this.telefonoReportante = telefonoDelReportante;
  }

  updateDisplay(): void {
    this.conteoDeTiempo = 
      `${this.hours.toString().padStart(2, '0')}:${this.minutes.toString().padStart(2, '0')}:${this.seconds.toString().padStart(2, '0')}`;
    //console.log('Tiempo transcurrido : '+this.conteoDeTiempo);
  }

  setDriver(event:any){
    console.dir(event)
    this.clientIsDriver = event.detail.checked;
  }

  async openModalPaises(){
    this.isSelectCountry = true;

    console.dir(this.paises);
    console.log('openModalPaises');
    const modal = await this.myModal.create({
      component: ModalPaisesPage,
      componentProps: {paises: this.paises},
      breakpoints: [0, 0.3, 0.5, 0.8, 0.9, 1],
      initialBreakpoint: 1,
      cssClass: 'modal-paises'
    });
    
    setTimeout(() => {
      $('ion-modal').fadeIn('xslow');
      $('ion-modal').attr('style', '--height:100%; transition: height 0.25s ease-in;');
    }, 900);
    
    setTimeout(() => {}, 6000);

    modal.onDidDismiss().then(() => {
      console.log('Modal cerrado');
      let index:any = localStorage.getItem('paisIndex');
      let paisIndex = parseInt(index);
      this.paisActual = this.paises[paisIndex];
      this.indexSeleccionado = paisIndex;
      this.paisSeleccionado = this.paisActual.Pais;
      localStorage.setItem('paisActual', this.paisSeleccionado);
      localStorage.setItem('paisIndex', index);

      let idPais = this.paisActual.Id;

      this.api.ListadoDepartamentos(idPais).pipe(
        finalize(async () => {this.isLoading = false;})
      ).subscribe(async (res) => {})

      setTimeout(() => {
        let deptos:any = localStorage.getItem('departamentosHelpInit');
        let departamentosHelp = JSON.parse(deptos);
        console.log('departamentosHelp');
        console.dir(departamentosHelp.Departamentos);
        let departamentos = departamentosHelp.Departamentos;
        this.departamentos = departamentosHelp.Departamentos;
        this.departamentoActual = departamentos[this.indexSeleccionadoDep];
        //this.deptSeleccionado = this.departamentoActual.Departamento;
        //console.dir(departamentosHelp.Departamentos);
      }, 1200);

      setTimeout(() => {
        let idDept = this.departamentoActual.Id;

        this.api.ListadoCiudades(idDept).pipe(
          finalize(async () => {this.isLoading = false;})
        ).subscribe(async (res) => {})

        setTimeout(() => {
        }, 1800);
      }, 1500);
    });

    return await modal.present();
  }

  async openModalDepartamentos(){
    console.log('openModalDepartamentos');
    console.dir(this.departamentos);
    const modal = await this.myModal.create({
      component: ModalDepartamentosPage,
      componentProps: {departamentos: this.departamentos},
      breakpoints: [0, 0.3, 0.5, 0.8, 0.9, 1],
      initialBreakpoint: 1,
      cssClass: 'modal-departamentos'
    });
    
    setTimeout(() => {
      $('ion-modal').fadeIn('xslow');
      $('ion-modal').attr('style', '--height:100%; transition: height 0.25s ease-in;');
    }, 900);
    
    setTimeout(() => {}, 6000);

    modal.onDidDismiss().then(() => {
      this.isSelectedDept = true;
      console.log('Modal Departamentos cerrado');
      console.dir(this.departamentos);
      let index:any = localStorage.getItem('depIndex');
      let depIndex = parseInt(index);
      this.departamentoActual = this.departamentos[depIndex];
      this.deptSeleccionado = this.departamentoActual.Departamento;
      localStorage.setItem('departamentoActual', this.deptSeleccionado);
      localStorage.setItem('depIndex', index);

      let idDept = this.departamentoActual.Id;

      this.api.ListadoCiudades(idDept).pipe(
        finalize(async () => {this.isLoading = false;})
      ).subscribe(async (res) => {})

      setTimeout(() => {
        let ciudades:any = localStorage.getItem('ciudadesHelpInit');
        let ciudadesHelp:any = JSON.parse(ciudades);
        this.ciudades = ciudadesHelp.Ciudades;
        this.ciudadActual = this.ciudades[this.indexSeleccionadoCiudad].Ciudades;
          this.ciudadSeleccionada = this.ciudadActual.Ciudad1;
      }, 1200);
    });

    return await modal.present();
  }

  async openModalCiudades(){
    console.log('openModalCiudades');
    console.dir(this.ciudades);
    this.ciudadActual = this.ciudades[this.indexSeleccionadoCiudad];
    this.ciudadSeleccionada = this.ciudadActual.Ciudad1;

    const modal = await this.myModal.create({
      component: ModalCiudadesPage,
      componentProps: {ciudades: this.ciudades},
      breakpoints: [0, 0.3, 0.5, 0.8, 0.9, 1],
      initialBreakpoint: 1,
      cssClass: 'modal-ciudades'
    });
    
    setTimeout(() => {
      $('ion-modal').fadeIn('xslow');
      $('ion-modal').attr('style', '--height:100%; transition: height 0.25s ease-in;');
    }, 900);
    
    setTimeout(() => {}, 6000);

    modal.onDidDismiss().then(() => {
      this.isSelectedCiudad = true;
      console.log('Modal Ciudades cerrado');
      console.dir(this.ciudades);
      let index:any = localStorage.getItem('ciudadIndex');
      let ciudadIndex = parseInt(index);
      this.ciudadActual = this.ciudades[ciudadIndex];
      this.ciudadSeleccionada = this.ciudadActual.Ciudad1;

      localStorage.setItem('ciudadActual', this.ciudadSeleccionada);
      localStorage.setItem('ciudadIndex', index);

      let idCiudad = this.ciudadActual.Id;

      this.api.ListadoColonia(idCiudad).pipe(
        finalize(async () => {this.isLoading = false;})
      ).subscribe(async (res) => {})

      setTimeout(() => {
      }, 1200);
    });

    return await modal.present();
  }

  async openModalColonias(){
    let colonias:any = localStorage.getItem('coloniasHelpInit');
    let coloniasHelp:any = JSON.parse(colonias);
    this.colonias = coloniasHelp.Colonias;
    console.log('openModalColonias');
    console.dir(this.colonias);


    const modal = await this.myModal.create({
      component: ModalColoniasPage,
      componentProps: {colonias: this.colonias},
      breakpoints: [0, 0.3, 0.5, 0.8, 0.9, 1],
      initialBreakpoint: 1,
      cssClass: 'modal-colonias'
    });
    
    setTimeout(() => {
      $('ion-modal').fadeIn('xslow');
      $('ion-modal').attr('style', '--height:100%; transition: height 0.25s ease-in;');
    }, 900);
    
    setTimeout(() => {}, 6000);

    modal.onDidDismiss().then(() => {});

    return await modal.present();
    
    //this.coloniaActual = this.colonias[this.indexSeleccionadoColonia].Colonias;
    //this.coloniaSeleccionada = this.ciudadActual.Ciudad1;

  }

  setReporter(event:any){
    this.reporterIsDriver = event.detail.checked;
  }

  validateForm(){
    $('#loaderViewSubmit').fadeIn();
    let esNuevaDireccion = localStorage.getItem('esNuevaDireccion') == 'true';
    let laLatitudDestino:any; let laLongitudDestino:any; let latitudOrigenDestino:any; let longitudOrigenDestino:any;
    let direccionOrigen:any; let PolizaExterna:any;
    let direccionDestino:any;// localStorage.setItem('direccionDestino', nombreLugar);
    let esDestino = localStorage.getItem('esDestino') == 'true';
    
    /*
    localStorage.setItem('latitudOrigenDestino', this.nuevasCoordenadas.lat);
    localStorage.setItem('longitudOrigenDestino', this.nuevasCoordenadas.lng);
    localStorage.setItem('nombreDireccionActual
    */

    
    let latitudOrigen:any = localStorage.getItem('latitudOrigen');
    let longitudOrigen:any = localStorage.getItem('longitudOrigen');
    this.clienteLatitudInicial = parseFloat(latitudOrigen);
    this.clienteLongitudInicial = parseFloat(longitudOrigen);

    if (esNuevaDireccion == true) {
      direccionOrigen = localStorage.getItem('nombreDireccionActual');
    }else{
      direccionOrigen = this.direccionActual.Direccion;
    }

    if (esDestino == true) {
      latitudOrigenDestino = localStorage.getItem('latitudOrigenDestino');
      longitudOrigenDestino = localStorage.getItem('longitudOrigenDestino');
      direccionDestino = localStorage.getItem('direccionDestino');
    }else{
      latitudOrigenDestino = this.clienteLatitudInicial;
      longitudOrigenDestino = this.clienteLongitudInicial;
      direccionDestino = localStorage.getItem('nombreDireccionActual');
    }

    if (this.polizaPredeterminada.PolizaExterna == null || this.polizaPredeterminada.PolizaExterna == "") {
      PolizaExterna = "";
    }else{
      PolizaExterna = this.polizaPredeterminada.PolizaExternal;
    }



    setTimeout(() => {
      let esteMomento:any = new Date().toISOString().split('T')[0]; let fechaAccidente:any;
      let isNewDate = localStorage.getItem('isNewDate') == 'true';
      this.fechaInicio2 = new Date().toISOString();

      if (isNewDate == true) {
        this.fechaDeAccidente = this.fechaDeAccidenteEnvio;
      }else{}

      let driverName:any; let reporterName:any;
      if (this.clientIsDriver == true) {
        driverName = this.datosGenerales.Nombre;
      }else{
        // nombre desde input
        driverName = this.conductorNombre;
      }

      if (this.reporterIsDriver == true) {
        reporterName = this.datosGenerales.Nombre;
        this.telefonoReportante = this.datosClienteApp.Celular;
      }else{
        // nombre desde input
        reporterName = this.reportanteNombre;
      }

      let jsonSend:any= [];

      
      const jsonRequest = {
        "Poliza": this.polizaPredeterminada.Poliza,
        "Certificado": this.polizaPredeterminada.Certificado,
        "RefIdentificacionTipo": this.identidades.IdTipoIdentificacion,
        "Identificacion": this.identidades.NumeroIdentificacion,
        "TelefonoOrigen": this.telefonoReportante, // input
        "Cliente": this.datosGenerales.Nombre,
        "RefTipoServicioId": parseInt(this.servicioActual.Id),//this.categoriaPredeterminada.Id,
        "FechaInicio": this.fechaInicio,
        "RefAgenteId": 1,
        "RefClienteId": this.datosGenerales.Id,
        "RefCiudadId": this.ciudadActual.Id,//7, //this.direccionActual.IdDepartamento, // manejar excepción para obtener Id en caso de no venir del expediente
        "RefColoniaId": 0,
        "IdPoliza": this.polizaPredeterminada.Id,
        "Direccion": direccionOrigen,
        "Observaciones": this.observaciones, // input
        "LatitudCliente": this.clienteLatitudInicial,
        "LongitudCliente": this.clienteLongitudInicial,
        "TelefonoReportante": this.telefonoReportante, // input
        "PersonaReporta": reporterName, // input
        "IdConvenio": this.polizaPredeterminada.IdConvenio,
        "NombreConvenio": this.polizaPredeterminada.LbTipoContrato,
        "RefPaisId": this.paisActual.Id,//3, // input (tipo select)
        "DireccionDestino": direccionDestino,
        "NombreCorredor": "",
        "PolizaExterna": PolizaExterna,
        "NombreConductor": driverName,
        "Plan": this.polizaPredeterminada.LbPlan,
        "TelefonoAdicional": 0, 
        "NombreAdicional": "", 
        "RefPlanId": this.polizaPredeterminada.IdPlan,
        "Empresa": this.polizaPredeterminada.LbConvenio,
        "SubEmpresa": this.polizaPredeterminada.CodSubEmpresa,
        "TiempoRegistro": this.conteoDeTiempo,
        "FechaDeAccidente": this.fechaDeAccidente,
        "Taller": this.taller, // input
        "HoraDeAccidente": this.horaInicio,
        "RefDepartamentoId": this.departamentoActual.Id,//1, // Donde?
        "RefMunicipioId": 0, 
        "Deducible": 0,
        "Moneda": "Lempiras",
        "CorreoCliente": this.correoActual,
        "RefPaisIdDestino": 3, // input (tipo select)
        "RefCiudadIdDestino": 7, // Donde?
        "RefDepartamentoIdDestino": 1, // Donde?
        "RefMunicipioIdDestino": 0, 
        "RefColoniaIdDestino": 0,
        "LatitudDestino": latitudOrigenDestino,
        "LongitudDestino": longitudOrigenDestino,
        "FechaInicio2": this.fechaInicio2,
        "IdAutomovil": this.vehiculoActual.Id,
        "IdVivienda": this.direccionActual.Id,
        "IdPaciente": 0,
        "ControlSinestralidad": "",
        "LatitudRefKm": "",
        "LongitudRefKm": "",
        "UsuarioIdVerifico": 1,
        "ObservacionUsuarioVerifico": "",
        "FechaVerfico": new Date().toISOString().split('T')[0],
        "EstadoVerifco": 0,
        "TelefonoTitularPoliza": 0,
        "PlacaReportada": "",
        "CreaVehiculoSimilar": 0
      }

      const jsonEmergencia = {
        "Poliza": this.polizaPredeterminada.Poliza,//loCal storage seleccion // select || predet || ""
        "Certificado": this.polizaPredeterminada.Certificado,//local storage seleccion // select || predet || ""
        "RefIdentificacionTipo": this.identidades.IdTipoIdentificacion,//local storage seleccion // select || predet || ""
        "Identificacion": this.identidades.NumeroIdentificacion,//local storage
        "TelefonoOrigen": this.telefonoReportante,//local storage
        "Cliente": this.datosGenerales.Nombre,//local storage
        "RefTipoServicioId": parseInt(this.servicioActual.Id),//seleccion pantalla // select || predet || ""
        "FechaInicio": this.fechaInicio,// servidor time now
        "RefAgenteId": 1, // en duro
        "RefClienteId": this.datosGenerales.Id,// local stoge
        "RefCiudadId": 0,// en duro
        "RefColoniaId": 0,// en duro
        "IdPoliza": this.polizaPredeterminada.Id,// local storage seleccion
        "Direccion": direccionOrigen,
        "Observaciones": "",// en duro
        "LatitudCliente": this.clienteLatitudInicial,// gps now
        "LongitudCliente": this.clienteLongitudInicial,// gps now
        "TelefonoReportante": this.telefonoReportante,// local storage
        "PersonaReporta": reporterName,//local storage
        "IdConvenio": this.polizaPredeterminada.IdConvenio,// local storage seleccion
        "NombreConvenio": this.polizaPredeterminada.LbTipoContrato,// local storage seleccion
        "RefPaisId": 0,// en duro
        "DireccionDestino": "",// en duro
        "NombreCorredor": "",// en duro
        "PolizaExterna": PolizaExterna,// seleccion local storage si no en duro // select || predet || ""
        "NombreConductor": this.datosGenerales.Nombre, // local storage
        "Plan": this.polizaPredeterminada.LbPlan,// local storage seleccion // select || predet || ""
        "TelefonoAdicional": 0, // en duro
        "NombreAdicional": "", // en duro
        "RefPlanId": this.polizaPredeterminada.IdPlan, // local storage seleccion // select || predet || ""
        "Empresa": this.polizaPredeterminada.LbConvenio,// local storage seleccion // select || predet || ""
        "SubEmpresa": this.polizaPredeterminada.CodSubEmpresa,// local storage seleccion // select || predet || ""
        "TiempoRegistro": this.conteoDeTiempo, // time now
        "FechaDeAccidente": this.fechaDeAccidente,// time now
        "Taller": "",// en duro
        "HoraDeAccidente": this.horaInicio,// time now
        "RefDepartamentoId": 0,// en duro
        "RefMunicipioId": 0,// en duro
        "Deducible": 0,// en duro
        "Moneda": "Lempiras",// en duro
        "CorreoCliente": "",// en duro
        "RefPaisIdDestino": 0,// en duro
        "RefCiudadIdDestino": 0,// en duro
        "RefDepartamentoIdDestino": 0,// en duro
        "RefMunicipioIdDestino": 0,// en duro
        "RefColoniaIdDestino": 0,// en duro
        "LatitudDestino": "",// en duro
        "LongitudDestino": "",// en duro
        "FechaInicio2": new Date().toISOString().split('T'),// time now
        "IdAutomovil": 0,// en duro
        "IdVivienda": 0,// en duro
        "IdPaciente": 0,// en duro
        "ControlSinestralidad": "",// en duro
        "LatitudRefKm": "",// en duro
        "LongitudRefKm": "",// en duro
        "UsuarioIdVerifico": 1,// en duro
        "ObservacionUsuarioVerifico": "",// en duro
        "FechaVerfico": new Date().toISOString().split('T')[0],// time now
        "EstadoVerifco": 0,// en duro
        "TelefonoTitularPoliza": 0,// en duro
        "PlacaReportada": "",// en duro
        "CreaVehiculoSimilar": 0// en duro
    }
  

    if (this.esEmergencia == true) {
        jsonSend = jsonEmergencia;
    }else{
      jsonSend = jsonRequest;
    }

    setTimeout(() => {
      console.log('jsonSend');
      console.dir(jsonSend);

      /*
      setTimeout(() => {
        this.api.CrearExpediente(jsonSend).pipe(
          finalize(async () => {
            this.isLoading = false;
          })
        ).subscribe(
          async (res) => {
          }
        )
      }, 300);
      
      */
    });
      

      

     

      setTimeout(() => {
        let idAtencionN:any = localStorage.getItem('nAtencionId');
        console.log('respuesta creando expediente');
          console.log(idAtencionN);
          $('#loaderViewSubmit').fadeOut();
          localStorage.setItem('atencion-'+idAtencionN, 'Creada');
          //this.tostador.presentToastAlert('Solicitud '+idAtencionN+' creada con éxito.', 'top', 'primary', 9000, true);

          // enviar coordenadas de la atención
          

          let CLTORIGEN:any = localStorage.getItem('CLT_ORIGEN');
          let CLTDESTINO:any = localStorage.getItem('CLT_DESTINO');
          if (CLTORIGEN && CLTDESTINO) {
            let CLT_ORIGEN = JSON.parse(CLTORIGEN);
            let CLT_DESTINO = JSON.parse(CLTDESTINO);

            this.coordenadasArray.push(
              {
                Latitud: CLT_ORIGEN.Latitud,
                Longitud: CLT_ORIGEN.Longitud,
                RefAtencionId: idAtencionN,
                RefUsuarioId: 1,
                Tipo: 'CLT_ORIGEN',
                Contador: 0
              }
            );

            this.coordenadasArray.push(
              {
                Latitud: CLT_DESTINO.Latitud,
                Longitud: CLT_DESTINO.Longitud,
                RefAtencionId: idAtencionN,
                RefUsuarioId: 1,
                Tipo: 'CLT_DESTINO',
                Contador: 0
              }
            );

            setTimeout(() => {

              for (let index = 0; index < this.coordenadasArray.length; index++) {
                const element = this.coordenadasArray[index];
                const coordenadasJson = {
                  Latitud: element.Latitud,
                  Longitud: element.Longitud,
                  RefAtencionId: element.RefAtencionId,
                  RefUsuarioId: element.RefUsuarioId,
                  Tipo: element.Tipo,
                  Contador: element.Contador
                }

                
      
                this.api.InsertarCoordenadasAtencionCliente(coordenadasJson).pipe(
                  finalize(async () => {
                    this.isLoading = false;
                  })
                ).subscribe(
                  async (res) => {
                    console.log(res);
                  }
                )
              }
              
            }, 1000);

            let latlngOrigen:any; let latlngDestino:any;
            //alert(isNaN(CLT_ORIGEN.Latitud)+', '+CLT_ORIGEN.Latitud+', '+(CLT_ORIGEN.Latitud+1))
            latlngOrigen = { lat: CLT_ORIGEN.Latitud, lng: CLT_ORIGEN.Longitud };
            latlngDestino = { lat: CLT_DESTINO.Latitud, lng: CLT_DESTINO.Longitud };

            setTimeout(() => {
              console.log('coordenadasArray');
              console.dir(this.coordenadasArray)
            }, 300);
          }

          this.openModalResultado(idAtencionN);
      }, 900);
       /**/
    }, 600);

    setTimeout(() => {
      //$('#loaderViewSubmit').fadeOut();
    }, 3000);
    
  }
  
  async openModalResultado(res: any) {
    // idAtencion: res
    console.log('openModalResultado');
    const modal = await this.myModal.create({
      component: ModalResultadoPage,
      componentProps: {idAtencion: res},
      breakpoints: [0, 0.3, 0.5, 0.8, 0.9, 1],
      initialBreakpoint: 1,
      cssClass: 'modal-vehiculos'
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

  horizontalSlideChangeCall() {
    let siwperContenedor = document.getElementsByTagName('swiper-slide');
    let swiperCount = siwperContenedor.length;
    let swiperCountIndex:any;

    // *ngIf="reporterIsDriver == false || clientIsDriver == false"

    if (this.reporterIsDriver == false || this.clientIsDriver == false) {
      swiperCountIndex = swiperCount-1;
    }else{
      swiperCountIndex = swiperCount-2;
    }
    
    setTimeout(() => {
      const prevIndex = this.horizontalSwiperRef?.nativeElement.swiper.previousIndex;
      const newIndex = this.horizontalSwiperRef?.nativeElement.swiper.activeIndex;
      this.horizontalCurrentIndex = this.horizontalSwiperRef?.nativeElement.swiper.activeIndex;

      if (this.horizontalCurrentIndex == swiperCountIndex) {
        this.requestTexto = 'Solicitar';
        this.requestStatusColor = 'primary';
        this.paddingLeft = '36%';
        $('#requestText').attr('style', 'padding-left:36%;');

      }else{
        this.requestTexto = 'Desliza hacia los lados'
        this.requestStatusColor = '';
        this.paddingLeft = '20%';
        $('#requestText').attr('style', 'padding-left:20%');
      }
      this.horizontalDivs?.map((div: any) => {
        if (div.nativeElement.id == `horizontalVideo${prevIndex}`) {
          div?.nativeElement.pause();
        }
        if (div.nativeElement.id == `horizontalVideo${newIndex}`) {
          div?.nativeElement.play();
        }
      });
    }, 300);
    
  }

  slideChangeCall(){
    this.currentBannerIndex = this.swiperRef?.nativeElement.swiper.activeIndex;
  }

  goRequest(){
    
    if (this.servicioActual.Id == undefined || this.servicioActual.Id == null) {
      this.tostador.presentToastAlert('Debes seleccionar una categoría y tipo de servicio para poder avanzar', 'top', 'warning', 9000, true);
    }else{
      //alert(this.isSelectCountry+', '+this.isSelectedDept+', '+this.isSelectedCiudad)
      if (this.isSelectCountry == false || this.isSelectedDept == false || this.isSelectedCiudad == false) {
        this.tostador.presentToastAlert('Debes seleccionar país, departamento y ciudad.', 'top', 'warning', 9000, true);
      }else{
        localStorage.setItem('servicioActualId', this.servicioActual.Id);
        setTimeout(() => {
          localStorage.setItem('fromExpediente', 'false');
          localStorage.setItem('fromEmergencia', 'false');
          
          this.goTo('/home-map');  
        }, 300);
      }
    }
    
  }

  goTo(screen: any) {if (screen=='eventos') {} this.router.navigateByUrl(screen);}

  goBack() {
    this.router.navigateByUrl('/home', { replaceUrl: true });
  }

  solicitarServicio(){

  }

  openModalVehiculoAgregar(){

  }

  async openModalVehiculos(vehiculos:any){
    console.log('openModalVehiculos');
    const modal = await this.myModal.create({
      component: ModalVehiculosPage,
      componentProps: {vehiculos:vehiculos},
      breakpoints: [0, 0.3, 0.5, 0.8, 0.9, 1],
      initialBreakpoint: 1,
      cssClass: 'modal-vehiculos'
    });
    
    setTimeout(() => {
      $('ion-modal').fadeIn('xslow');
      $('ion-modal').attr('style', '--height:100%; transition: height 0.25s ease-in;');
    }, 900);
    
    setTimeout(() => {}, 6000);

    modal.onDidDismiss().then(() => {
      this.vehiculoActual = [];
      console.log('Modal cerrado');
      console.log('Mi modal envía : '+localStorage.getItem('vehiculoId'));
      let vehiculoIdString:any = localStorage.getItem('vehiculoId');
      let vehiculoId = parseInt(vehiculoIdString);
      // cambiar el vehiculoActual
      for (let index = 0; index < vehiculos.length; index++) {
        const element = vehiculos[index];
        if (element.Id == vehiculoId) {
          this.vehiculoActual = element;
        }
      }
    });

    return await modal.present();
  }

  async openModalFecha(fechaAccidente:any){
    console.log('openModalFecha');
    const modal = await this.myModal.create({
      component: ModalFechaPage,
      componentProps: {fecha:fechaAccidente},
      breakpoints: [0, 0.3, 0.5, 0.8, 0.9, 1],
      initialBreakpoint: 1,
      cssClass: 'modal-fecha'
    });

    setTimeout(() => {
      $('ion-modal').fadeIn('xslow');
      $('ion-modal').attr('style', '--height:100%; transition: height 0.25s ease-in;');
    }, 900);

    setTimeout(() => {}, 6000);

    modal.onDidDismiss().then(() => {
      console.log('Modal cerrado');
      let fechaAccidente:any = localStorage.getItem('selectedDate');
      this.fechaDeAccidente = localStorage.getItem('formattedDate');
      this.fechaLocal = localStorage.getItem('formattedDate');
      this.fechaDeAccidenteEnvio = new Date(fechaAccidente).toISOString().split('T')[0];
      this.fechaInicio = new Date(fechaAccidente).toISOString().split('T')[0];
      
      //console.log('Mi modal envía : '+localStorage.getItem('fechaAccidente'));
    })

    return await modal.present();

  }

  async openModalServicios(losServicios:any){
    console.log('openModalServicios');
    const modal = await this.myModal.create({
      component: ModalServiciosPage,
      componentProps: {servicios:losServicios},
      breakpoints: [0, 0.3, 0.5, 0.8, 0.9, 1],
      initialBreakpoint: 1,
      cssClass: 'modal-servicios'
    });
    
    setTimeout(() => {
      $('ion-modal').fadeIn('xslow');
      $('ion-modal').attr('style', '--height:100%; transition: height 0.25s ease-in;');
    }, 900);
    
    setTimeout(() => {}, 6000);

    modal.onDidDismiss().then(() => {
      console.log('Modal cerrado');
      console.log('Mi modal envía : '+localStorage.getItem('servicioId'));
      let servId:any = localStorage.getItem('servicioId');
      let servicioId = parseInt(servId);

      let laPoliza:any = localStorage.getItem('polizaActual');
      console.log('La poliza seleccionada ');
      console.dir(JSON.parse(laPoliza));
      //this.polizaPredeterminada = JSON.parse(laPoliza);
      
      for (let index = 0; index < this.servicios.length; index++) {
        const element = this.servicios[index];

        if (element.Id == servicioId) {
          this.servicioActual = element;
          localStorage.setItem('servicioId', servId);
          setTimeout(() => {
          }, 600);
        }
      }
    });

    return await modal.present();
  }

  async openModalCategorias(){
    this.servicios = []; this.servicioActual = [];
    console.log('openModalPolizas');
    const modal = await this.myModal.create({
      component: ModalCategoriasPage,
      componentProps: {origen:3},
      breakpoints: [0, 0.3, 0.5, 0.8, 0.9, 1],
      initialBreakpoint: 1,
      cssClass: 'modal-aceptar'
    });
    
    setTimeout(() => {
      $('ion-modal').fadeIn('xslow');
      $('ion-modal').attr('style', '--height:100%; transition: height 0.25s ease-in;');
    }, 900);
    
    setTimeout(() => {}, 6000);

    modal.onDidDismiss().then(() => {
      
      console.log('Modal cerrado');
      console.log('Mi modal envía : '+localStorage.getItem('currentCategoryIndex'));
      //alert('Mi modal envía : '+localStorage.getItem('currentCategoryId'));
      let indexCategoria:any = localStorage.getItem('currentCategoryIndex');
      let categoryIndex = parseInt(indexCategoria);
      this.categoriaPredeterminada = this.categorias[categoryIndex];
      localStorage.setItem('idCategoriaActual', this.categoriaPredeterminada.Id);
      let catId:any = localStorage.getItem('idCategoriaActual');
      let idCategoriaActual = parseInt(catId);

      const jsonDataCategoriaServicio = {
        "IdCategoria": idCategoriaActual,
        "IdPlan": this.polizaPredeterminada.IdPlan
      }

      console.log('Voy por los servicios');
      console.dir(jsonDataCategoriaServicio);

      this.api.ObtenerCategoriasPorServicios(jsonDataCategoriaServicio).pipe(
        finalize(async () => {
          this.isLoading = false;
        })
      ).subscribe(
        async (res) => {
          console.log('Los servicios ');
          this.servicios = res;
          this.servicioActual = this.servicios[0];
          console.dir(res)
        }
      )
    });

    return await modal.present();
  }

  handleScroll(ev: CustomEvent) {
    this.scrollValue = ev.detail.scrollTop;
  }

  async openModalPolizas(polizas:any, tipo:any) {
    this.servicios = []; this.servicioActual = [];
    console.log('openModalPolizas');
    const modal = await this.myModal.create({
      component: ModalPolizasPage,
      componentProps: {polizas:polizas, tipo:tipo},
      breakpoints: [0, 0.3, 0.5, 0.8, 0.9, 1],
      initialBreakpoint: 1,
      cssClass: 'modal-aceptar'
    });
    
    setTimeout(() => {
      $('ion-modal').fadeIn('xslow');
      $('ion-modal').attr('style', '--height:100%; transition: height 0.25s ease-in;');
    }, 900);
    
    setTimeout(() => {}, 6000);

    modal.onDidDismiss().then(() => {
      console.log('Modal cerrado');
      console.log('Mi modal envía : '+localStorage.getItem('polizaId'));
      let polizaId = localStorage.getItem('polizaId');
      
      for (let index = 0; index < polizas.length; index++) {
        const element = polizas[index];
        if (element.Id == polizaId) {
          this.polizaPredeterminada = element;
          localStorage.setItem('idPlanActual', this.polizaPredeterminada.IdPlan);
          setTimeout(() => {
            $('#loaderView').fadeOut();
            $('#loaderText').fadeOut();
            $('#loaderView').removeClass('loader');
          }, 600);
        }
      }
    });

    return await modal.present();

  }

  async openModalDirecciones() {
    console.log('openModalDirecciones');
    const modal = await this.myModal.create({
      component: ModalDireccionesPage,
      componentProps: {},
      breakpoints: [0, 0.3, 0.5, 0.8, 0.9, 1],
      initialBreakpoint: 1,
      cssClass: 'modal-aceptar'
    });
    
    setTimeout(() => {
      $('ion-modal').fadeIn('xslow');
      $('ion-modal').attr('style', '--height:100%; transition: height 0.25s ease-in;');
    }, 900);
    
    setTimeout(() => {}, 6000);

    modal.onDidDismiss().then(() => {
      console.log('Modal cerrado');
      console.log('Mi modal envía : '+localStorage.getItem('direccionId'));
      let idOrigenDireccion = localStorage.getItem('idOrigenDireccion');
      let idDireccion:any; let nombreDireccionActual:any; let fechaRegistro:any;
      

      if (idOrigenDireccion == '1') {
        idDireccion = localStorage.getItem('direccionId');  
        let direccionId = parseInt(idDireccion);
        for (let index = 0; index < this.direcciones.length; index++) {
          const element = this.direcciones[index];
          if (element.Id == direccionId) {
            this.direccionActual = element;
          }
        }
      }else{
        idDireccion = '00000';
        nombreDireccionActual = localStorage.getItem('nombreDireccionActual');
        let ahora = new Date().toLocaleString();
        console.log(ahora)

        const jsonDireccion = {
            "Id": parseInt(idDireccion),
            "IdPais": 3,
            "Pais": this.datosGenerales.Pais,
            "IdDepartamento": 1,
            "Departamento": "FRANCISCO MORAZAN", // corregir con arreglo traductor
            "IdCiudad": 7, // corregir con arreglo traductor
            "Ciudad": "TEGUCIGALPA", // corregir con arreglo // corregir con arreglo traductor traductor
            "IdColonia": 6, // corregir con arreglo traductor 
            "Colonia": "HATO DE ENMEDIO", // corregir con arreglo traductor
            "IdCategoria": 1, // corregir con arreglo traductor
            "Categoria": "Urbana", // corregir con arreglo traductor
            "Direccion": nombreDireccionActual,
            "FechaRegistro": "2022-09-22",
            "Latitud": null,
            "Longitud": null,
            "Selected": false
        }
      }
      
    });

    return await modal.present();

  }

  async cancelarSolicitud() {
    const alert = await this.alert.create({
      header: 'ASISTENCIAS HN',
      message: 'Cancelar la Solicitud?',
      buttons: [
      {
        text: 'Continuar',
        role: 'cancel'
      },
      {
        text: 'Sí, Cancelar',
        role: 'confirm',
        handler: () => { this.cancelar() }
      }
      ]
    });
    alert.present();
  }

  resetCache(){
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
   }

  cancelar() {
    //this.resetCache();
    this.goBack();
  }

}
