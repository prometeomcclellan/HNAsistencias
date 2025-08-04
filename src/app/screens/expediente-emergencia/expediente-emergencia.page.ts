import { DataProviderService } from './../../services/data-provider.service';
import { ToastService } from './../../services/toast.service';
import { ApiService } from './../../services/api.service';
import { ModalCategoriasPage } from './../../Modales/modal-categorias/modal-categorias.page';
import { NavController, AlertController, ModalController, Platform } from '@ionic/angular';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import * as $ from 'jquery';
import { finalize } from 'rxjs';
import { ModalResultadoPage } from 'src/app/Modales/modal-resultado/modal-resultado.page';
import { ModalImagenPage } from 'src/app/Modales/modal-imagen/modal-imagen.page';
import { ModalTipoAsistenciasPage } from 'src/app/Modales/modal-tipo-asistencias/modal-tipo-asistencias.page';
import { CoordsHandlerService } from 'src/app/services/coords-handler.service';
import { ModalLoaderPage } from 'src/app/Modales/modal-loader/modal-loader.page';
import { ModalTipoServicioPage } from 'src/app/Modales/modal-tipo-servicio/modal-tipo-servicio.page';
import { ModalVehiculosPage } from 'src/app/Modales/modal-vehiculos/modal-vehiculos.page';
import { categoriasConVehiculos, planesConVehiculos, serviciosConVehiculos } from 'src/app/interfaces/polizas';
import { ModalPolizasPage } from 'src/app/Modales/modal-polizas/modal-polizas.page';

@Component({
  selector: 'app-expediente-emergencia',
  templateUrl: './expediente-emergencia.page.html',
  styleUrls: ['./expediente-emergencia.page.scss'],
})
export class ExpedienteEmergenciaPage implements OnInit {
  idAtencion:any; scrollValue = 0;  user: any = [];  datosGenerales: any = [];  identidades: any = [];
  polizas: any = [];  polizaPredeterminada: any = [];  telefonos: any = [];  datosClienteApp: any = [];
  direcciones: any = [];  direccionActual: any = [];  vehiculosArray: any = [];  vehiculoActual: any = [];
  correos: any = [];  correoActual: any = [];  categorias: any = [];  servicios: any = [];  
  servicioActual: any = []; cattId:any; servvId:any;

  // Fechas y Horas
  fechaDeAccidente:any = new Date().toLocaleString(); fechaInicio:any = new Date().toISOString(); 
  fechaInicio2: any; fechaDeAccidenteEnvio: any; fechaIso:any = new Date().toISOString();
  fechaLocal:any= new Date().toLocaleString(); horaInicio: any;

  // geolocation
  geoloc!: Geolocation;  clienteLatitudInicial: number | undefined;  clienteLongitudInicial: number | undefined;
  coordenadasArray: any = []; esEmergencia:boolean = false; isSending:boolean=true; mostrarPoliza:boolean=false;

  // Mediciones de tiempo
  estadoClase: any;  countInterval: any; fotosInterval:any; timeCount:number = 0; conteoDeTiempo:any;  seguimientos: any = [];  idSeguimiento: any;
  hours: number = 0;  minutes: number = 0;  seconds: number = 0;  timerInterval: number | undefined;
  routePointCount:number=0;  isOutOfLimit: boolean=false;  segundos: number = 0;  limite: number = 0;
  fotos: any = []; fotoData:any=[];  idPlan: any;  canDismiss: boolean = false; //canDelete:boolean = false;
  polizaActual: any = []; haySinPlan:any = [];  EnPlan: any;  categoriaSeleccionada: any;
  tipoCoordenadas: number | undefined;  actualDireccion: any;  isLoading: boolean = false;
  servicioSeleccionado:any; isAndroid:boolean | undefined; nomostrar = false; hayPoliza: boolean = false;
  isIOS:boolean=true; isIPAD:boolean=false; margenIconos:any; iconoPoliza: string;
  hayCategoria: boolean = false;  hayServicio: boolean = false;  faltaAun: any = [];
  laCategoria: any; vehiculoEnPoliza:boolean = false;  elVehiculo: string | undefined;
  ServiciosConCostoFicohsa: any = [];  serviciosArray: any = [];  jsonEmergencia: any = [];
  

  constructor(private navCtrl:NavController, private router:Router, private alert:AlertController, 
    private myModal:ModalController, private api:ApiService, private toaster:ToastService, 
    private dataService:DataProviderService, private alertStyler: AlertController,
  private coordsHandler:CoordsHandlerService, private platform:Platform) { 
    this.iconoPoliza = '../../assets/iconos/help_usuario.svg';
    this.isIPAD = this.platform.is('ipad');
      this.isAndroid = platform.is('android');
    console.log('Es adroid '+this.isAndroid);

    
    this.countInterval = setInterval(()=>{
      this.seconds++; if (this.seconds === 60) {this.seconds = 0; this.minutes++;
        if (this.minutes === 60) {this.minutes = 0; this.hours++;}}
        this.updateDisplay();
    }, 1000);

    this.fechaInicio = this.fechaIso.split('T')[0];
    let horaInit = this.fechaLocal.split(', ')[1];
    this.horaInicio = horaInit.split(' ')[0];
    console.log('fechaInicio '+this.fechaInicio+', Iso '+this.fechaIso+',local '+this.fechaLocal);

    let elCliente:any = localStorage.getItem('currentCliente');


    setTimeout(() => {
      this.isLoading = true;
      this.inicializarDatosDeUsuario();
    }, 600);
    setTimeout(() => {
      

      this.api.ObtenerCategorias(this.polizaPredeterminada.IdPlan).pipe(
      finalize(async () => {
      })
    ).subscribe(
      async (res) => {
        console.log('Las categorias ');
        console.dir(res)
        this.categorias = res;
        localStorage.setItem('lasCategorias', JSON.stringify(this.categorias));
        for (let index = 0; index < this.categorias.length; index++) {
          const element = this.categorias[index];

          if (index == 0) {
            this.categoriaSeleccionada = element.Categoria;
            const jsonDataCategoriaServicio = {
              "IdCategoria": element.Id,
              "IdPlan": this.polizaPredeterminada.IdPlan
            }
          
            console.log('Voy por los servicios');
            console.dir(jsonDataCategoriaServicio);
          
            this.api.ObtenerCategoriasPorServicios(jsonDataCategoriaServicio).pipe(
              finalize(async () => {
              })
            ).subscribe(
              async (res) => {
                console.log('Los servicios ');
                localStorage.setItem('categoria-emergencia', element.Id);
                this.servicios = res;
                localStorage.setItem('servicios', JSON.stringify(this.servicios));
              }
            )
          }
          
        }
      }
    )
    }, 900);
    
    
    let isType1:any = localStorage.getItem('coordType1') == 'true';

    if (isType1 && isType1==1) {
      
    }else{
    this.coordsHandler.marcarTipo(0);
    setTimeout(() => {
      this.coordsHandler.handleCoords(0, 0, 0, '', 0);
    }, 300);

    setTimeout(() => {
      let clave:any; let evaluacion:any; let elTipo:any;
      for (var i = 0; i < localStorage.length; i++){
      clave = localStorage.key(i);
      if (localStorage.key(i)?.indexOf('coordsType-') == 0) {
        evaluacion = localStorage.getItem(clave);
        console.log('El tipo de coordenadas '+localStorage.key(i)+' son las marcadas? '+evaluacion);
        if (evaluacion == 'true') {
          elTipo = clave.split('-')[1];
          this.tipoCoordenadas = parseInt(elTipo);

          if (this.tipoCoordenadas == 0) {
            this.actualDireccion = localStorage.getItem('direccionOrigen');
          }else{
          }
        }
      }
    }
    }, 600);
    }
    
    
  }

  ngOnInit() {
  }


  inicializarDatosDeUsuario() {
    setTimeout(() => {
      let elCliente:any = localStorage.getItem('currentCliente');
    this.user = JSON.parse(elCliente);
    console.log('Tengo arreglos de usuario ? '+this.user.length )

    if (this.user.Polizas) {
      this.polizaPredeterminada = this.user.Polizas[0];
      localStorage.setItem('polizaActual', JSON.stringify(this.polizaPredeterminada));


      let homeOrigen:boolean = localStorage.getItem('homeOrigen') == 'true';
    
        this.api.ServiciosPrincipalesFicohsa(753).pipe(
          finalize(async () => {
          })
        ).subscribe(
          async (res) => {
            console.log('Las categorias ');
            localStorage.setItem('categorias', JSON.stringify(res));
            console.dir(res)
            this.servicios = res;

            setTimeout(() => {
              if (homeOrigen==true) {
                $('#modalServiciosBoton').click();
              }else{
              }

              
            }, 100);
          }
        )

      this.mostrarPoliza = true;
    }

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
      if (this.polizas) {
        let homeOrigen:boolean = localStorage.getItem('homeOrigen') == 'true';
        if (homeOrigen==true) {
        }else{}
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

    
    if (this.user.Correos) {
      this.correos = this.user.Correos;
      if (this.correos[0]?.Correo) {
        this.correoActual = this.correos[0].Correo;  
      }else{
        this.correoActual = this.datosClienteApp.Correo;
      }
    }
    this.isLoading = false;
    }, 2000);
  }


  setMostrar(event:any){
    localStorage.setItem('nomostrar', event.detail.checked);
    console.log('El valor de muestra es '+this.nomostrar+', '+event.detail.checked);
  }

  /////////////////////////////////////////////////////////////////////////////////////
  ionViewDidEnter(){
    this.vehiculosArray = [];
    let homeOrigen:boolean = localStorage.getItem('homeOrigen') == 'true';
    
    
    this.fotos = [];

    if (homeOrigen==true) {
    }else{
      $('#loaderContainer').fadeIn();
      
    }

    setTimeout(() => {
      let categoriaCache:any = localStorage.getItem('categoria-emergencia');
      let servicioCache:any = localStorage.getItem('servicioId');
      let laPoliza:any = localStorage.getItem('polizaActual');
      let vehicles:any = localStorage.getItem('vehiculosArray');
      let actual:any = localStorage.getItem('vehiculoActual');
      let vehiculoActual:any = JSON.parse(actual);

      let carros:any = JSON.parse(vehicles);
      this.vehiculosArray = carros.Vehiculos;

      if (homeOrigen == true) {}
      else{
        $('#vehiculosArreglo').fadeIn();

        setTimeout(() => {
          for (let index = 0; index < this.vehiculosArray.length; index++) {
            const element = this.vehiculosArray[index];
            if (element.Id == vehiculoActual.Id) {
              $('.dato-vehiculo').eq(index).addClass('con-cobertura');
                $('.vehicle-label').eq(index).attr('style', 'color:white');
            }
          }
        }, 900);
        
      }
      

      console.log('Aca los tengo vehiculosArray ');
      console.dir(this.vehiculosArray);
      console.log('carros'); console.dir(carros.Vehiculos)

      let catId = parseInt(categoriaCache);
      let servId = parseInt(servicioCache);

      for (let index = 0; index < this.categorias.length; index++) {
        const element = this.categorias[index];
        if (element.Id == catId) {
          this.categoriaSeleccionada = element.Categoria;
        }
      }

      for (let index = 0; index < this.servicios.length; index++) {
        const element = this.servicios[index];
        if (element.Id == servId) {
          this.servicioSeleccionado = element.Nombre;
        }
      }
      
      let isNewAddress:boolean = localStorage.getItem('isNewAddress') == 'true';
      let mismoOrigen:boolean = localStorage.getItem('mismoOrigen') == 'true';
      
      let lasPolizas:any; let poliza:any; let polizaActual:any;
      let laCategoria:any; let serv:any; let servicioActual:any;
      
      setTimeout(() => {
        if (homeOrigen==true) {
        }else{
          
          setTimeout(() => {
            let fotios:any = localStorage.getItem('fotos');
            this.fotos = JSON.parse(fotios); 
            $('#loaderContainer').fadeOut();
            $('#loaderContainerNo').fadeIn();
          }, 2000);

          this.polizaPredeterminada = JSON.parse(laPoliza);
          this.actualDireccion = localStorage.getItem('nombreDireccionActual');
          poliza = localStorage.getItem('polizaActual');
          this.categoriaSeleccionada = localStorage.getItem('laCategoria');
          polizaActual = JSON.parse(poliza);
          this.api.ObtenerCategorias(this.vehiculoActual.RefPlanId).pipe(
            finalize(async () => {
            })
          ).subscribe(
            async (res) => {
              console.log('Las categorias ');
              localStorage.setItem('categorias', JSON.stringify(res));
              console.dir(res)
              this.categorias = res;
            }
          )

          this.mostrarPoliza = true;
          serv = localStorage.getItem('servicioActual');
          this.servicioActual = JSON.parse(serv);

          const jsonDataCategoriaServicio = {
            "IdCategoria": parseInt(categoriaCache),
            "IdPlan": this.polizaPredeterminada.IdPlan
          }
        
          console.log('Voy por los servicios');
          console.dir(jsonDataCategoriaServicio);
        
          this.api.ObtenerCategoriasPorServicios(jsonDataCategoriaServicio).pipe(
            finalize(async () => {
            })
          ).subscribe(
            async (res) => {
              this.servicios = res;
            }
          )

          this.servicioSeleccionado = this.servicioActual.Nombre;
          this.hayPoliza = true;
          this.hayCategoria = true;
          this.hayServicio = true;

          let carro:any = localStorage.getItem('vehiculoActual');
          if (carro) {
            this.vehiculoActual = JSON.parse(carro);
            this.elVehiculo = this.vehiculoActual.Marca+' '+this.vehiculoActual.Modelo+' '+this.vehiculoActual.Year;
            this.vehiculoEnPoliza = true;
            $('#vehiculoSeleccionadoInner').fadeIn();
          }
        }
      }, 1100);
      
      if (isNewAddress == true) {
        let newAddress = localStorage.getItem('newAddress');
        this.direccionActual.Direccion = newAddress;
      }else{
        this.coordsHandler.ubicarSinMapa();

        setTimeout(() => {
          let newAddress = localStorage.getItem('direccionOrigen');
          this.direccionActual.Direccion = newAddress;
        }, 1200);
      }
      
    }, 900);

    setTimeout(() => {
      console.log('ionViewDidEnter')
      let catId = localStorage.getItem('categoria-emergencia');
      let servId = localStorage.getItem('servicio-emergencia');
      let losServicios:any; let servicios:any=[]; let laPoliza:any; 
      let polizaActual:any;

      laPoliza = localStorage.getItem('polizaActual');
      polizaActual = JSON.parse(laPoliza);
  
      if (catId) {
        let idCat = parseInt(catId);
        for (let index = 0; index < this.categorias.length; index++) {
          const element = this.categorias[index];
          if (element.Id==idCat) {
            $('#categoriaId').select(element.Id);
            this.cattId = element.Id;

            const jsonDataCategoriaServicio = {
              "IdCategoria": this.cattId,
              "IdPlan": this.polizaPredeterminada.IdPlan
            }
          
            console.log('Voy por los servicios');
            console.dir(jsonDataCategoriaServicio);
          
            this.api.ObtenerCategoriasPorServicios(jsonDataCategoriaServicio).pipe(
              finalize(async () => {
              })
            ).subscribe(
              async (res) => {
                console.log('Los servicios ');
                localStorage.setItem('categoria-emergencia', this.cattId);
                this.servicios = res;

                if (servId) {
                  let idserv = parseInt(servId);
                  for (let index = 0; index < this.servicios.length; index++) {
                    const element = this.servicios[index];
                    if (element.Id==idserv) {
                      $('#servicioId').select(element.Id);
                      this.servvId = element.Id;
                      this.servicioActual = this.servicios[index];
                      localStorage.setItem('servicioId',  this.servvId);
                      localStorage.setItem('servicioActual', JSON.stringify(this.servicioActual))
                    }
                  }
                }

                localStorage.setItem('servicios', JSON.stringify(this.servicios));
                console.dir(res)
              }
            )

          }
        }
      }
      
    }, 3000);
  }

  goMap(){
    this.coordsHandler.marcarTipo(1);
    localStorage.setItem('coordType1', 'true');
    localStorage.setItem('fromEmergencia', 'true');
    this.router.navigateByUrl('/home-map', { replaceUrl: true });
  }

  handleScroll(ev: CustomEvent) {
    this.scrollValue = ev.detail.scrollTop;
    if (this.scrollValue > 530) {
      if (this.isIPAD==true) {
        $('#botonEnvio').addClass('boton-envio-ipad');
      }else{
        $('#botonEnvio').addClass('boton-envio');
      }
      $('#requestFooter').fadeIn();
    }else{
      $('#requestFooter').fadeOut();
    }
  }

  scrollToElement() {
    window.scrollTo({
      top: document.body.scrollHeight,
      behavior: 'smooth'
    });
  }

  goBack() {
    localStorage.setItem('esDeEmergencia', 'true');
    this.navCtrl.back();
  }

  handleModalImagen(index:any, Foto:any, canDelete:boolean){
    if (canDelete == true) {
      this.deleteThisPhoto(index);
    }else{
      this.openModalImagen(Foto.split(',')[1], 2, index, 'Foto a Eliminar');
    }
    
  }

  deleteThisPhoto(index:any){
      this.fotos.splice(index, 1);
  }

  async openModalImagen(foto:string, tipo:number, index:any, descripcion:any) {
    console.log('foto index'+index);
    
    console.log('openModalImagen');
    const modal = await this.myModal.create({
      component: ModalImagenPage,
      componentProps: { foto:foto, tipo:tipo, index:index, descripcion:descripcion, delete:true },
      breakpoints: [0, 0.3, 0.5, 0.8, 0.9, 1],
      initialBreakpoint: 1,
      cssClass: 'modal-imagen',
      canDismiss: this.canDismiss
    });
    
    setTimeout(() => {
      $('ion-modal').fadeIn('xslow');
      $('ion-modal').attr('style', '--height:100%; transition: height 0.25s ease-in;');
      
    }, 900);

    modal.onDidDismiss().then(() => {
      console.log('Modal cerrado');
      let newDescription:any = localStorage.getItem('newDescription');
      let descriptionIndex:any = localStorage.getItem('descriptionIndex');
      let daIndex = parseInt(descriptionIndex);

      
      this.fotos[daIndex].Descripcion = newDescription;
      $('.chip-descripcion').eq(daIndex).text(newDescription);

      localStorage.setItem('fotos', JSON.stringify(this.fotos));
    });

    setTimeout(() => {}, 6000);
    await modal.present();
    
  }

  async cancelarSolicitud() {
    const alert = await this.alert.create({
      header: 'ASISTENCIAS HN',
      message: 'Regresar a inicio? Se cancelará la solicitud.',
      buttons: [
      {
        text: 'Continuar',
        role: 'cancel'
      },
      {
        text: 'Sí, Regresar',
        role: 'confirm',
        handler: () => { this.cancelar() }
      }
      ]
    });
    alert.present();
  }

  cancelar() {
    this.goBack();
  }

  goProfile() {
    this.router.navigateByUrl('/profile');
  }


goPhotos(){
  localStorage.setItem('esSolicitud', 'true');
  this.router.navigateByUrl('/cargar-archivos');
}

savePhotos(idAtencion:any){
  this.fotoData = [];
    
    if (this.fotos.length > 0) {
      for (let index = 0; index < this.fotos.length; index++) {
        const element = this.fotos[index];

        this.fotoData = [{
          Foto: element.Foto?.split(',')[1],
          IdAtencion: idAtencion,
          RefTipoFotoId: element.IdTipo,
          NombreFirmante: element.NombreFirmante,
          Descripcion: element.Descripcion,
          FechaFirma: element.Fecha
        }]

        
        this.api.GuardarFotos(this.fotoData).pipe( 
          finalize(async ()=>{
            if (index == (this.fotos.length-1)) {
            }
          })
        ).subscribe(
          async (res) =>{
              let codigo = res.status;
              if (index == (this.fotos.length-1)) {
                $("#imagenesConteo").fadeOut("slow");
                $("#buttonCancelImage").fadeOut("slow");
                $("#buttonSubmit").fadeOut("slow");
                $("#imagenesSubidas").fadeIn("xslow");
                $("#buttonMore").fadeIn("xslow");

              }
          },
          async (res) => {
            let codigo = res.status;
            this.toaster.presentToastNoButtons(codigo, 'top', 'fotos');
          }
        )

        /**/
      
        console.log("Data de una fotografia ");
          console.dir(this.fotoData);

          if (index==(this.fotos.length-1)) {
            localStorage
          }
      }
    }
}

async openModalPolizas(polizas:any, tipo:any) {
  console.log('openModalPolizas Ahora');
  console.dir(polizas)

  

  const modal = await this.myModal.create({
    component: ModalPolizasPage,
    componentProps: {polizas:polizas, tipo:tipo, origen:2},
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
    this.hayPoliza = true;
    this.mostrarPoliza = true;
    console.log('Modal cerrado');
    console.log('Mi modal envía : '+localStorage.getItem('currentIndicator'));
    let indicadorIndex = localStorage.getItem('currentIndicator');
    let laPoli:any = localStorage.getItem('polizaActual');
    this.polizaActual = JSON.parse(laPoli);
    this.polizaPredeterminada = JSON.parse(laPoli);
    
    

    this.api.ObtenerCategorias(this.vehiculoActual.RefPlanId).pipe(
      finalize(async () => {
      })
    ).subscribe(
      async (res) => {
        console.log('Las categorias ');
        localStorage.setItem('categorias', JSON.stringify(res));
        console.dir(res)
        this.categorias = res;
      }
    )
    if (indicadorIndex == '0') {}
  });

  return await modal.present();

  
  
}

setCategoryStyle(){
  setTimeout(() => {
    for (let indexC = 0; indexC < this.categorias.length; indexC++) {
      const element = this.categorias[indexC];
      if (element.EnPlan == 0) {
        $('.alert-radio-button').eq(indexC).attr('style', 'background:var(--primaryColor);border:1px solid white;');
        $('.alert-radio-label').eq(indexC).attr('style', 'color: white;');
        $('.alert-radio-icon').eq(indexC).attr('style', 'color: white; fill: white;');  
      }else{
        $('.alert-radio-label').eq(indexC).attr('style', 'color: black;');
      }
    }
    
    this.openModalTipoAsistencia(this.categorias);
  }, 900);
  
}

setServiceStyle(){
  setTimeout(() => {
    for (let indexC = 0; indexC < this.servicios.length; indexC++) {
      const element = this.servicios[indexC];
      console.log('El servicio '+element.Nombre+', en plan? '+element.EnPlan)
      if (element.EnPlan == 0) {
        $('.alert-radio-button').eq(indexC).attr('style', 'background:var(--primaryColor);border:1px solid white;');
        $('.alert-radio-label').eq(indexC).attr('style', 'color: white;');
        $('.alert-radio-icon').eq(indexC).attr('style', 'color: white; fill: white;');  
      }else{
        $('.alert-radio-label').eq(indexC).attr('style', 'color: black;');
      }
    }
    
  }, 900);
}


async openModalTipoServicio(servicios:any, categoriaSeleccionada:any){
  console.log('openModalTipoServicio');
  this.canDismiss = false;
    const modal = await this.myModal.create({
      component: ModalTipoServicioPage,
      componentProps: {servicios:servicios, categoriaSeleccionada:categoriaSeleccionada},
      breakpoints: [0, 0.3, 0.5, 0.8, 0.9, 1],
      initialBreakpoint: 1,
      canDismiss: this.canDismiss,
      cssClass: 'modal-aceptar'
    });
    
    setTimeout(() => {
      $('ion-modal').fadeIn('xslow');
      $('ion-modal').attr('style', '--height:100%; transition: height 0.25s ease-in;');
    }, 900);
    
    setTimeout(() => {}, 6000);

    modal.onDidDismiss().then(() => {
      this.hayServicio = true;
      let servId:any = localStorage.getItem('servicioId');
      let servicioId = parseInt(servId);

      const arregloPoliza = {
        IdUsuario: this.user.UserId,
        IdServicio: servicioId
      }

      console.log('arregloPoliza')
      console.dir(arregloPoliza)

      setTimeout(() => {
        this.api.ObternerVehiculosClienteFicohsa(arregloPoliza).pipe(
          finalize(async () => {
          })
        ).subscribe(
          async (res) => {
            this.isLoading = false;
          },
          async (error) => {
                this.isLoading = false;
          }
        )
      }, 300);

      setTimeout(() => {
        this.setServicio(servId);

        let vehicles:any = localStorage.getItem('vehiculosArray');
        let carros:any = JSON.parse(vehicles);

        if (![32, 34, 66, 68, 69, 70, 71, 89, 90, 91, 99, 111, 113, 121, 126, 191, 198, 199, 202, 205, 217, 218, 219, 220, 221, 222, 223, 225, 226, 227, 228, 229, 230, 231].includes(servicioId)) {
          this.vehiculosArray = carros.Vehiculos;
        }else{
          this.vehiculosArray = [];
        }
        

        $('#vehiculosArreglo').fadeIn();
        
        console.log('Recargado los vehiculos ');
        console.dir(this.vehiculosArray);

        
      }, 600);
      
    })
  return await modal.present();
}

async openModalTipoAsistencia(categorias:any) {
    console.log('openModalTipoAsistencia');
    const modal = await this.myModal.create({
      component: ModalTipoAsistenciasPage,
      componentProps: {categorias:categorias},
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
      this.hayCategoria = true;
      console.log('Modal cerrado');
      console.log('Mi modal envía : '+localStorage.getItem('currentIndicator'));
      let idCat:any = localStorage.getItem('tipoAsistenciaId');
      let idCategoriaActual = parseInt(idCat);

      for (let index = 0; index < this.categorias.length; index++) {
        const element = this.categorias[index];
        if (element.Id == idCategoriaActual) {
          this.EnPlan = element.EnPlan;
          this.categoriaSeleccionada = element.Categoria;
          // Para Ficohsa se restringirán servicios En Plan unicamente
          // Para Help normal se ofrecerá el servicio pero a precio normal sin cobertura
          
            const jsonDataCategoriaServicio = {
              "IdCategoria": idCategoriaActual,
              "IdPlan": this.polizaPredeterminada.IdPlan
            }
          
            console.log('Voy por los servicios');
            console.dir(jsonDataCategoriaServicio);
          
            this.api.ObtenerCategoriasPorServicios(jsonDataCategoriaServicio).pipe(
              finalize(async () => {
              })
            ).subscribe(
              async (res) => {
                console.log('Los servicios ');
                localStorage.setItem('categoria-emergencia', idCat);
                localStorage.setItem('laCategoria', this.categoriaSeleccionada);
                this.servicios = res;
                localStorage.setItem('servicios', JSON.stringify(this.servicios));
                this.servicioActual = this.servicios[0];
                console.dir(res)
              }
            )

        }
      }
    });

    return await modal.present();

    
    
  }

setCategoria(event:any){
  
  console.log('Categoria Data '+this.cattId);
  console.dir(event);

  let idCategoriaActual:any;
  idCategoriaActual = event.detail.value;

  for (let index = 0; index < this.categorias.length; index++) {
    const element = this.categorias[index];
    if (element.Id == idCategoriaActual) {
      this.EnPlan = element.EnPlan;
      this.categoriaSeleccionada = element.Categoria;
      if (this.EnPlan == 0) {
        this.servicios = [];
        this.servicioActual = [];
      }else{
        const jsonDataCategoriaServicio = {
          "IdCategoria": idCategoriaActual,
          "IdPlan": this.polizaPredeterminada.IdPlan
        }
      
        console.log('Voy por los servicios');
        console.dir(jsonDataCategoriaServicio);
      
        this.api.ObtenerCategoriasPorServicios(jsonDataCategoriaServicio).pipe(
          finalize(async () => {
            //this.isLoading = false;
          })
        ).subscribe(
          async (res) => {
            console.log('Los servicios ');
            localStorage.setItem('categoria-emergencia', idCategoriaActual);
            this.servicios = res;
            localStorage.setItem('servicios', JSON.stringify(this.servicios));
            this.servicioActual = this.servicios[0];
            this.servicioSeleccionado = this.servicioActual.Nombre;
            console.dir(res)
          }
        )
      }
    }
  }
  
}

setServicio(servicioActualEmergenciaId:any){
  let servsCost:any = localStorage.getItem('ServiciosConCostoFicohsa');
    this.ServiciosConCostoFicohsa = JSON.parse(servsCost);

//alert(![32, 34, 66, 68, 69, 70, 71, 89, 90, 91, 99, 111, 113, 121, 126, 191, 198, 199, 202, 205, 217, 218, 219, 220, 221, 222, 223, 225, 226, 227, 228, 229, 230, 231].includes(servicioActualEmergenciaId));

/*
  if ([32, 34, 66, 68, 69, 70, 71, 89, 90, 91, 99, 111, 113, 121, 126, 191, 198, 199, 202, 205, 217, 218, 219, 220, 221, 222, 223, 225, 226, 227, 228, 229, 230, 231].includes(servicioActualEmergenciaId)) {
          
          this.serviciosArray = this.ServiciosConCostoFicohsa;
    }else{
          this.serviciosArray = this.servicios;
    }
*/

  setTimeout(() => {
    this.serviciosArray = this.servicios.concat(this.ServiciosConCostoFicohsa);

    console.log('serviciosArray');
    console.dir(this.serviciosArray)
    
    

    if (servicioActualEmergenciaId) {
      let idserv = parseInt(servicioActualEmergenciaId);
      for (let index = 0; index < this.serviciosArray.length; index++) {
        const element = this.serviciosArray[index];
        if (element.Id==idserv) {
            servicioActualEmergenciaId = element.Id;
            this.servicioActual = this.serviciosArray[index];
            this.servicioSeleccionado = this.servicioActual.Nombre;

            localStorage.setItem('servicioId',  servicioActualEmergenciaId);
            localStorage.setItem('servicioActual', JSON.stringify(this.servicioActual))
          

            let poli:any = localStorage.getItem('polizaActual');
            let polizaActual = JSON.parse(poli);

            let categoriaId:any = localStorage.getItem('categoria-emergencia');
            let idCategoria = parseInt(categoriaId);
            let lasCats:any = localStorage.getItem('categorias');
            let categorias = JSON.parse(lasCats);

            for (let index = 0; index < categorias.length; index++) {
              const element = categorias[index];
              if (idCategoria==element.Id) {
                this.laCategoria = element.Categoria;
              }
            }

        }
      }
  
    }
  }, 300);
  
}

getVehiculo(vehiculo:any, indexSeleccionado:any){
  let vehiculosContenedor:any = document.getElementsByClassName('dato-vehiculo');
  localStorage.setItem('vehiculoActual', JSON.stringify(vehiculo));
  localStorage.setItem('vehiculoId', vehiculo.Id);
  console.log('getVehiculo'); console.dir(vehiculo);
  for (let index = 0; index < vehiculosContenedor.length; index++) {
    const element = vehiculosContenedor[index];
    $('.dato-vehiculo').eq(index).removeClass('con-cobertura');
    $('.vehicle-label').eq(index).attr('style', 'color:gray');
  }

  setTimeout(() => {
    $('.dato-vehiculo').eq(indexSeleccionado).addClass('con-cobertura');
    $('.vehicle-label').eq(indexSeleccionado).attr('style', 'color:white');
   
  }, 300);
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
      for (let index = 0; index < vehiculos.length; index++) {
        const element = vehiculos[index];
        if (element.Id == vehiculoId) {
          this.vehiculoActual = element;
          localStorage.setItem('vehiculoActual', JSON.stringify(this.vehiculoActual));
          this.vehiculoEnPoliza = true;
          this.elVehiculo = this.vehiculoActual.Marca+' '+this.vehiculoActual.Modelo+' '+this.vehiculoActual.Year;
          $('#vehiculoSeleccionadoInner').fadeIn();
        }
      }
    });

    return await modal.present();
  }

updateDisplay(): void {
  this.conteoDeTiempo = 
    `${this.hours.toString().padStart(2, '0')}:${this.minutes.toString().padStart(2, '0')}:${this.seconds.toString().padStart(2, '0')}`;
}

hadleSend(){}

cerrarSaludo(){
  $('#chipInfoVehiculo').addClass('chip-info-vehiculo');
  $('#chipInfoVehiculo').addClass('sludo-out');
  $('#chipInfoVehiculo').removeClass('saludo-in');
}

abrirSaludo(){
  $('#chipInfoVehiculo').removeClass('chip-info-vehiculo');
  $('#chipInfoVehiculo').removeClass('sludo-out');
  $('#chipInfoVehiculo').addClass('saludo-in');
}

validateForm(){
  this.faltaAun = [];
  this.isLoading = true;
  $('#loaderSpinner').fadeIn();
  $('#spinFooter').fadeIn();
  $('#loaderViewSubmit').fadeIn();
  let esNuevaDireccion = localStorage.getItem('esNuevaDireccion') == 'true';
  let laLatitudDestino:any; let laLongitudDestino:any; let latitudOrigenDestino:any; let longitudOrigenDestino:any;
  let direccionOrigen:any; let PolizaExterna:any;
  let direccionDestino:any;// localStorage.setItem('direccionDestino', nombreLugar);
  let esDestino = localStorage.getItem('esDestino') == 'true';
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

  console.log('polizaPredeterminada');
  console.dir(this.polizaPredeterminada);

  this.hayPoliza = (this.polizaPredeterminada.IdPlan != null && this.polizaPredeterminada.IdPlan != undefined && this.polizaPredeterminada.IdPlan != 0 && this.polizaPredeterminada.IdPlan != '' && this.polizaPredeterminada.IdPlan != undefined);
  
  if (this.hayPoliza == false) {
    this.faltaAun.push(1);
  }

  if (this.hayServicio == false) {
    this.faltaAun.push(1);
  }

  setTimeout(() => {
    console.log('Step 1')
    let isFirst:any = localStorage.getItem('isFirstLocation') == 'true';
    let esBusqueda:any = localStorage.getItem('esBusqueda') == 'true';
    let latEnvio:any; let lngEnvio:any; let late:any; let long:any;

    let esteMomento:any = new Date().toISOString().split('T')[0]; let fechaAccidente:any;
    let isNewDate = localStorage.getItem('isNewDate') == 'true';
    this.fechaInicio2 = new Date().toISOString();
    let ciudadId:any; let deptoId:any; let vehiculoId:any;

    console.log('Step 2')
    if (this.direccionActual) {
      if (this.direccionActual.IdCiudad == null || this.direccionActual.IdCiudad == undefined || this.direccionActual.IdCiudad == 0) {
        ciudadId = 0
      }else{
        ciudadId = this.direccionActual.IdCiudad;
      }

      if (this.direccionActual.IdDepartamento == null || this.direccionActual.IdDepartamento == undefined) {
        deptoId = 0
      }else{
        deptoId = this.direccionActual.IdDepartamento;
      }
    }else{
        deptoId = 0
        ciudadId = 0;
      }

      console.log('Step 3')
      let vehiculoIdi:any = localStorage.getItem('vehiculoId');
    
      if (vehiculoIdi == null || vehiculoIdi == undefined) {
      vehiculoId = 0
      }else{
        vehiculoId = parseInt(vehiculoIdi);
      }
 

    console.log('Step 4')
   let idServicio:any;
    if (this.servicioActual.Id == null || this.servicioActual.Id == undefined || this.servicioActual.Id == '') {
      let servId:any = localStorage.getItem('servicioId');
      idServicio = parseInt(servId);
    }else{
      idServicio = parseInt(this.servicioActual.Id);
    }


    console.log('Step 5')
    let clave:any; let evaluacion:any; let elTipo:any;
      for (var i = 0; i < localStorage.length; i++){
      clave = localStorage.key(i);
      if (localStorage.key(i)?.indexOf('coordsType-') == 0) {
        evaluacion = localStorage.getItem(clave);
        console.log('El tipo de coordenadas '+localStorage.key(i)+' son las marcadas? '+evaluacion);
        if (evaluacion == 'true') {
          elTipo = clave.split('-')[1];
          this.tipoCoordenadas = parseInt(elTipo);

          if (this.tipoCoordenadas == 1) {
            late = localStorage.getItem('latitudOrigenBusqueda');
            long = localStorage.getItem('longitudOrigenBusqueda');
            latEnvio = parseFloat(late);
            lngEnvio = parseFloat(long);
          }else{
            late = localStorage.getItem('latitudOrigen');
            long = localStorage.getItem('longitudOrigen');
            latEnvio = parseFloat(late);
            lngEnvio = parseFloat(long);
          }
        }
      }
    }


    setTimeout(() => {
      let evaluacion:boolean = (direccionOrigen==undefined || direccionOrigen == null || direccionOrigen == '');

      if (this.faltaAun.length == 0) {

        let esNuevaDireccion = localStorage.getItem('esNuevaDireccion') == 'true';
        
        if(evaluacion == true){
          if (esNuevaDireccion == true) {
            direccionOrigen = localStorage.getItem('nombreDireccionActual');
          }else{
            direccionOrigen = localStorage.getItem('direccionActual');
          }
        
      }

      setTimeout(() => {
          this.jsonEmergencia = {
          "Poliza": this.polizaPredeterminada.Poliza,//loCal storage seleccion // select || predet || ""
          "Certificado": this.polizaPredeterminada.Certificado,//local storage seleccion // select || predet || ""
          "RefIdentificacionTipo": this.identidades.IdTipoIdentificacion,//local storage seleccion // select || predet || ""
          "Identificacion": this.identidades.NumeroIdentificacion,//local storage
          "TelefonoOrigen": this.datosClienteApp.Celular,//local storage
          "Cliente": this.datosGenerales.Nombre,//local storage
          "RefTipoServicioId":idServicio,//seleccion pantalla // select || predet || ""
          "FechaInicio": this.fechaInicio,// servidor time now
          "RefAgenteId": 1, // en duro
          "RefClienteId": this.datosGenerales.Id,// local stoge
          "RefCiudadId": ciudadId,// en duro
          "RefColoniaId": 0,// en duro
          "IdPoliza": this.polizaPredeterminada.Id,// local storage seleccion
          "Direccion": direccionOrigen,
          "Observaciones": "",// en duro
          "LatitudCliente": latEnvio,// gps now
          "LongitudCliente": lngEnvio,// gps now
          "TelefonoReportante": this.datosClienteApp.Celular,// local storage
          "PersonaReporta": this.datosGenerales.Nombre,//local storage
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
          "RefDepartamentoId": deptoId,// en duro
          "RefMunicipioId": 0,// en duro
          "Deducible": 0,// en duro
          "Moneda": "Lempiras",// en duro
          "CorreoCliente": this.datosClienteApp.Correo,// en duro
          "RefPaisIdDestino": 0,// en duro
          "RefCiudadIdDestino": 0,// en duro
          "RefDepartamentoIdDestino": 0,// en duro
          "RefMunicipioIdDestino": 0,// en duro
          "RefColoniaIdDestino": 0,// en duro
          "LatitudDestino": "",// en duro
          "LongitudDestino": "",// en duro
          "FechaInicio2": new Date().toISOString(),// time now
          "IdAutomovil": vehiculoId,// en duro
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
        /**/

        console.log('jsonEmergencia');
        console.dir(this.jsonEmergencia);
      }, 300);

      

      setTimeout(() => {
        
        this.api.CrearExpediente(this.jsonEmergencia).pipe(
          finalize(async () => {
          })
        ).subscribe(
          async (res) => {
          }
        )

      }, 800);

      setTimeout(() => {
        
      }, 2000);

      setTimeout(() => {

        let idAtencionN:any = localStorage.getItem('nAtencionId');
        this.isLoading = false;
        this.openModalResultado(idAtencionN);

          console.log('respuesta creando expediente');
            console.log(idAtencionN);
            $('#loaderViewSubmit').fadeOut();
            localStorage.setItem('atencion-'+idAtencionN, 'Creada');
            this.savePhotos(idAtencionN);
  
            let CLTORIGEN:any = localStorage.getItem('CLT_ORIGEN');
            let CLTDESTINO:any = localStorage.getItem('CLT_DESTINO');
            if (CLTORIGEN && CLTDESTINO) {
              let CLT_ORIGEN = JSON.parse(CLTORIGEN);
              let CLT_DESTINO = JSON.parse(CLTDESTINO);
  
              this.coordenadasArray.push(
                {
                  Latitud: latEnvio,
                  Longitud: lngEnvio,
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
                      //this.isLoading = false;
                    })
                  ).subscribe(
                    async (res) => {
                      console.log(res);
                      localStorage
                    }
                  )
                /**/
                }
              }, 1800);
  
              let latlngOrigen:any; let latlngDestino:any;
              latlngOrigen = { lat: CLT_ORIGEN.Latitud, lng: CLT_ORIGEN.Longitud };
              latlngDestino = { lat: CLT_DESTINO.Latitud, lng: CLT_DESTINO.Longitud };
  
              setTimeout(() => {
                console.log('coordenadasArray');
                console.dir(this.coordenadasArray)
              }, 500);
            }
  
        }, 2000);
  
        
      }else{
        this.isLoading = false;
      }
      
    }, 1000);

    console.log('Step 6')


  }, 600);
}

async openModalResultado(res: any) {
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

async openModalLoader() {
  console.log('openModalLoader');
  const modal = await this.myModal.create({
    component: ModalLoaderPage,
    componentProps: {},
    breakpoints: [0, 0.3, 0.5, 0.8, 0.9, 1],
    initialBreakpoint: 1,
    cssClass: 'transparent-modal'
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

}
