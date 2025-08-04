import { ModalVehiculosPage } from './../../Modales/modal-vehiculos/modal-vehiculos.page';
import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { IonAccordionGroup, ModalController, NavController, ToastController, Platform } from '@ionic/angular';
import { Client } from 'src/app/environments/clients';
import { ClientsContent } from 'src/app/environments/clients-content';
import * as $ from 'jquery';
import { banderaPais, imagePrefix } from '../../environments/default-images'
import { Api } from 'src/app/environments/api';
import { ApiService } from 'src/app/services/api.service';
import SignaturePad from 'signature_pad';
import { fotoTipos } from '../../interfaces/user';
import { foto } from 'src/app/interfaces/formulario';
import { finalize } from 'rxjs';
import { estadosAgente } from 'src/app/interfaces/variables';
import { ToastService } from 'src/app/services/toast.service';
import { ModalImagenPage } from 'src/app/Modales/modal-imagen/modal-imagen.page';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { ModalPolizasPage } from 'src/app/Modales/modal-polizas/modal-polizas.page';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
})
export class ProfilePage implements OnInit {
  user:any=null;
  @ViewChild('accordionGroup', { static: true }) accordionGroup?: IonAccordionGroup;
  @ViewChild("canvas3", { static: true }) canvas?: ElementRef;
  sig?: SignaturePad; sigEdit:boolean = false; rtn:any=this.api.currentUser?.Rtn;
  
  currentUser:any=[];  contentUser:any=[];  datosGenerales:any=[];  identidades:any=[];
  polizas:any=[]; telefonos:any=[]; datosClienteApp:any=[];

  scrollValue = 0;
  isFollow = false;
  selectedTabIndex = 0;
  showLogoutDialog=false;
  idUsuario: any;

  // Variables del arreglo de usuario entrante 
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
  vehiculosArray: any = [];  vehiculoActual: any = [];
  isIOS:boolean=true; isIPAD:boolean=false; margenIconos:any;

  constructor(private router: Router, private navCtrl: NavController, private route: ActivatedRoute, private api:ApiService, 
    private myModal:ModalController, private tostador:ToastService, private platform:Platform
  ) { 
    this.isIPAD = this.platform.is('ipad');
    console.log('Aja');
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
    this.vehiculosArray = this.user.Vehiculos;
    this.vehiculoActual = this.vehiculosArray[0];

    console.log('Aca estoy cargando el usuario ');
    console.log('El usuario en perfil ');
    console.dir(this.user);
    
    //console.dir(this.user['Fotografia']);

   /*

    this.route.queryParams.subscribe(params => {
      this.idUsuario = params["id"];
      let dVideo = ClientsContent[0].Video;

      dVideo?.forEach(vid =>{
        console.log(vid.idUser)
        if (vid.idUser == this.idUsuario) {
          this.contentUser.push(vid);
        }
      })

      for (let index = 0; index < Client.length; index++) {
        const element = Client[index];
        //alert(element.id == this.idUsuario)
        
        if (element.id == this.idUsuario) {
          this.currentUser = element;
          //this.profilePicture = element.profilePicture;
          //this.postUserName = element.name;
          this.postLikes = element.postLikes;
          this.clientFollowers = element.clientFollowers.toString();
          this.clientFollowing = element.clientFollowing.toString();
          //this.clientTikTok = element.clientTikTok;
          console.log('Este es el usuario');
          console.dir(this.currentUser);
          return;
        }
      }

      this.api.ObtenerUnidadPorConductor(this.idUsuario).pipe( 
        finalize(async ()=>{
          //this.isLoading = false;
        })
      ).subscribe(
        (res) =>{
          this.miUnidad = res[0];
          console.log('unidad respuesta');
          console.dir(res);
          console.log(this.miUnidad.unidadEstado)
          if (this.miUnidad.unidadEstado == 1) {
            this.unitStatus = true;  
          }else{
            this.unitStatus = false;
          }
          
          setTimeout(() => {
            this.setColorStatusUnidad(this.miUnidad.unidadEstado);
            //this.checkStatus(this.unitStatus);
          }, 1000);
        }
      )
      
    });

    */
  }

  async abrirGaleria(origen:any){

    if (origen == 1) {
      this.canDismiss = false;
      const img = await Camera.getPhoto({
        quality: 90,
        source: CameraSource.Photos,
        resultType: CameraResultType.Base64
      });
      this.foto= img.base64String;
      console.log(this.foto)
  
      setTimeout(() => {
        if (this.foto) {
          this.canDismiss = true;
        }  
      }, 1000);
    }else{
      this.canDismiss = false;
      const img = await Camera.getPhoto({
        quality: 90,
        source: CameraSource.Photos,
        resultType: CameraResultType.Base64
      });
      this.carFoto= img.base64String;
      this.carFotoRender = imagePrefix+img.base64String;
      $('#myCarPicture').fadeIn();
      console.log(this.carFoto)
  
      setTimeout(() => {
        if (this.carFoto) {
          this.canDismiss = true;
        }  
      }, 1000);
    }
    
    
  }

  async abrirCamara(){
  /*
    this.isLoading = true;
    const img = await Camera.getPhoto({
      quality: 90,
      source: CameraSource.Camera,
      resultType: CameraResultType.Base64
    });
    this.img.IdTipo=2;
    this.img.Tipo='Otro';
    this.img.Foto= img.base64String//.split(',')[1];
    this.foto = img.base64String;//.split(',')[1];
    this.fotos.push(this.img);
    this.dataFoto.push(
        {Fotografia:this.imagePrefix+this.img.Foto, IdAgente:this.user.ProveedorAgenteId}
      )
    this.img={};
    setTimeout(() => {
      if (this.foto) {
        this.canDismiss = true;
      }  
    }, 1000);
    */
  }

  ngOnInit() {
    setTimeout(() => {
      //$("#userPicture").attr('src', this.currentUser.profilePicture);
      //$("#userName").attr('text', this.currentUser.postUserName); 
      
      
         
    }, 6000);


  }

  handleScroll(ev: CustomEvent) {
    this.scrollValue = ev.detail.scrollTop;
  }

  openAccordionData = (position:any) => {
    const nativeEl:any = this.accordionGroup;
    nativeEl.value = position;
  };


handleSelect(){
    
  let proveedorData = {
    proveedorId: this.api.currentUser?.ProveedorId,
    agenteId: this.api.currentUser?.ProveedorAgenteId,
    estadoId: this.elEstado
  }

  //alert('P3')
  this.api.ActualizarEstadoProveedorAgente(proveedorData).pipe( 
    finalize(async ()=>{
      console.log('Actualizado');
      this.agentStatus = false;
    })
  ).subscribe(
    (res) =>{
      console.log(res);
      for (let index = 0; index < this.razonesAsignacion.length; index++) {
        const element = this.razonesAsignacion[index];
        console.log(element.Id+', '+this.elEstado)
        console.log(element.Id == this.elEstado)

        if (element.Id == this.elEstado) {
          
          this.agentStatusColor = element.Color;
          this.agentEstado = element.Estado;
          this.setColorStatus(this.elEstado);
        }

      }
      
    }
  )
  //
}

setColorStatus(status:any){
  $('#profilePhoto').attr('style', 'width: 100px; height: 100px; max-width: 100px; border-radius: 15px; border: 6px solid '+estadosAgente[status-1]+';');
}

setColorStatusUnidad(status:any){
  $('#unidadPhoto').attr('style', 'width: 100px; height: 100px; max-width: 100px; border-radius: 15px; border: 6px solid '+estadosAgente[status-1]+';');
}

setStatusAgent(estado:any){

  let proveedorData = {
    proveedorId: this.api.currentUser?.ProveedorId,
    agenteId: this.api.currentUser?.ProveedorAgenteId,
    estadoId: estado
  }

  //alert('P2')
this.api.ActualizarEstadoProveedorAgente(proveedorData).pipe( 
    finalize(async ()=>{
      console.log('Actualizado');
      this.agentStatus = true;
    })
  ).subscribe(
    (res) =>{
      console.log(res);
      this.agentStatusColor = 'cornflowerblue';
      this.agentEstado = 'DISPONIBLE';
      this.setColorStatus(estado);
    }
  )
}

setStatusUnit(estado:any){
  //alert('Dos')
  let proveedorData = {
    IdProveedor: this.api.currentUser?.ProveedorId,
    IdAgente: this.api.currentUser?.ProveedorAgenteId,
    estado: estado
  }
  this.api.ActualizarEstadoUnidadProveedorAgente(proveedorData).pipe( 
    finalize(async ()=>{
      console.log('Actualizado');
      this.unitStatus = true;
    })
  ).subscribe(
    (res) =>{
      console.log(res);
    }
  )
}

handleSelectUnit(){
  //alert(this.elEstado)
  //alert('Tres')
  let proveedorData = {
    proveedorId: this.api.currentUser?.ProveedorId,
    agenteId: this.api.currentUser?.ProveedorAgenteId,
    estadoId: this.elEstadoUnidad
  }
  this.api.ActualizarEstadoUnidadProveedorAgente(proveedorData).pipe( 
    finalize(async ()=>{
      console.log('Actualizado');
      this.unitStatus = false;
    })
  ).subscribe(
    (res) =>{
      console.log(res);
      this.setColorStatusUnidad(this.elEstadoUnidad);
    }
  )
  //
}

checkStatus(status:any){
  $("input[type='radio'][value="+status+"]").attr("checked",status.toString()).trigger("change");
}

  openImg(foto:string, tipo:number){
    console.log('Tipo '+ tipo);
    this.fotoTipo = fotoTipos[tipo].tipo;
    this.foto = foto;
    this.openFoto = !this.openFoto;
  }

  cancelEdit(){
    this.canDismiss = true;
    this.myModal.dismiss();
  }

  guardarFoto(tipo:any){
    //alert(this.fotos.length); this.fotoTipo
    
    if (this.fotos.length > 0) {
      // guardar la que traemos de la camara
      for (let index = 0; index < this.fotos.length; index++) {
        const element = this.fotos[index];
        
        if (index == (this.fotos.length-1)) {
          console.log("La foto del ajustador ");
          console.dir(this.dataFoto)
          
          if (tipo == 'el conductor') {
            this.savePhotoToServer(this.dataFoto);
          }else{
            console.log('Esta es una foto de unidad')
            this.isLoading = false;
          }
        }
        
        
      }
    }else{
    this.canDismiss = false;
    this.isLoading = true;
    this.img.IdTipo=2;
    this.img.Tipo='Otro';
    this.img.Foto= this.foto;
    this.fotos.push(this.img);
    this.dataFoto.push(
        {Fotografia:this.imagePrefix+this.img.Foto, IdAgente:this.user.ProveedorAgenteId}
      )
    this.img={};
    for (let index = 0; index < this.fotos.length; index++) {
      const element = this.fotos[index];
      
      if (index == (this.fotos.length-1)) {
        console.log("La foto del ajustador ");
        console.dir(this.dataFoto)
        
        if (tipo == 'el conductor') {
          this.savePhotoToServer(this.dataFoto);
        }else{
          console.log('Esta es una foto de unidad')
        this.isLoading = false;      }
      }
      
    }
  }
    setTimeout(() => {
      this.canDismiss = true;
    }, 1000);
  
  }


  savePhotoToServer(dataFoto:any){
    this.api.GuardarFotoAjustador(dataFoto).pipe( 
      finalize(async ()=>{
        this.tostador.presentToastNoButtons('Fotografía actualizada con éxito! Si tienes sesión abierta en otro dispositivo, deberás reiniciar la sesión para ver el cambio', 'top', 'primary');
        this.user.Foto = this.imagePrefix+this.foto;
        document.getElementById('avatarPerfil')?.setAttribute('style', 'filter:none');
        document.getElementById('avatarUnidad')?.setAttribute('style', 'filter:none');
        this.isLoading = false;
        this.myModal.dismiss();
      })
    ).subscribe(
       async (res) =>{
          let codigo = res.status;
          this.canDismiss = true;
          this.myModal.dismiss();
      },
      async (res) => {
        let codigo = res.status;
      }
    )
  }

  openSelect(){
      $('#estadoSelect').click();
    }

    openSelectUnit(){
      $('#estadoSelectUnit').click();
    }

  goBack() {
    this.navCtrl.back();
  }

  goTo(screen: any) {
    this.router.navigateByUrl(screen+"?id="+this.idUsuario);
  }

  goSocial(clientTikTok: any){
    window.open(clientTikTok, 'blank');
  }

  goRate(){
    this.router.navigateByUrl('rate');
  }

  cerrarSesion(){
    localStorage.removeItem('isSesion');
  }

  async openModalImagen(foto:string, tipo:number) {
    console.log('foto '+foto);
    
    console.log('openModalImagen');
    const modal = await this.myModal.create({
      component: ModalImagenPage,
      componentProps: { foto:foto, tipo:tipo },
      breakpoints: [0, 0.3, 0.5, 0.8, 0.9, 1],
      initialBreakpoint: 1,
      cssClass: 'modal-busqueda',
      canDismiss: this.canDismiss
    });
    
    setTimeout(() => {
      $('ion-modal').fadeIn('xslow');
      $('ion-modal').attr('style', '--height:100%; transition: height 0.25s ease-in;');
      
    }, 900);

    setTimeout(() => {}, 6000);
    await modal.present();
    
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

  async openModalPolizas(polizas:any, tipo:any) {
    console.log('openModalPolizas');
    const modal = await this.myModal.create({
      component: ModalPolizasPage,
      componentProps: {polizas:polizas, tipo:tipo, origen:0},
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
      console.log('Mi modal envía : '+localStorage.getItem('currentIndicator'));
      let indicadorIndex = localStorage.getItem('currentIndicator');
      if (indicadorIndex == '0') {}
    });

    return await modal.present();

    
    
  }

}
