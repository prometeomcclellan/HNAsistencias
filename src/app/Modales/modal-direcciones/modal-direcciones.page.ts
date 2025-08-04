import { ApiService } from 'src/app/services/api.service';
import { Component, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { IonModal, NavParams } from '@ionic/angular';
import { banderaPais, imagePrefix } from 'src/app/environments/default-images';
import { indexCategoriasDireccion } from 'src/app/interfaces/variables';

@Component({
  selector: 'app-modal-direcciones',
  templateUrl: './modal-direcciones.page.html',
  styleUrls: ['./modal-direcciones.page.scss'],
})
export class ModalDireccionesPage implements OnInit {
  @ViewChild(IonModal, { static: true }) modal!: IonModal;
  polizasArray:any=[]; polizaActual:any=[];
  polizasActivas:any=[]; polizasExpiradas:any=[];
  tipo: any;

  nombreReportante:any; user:any=null;
  id:number | undefined;  videoUrl:any;  profilePicture:any;  postLikes:any;  isLike: boolean=false;  postComments:any;
  postUserName:any;  postDescription:any;  postSongName:any;  postSongImage:any;  isPlay: boolean=true;  clientTikTok:any;
  clientFollowers:any | undefined;  clientFollowing:any | undefined;  clientLocation:any;  clientLatitude:number | undefined;
  clientlongitude:number | undefined;  currentUsuario: any; foto?:string=''; openFoto = false; elEstado:any; elEstadoUnidad:any; 
  razonesAsignacion:any=[]; agentStatus?:boolean;
  razonesAsignacionUnidad: any = []; isStart:boolean = true; agentStatusColor:any; unitStatusColor:any; canDismiss:boolean=false;  
  agentEstado: any; unitStatus:boolean=true; miUnidad: any = []; imagePrefix = imagePrefix; isLoading:boolean=false;
  miPais:any; carFoto:string | undefined; carFotoRender:string='';  codigoPais :any;  
  banderaPais:string=banderaPais;  deviceWidth:any;  deviceHeight:any;  laLocalidad:any;
  polizaPredeterminada: any = [];  direcciones: any = []; direccionActual:any=[];
  vehiculosArray: any = [];  vehiculoActual: any = []; currentUser:any=[];  contentUser:any=[];  datosGenerales:any=[];  identidades:any=[];
  polizas:any=[]; telefonos:any=[]; datosClienteApp:any=[]; categorias:any=[]; categoriaPredeterminada:any=[]; indexCategoriasDireccion:any = indexCategoriasDireccion;
  categoriasConDireccion:any=[];  clienteLatitudInicial: any;  clienteLongitudInicial: any;

  constructor(private navParams:NavParams, private router:Router, private api:ApiService) { 

    let elusuario:any = localStorage.getItem('currentUser');
    let elCliente:any = localStorage.getItem('currentCliente');
    this.currentUsuario = this.api.currentUser;//JSON.parse(elusuario);

    this.user = JSON.parse(elCliente);
    this.datosGenerales = this.user.DatosGeneral[0];
    this.identidades = this.user.Identidades[0];
    this.polizas = this.user.Polizas;
    this.polizaPredeterminada = this.polizas[0];
    this.telefonos = this.user.Telefonos[0];
    this.datosClienteApp = this.user.DatosClienteApp[0];
    this.direcciones = this.user.Direcciones;
    this.direccionActual = this.direcciones[0];

    console.log('Mis direcciones ');
    console.dir(this.direcciones);

    /*
    const geocoder = new google.maps.Geocoder();
      const latlng:any = { lat: this.clienteLatitudInicial, lng: this.clienteLongitudInicial };
      geocoder.geocode({ location: latlng }, (results, status) => {
        if (results && status === "OK") {
          if (results[0]) {
            const nombreLugar = results[0].formatted_address;
            this.direccionActual.Direccion = nombreLugar;
          }
        }
      })
      */
  }

  ngOnInit() {
  }

  dismissModal(){
    this.modal.canDismiss = true;
    console.log('jue '+this.modal.canDismiss)
    if (this.modal) {
      this.modal.dismiss();
    }
  }

  seleccionarDireccion(direccionId:any){
    localStorage.setItem('direccionId', direccionId);
    localStorage.setItem('idOrigenDireccion', '1');
    this.dismissModal();
  }

}
