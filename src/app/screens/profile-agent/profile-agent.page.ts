import { alert } from 'ionicons/icons';
import { ModalImagenPage } from './../../Modales/modal-imagen/modal-imagen.page';
import { imagePrefix, emptySignature, emptySignatureWhite, banderaPais } from '../../environments/default-images';
import { ApiService } from '../../services/api.service';
import { Component, OnInit, ViewChild } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { AlertController, IonAccordionGroup, IonBadge, ModalController, NavComponentWithProps, NavController } from '@ionic/angular';
import { finalize } from 'rxjs/operators';
import { fotoTipos } from '../../interfaces/user';
import { estadosAgente } from '../../interfaces/variables';
import * as $ from 'jquery';
import { foto } from '../../interfaces/formulario';
import { Atenciones } from 'src/app/interfaces/atenciones';
import { ConnectionStatus } from '@capacitor/network';
import { ScreenlockService } from 'src/app/services/screenlock.service';
import { FormBuilder } from '@angular/forms';

@Component({
  selector: 'app-profile-agent',
  templateUrl: './profile-agent.page.html',
  styleUrls: ['./profile-agent.page.scss'],
})
export class ProfileAgentPage implements OnInit {
  @ViewChild('accordionGroup', { static: true }) accordionGroup?: IonAccordionGroup;
  idAgente: any; banderaPais:string=banderaPais; isLogout:boolean=false; sigEdit:boolean = false;
  user:any=null;  fotoTipo: any;  foto?: string;  openFoto?: boolean; elEstado:any; elEstadoUnidad:any;
  razonesAsignacion:any=[]; agentStatus?:boolean; isAgentLoaded:boolean=false; isLoading:boolean=false;
razonesAsignacionUnidad: any = []; isStart:boolean = true; agentStatusColor:any; unitStatusColor:any; canDismiss:boolean=false;  tipo?: number;  agentEstado: any;
  miUnidad: any = [];  unitStatus?: boolean; img: foto={}; fotos: foto[]=[]; dataFoto:any=[]; imagePrefix:any=imagePrefix;

  contentUser:any=[];  scrollValue = 0;  isFollow = false;  selectedTabIndex = 0;  showLogoutDialog=false;
  idUsuario: any; atenciones: Atenciones[] | undefined; lasAtenciones: any; results:any = []; fHora:any;

  atIndex: any;atIndexId: any = 0;atIndexInit: any;laAtencion: any;firstInterval: any;geoInterval: any;email: any;isSignature: boolean = false;conexion: ConnectionStatus | undefined;
  screenlock: ScreenlockService | undefined;formBuilder: FormBuilder | undefined;emptySignature:any = emptySignature;stripeForm: any;conectividad: boolean = false;laLocalidad: any;
  latitud: any;longitud: any;miLocalidad: any;miPais: any;miPaisNombre: any;paisId: number = 0;paisIdentidad: any;codigoPais: any = 'hn';
  elCliente: string | undefined;  elServicio: string | undefined;  elColorEstado: any | undefined; datosDeAtencion: any = [];
  esClienteCompleto: boolean = false;
  

  constructor(private api:ApiService, private router: Router, private route: ActivatedRoute,
    private alert: AlertController, private myModal:ModalController, private navCtrl:NavController) {

      this.api.ListaEstadosAgenteProveedor().pipe(
        finalize(async () => {
          //this.isLoading = false;
        })
      ).subscribe(
        async (res) => {
          console.log('estados');
          console.dir(res)

          for (let index = 0; index < res.length; index++) {
            const element = res[index];
            if (index!=0) {
              this.razonesAsignacion.push(element);    
            }
          }
          
        }
      )

      // ListaEstadosUnidad

      this.api.ListaEstadosUnidad().pipe(
        finalize(async () => {
          //this.isLoading = false;
        })
      ).subscribe(
        async (res) => {
          console.log('estados unidad');
          console.dir(res)

          for (let index = 0; index < res.length; index++) {
            const element = res[index];
            if (index!=0) {
              this.razonesAsignacionUnidad.push(element);    
            }
          }
          
        }
      )


    this.route.queryParams.subscribe(params => {
      if (this.router.getCurrentNavigation()?.extras.state) {
        let dataAgente = this.router.getCurrentNavigation()?.extras.state;
        this.idAgente = localStorage.getItem('agentId');//this.router.getCurrentNavigation()?.extras.state?['data'][0].agentId
        
        console.dir(this.router.getCurrentNavigation()?.extras.state);
        console.log(this.idAgente)

        console.log('Aqui pue')

        this.api.ObtenerAgenteProveedor(this.idAgente).pipe( 
          finalize(async ()=>{
            //this.isLoading = false;
          })
        ).subscribe(
          (res) =>{
            console.log('el agente');
            console.dir(res)
            this.user = res[0];
            console.log(res[0].EstadoId)
            if (res[0].EstadoId == 1) {
              this.agentStatusColor = '#6495ed';
              this.agentEstado = 'DISPONIBLE';
              this.agentStatus = true;
            }else{
              this.agentStatus = false;
            }
    
            this.isAgentLoaded = true;
            console.log('Ji vo')
            console.log('El estado de este agente es '+res[0].EstadoId)
    
            console.log('Ok estados');
            //console.dir(this.razonesAsignacion);
    
            for (let index = 0; index < this.razonesAsignacion.length; index++) {
              const element = this.razonesAsignacion[index];
              console.log(element.Id+', '+res[0].EstadoId)
              console.log(element.Id == res[0].EstadoId)
              if (res[0].EstadoId == 1) {
                this.agentStatusColor = '#6495ed';
                this.agentEstado = 'DISPONIBLE';
                this.agentStatus = true;
              }else{
                this.agentStatus = false;
              }
              
              if (element.Id == res[0].EstadoId) {
                this.agentStatusColor = element.Color;
                this.agentEstado = element.Estado;

                console.log('Id de color '+res[0].EstadoId+' y el estado sería '+estadosAgente[res[0].EstadoId-1])
                console.log('Estoy pasando el Id de color '+(res[0].EstadoId-1))
                this.setColorStatus(res[0].EstadoId-1);
              }
            }
    /**/
            
          }
        )

        this.api.ObtenerUnidadPorConductor(this.idAgente).pipe( 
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

        this.getAtenciones(this.idAgente);

      }
    })

    
    
    

    /*
    
    */

   }

  ngOnInit() {
  }

  goBack() {
    this.navCtrl.back();
  }

  goTo(screen: any) {
    this.router.navigateByUrl(screen);//+"?id="+this.idUsuario);
  }

  goRate(){
    this.router.navigateByUrl('rate');
  }

  async getAtenciones(idAgente:any) {
    
    this.isLoading = true;
    
      this.api.MisAtenciones(idAgente).pipe(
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
              const atencionesIds = document.getElementsByClassName('atencion-id-agent');
              //alert(atencionesIds.length)  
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
    
    
  }


  async cerrarSesion(){
    const alert = await this.alert.create({
          header:'HELP',
          message:'Asistencia de Seguros',
          buttons:[{
            text:'Cerrar sesión?',
              handler: ()=> {
                this.isLogout = true; 
                localStorage.setItem('isLogout', this.isLogout.toString());
                this.api.logout();
            }
          },
          {
            text:'Continuar',
            role:'cancel'
          },
          {
            text:'Cambiar Contraseña',
            role:'confirm',
            handler: ()=> {
              this.goPasswordChange()
            }
          }
        ]
    });
    alert.present();
  }

  goPasswordChange(){
    this.router.navigate(['./recovery']);
  }

  openImg(foto:string, tipo:number){
    console.log('Tipo '+ tipo);
    this.fotoTipo = fotoTipos[tipo].tipo;
    this.foto = foto;
    this.openFoto = !this.openFoto;
  }

  cancelEdit(){
    //alert(this.canDismiss);
    this.canDismiss = true;
    this.myModal.dismiss();
  }

  openSelect(){
    $('#estadoSelectAgent').click();
  }

  handleSelect(){
    let proveedorData = {
      proveedorId: this.api.currentUser?.ProveedorId,
      agenteId: this.idAgente,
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
            //alert(respuesta) 
            //alert(respuesta.indexOf(indexFlag))
            verificacion = respuesta.indexOf(indexFlag);
            //alert(verificacion)
            if (verificacion != -1) {
              //alert('Voy para cliente')
              this.esClienteCompleto = false;
            }else{
              //alert('Voy para ajustador')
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

  setColorStatus(status:any){
    //alert('Recibi el id de color '+status)
    $('#profilePhotoAgente').attr('style', 'width: 100px; height: 100px; max-width: 100px; border-radius: 15px; border: 6px solid '+estadosAgente[status-1]+';');
  }

  setColorStatusUnidad(status:any){
    $('#unidadPhotoAgente').attr('style', 'width: 100px; height: 100px; max-width: 100px; border-radius: 15px; border: 6px solid '+estadosAgente[status-1]+';');
  }

  openAccordionData = (position:any) => {
    const nativeEl:any = this.accordionGroup;
    nativeEl.value = position;
  };

  openSelectUnit(){
    $('#estadoSelectUnitAgent').click();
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
    /**/
  }

  async abrirGaleria(){
    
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
    
  }

  async abrirCamara(){
    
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
    
  }

  async openModalImagen(foto:string, tipo:number) {
    console.log('foto '+foto);

  // user.Fotografia.split(',')[1], 0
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

}
