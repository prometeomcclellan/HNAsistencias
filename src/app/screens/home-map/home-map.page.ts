import { ModalGpsTactilPage } from './../../Modales/modal-gps-tactil/modal-gps-tactil.page';
import { ModalLugaresPage } from './../../Modales/modal-lugares/modal-lugares.page';
import { alert } from 'ionicons/icons';
import { ModalConfirmacionDestinoPage } from './../../Modales/modal-confirmacion-destino/modal-confirmacion-destino.page';
import { Location } from '@angular/common';
import { ModalConfirmacionPage } from './../../Modales/modal-confirmacion/modal-confirmacion.page';
import { ModalTransicionPage } from './../../Modales/modal-transicion/modal-transicion.page';
import { ModalGpsDestinoPage } from './../../Modales/modal-gps-destino/modal-gps-destino.page';
import { User } from './../../interfaces/user';
import { ModalPopoverPage } from './../../Modales/modal-popover/modal-popover.page';
import { ModalGpsPage } from './../../Modales/modal-gps/modal-gps.page';
import { ApiService } from 'src/app/services/api.service';
import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { categoriasServicioDestino } from 'src/app/interfaces/variables';
import { Router } from '@angular/router';
import { ImagenesPredeterminadas } from 'src/app/environments/imagenes-predeterminadas';
import { GoogleMap } from '@capacitor/google-maps';
import { AlertController, ModalController, PopoverController, NavController } from '@ionic/angular';
import { coordsTypes } from 'src/app/environments/geo';
import { finalize } from 'rxjs';
import * as $ from 'jquery';

import { NativeGeocoder, NativeGeocoderOptions, NativeGeocoderResult } from '@ionic-native/native-geocoder/ngx';
import { CoordsHandlerService } from 'src/app/services/coords-handler.service';

@Component({
  selector: 'app-home-map',
  templateUrl: './home-map.page.html',
  styleUrls: ['./home-map.page.scss'],
})
export class HomeMapPage implements OnInit {
  @ViewChild('mapElement', { static: true }) mapElementRef!: ElementRef;
  searchQuery: string = ''; searchResults: any = [];//google.maps.GeocoderResult[] = [];
  
  scrollValue = 0;  isFollow = false;  selectedTabIndex = 0;  showLogoutDialog=false;  idUsuario: any;
  placesService!: google.maps.places.PlacesService;
  directionsService!: google.maps.DirectionsService; directionsDisplay!: google.maps.DirectionsRenderer;
  bounds!: google.maps.LatLngBounds; direccionActual:any;
  isLoading:boolean=false;  newMaP: GoogleMap | undefined;
  mapa!: google.maps.Map; firstInterval!: any; trackInterval!: any;
  isTracking:boolean=false; isLoadingData:boolean=false;
  geoloc!: Geolocation;  clienteLatitudInicial: number | undefined;  clienteLongitudInicial: number  | undefined;
  clienteMarker!: google.maps.Marker;  clienteMarker2!: google.maps.Marker;


   clienteIconUrl = '../../assets/iconos/localizacion.svg';
  isLogout:boolean=false;  currentCliente: any = [];  Direcciones: any = [];
  logoUrl: string | undefined; 
  
  infoWindow:any; infoWindowRelocate:any; infoWindowBitacora: any;
  DatosClienteApp:any = [];
  clienteData: any = []; userId: any; latlngOrigen:any=[]; latlngDestino:any=[];
  contador: number = 0;  isSesion: any | undefined; isDestiny:boolean=false;
  isOrigin: boolean = false;  nuevaLatitud: any;  nuevaLongitud: any;
  canDismiss: boolean = false; fromExpediente:boolean=false; idAtencion:any;
  latNlng: string | undefined;  prvMarker: any;  marcadorPrv: any;
  laLocalidad: any = [];  miLocalidad: string | undefined;  autocomplete: any;  predictions: any = [];
  fromHome: boolean | undefined;  infoWindowNewAddress: any;  esBitacora: any | undefined;
  bitacoraLatitud: any | undefined;  bitacoraLongitud: any | undefined;  botacoraDireccion: any | undefined;
  tipoCoordenadas: number | undefined;  misCoordenadas: any;  latitudExpediente: any;  longitudExpediente: any;
  
  daDistance: any;  daTime: any; isTime:boolean=false; timer:any=360000; counter:number=0;
  daHoras!: any;  recalcLatitud!: number;  recalcLongitud!: number;  tiempoEstimado!: number;  daMinutes: any;  daSeconds: any;
  busquedaLatitud: any;  busquedaLongitud: any;  busquedaMarker: any;  trackCounter: number = 0;

  constructor(private router:Router, private alert:AlertController, private api:ApiService,
    public myModal:ModalController, private popoverCtrl:PopoverController,
    private navCtrl:NavController, private geo:NativeGeocoder, private coordsHandler:CoordsHandlerService) { 
      //this.cancelProcess();

      
      let clave:any; let evaluacion:any; let elTipo:any;
      for (var i = 0; i < localStorage.length; i++){
      clave = localStorage.key(i);
      if (localStorage.key(i)?.indexOf('coordsType-') == 0) {
        evaluacion = localStorage.getItem(clave);
        console.log('El tipo de coordenadas '+localStorage.key(i)+' son las marcadas? '+evaluacion);
        if (evaluacion == 'true') {
          elTipo = clave.split('-')[1];
          this.tipoCoordenadas = parseInt(elTipo);
        }
      }
    }

    setTimeout(() => {

      if (this.tipoCoordenadas && (this.tipoCoordenadas == 2)) {
        let idA:any = localStorage.getItem('idAtencion');
        this.idAtencion = parseInt(idA);
      }
      

      this.fromExpediente = localStorage.getItem('fromExpediente') == 'true';
      this.fromHome = localStorage.getItem('fromHome') == 'true';

      let servicioId:any = localStorage.getItem('servicioActualId');
      let servicioActualId = parseInt(servicioId);

      console.log('Id Servicio '+ servicioActualId);
      console.dir(categoriasServicioDestino);
      this.isDestiny = categoriasServicioDestino.includes(servicioActualId);
      console.log('Atención necesitará dirección destino? '+this.isDestiny);

      this.isLoading = true;
    let elCliente = localStorage.getItem('currentCliente');
    this.logoUrl = ImagenesPredeterminadas[0].logoFicohsaSeguros;

    if (elCliente) {
      this.clienteData = JSON.parse(elCliente);
      this.Direcciones = this.clienteData.Direcciones[0];
      this.DatosClienteApp = this.clienteData.DatosClienteApp[0];
    }else{
      let elUsuario:any = localStorage.getItem('currentUser');
      
      let usuarioActual = JSON.parse(elUsuario);
      
      let identidadUsuario = this.DatosClienteApp.Identificacion;
      this.api.Enrolamiento(identidadUsuario).pipe(
        finalize(async () => {
          this.isLoading = false;
        })
      ).subscribe(
        async (res) => {
          this.currentCliente = res[0];
        localStorage.setItem('currentCliente', JSON.stringify(this.currentCliente));
        }
      )
    }
    }, 300);
      
      
  }

  seleccionarOrigen(){

    this.infoWindow.close();
    const jsonPosition = {
      Latitud: this.clienteLatitudInicial,
      Longitud: this.clienteLongitudInicial,
      RefUsuarioId: this.clienteData.UserId,
      Tipo: 'CLT_ORIGEN',
      Contador: 0
    }

    this.latlngOrigen = { lat: this.clienteLatitudInicial, lng: this.clienteLongitudInicial };

    console.log('CLT_ORIGEN');
    console.dir(jsonPosition);

    localStorage.setItem('CLT_ORIGEN', JSON.stringify(jsonPosition));
    localStorage.setItem('latitudOrigen', JSON.stringify(this.clienteLatitudInicial));
    localStorage.setItem('longitudOrigen', JSON.stringify(this.clienteLongitudInicial));

    const geocoder = new google.maps.Geocoder();
        const latlng:any = { lat: this.clienteLatitudInicial, lng: this.clienteLongitudInicial };
    geocoder.geocode({ location: latlng }, (results, status) => {
      if (results && status === "OK") {
        if (results[0]) {
          const nombreLugar = results[0].formatted_address;
          console.log("Lugar:", nombreLugar);
          console.log('Las direcciones para el mapa son ');
          console.dir(this.Direcciones)
          let title = 'LUGAR DE LA SOLICITUD : ';
          let subtitle =   this.Direcciones.Ciudad+', '+nombreLugar;//.substring(9);//.split(',')[1];//this.expediente[0].Ciudad +', '+ this.expediente[0].Direccion;
          let contenido = 'Hola '+this.DatosClienteApp.Nombre.split(' ')[0]+'. Hemos detectado que su ubicación está en este punto. Desea solicitar un servicio en esta ubicación?';

          localStorage.setItem('idOrigenDireccion', '2');
          localStorage.setItem('nombreDireccionActual', nombreLugar);
          localStorage.setItem('esNuevaDireccion', 'true');
          
          //alert('Necesitará destino? '+this.isDestiny);
          //this.openModalTransicion(nombreLugar, latlng, 0);            
        } else {
          console.log("No se encontraron resultados");
        }
      } else {
        console.log("Geocoder falló por: " + status);
      }
    });
  }

  goBack() {
    clearInterval(this.trackInterval);3
    localStorage.setItem('homeOrigen', 'false');

    let isEmergency:any;
    setTimeout(() => {
      isEmergency = (localStorage.getItem('fromEmergencia') == 'true');  
    }, 300);
    
    setTimeout(() => {
      //self.alert(isEmergency)
    if (isEmergency == true) {
      this.router.navigateByUrl('/expediente-emergencia', { replaceUrl: true });
    }else{
      this.router.navigateByUrl('/home', { replaceUrl: true });
    }
    }, 600);
    
    
  }

  ngOnInit() {
    console.log('Aqui consigo la sesion')
      this.isSesion = localStorage.getItem('isSesion');
      
      console.log('Mi sesion es '+this.isSesion);

      
      
    let isRequest = localStorage.getItem('isRequest');
    let lati:any; let longi:any;  let coordenadas:any;
    
    setTimeout(() => {
      //self.alert(this.tipoCoordenadas+', '+this.idAtencion)
      if (this.tipoCoordenadas==2) {
        $('#search-input').fadeOut();
      this.coordsHandler.ubicarCliente(this.idAtencion);
      
      

      setTimeout(() => {
        lati = localStorage.getItem('latitudExpediente');
        longi = localStorage.getItem('longitudExpediente');

        this.latitudExpediente = parseFloat(lati);
        this.longitudExpediente = parseFloat(longi);

        coordenadas = {lat:this.latitudExpediente, lng:this.longitudExpediente}

        let mapOptions:any = {
        zoom:11,
        center: {
          lat: this.latitudExpediente,
          lng: this.longitudExpediente
        },
        mapTypeId: google.maps.MapTypeId.ROADMAP,
        mapTypeControl: false,
        streetViewControl: false,
        fullscreenControl: false
      }

      let mapContainer:any = document.getElementById("mapaInicial"); 
      this.mapa = new google.maps.Map(mapContainer, mapOptions);
        
        this.mapa.setZoom(16);

        const clienteIcon = {
          url: this.clienteIconUrl,
          color: 'orange',
          scaledSize: new google.maps.Size(45,45),
          //origin: new google.maps.Point(0, 0),
          anchor: new google.maps.Point(22.5, 40)
        }


        this.mapa.panTo( new google.maps.LatLng( this.latitudExpediente, this.longitudExpediente ) );
        this.clienteMarker = new google.maps.Marker({
          map: this.mapa,
          position: coordenadas,
          icon: clienteIcon
        });


        this.clienteMarker.setMap(this.mapa);
        this.mapa.setZoom(20);
        this.isLoading = false;

        setTimeout(() => {
          this.trackProvider();
        }, 1500);
      }, 900);
      

      //this.coordsHandler.ubicarProveedor(this.idAtencion)
    }else{
      this.initMap();
    }
    }, 600);
    
    
/*
    if (isRequest && this.contador == 0) {
        let CLTORIGEN:any = localStorage.getItem('CLT_ORIGEN');
        let CLTDESTINO:any = localStorage.getItem('CLT_DESTINO');
        if (CLTORIGEN && CLTDESTINO) {
          let CLT_ORIGEN = JSON.parse(CLTORIGEN);
        let CLT_DESTINO = JSON.parse(CLTDESTINO);

        let latlngOrigen:any; let latlngDestino:any;
        //alert(isNaN(CLT_ORIGEN.Latitud)+', '+CLT_ORIGEN.Latitud+', '+(CLT_ORIGEN.Latitud+1))
        latlngOrigen = { lat: CLT_ORIGEN.Latitud, lng: CLT_ORIGEN.Longitud };
        latlngDestino = { lat: CLT_DESTINO.Latitud, lng: CLT_DESTINO.Longitud };
        this.contador = 1;
      }
      return;
    }
    */
    
  }


  showTimeIndicator(){
    $('#timeIndicator').fadeIn();
    $('#indicators').fadeOut();
    $('#timeButton').fadeOut();
    
  }

  collapseTimeIndicator(){
    $('#timeIndicator').fadeOut();
    $('#indicators').fadeIn();
    $('#timeButton').fadeIn();
  }

  ionViewDidEnter(){
    //this.initMap();
  }

  selectPlace(place: google.maps.GeocoderResult) {
    const location = place.geometry.location;

    this.mapa.setCenter(location);
    this.mapa.setZoom(17);

    if (this.clienteMarker) this.clienteMarker.setMap(null);

    this.clienteMarker = new google.maps.Marker({
      position: location,
      map: this.mapa,
      title: place.formatted_address,
    });

    this.searchQuery = place.formatted_address;
    this.searchResults = [];
  }


  onSearchInput() {
    const geocoder = new google.maps.Geocoder();
   // if (this.searchQuery.length < 3 || geocoder) return;
    
    const latlng:any = { lat: this.clienteLatitudInicial, lng: this.clienteLongitudInicial };

    const request: google.maps.places.TextSearchRequest = {
      query: this.searchQuery,
      location: this.mapa.getCenter()!,
      radius: 50000, // 50 km
    };

    this.placesService.textSearch(request, (results, status) => {
      if (status === google.maps.places.PlacesServiceStatus.OK && results) {
        this.searchResults = results;
      } else {
        this.searchResults = [];
        console.warn('Places search failed:', status);
      }
    });
    
    /*
    geocoder.geocode({ location: latlng }, (results, status) => {
      if (results && status == 'OK') {
        const location = results[0].geometry.location;  
        this.searchResults = results;
        this.mapa.setCenter(location);
        this.mapa.setZoom(17);
        
        if (this.clienteMarker) this.clienteMarker.setMap(null);

            this.clienteMarker = new google.maps.Marker({
              position: location,
              map: this.mapa,
              title: this.searchQuery,
            });
            
      } else {
        this.searchResults = [];
        console.warn('Geocoding failed:', status);
      }
        
    })
    */
  }

  cancelProcess(){
    localStorage.removeItem('isSesion');
    this.router.navigateByUrl('login');
  }

  async Torval(){
    if (this.newMaP) {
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
        google.maps.event.clearInstanceListeners(this.mapa);
      }
    }
    
    this.clearIntervals();
  }

  goTo(screen: any) {
    this.router.navigateByUrl(screen);
  }

  goSolicitud(){
    this.router.navigateByUrl('expediente-solicitud');
  }

  clearIntervals(){
    if (this.firstInterval) {
      clearInterval(this.firstInterval);
    }

    if (this.trackInterval) {
      clearInterval(this.trackInterval);
    }
    
  }

  async cerrarSesion() {
    localStorage.removeItem('isSesion');
    const alert = await this.alert.create({
      header: 'ASISTENCIAS HN',
      message: 'Asistencia de Seguros',
      buttons: [{
        text: 'Cerrar sesión?',
        handler: () => {
          this.isLogout = true;
          localStorage.setItem('isLogout', this.isLogout.toString());
          localStorage.setItem('previous', this.router.url);
          this.api.logout();
        }
      },
      {
        text: 'Continuar',
        role: 'cancel'
      }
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

  moveMarker(location: google.maps.LatLng, mLat: number | google.maps.LatLng | google.maps.LatLngLiteral, mLng: number | boolean | null | undefined) {
    let lastOrigin = null;    let lastDestination = null; let storageLat:any; let storageLon:any;

    
    const pointA = new google.maps.LatLng(this.latitudExpediente, this.longitudExpediente); // Ejemplo: CDMX
    const pointB = new google.maps.LatLng(mLat, mLng); // Ejemplo: Guadalajara

    
    
    const originChanged = !lastOrigin || !pointA.equals(lastOrigin);
    const destinationChanged = !lastDestination || !pointB.equals(lastDestination);

     if (originChanged || destinationChanged) {
     

     if (this.prvMarker) {
      this.prvMarker.setMap(null);
    }

    if (this.marcadorPrv) {
        this.marcadorPrv.setPosition( new google.maps.LatLng(  mLat,  mLng ) );
        storageLat = localStorage.getItem('latitudProveedorMovimiento');
        //alert(this.tipo)
        //console.log(this.daDistance+', '+this.daTime+', '+this.daHoras)
        
        //this.bounds.extend(this.marcadorPrv.getPosition());

        const evalCoords = (storageLat.toString()==mLat.toString());
        console.log('evalCoords', evalCoords);

        if (evalCoords==true) {
          
        }else{
          this.bounds = new google.maps.LatLngBounds();
          this.bounds.extend(pointA);
          this.bounds.extend(pointB);

          this.mapa.fitBounds(this.bounds); 


          lastOrigin = pointA;
          lastDestination = pointB;
        }
        


        const directionsService = new google.maps.DirectionsService();
        const directionsRenderer = new google.maps.DirectionsRenderer();
        directionsRenderer.setMap(this.mapa);

        directionsRenderer.setOptions({
          polylineOptions: {
            strokeColor: '#1e90ff',
            strokeWeight: 5,
          },
          suppressMarkers: true, // true si querés ocultar los pines automáticos
        });

        directionsService.route(
          {
            origin: pointA,
            destination: pointB,
            travelMode: google.maps.TravelMode.DRIVING, // o WALKING, BICYCLING, TRANSIT
          },
          (result, status) => {
            if (status === google.maps.DirectionsStatus.OK) {
              directionsRenderer.setDirections(result);
              this.isLoading = false;
              this.showTimeIndicator();
              const route = result?.routes[0].legs[0];
              if (route && route.distance && route.duration) {
                console.log('Distancia:', route.distance.text);
                console.log('Duración:', route.duration.text);
                this.daDistance = route.distance.text;
                this.daTime = route.duration.text;
              }else{
                console.log('No tengo distancia o duracion disponibles')
              }
              
            } else {
              console.error('Error en la ruta:', status);
            }
          }
        );

        //this.trazaRuta(this.directionsService, this.directionsDisplay, pointA, pointB);
          //this.mapa.fitBounds(this.bounds);
          //this.mapa.setZoom(18);

          //this.mapa.panTo( new google.maps.LatLng( mLat, mLng ) );
        
    }else{
      const ajuIconUrl = '../../assets/iconos/help_grua.svg';
      const ajuIcon = {
        url: ajuIconUrl,
        color: 'orange',
        scaledSize: new google.maps.Size(45,45),
        origin: new google.maps.Point(0, 0),
        anchor: new google.maps.Point(0, 0)
      }

      this.marcadorPrv = new google.maps.Marker({
          position: location,
          map: this.mapa,
          icon: ajuIcon,
      });
      this.marcadorPrv.setPosition(location);
    }

    }


    
    
  }

  trackProvider(){
    this.isLoading = true;
    this.trackInterval = setInterval(()=>{
      const coordenadasJson = {
        IdAtencion: this.idAtencion,
        Tipo: 'PRO_MOV'
      }
  
      this.api.VectorGpsAtencion(coordenadasJson).pipe(
        finalize(async () => {
        })
      ).subscribe(
        (res) => {
          
          console.log('Las coordenadas');
          console.dir(res)
          let coordsLength = (res.length-1);

          if (res.length == 0) {
            this.trackCounter += 1;
          }else{
            this.trackCounter == 0;
          }

          if (this.trackCounter > 2) {
            this.isLoading = false;
          }
          console.log('cantida de coordenadas : '+coordsLength)

          this.latNlng = 'Latitud : '+res[coordsLength].Latitud+', Longitud : '+res[coordsLength].Longitud;
          const latlng:any = { lat: res[coordsLength].Latitud, lng: res[coordsLength].Longitud };
          this.moveMarker(latlng, res[coordsLength].Latitud, res[coordsLength].Longitud);
          localStorage.setItem('latitudProveedorMovimiento', res[coordsLength].Latitud.toString());
        }
      )
    }, 3000)
  }

  initMap(){
    let isEmergency:any;
    this.isTracking = true;
    this.isLoadingData = true;
    this.geoloc = navigator.geolocation;

    setTimeout(() => {
      isEmergency = (localStorage.getItem('fromEmergencia') == 'true');  
      this.esBitacora = localStorage.getItem('esBitacora') == 'true';
      if (this.esBitacora == true) {
        this.bitacoraLatitud = localStorage.getItem('bitacoraLatitud');
        this.bitacoraLongitud = localStorage.getItem('bitacoraLongitud');
        this.botacoraDireccion = localStorage.getItem('botacoraDireccion');
      }
    }, 300);
    
    setTimeout(() => {
      clearInterval(this.trackInterval);
      if (isEmergency == true) {
        $('#timeButton').fadeOut();
        
        $('#timeIndicator').fadeOut();
      }else{
        $('#search-input').fadeOut();
      }
    }, 3000);

    this.geoloc.getCurrentPosition(pos=>{
      this.clienteLatitudInicial = pos.coords.latitude;
      this.clienteLongitudInicial = pos.coords.longitude;

      let coordenadas:any;
      coordenadas = {lat: this.clienteLatitudInicial, lng: this.clienteLongitudInicial}

      let mapOptions = {
        zoom:11,
        center: {
          lat: this.clienteLatitudInicial,
          lng: this.clienteLongitudInicial
        },
        mapTypeId: google.maps.MapTypeId.ROADMAP,
        mapTypeControl: false,
        streetViewControl: false,
        fullscreenControl: false
      }

      let mapContainer:any = document.getElementById("mapaInicial"); 
      this.mapa = new google.maps.Map(mapContainer, mapOptions);

      setTimeout(() => {
        this.mapa.setZoom(16);
        let mLat: any;
        let mLng: any;

        const clienteIcon = {
          url: this.clienteIconUrl,
          color: 'orange',
          scaledSize: new google.maps.Size(45,45),
          anchor: new google.maps.Point(22.5, 40)
        }

        mLat = this.clienteLatitudInicial;
        mLng = this.clienteLongitudInicial;
        this.mapa.panTo( new google.maps.LatLng( mLat, mLng ) );
        this.clienteMarker = new google.maps.Marker({
          map: this.mapa,
          position: coordenadas,
          icon: clienteIcon
        });

        this.clienteMarker.setMap(this.mapa);

        const geocoder = new google.maps.Geocoder();
        const latlng:any = { lat: this.clienteLatitudInicial, lng: this.clienteLongitudInicial };

        geocoder.geocode({ location: latlng }, (results, status) => {
          if (results && status === "OK") {
            if (results[0]) {
              const nombreLugar = results[0].formatted_address;
              console.log("Lugar:", nombreLugar);
              console.log('Las direcciones para el mapa son ');
              console.dir(this.Direcciones);
              
              this.direccionActual = nombreLugar;
              console.log('Esta es la nueva dirección iniciando el mapa : '+this.direccionActual);
              localStorage.setItem('direccionActual', this.direccionActual);
              localStorage.setItem('direccionActualInit', this.direccionActual);

              let subtitle:any;
              if (this.Direcciones) {
                subtitle =   this.Direcciones.Ciudad+', '+nombreLugar;
              }else{
                subtitle =  nombreLugar;
              }

              setTimeout(() => {
                let title = 'LUGAR DE ASISTENCIA : ';
                  subtitle =   nombreLugar;//.substring(9);//.split(',')[1];//this.expediente[0].Ciudad +', '+ this.expediente[0].Direccion;
              let contenido = 'Hola '+this.DatosClienteApp.Nombre.split(' ')[0]+'. Hemos detectado que su ubicación está en este punto. Desea solicitar un servicio en esta ubicación?';

              const contentString =
                '<div id="dInfoWindow" style="width: 98%">' +
                '<img src="' + this.logoUrl + '" alt="Logo" style="width: 180px; height: auto; margin-bottom: 8px;" />' +
                '<h5 id="firstHeading" class="firstHeading">'+title+'</h5>' +
                '<div id="bodyContent">' +
                "<p><b>"+subtitle+"</b>.</p><br>" +
                "<p><b>"+contenido+"</b>.</p>" +
                "</div>" +
                '<button id="btnNewLocation" style="padding: 6px 12px; border-radius: 30px; fill: transparent; background: white; color: #10069f; border: 1px solid #10069f; float: left; width: 49%; height:40px"><small>Nueva Ubicación</small></button>'+
                '<button id="btnNuevoServicio" style="padding: 6px 12px; border-radius: 30px; fill: transparent; background: white; color: #10069f; border: 1px solid #10069f; float: right; width: 49%; height:40px"><small>Esta Ubicación</small></button>'+
                "</div>";

                this.infoWindow = new google.maps.InfoWindow({
                    pixelOffset: new google.maps.Size(0, -40)
                });

                this.infoWindow?.setContent(contentString);
                this.infoWindow?.setPosition(coordenadas);


                //self.alert(this.fromExpediente)
                if (this.fromExpediente == false) {
                  this.infoWindow?.open(this.mapa);
                }else{
                  this.infoWindow?.close();
                }

                setTimeout(() => {
                  isEmergency = (localStorage.getItem('fromEmergencia') == 'true');  
                  //self.alert('isEmergency '+isEmergency);
                }, 300);
                
                setTimeout(() => {
                  if (isEmergency == true) {
                    clearInterval(this.trackInterval);
                  }else{
                    this.isLoading = true;
                    this.esBitacora = localStorage.getItem('esBitacora') == 'true';
                    //self.alert('esBitacora '+this.esBitacora);
                    if (this.esBitacora == true) {
                      this.bitacoraLatitud = localStorage.getItem('bitacoraLatitud');
                      this.bitacoraLongitud = localStorage.getItem('bitacoraLongitud');
                      this.botacoraDireccion = localStorage.getItem('botacoraDireccion');

                      let bLat = parseFloat(this.bitacoraLatitud); let bLng = parseFloat(this.bitacoraLongitud);
                      const latlngBitacora:any = { lat: bLat, lng: bLng };

                      //self.alert('Voy')
                      console.log('Ahora nos vamos a mover a '+this.bitacoraLatitud+', '+this.bitacoraLongitud);

                      let title = 'LUGAR DE ASISTENCIA : ';
                      subtitle =   this.botacoraDireccion;//.substring(9);//.split(',')[1];//this.expediente[0].Ciudad +', '+ this.expediente[0].Direccion;
                      let contenido = 'Hola '+this.DatosClienteApp.Nombre.split(' ')[0]+'. Esta es la ubicación de la solicitud de servicio';


                      const contentStringBitacora =
                      '<div id="dInfoWindow">' +
                      '<img src="' + this.logoUrl + '" alt="Logo" style="width: 180px; height: auto; margin-bottom: 8px;" />' +
                      '<h5 id="firstHeading" class="firstHeading">'+title+'</h5>' +
                      '<div id="bodyContent">' +
                      "<p><b>"+subtitle+"</b>.</p><br>" +
                      "<p><b>"+contenido+"</b>.</p>" +
                      "</div>" +
                      //'<button id="btnNewLocation" style="padding: 6px 12px; border-radius: 30px; fill: transparent; background: white; color: #10069f; border: 1px solid #10069f; float: left; width: 100%;"><small>Nueva Ubicación</small></button>'+
                      //'<button id="btnNuevoServicio" style="padding: 6px 12px; border-radius: 30px; fill: transparent; background: white; color: #10069f; border: 1px solid #10069f; float: right; width: 49%;"><small>Esta Ubicación</small></button>'+
                      "</div>";

                      this.infoWindowBitacora = new google.maps.InfoWindow({
                          pixelOffset: new google.maps.Size(0, -40)
                      });

                      this.mapa.setCenter(latlngBitacora);
                      this.mapa.panTo(latlngBitacora);
                      this.clienteMarker.setPosition(latlngBitacora);
                      this.infoWindowBitacora.setContent(contentStringBitacora);
                      this.infoWindowBitacora.setPosition(latlngBitacora);
                      this.infoWindowBitacora.open(this.mapa);
                      this.mapa.setZoom(17);
                      this.isLoading = false;
                    }else{
                      this.trackProvider();
                      this.isLoading = false;
                    }
                    
                  }
                }, 1000);


                this.mapa.addListener("click", (event:any) => {
                  //self.alert('Soy el mapa')

                  let nuevaLatitud = event.latLng.lat();
                  let nuevaLongitud = event.latLng.lng();
                  localStorage.setItem('coords-latitud', nuevaLatitud);
                  localStorage.setItem('coords-longitud', nuevaLongitud);

                  //self.alert(nuevaLatitud)

                  const geocoder = new google.maps.Geocoder();
                  const latlng:any = { lat: nuevaLatitud, lng: nuevaLongitud };

                  geocoder.geocode({ location: latlng }, async (results, status) => {
          
                    if (results && status === "OK") {
                      if (results[0]) {
                        const nombreLugar = results[0].formatted_address;
                        console.log("Lugar:", nombreLugar);
                        console.log('Las direcciones para el mapa son ');              
                        console.log('openModalGPS');
                        localStorage.setItem('newAddress', nombreLugar);
                        localStorage.setItem('isNewAddress', 'true');
                        // goBack?
                        this.openModalGPSTactil(nombreLugar, latlng, 1);
                        
                      }
                    }
                  })



                })
                

                
                google.maps.event.addListenerOnce(this.infoWindow, 'domready', () => {
                  const iwOuter = document.querySelector('.gm-style-iw') as HTMLElement;
                  if (iwOuter) {
                    iwOuter.style.borderRadius = '30px';
                    iwOuter.style.backgroundColor = '#fff';
                    iwOuter.style.boxShadow = '0 4px 10px rgba(0,0,0,0.2)';
                  }

                  const btn = document.getElementById('btnNewLocation');
                  const btnAdd = document.getElementById('btnNuevoServicio');
                  if (btn) {
                    btn.addEventListener('click', () => {
                      // Esta función sí se llama correctamente
                      //this.relocate(this.clienteLatitudInicial, this.clienteLongitudInicial);
                      this.focusSearch();
                    });
                  }

                  if (btnAdd) {
                    btnAdd.addEventListener('click', () => {
                      // Esta función sí se llama correctamente
                      localStorage.setItem('isNewAddress', 'false');
                      localStorage.setItem('nombreDireccionActual', nombreLugar);
                      localStorage.setItem('direccionOrigen', nombreLugar);
                      this.marcarAqui();
                    });
                  }

                });
              }, 300);
              
              
            } else {
              console.log("No se encontraron resultados");
            }
          } else {
            console.log("Geocoder falló por: " + status);
          }
        });

        

        

        

        this.mapa.setZoom(20);
        this.isLoading = false;

        setTimeout(() => {
          
        }, 10000);

        this.fromExpediente = localStorage.getItem('fromExpediente') == 'true';



        //this.initAutocomplete();
        ///this.placesService = new google.maps.places.PlacesService(this.mapa);
        
      }, 900);

      setTimeout(() => {
        
        
      }, 3000);

      localStorage.setItem('latitudCheck', this.clienteLatitudInicial.toString());

    })
    //}, 1000);

  } // trackONInit
  focusSearch() {
    $('#search-input').click();
    $('#search-input').focus();
  }

  selectPrediction(prediction: any) {
    this.predictions = []; // Cierra la lista

    this.placesService.getDetails(
      { placeId: prediction.place_id },
      (place: any, status: any) => {
        if (status === google.maps.places.PlacesServiceStatus.OK) {
          const location = place.geometry.location;

          this.mapa.setCenter(location);
          this.mapa.setZoom(17);

          new google.maps.Marker({
            position: location,
            map: this.mapa,
          });

          console.log('Lugar:', place.name);
          console.log('Dirección:', place.formatted_address);
        }
      }
    );
  }

  clearInput(inputId:any){
    $('#'+inputId).val('');
  }


  initAutocomplete() {
    let evaluacion:any | undefined;
    let clave:any; let elTipo:any;
    for (var i = 0; i < localStorage.length; i++){
      clave = localStorage.key(i);
      if (localStorage.key(i)?.indexOf('coordsType-') == 0) {
        evaluacion = localStorage.getItem(clave);
        console.log('El tipo de coordenadas '+localStorage.key(i)+' son las marcadas? '+evaluacion);
        if (evaluacion == 'true') {
          elTipo = clave.split('-')[1];
          this.tipoCoordenadas = parseInt(elTipo);
        }
      }
    }
    
    setTimeout(() => {
      const input = document.getElementById('search-input') as HTMLInputElement;
      this.autocomplete = new google.maps.places.Autocomplete(input, {
        types: ['geocode'], // puedes cambiarlo a ['establishment'] para negocios
      });

      if (this.autocomplete) {

      const service = new google.maps.places.AutocompleteService();
      service.getPlacePredictions({ input: input.value }, (predictions, status) => {
        if (status === google.maps.places.PlacesServiceStatus.OK && predictions) {
          console.log('Las predicciones'); // Aquí sí tienes un arreglo de sugerencias
          console.dir(predictions); // Aquí sí tienes un arreglo de sugerencias
          this.openModalLugares(predictions);
        }
      });
      this.autocomplete.bindTo('bounds', this.mapa);

    }

    }, 300);
    

    
    /**/
  }

  initgPlaceService(){
    this.placesService = new google.maps.places.PlacesService(this.mapa);
  }

  alertMe(){
    setTimeout(() => {
      console.log('Me')  
      $('#menuPop').click();
    }, 300);
  }
  
  goProfile() {
    this.router.navigate(['/profile']);
    //this.router.navigateByUrl('profile');
  }

tuFuncion(){
  //alert('Mi función!');
}

async abrirPopover(ev: any) {
  const popover = await this.popoverCtrl.create({
    component: ModalPopoverPage,
    event: ev,
    translucent: true,
  });

  await popover.present();
}

relocate(lat:any, lng:any){
  const self = this;
  this.busquedaMarker.setMap(null);
  this.infoWindow.close();
  this.clienteMarker.setMap(null);
  this.clienteIconUrl = '../../assets/iconos/help_Arrastre_direccional.svg';
  let coordenadas:any;
      coordenadas = {lat: lat, lng: lng}


  let title = 'NUEVO LUGAR DE LA SOLICITUD';
  let subtitle =   'Arrastre el marcador para seleccionar una nueva ubicación.'
    //let contenido = 'Hola '+this.DatosClienteApp.Nombre.split(' ')[0]+'. Hemos detectado que su ubicación está en este punto. Desea solicitar un servicio en esta ubicación?';

    const contentString =
      '<div id="dInfoWindow">' +
      '<img src="' + this.logoUrl + '" alt="Logo" style="width: 180px; height: auto; margin-bottom: 8px;" />' +
      '<h5 id="firstHeading" class="firstHeading">'+title+'</h5>' +
      '<div id="bodyContent">' +
      "<p><b>"+subtitle+"</b>.</p><br>" +
      //"<p><b>"+contenido+"</b>.</p>" +
      "</div>" +
      //'<button id="btnNewLocation" style="padding: 6px 12px; border-radius: 30px; fill: transparent; background: white; color: #10069f; border: 1px solid #10069f; float: left; width: 49%;"><small>Nueva Ubicación</small></button>'+
      //'<button id="btnNuevoServicio" style="padding: 6px 12px; border-radius: 30px; fill: transparent; background: white; color: #10069f; border: 1px solid #10069f; float: right; width: 49%;"><small>Esta Ubicación</small></button>'+
      "</div>";

  this.infoWindowRelocate = new google.maps.InfoWindow({
    pixelOffset: new google.maps.Size(0, -40)
  });

  this.infoWindowRelocate?.setContent(contentString);
  this.infoWindowRelocate?.setPosition(coordenadas);
  this.infoWindowRelocate?.open(this.mapa);
  this.isLoading = false;


  
  const clienteIcon = {
    url: this.clienteIconUrl,
    color: 'orange',
    scaledSize: new google.maps.Size(45,45),
    //origin: new google.maps.Point(0, 0),
    anchor: new google.maps.Point(0, 0)
  }


  this.mapa.panTo( new google.maps.LatLng( lat, lng ) );
  this.clienteMarker = new google.maps.Marker({
    map: this.mapa,
    draggable: true,
    position: coordenadas,
    icon: clienteIcon
  });

  this.clienteMarker.setMap(this.mapa);

  google.maps.event.addListener(this.clienteMarker, 'dragstart', function(event: any) {
    console.log('Me estoy arrastrando ... ');
    self.infoWindowRelocate.close();
  });

  
  google.maps.event.addListener(this.clienteMarker, 'dragend', function(event: any) {
    const nuevaLat = event.latLng.lat();
    const nuevaLng = event.latLng.lng();
    console.log(`Dejé de arrastrarme en  : ${nuevaLat}, ${nuevaLng}`);
    //alert(`Marcador soltado en: ${nuevaLat}, ${nuevaLng}`);

    let nuevasCoordenadas:any;
    nuevasCoordenadas = {lat: nuevaLat, lng: nuevaLng}

    const geocoder = new google.maps.Geocoder();
        const latlng:any = { lat: nuevaLat, lng: nuevaLng };
        
        

        geocoder.geocode({ location: latlng }, async (results, status) => {
          
          if (results && status === "OK") {
            if (results[0]) {
              const nombreLugar = results[0].formatted_address;
              console.log("Lugar:", nombreLugar);
              console.log('Las direcciones para el mapa son ');              
              console.log('openModalGPS');
              localStorage.setItem('newAddress', nombreLugar);
              localStorage.setItem('isNewAddress', 'true');
              // goBack?
              self.openModalGPS(nombreLugar, latlng, 1);
              
            }
          }
        })
  });

  // aqui
}

relocateNoDrag(lat:any, lng:any, descripcion:any){
  const self = this;
  this.infoWindow.close();
  this.clienteMarker.setMap(null);
  this.clienteIconUrl = '../../assets/img/help_Arrastre_direccional.svg';
  let coordenadas:any;
      coordenadas = {lat: lat, lng: lng}


  let title = 'NUEVO LUGAR DE LA SOLICITUD';
  let subtitle =   'Confirme su ubicación o seleccione una nueva en la búsqueda.'
    //let contenido = 'Hola '+this.DatosClienteApp.Nombre.split(' ')[0]+'. Hemos detectado que su ubicación está en este punto. Desea solicitar un servicio en esta ubicación?';

    const contentString =
      '<div id="dInfoWindow">' +
      '<img src="' + this.logoUrl + '" alt="Logo" style="width: 180px; height: auto; margin-bottom: 8px;" />' +
      '<h5 id="firstHeading" class="firstHeading">'+title+'</h5>' +
      '<div id="bodyContent">' +
      "<p><b>"+subtitle+"</b>.</p><br>" +
      //"<p><b>"+contenido+"</b>.</p>" +
      "</div>" +
      //'<button id="btnNewLocation" style="padding: 6px 12px; border-radius: 30px; fill: transparent; background: white; color: #10069f; border: 1px solid #10069f; float: left; width: 49%;"><small>Nueva Ubicación</small></button>'+
      '<button id="btnDisLocation" style="padding: 6px 12px; border-radius: 30px; fill: transparent; background: white; color: #10069f; border: 1px solid #10069f; float: right; width: 98%;"><small>Esta Ubicación</small></button>'+
      "</div>";

      //const btn = document.getElementById('btnNewLocation');
      const btnDisLocation = document.getElementById('btnDisLocation');
     /* if (btn) {
        btn.addEventListener('click', () => {
          $('#search-input').focus();
          $('#search-input').click();
          // Esta función sí se llama correctamente
          //this.relocate(this.clienteLatitudInicial, this.clienteLongitudInicial);
        });
      }
      */

      if (btnDisLocation) {
        btnDisLocation.addEventListener('click', () => {
          // Esta función sí se llama correctamente
          console.log('btnDisLocation')
          //this.addDisLocation(coordenadas, descripcion);
        });
      }

  this.infoWindowNewAddress = new google.maps.InfoWindow({
    pixelOffset: new google.maps.Size(0, -40)
  });

  this.infoWindowNewAddress?.setContent(contentString);
  this.infoWindowNewAddress?.setPosition(coordenadas);
  this.infoWindowNewAddress?.open(this.mapa);
  this.isLoading = false;


  
  const clienteIcon = {
    url: this.clienteIconUrl,
    color: 'orange',
    scaledSize: new google.maps.Size(45,45),
    //origin: new google.maps.Point(0, 0),
    anchor: new google.maps.Point(0, 0)
  }


  this.mapa.panTo( new google.maps.LatLng( lat, lng ) );
  this.clienteMarker = new google.maps.Marker({
    map: this.mapa,
    draggable: true,
    position: coordenadas
  });

  //this.clienteMarker.setMap(this.mapa);

  

  google.maps.event.addListener(this.clienteMarker, 'dragstart', function(event: any) {
    console.log('Me estoy arrastrando ... ');
    self.infoWindowRelocate.close();
  });

  
  google.maps.event.addListener(this.clienteMarker, 'dragend', function(event: any) {
    const nuevaLat = event.latLng.lat();
    const nuevaLng = event.latLng.lng();
    console.log(`Dejé de arrastrarme en  : ${nuevaLat}, ${nuevaLng}`);
    //alert(`Marcador soltado en: ${nuevaLat}, ${nuevaLng}`);

    let nuevasCoordenadas:any;
    nuevasCoordenadas = {lat: nuevaLat, lng: nuevaLng}

    const geocoder = new google.maps.Geocoder();
        const latlng:any = { lat: nuevaLat, lng: nuevaLng };
        
        

        geocoder.geocode({ location: latlng }, async (results, status) => {
          
          if (results && status === "OK") {
            if (results[0]) {
              const nombreLugar = results[0].formatted_address;
              console.log("Lugar:", nombreLugar);
              console.log('Las direcciones para el mapa son ');              
              console.log('openModalGPS');
              localStorage.setItem('newAddress', nombreLugar);
              localStorage.setItem('isNewAddress', 'true');
              self.openModalGPS(nombreLugar, latlng, 1);
            }
          }
        })
  });

  // aqui
}

addDisLocation(coords:any, descripcion:any){
  let CLT = {
    "Latitud": coords.lat,
    "Longitud": coords.lng,
    "RefUsuarioId": this.currentCliente.UserId,
    "Tipo": "CLT_ORIGEN",
    "Contador": 0
}
  localStorage.setItem('direccionActual', descripcion);
  localStorage.setItem('CLT_ORIGEN', JSON.stringify(CLT));
  this.goBack();
}



relocateDestino(lat:any, lng:any){
  let title = 'NUEVO LUGAR DE DESTINO';
  let subtitle =   'Arrastre el marcador para seleccionar la ubicación de destino.'
  let title2 = 'MARCAR AQUI?';
  let subtitle2 =   'Se cambiará la ubicación de solicitud hacia este lugar.'
  //let contenido = 'Hola '+this.DatosClienteApp.Nombre.split(' ')[0]+'. Hemos detectado que su ubicación está en este punto. Desea solicitar un servicio en esta ubicación?';

  const contentString =
    '<div id="dInfoWindow">' +
    '<img src="' + this.logoUrl + '" alt="Logo" style="width: 180px; height: auto; margin-bottom: 8px;" />' +
    '<h5 id="firstHeading" class="firstHeading">'+title+'</h5>' +
    '<div id="bodyContent">' +
    "<p><b>"+subtitle+"</b>.</p><br>" +
    //"<p><b>"+contenido+"</b>.</p>" +
    "</div>" +
    //'<button id="btnNewLocation" style="padding: 6px 12px; border-radius: 30px; fill: transparent; background: white; color: #10069f; border: 1px solid #10069f; float: left; width: 49%;"><small>Nueva Ubicación</small></button>'+
    //'<button id="btnNuevoServicio" style="padding: 6px 12px; border-radius: 30px; fill: transparent; background: white; color: #10069f; border: 1px solid #10069f; float: right; width: 49%;"><small>Esta Ubicación</small></button>'+
    "</div>";


    const contentString2 =
    '<div id="dInfoWindow">' +
    '<img src="' + this.logoUrl + '" alt="Logo" style="width: 180px; height: auto; margin-bottom: 8px;" />' +
    '<h5 id="firstHeading" class="firstHeading">'+title2+'</h5>' +
    '<div id="bodyContent">' +
    "<p><b>"+subtitle2+"</b>.</p><br>" +
    //"<p><b>"+contenido+"</b>.</p>" +
    "</div>" +
    //'<button id="btnNewLocation" style="padding: 6px 12px; border-radius: 30px; fill: transparent; background: white; color: #10069f; border: 1px solid #10069f; float: left; width: 49%;"><small>Nueva Ubicación</small></button>'+
    '<button id="btnNuevoServicioDragged" style="padding: 6px 12px; border-radius: 30px; fill: transparent; background: white; color: #10069f; border: 1px solid #10069f; float: right; width: 49%;"><small>Esta Ubicación</small></button>'+
    "</div>";

  

  this.clienteIconUrl = '../../assets/iconos/localizacion.svg';
  let iconChange = '../../assets/img/localizacion.svg';
  const clienteIconChange = {
    url: iconChange,
    color: 'orange',
    scaledSize: new google.maps.Size(45,45),
    //origin: new google.maps.Point(0, 0),
    anchor: new google.maps.Point(0, 0)
  }

  this.clienteMarker.setIcon(clienteIconChange);

  let coordenadas:any;
      coordenadas = {lat: lat+0.0030, lng: lng+0.0030}

      this.infoWindowRelocate = new google.maps.InfoWindow({
        pixelOffset: new google.maps.Size(0, -20)
      });
    
      this.infoWindowRelocate?.setContent(contentString);
      this.infoWindowRelocate?.setPosition(coordenadas);
      this.infoWindowRelocate?.open(this.mapa);

  const clienteIcon = {
    url: this.clienteIconUrl,
    color: 'orange',
    scaledSize: new google.maps.Size(50,50),
    //origin: new google.maps.Point(0, 0),
    anchor: new google.maps.Point(0, 0)
  }


  this.mapa.panTo( new google.maps.LatLng( lat, lng ) );
  this.clienteMarker2 = new google.maps.Marker({
    map: this.mapa,
    draggable: true,
    position: coordenadas,
    icon: clienteIcon
  });

  this.clienteMarker2.setMap(this.mapa);

  google.maps.event.addListener(this.clienteMarker2, 'dragstart', function(event: any) {
    console.log('Me estoy arrastrando ... ');
    self.infoWindowRelocate.close();
  });

  const self = this;
  google.maps.event.addListener(this.clienteMarker2, 'dragend', function(event: any) {
    const nuevaLat = event.latLng.lat();
    const nuevaLng = event.latLng.lng();
    console.log(`Dejé de arrastrarme en  : ${nuevaLat}, ${nuevaLng}`);
    //alert(`Marcador soltado en: ${nuevaLat}, ${nuevaLng}`);

    let nuevasCoordenadas:any;
    nuevasCoordenadas = {lat: nuevaLat, lng: nuevaLng}

    const geocoder = new google.maps.Geocoder();
        const latlng:any = { lat: nuevaLat, lng: nuevaLng };
        
        

        const CLT_DESTINO = {
          "Latitud": nuevaLat,
          "Longitud": nuevaLng,
          "RefAtencionId": null,
          "RefUsuarioId": 1,
          "Tipo": "CLT_DESTINO",
          "Contador": 0
      }

        geocoder.geocode({ location: latlng }, async (results, status) => {
          
          if (results && status === "OK") {
            if (results[0]) {
              const nombreLugar = results[0].formatted_address;
              console.log("Lugar:", nombreLugar);
              console.log('Las direcciones para el mapa son ');              
              console.log('openModalGPS');
              //alert('Nuevo lugar marcado');
              localStorage.setItem('CLT_DESTINO', JSON.stringify(CLT_DESTINO));
              localStorage.setItem('direccionDestino', nombreLugar);
              //self.openModalConfirmacionDestino();
            }
          }
        })
  });

  // aqui
}

marcarAqui(){
  localStorage.setItem('esOtra', 'false');

  this.goBack();
  //this.openModalConfirmacion();
}

async openModalConfirmacion(){
  console.log('Esta ubicación a confirmar : latitud: '+this.clienteLatitudInicial+', longitud: '+this.clienteLongitudInicial+', direccion: '+this.direccionActual);

  console.log('openModalGPS');
  const modal = await this.myModal.create({
    component: ModalConfirmacionPage,
    componentProps: {
      nombreLugar:this.direccionActual,
      latitud: this.clienteLatitudInicial,
      longitud:this.clienteLongitudInicial
    },
    breakpoints: [0, 0.3, 0.5, 0.8, 0.9, 1],
    initialBreakpoint: 0.5,
    cssClass: 'modal-confirmacion'
  });
  
  setTimeout(() => {
    $('ion-modal').fadeIn('xslow');
    $('ion-modal').attr('style', '--height:100%; transition: height 0.25s ease-in;');
  }, 900);
  
  setTimeout(() => {}, 6000);


  modal.onDidDismiss().then(() => {
    localStorage.setItem('nombreDireccionActual', this.direccionActual);
    let isDisLocation = localStorage.getItem('isDisLocation');
    let confirmacion = (isDisLocation == 'true')
    if (confirmacion==true) {
      //alert('Necesitará dirección destino? '+this.isDestiny);
      //isDisLocation == 'true'
      this.goBack();
    }else{
      this.relocate(this.clienteLatitudInicial, this.clienteLongitudInicial);
    }
  });

  return await modal.present();
        
}

async openModalConfirmacionDestino(){
  console.log('Esta ubicación a confirmar : latitud: '+this.clienteLatitudInicial+', longitud: '+this.clienteLongitudInicial+', direccion: '+this.direccionActual);
  let direccionActualDestino = localStorage.getItem('direccionDestino');
  console.log('openModalGPS');
  const modal = await this.myModal.create({
    component: ModalConfirmacionDestinoPage,
    componentProps: {
      nombreLugar:this.direccionActual,
      latitud: this.clienteLatitudInicial,
      longitud:this.clienteLongitudInicial
    },
    breakpoints: [0, 0.3, 0.5, 0.8, 0.9, 1],
    initialBreakpoint: 0.5,
    cssClass: 'modal-confirmacion'
  });
  
  setTimeout(() => {
    $('ion-modal').fadeIn('xslow');
    $('ion-modal').attr('style', '--height:100%; transition: height 0.25s ease-in;');
  }, 900);
  
  setTimeout(() => {}, 6000);


  modal.onDidDismiss().then(() => {
    let isDisLocation = localStorage.getItem('isDisLocation');
    let confirmacion = (isDisLocation == 'true')
    if (confirmacion==true) {
      //alert('Necesitará dirección destino? '+this.isDestiny);
      //isDisLocation == 'true'
    }else{
      this.relocate(this.clienteLatitudInicial, this.clienteLongitudInicial);
    }
  });

  return await modal.present();
        
}

async openModalLugares(lugares:any) {
  let componente:any;

  console.log('openModalLugares');
  const modal = await this.myModal.create({
    component: ModalLugaresPage,
    componentProps: {
      lugares:lugares
    },
    breakpoints: [0, 0.3, 0.5, 0.8, 0.9, 1],
    initialBreakpoint: 0.8,
    canDismiss: this.canDismiss,
    cssClass: 'modal-gps'
  });
  
  setTimeout(() => {
    $('ion-modal').fadeIn('xslow');
    $('ion-modal').attr('style', '--height:100%; transition: height 0.25s ease-in;');
  }, 900);
  
  setTimeout(() => {}, 6000);


  modal.onDidDismiss().then(() => {
    localStorage.setItem('esNuevaDireccion', 'true');
    let json:any = localStorage.getItem('jsonLugar');
    const jsonLugar = JSON.parse(json);
    console.log('jsonLugar regreso');
    console.dir(jsonLugar);
    this.ubicarSeleccionEnMapa(jsonLugar.lugarId, jsonLugar.descripcion);
  });

  return await modal.present();

  
  
}

ubicarSeleccionEnMapa(placeId:any, descripcion:any){

  console.log('Traigo este Id : '+placeId);
  const placeService = new google.maps.places.PlacesService(this.mapa);

    placeService.getDetails({ placeId }, (place, status) => {
      if (status === google.maps.places.PlacesServiceStatus.OK && place?.geometry?.location) {
        const lat = place.geometry.location.lat();
        const lng = place.geometry.location.lng();

        this.busquedaLatitud = lat;
        this.busquedaLongitud = lng;
        
        this.coordsHandler.handleCoords(lat, lng, this.tipoCoordenadas, descripcion, 0);

        console.log('Coordenadas:', lat, lng);
        console.log('esta es la nueva ubicación desde el input : '+ lat+', '+lng);
        //self.alert('esta es la nueva ubicación desde el input : '+ lat+', '+lng);

        let clave:any;let evaluacion:any; let elTipo:any;
        for (var i = 0; i < localStorage.length; i++){
          clave = localStorage.key(i);
          if (localStorage.key(i)?.indexOf('coordsType-') == 0) {
            evaluacion = localStorage.getItem(clave);
            console.log('El tipo de coordenadas '+localStorage.key(i)+' son las marcadas? '+evaluacion);
            if (evaluacion == 'true') {
              elTipo = clave.split('-')[1];
              this.tipoCoordenadas = parseInt(elTipo);
              if (i == (localStorage.length-1)) {
                if (this.tipoCoordenadas==1) {
                  this.coordsHandler.ubicarEnBusqueda(lat, lng, descripcion);
                }
              // self.alert(this.tipoCoordenadas)
              }
              
            }
          }
        }

        localStorage.setItem('latitudSearch', lat.toString());
        localStorage.setItem('longitudSearch', lng.toString());

        localStorage.setItem('isFirstLocation', 'false');
        localStorage.setItem('esBusqueda', 'true');

        this.mapa.setCenter(place.geometry.location);
        this.mapa.setZoom(17);
  
        // Agregar marcador
        this.busquedaMarker = new google.maps.Marker({
          map: this.mapa,
          position: place.geometry.location,
        });

        localStorage.setItem('nombreDireccionActual', descripcion);
        localStorage.setItem('direccionSearch', descripcion);

        //self.alert('this.nuevasCoordenadas open Modal GPS '+place.geometry.location.lat);
        console.log('this.nuevasCoordenadas open Modal GPS');
        console.dir(place.geometry.location);
        let latlngOrigen = { lat: this.busquedaLatitud, lng: this.busquedaLongitud };

        this.openModalGPS(descripcion, latlngOrigen, 1);
        //this.relocateNoDrag(lat, lng, descripcion);
      } else {
        console.error('No se pudieron obtener detalles del lugar.');
      }
    });
}

async openModalGPS(nombreLugar:any, coordenadas:any, tipo:any) {

  console.log('Para relocate '+this.busquedaLatitud+', '+this.busquedaLongitud);
    console.dir(coordenadas);

  let componente:any;

  if (tipo == 1) {
    componente = ModalGpsPage;
  }else{

  }

  console.log('openModalGPS');
  const modal = await this.myModal.create({
    component: ModalGpsPage,
    componentProps: {
      nombreLugar:nombreLugar,
      coordenadas: coordenadas,
      tipo:tipo
    },
    breakpoints: [0, 0.3, 0.5, 0.8, 0.9, 1],
    initialBreakpoint: 0.3,
    cssClass: 'modal-gps'
  });
  
  setTimeout(() => {
    $('ion-modal').fadeIn('xslow');
    $('ion-modal').attr('style', '--height:100%; transition: height 0.25s ease-in;');
  }, 900);
  
  setTimeout(() => {}, 6000);


  modal.onDidDismiss().then(() => {
    
    this.isOrigin = (localStorage.getItem('hayOrigen')=='true');
    let mismoOrigen:boolean = localStorage.getItem('mismoOrigen') == 'true';


    if (mismoOrigen==true) {
      this.goBack();
    }else{
      let oLatitud:any = localStorage.getItem('latitudOrigenBusqueda');
      let oLongitud:any = localStorage.getItem('longitudOrigenBusqueda');
      let busquedaLatitud = parseFloat(oLatitud);
      let busquedaLongitud = parseFloat(oLatitud);

      this.relocate(this.busquedaLatitud, this.busquedaLongitud);
    }
  });
  return await modal.present();

}

async openModalGPSTactil(nombreLugar:any, coordenadas:any, tipo:any) {

  

  console.log('Para relocate '+this.busquedaLatitud+', '+this.busquedaLongitud);
    console.dir(coordenadas);

    this.clienteMarker.setPosition(coordenadas);

  let componente:any;

  if (tipo == 1) {
    componente = ModalGpsPage;
  }else{

  }

  console.log('openModalGPS');
  const modal = await this.myModal.create({
    component: ModalGpsTactilPage,
    componentProps: {
      nombreLugar:nombreLugar,
      coordenadas: coordenadas,
      tipo:tipo
    },
    breakpoints: [0, 0.3, 0.5, 0.8, 0.9, 1],
    initialBreakpoint: 0.3,
    cssClass: 'modal-gps'
  });
  
  setTimeout(() => {
    $('ion-modal').fadeIn('xslow');
    $('ion-modal').attr('style', '--height:100%; transition: height 0.25s ease-in;');
  }, 900);
  
  setTimeout(() => {}, 6000);


  modal.onDidDismiss().then(() => {
    
    this.isOrigin = (localStorage.getItem('hayOrigen')=='true');
    let mismoOrigen:boolean = localStorage.getItem('mismoOrigen') == 'true';


    if (mismoOrigen==true) {
      this.goBack();
    }else{
      let oLatitud:any = localStorage.getItem('latitudOrigenBusqueda');
      let oLongitud:any = localStorage.getItem('longitudOrigenBusqueda');
      let busquedaLatitud = parseFloat(oLatitud);
      let busquedaLongitud = parseFloat(oLatitud);

      this.relocate(this.busquedaLatitud, this.busquedaLongitud);
    }
  });
  return await modal.present();

}


async openModalGPSDestino(nombreLugar:any, coordenadas:any, tipo:any) {
  //alert(coordenadas.lat)
  let componente:any;

  console.log('openModalGPSDestino');
  const modal = await this.myModal.create({
    component: ModalGpsDestinoPage,
    componentProps: {
      nombreLugarDestino:nombreLugar,
      coordenadasDestino: coordenadas,
      tipo:tipo
    },
    breakpoints: [0, 0.3, 0.5, 0.8, 0.9, 1],
    initialBreakpoint: 1,
    canDismiss: this.canDismiss,
    cssClass: 'modal-gps'
  });
  
  setTimeout(() => {
    $('ion-modal').fadeIn('xslow');
    $('ion-modal').attr('style', '--height:100%; transition: height 0.25s ease-in;');
  }, 900);
  
  setTimeout(() => {}, 6000);


  modal.onDidDismiss().then(() => {
    let isRelocateDestiny = localStorage.getItem('isRelocateDestiny');
    let CLTORIGEN:any = localStorage.getItem('CLT_ORIGEN');
    let CLTDESTINO:any = localStorage.getItem('CLT_DESTINO');
    let CLT_ORIGEN = JSON.parse(CLTORIGEN);
    let CLT_DESTINO = JSON.parse(CLTDESTINO);

    let esNuevoDestino = (isRelocateDestiny=='true');
    //alert('Será trasladado? '+esNuevoDestino);
    
    if (esNuevoDestino == false) {
      // Igualamos la info del origen con la de destino
      localStorage.setItem('CLT_DESTINO', CLTORIGEN);
      CLT_DESTINO = CLT_ORIGEN;
    }else{ 
      setTimeout(() => {
        let latlngOrigen:any; let latlngDestino:any;
        //alert(isNaN(CLT_ORIGEN.Latitud)+', '+CLT_ORIGEN.Latitud+', '+(CLT_ORIGEN.Latitud+1))
        latlngOrigen = { lat: CLT_ORIGEN.Latitud, lng: CLT_ORIGEN.Longitud };
        latlngDestino = { lat: CLT_DESTINO.Latitud, lng: CLT_DESTINO.Longitud };
  
        //this.relocateDestino(CLT_DESTINO.Latitud, CLT_DESTINO.Longitud);
        //this.trazaRuta(this.directionsService, this.directionsDisplay, latlngOrigen, latlngDestino);
        //alert('Cerrando Modal GPS Destino ');
      }, 300);
    }

    

    
  });

  return await modal.present();

  
  
}

async openModalTransicion(nombreLugar:any, coordenadas:any, tipo:any) {
  let componente:any;

  console.log('openModalTransicion');
  const modal = await this.myModal.create({
    component: ModalTransicionPage,
    componentProps: {
      nombreLugar:nombreLugar,
      coordenadas: coordenadas,
      tipo:tipo
    },
    breakpoints: [0, 0.3, 0.5, 0.8, 0.9, 1],
    initialBreakpoint: 0.5,
    cssClass: 'modal-gps'
  });
  
  setTimeout(() => {
    $('ion-modal').fadeIn('xslow');
    $('ion-modal').attr('style', '--height:100%; transition: height 0.25s ease-in;');
  }, 900);
  
  setTimeout(() => {}, 6000);


  modal.onDidDismiss().then(() => {
    //alert('Cerrando Modal GPS Destino ');

    setTimeout(() => {
      console.log('Las coordenadas desde el modal transición ');
      console.dir(coordenadas);
      console.log(coordenadas.lat)
      // latlng:any = { lat: nuevaLat, lng: nuevaLng };
      this.relocateDestino(this.clienteLatitudInicial, this.clienteLongitudInicial);
      //this.openModalGPSDestino(nombreLugar, coordenadas, 2);  
    }, 900);
    
  });

  return await modal.present();

  
  
}


trazaRuta(directionsService: google.maps.DirectionsService, directionsDisplay: google.maps.DirectionsRenderer, latlngOrigen:any, latlngDestino:any){
let routePath;
  if (this.myModal) {
    this.myModal.dismiss();
  }

  this.isLoading = true;
  this.bounds = new google.maps.LatLngBounds();
  this.geoloc = navigator.geolocation;

  //alert('Hasta aqui todo bien')
  console.log('geoloc test'); console.dir(this.geoloc);
  

    localStorage.setItem('isRequest', 'true');
    localStorage.setItem('isTRack', 'true');

    directionsService.route({
      origin: latlngOrigen,
      destination: latlngDestino,
      travelMode: google.maps.TravelMode.DRIVING,
    }, (response, status) => {
      if (status === 'OK') {
        //directionsDisplay.setDirections(response);
        
       

        let meters:any = response?.routes[0].legs[0].distance?.value;
        let kilometers = meters/1000;
        const route = response?.routes[0];
        const path = route?.overview_path;

        routePath = new google.maps.Polyline({
          path: path,
          geodesic: true,
          strokeColor: "#FF0000",
          strokeOpacity: 1.0,
          strokeWeight: 4,
        });
        routePath.setMap(this.mapa);


        const pathCoordinates: Array<{ lat: number; lng: number }> = [];
        console.log('Trazado inicial de ruta');

        route?.legs.forEach((leg: google.maps.DirectionsLeg) => {
          leg.steps.forEach((step: google.maps.DirectionsStep) => {
            step.path.forEach((latLng: google.maps.LatLng) => {
              console.log('Estas coordenadas de ruta ');
              pathCoordinates.push({
                lat: latLng.lat(),
                lng: latLng.lng(),
              });
            });
          });
        });

        console.log('pathCoordinates');
        console.dir(pathCoordinates);
        // envio de ruta inicial
        let isRutIni = localStorage.getItem('rutaInicial');

        if (isRutIni) {}else{
          for (let index = 0; index < pathCoordinates.length; index++) {
            const element = pathCoordinates[index];

            const jsonPosition = {
              Latitud: element.lat,
              Longitud: element.lng,
              RefAtencionId:null,
              RefUsuarioId: this.clienteData.UserId,
              Tipo: 'RUT_INI_CLT',
              Contador: index,
              FechaRegistro: new Date().toISOString()
            }


            if (index == (pathCoordinates.length-1)) {
              localStorage.setItem('rutaInicial', 'true');
            }
          }
        }
        
        
        let seconds = response?.routes[0].legs[0].duration?.value; //.routes[0].legs[0].duration.value;
        if (seconds) {
          console.log('2 Los segundos '+ seconds)
        let preHoras = new Date(seconds * 1000).toISOString().split('T')[1];
        let horas = preHoras.substring(0,2);
        let timeBit = new Date(seconds * 1000).toISOString().substring(14, 19);
        let minutesBit = timeBit.split(':')[0]; //seconds/60;
        let secondsBit = timeBit.split(':')[1]; //seconds/60;

        }
        
        const trafficLayer = new google.maps.TrafficLayer();
        trafficLayer.setMap(this.mapa);

        
      }
    });
    //$('#botonCerrarModal').click();


}

getRouteCoordinates(
  origin: string,
  destination: string,
  travelMode: google.maps.TravelMode = google.maps.TravelMode.DRIVING
): void {
  const directionsService = new google.maps.DirectionsService();
  
  console.log('getRouteCoordinates directionsService origin'+ origin);

  const request: google.maps.DirectionsRequest = {
    origin,
    destination,
    travelMode,
  };

  directionsService.route(
    request,
    (
      result: google.maps.DirectionsResult | null,
      status: google.maps.DirectionsStatus
    ) => {
      if (status === google.maps.DirectionsStatus.OK && result) {
        const route = result.routes[0];
        const pathCoordinates: Array<{ lat: number; lng: number }> = [];

        route.legs.forEach((leg: google.maps.DirectionsLeg) => {
          leg.steps.forEach((step: google.maps.DirectionsStep) => {
            step.path.forEach((latLng: google.maps.LatLng) => {
              
              console.log('Estas coordenadas de ruta ');
              console.dir(latLng);

              pathCoordinates.push({
                lat: latLng.lat(),
                lng: latLng.lng(),
              });
            });
          });
        });

        console.log('pathCoordinates');
        console.dir(pathCoordinates);
      } else {
        console.error("Directions request failed due to " + status);
      }
    }
  );
}



}
