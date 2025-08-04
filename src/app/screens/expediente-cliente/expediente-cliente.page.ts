import { Router } from '@angular/router';
import { ApiService } from './../../services/api.service';
import { Api } from './../../environments/api';
import { Component, OnInit } from '@angular/core';
import { ModalController, NavComponentWithProps, NavController } from '@ionic/angular';
import { ModalIndicadoresPage } from 'src/app/Modales/modal-indicadores/modal-indicadores.page';
import * as $ from 'jquery';
import { finalize } from 'rxjs';
import { ModalPolizasPage } from 'src/app/Modales/modal-polizas/modal-polizas.page';
import { seguimientosEstados } from 'src/app/interfaces/variables';
import { CoordsHandlerService } from 'src/app/services/coords-handler.service';
@Component({
  selector: 'app-expediente-cliente',
  templateUrl: './expediente-cliente.page.html',
  styleUrls: ['./expediente-cliente.page.scss'],
})
export class ExpedienteClientePage implements OnInit {
  fechaServicio:any= new Date().toLocaleString(); servicioCategoria:any;
  latNlng: any;  lugarOrigen: string |undefined;  agente: string |undefined;  proveedor: string |undefined;
  poliza:any; certificado:any; atencionExpediente:any = [];
  misPolizas: any = []; idAtencion:any;  fechaSolicitud: any;  horaSolicitud: any;
  elExpediente: any = [];  fechaAsignacion: any;   horaAsignacion: any;  user: any = [];
  datosGenerales: any = [];  DatosClienteApp: any = [];  identidades: any = [];  polizas: any = [];
  polizaPredeterminada: any = [];  telefonos: any = [];  datosClienteApp: any = [];  direcciones: any = [];
  direccionActual: any = [];  vehiculosArray: any = [];  vehiculoActual: any = [];  correos: any = [];
  estadoId: any;  estadosSeguimiento: any = []; atencionEstado:any;
  esSolicitud: boolean = false; seguimientosArray:any = [];
  
  constructor(private myModal: ModalController, private api:ApiService, private router:Router,
    private navCtrl:NavController, private coordsHandler:CoordsHandlerService) {
      this.estadosSeguimiento = seguimientosEstados;
      this.atencionEstado = localStorage.getItem('estadoAtencion');
      let idEstado = parseInt(this.atencionEstado);

      if (idEstado == 1) {
        this.esSolicitud = true;
      }else{
        this.esSolicitud = false;
      }

    let atencionId:any = localStorage.getItem('idAtencion');
    this.idAtencion = parseInt(atencionId);
    let todas:any = localStorage.getItem('atencionesTodas');
    let atencionesTodas = JSON.parse(todas);

    let polizas:any = localStorage.getItem('misPolizas');
    this.misPolizas = JSON.parse(polizas);

    let elCliente:any = localStorage.getItem('currentCliente');
    this.user = JSON.parse(elCliente);
    this.datosGenerales = this.user.DatosGeneral[0];
    this.DatosClienteApp = this.user.DatosClienteApp[0];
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

    let identidadCliente = this.identidades.NumeroIdentificacion;

    for (let index = 0; index < atencionesTodas.length; index++) {
      const element = atencionesTodas[index];
      if (element.Id == this.idAtencion) {
        this.api.ValidaAtencionEstado(this.idAtencion).pipe(
      finalize(async () => {
          })
        ).subscribe(
          (res) => {
            
          }
        )
      }
    }

    this.api.ObtenerSeguimientoAtencion(this.idAtencion).pipe(
      finalize(async () => {
      })
    ).subscribe(
      (res) => {
        console.log('Listado de seguimientos ');
        console.dir(res);
        
      }
    )

    setTimeout(() => {
      let segs:any = localStorage.getItem('losSeguimientos-'+this.idAtencion);
      this.seguimientosArray = JSON.parse(segs);
      console.log('MIs seguimientos ahora son ');
      console.dir(this.seguimientosArray)
    }, 900);

    this.api.SinestralidadCliente(identidadCliente).pipe(
      finalize(async () => {
      })
    ).subscribe(
      (res) => {
        for (let index = 0; index < res.length; index++) {
          const element = res[index];
          if (element.Id == this.idAtencion) {
            this.estadoId = element.IdEstado;
            // /api/Cliente/ObtenerSeguimientoAtencion
          }
        }
      }
    )

    this.api.Expediente(this.idAtencion).pipe(
      finalize(async () => {
      })
    ).subscribe(
      (res) => {
        this.elExpediente = res;
        console.log('Tengo mi expediente');
        console.dir(this.elExpediente);
        this.agente = this.elExpediente[0].datosAtencio[0].AgenteProveedor;
        this.proveedor = this.elExpediente[0].datosAtencio[0].NombreProveedor;
        this.fechaAsignacion = new Date(this.elExpediente[0].datosAtencio[0].FechaInicio).toLocaleString('es-ES', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
          }
        );

        this.horaAsignacion = this.elExpediente[0].datosAtencio[0].TiempoAsignacion;
      }
    )

    const coordenadasJson = {
      IdAtencion: this.idAtencion,
      Tipo: null
    }

    this.api.VectorGpsAtencion(coordenadasJson).pipe(
      finalize(async () => {
      })
    ).subscribe(
      (res) => {
        console.log('Las coordenadas');
        console.dir(res)
        this.latNlng = 'Latitud : '+res[0].Latitud+', Longitud : '+res[0].Longitud;
        localStorage.setItem('bitacoraLatitud', res[0].Latitud);
        localStorage.setItem('bitacoraLongitud', res[0].Longitud);
      }
    )

    if (atencionesTodas) {
      console.log('Mis atenciones todas');
      console.dir(atencionesTodas)

      for (let index = 0; index < atencionesTodas.length; index++) {
        const element = atencionesTodas[index];
        console.log('element todas '); console.dir(element);
        if (element.Id == this.idAtencion) {
          this.atencionExpediente = element;
          localStorage.setItem('botacoraDireccion', this.atencionExpediente.Direccion);
          this.fechaSolicitud = new Date(element.Fecha).toLocaleString('es-ES', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
          });
          this.horaSolicitud = new Date(element.Fecha).toLocaleTimeString();
        }
        
        
      }
    }

    /*
    this.servicioCategoria = 'GRUA LIVIANA POR ACCIDENTE O AVERIA';
    this.latNlng = 'Latitud : 14.179370610829622, Longitud :  -87.05214216369257';
    this.lugarOrigen = 'Colonia Hato de Enmedio, Sector 4, bloque 1, Apartamento San Andr´s';
    this.agente = 'Saul Maradiaga';
    this.proveedor = 'Interamericana de Seguros Ficohsa';

    this.poliza = 'Interamericana de Seguros Plan';
    this.certificado = 'CERT0987654321'
    */
   }

  ngOnInit() {
  }

  SeguimientoAtencion(){
    this.api.ObtenerSeguimientoAtencion(this.idAtencion).pipe(
      finalize(async () => {
      })
    ).subscribe(
      (res) => {
        console.log('Listado de seguimientos ');
        console.dir(res);
        this.seguimientosArray = res;
        
      }
    )
  }

  async openModalIndicators(indicatorIndex:any) {
  setTimeout(async () => {
    console.log('openModalIndicators con el index'+indicatorIndex);
    const modal = await this.myModal.create({
      component: ModalIndicadoresPage,
      componentProps: {},
      breakpoints: [0, 0.3, 0.5, 0.8, 0.9, 1],
      initialBreakpoint: 0.9,
      cssClass: 'modal-indicators'
    });
    
    setTimeout(() => {
      $('ion-modal').fadeIn('xslow');
      $('ion-modal').attr('style', '--height:100%; transition: height 0.25s ease-in;');
    }, 900);

    modal.onDidDismiss().then(() => {
    });

    return await modal.present().then(() => {
        console.log('Modal mostrado');
    });;
  }, 1200);
    
  }

  goMap(){
    this.coordsHandler.marcarTipo(2);
    localStorage.setItem('fromExpediente', 'true');
    this.router.navigateByUrl('/home-map', { replaceUrl: true });
  }

  async openModalPolizas(polizas:any, tipo:any) {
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
      console.log('Mi modal envía : '+localStorage.getItem('currentIndicator'));
    });

    return await modal.present();

    
    
  }

  goBack() {
    this.navCtrl.back();
  }

}
