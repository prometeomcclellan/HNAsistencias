import { Router } from '@angular/router';
import { ApiService } from './../../services/api.service';
import { alert } from 'ionicons/icons';
import { IonModal, ModalController } from '@ionic/angular';
import { Component, OnInit, ViewChild } from '@angular/core';
import * as $ from 'jquery';
import { finalize } from 'rxjs';
import { colorEstadosAtenciones } from 'src/app/interfaces/variables';

@Component({
  selector: 'app-modal-search',
  templateUrl: './modal-search.page.html',
  styleUrls: ['./modal-search.page.scss'],
})
export class ModalSearchPage implements OnInit {
  @ViewChild(IonModal, { static: true }) modal!: IonModal;
  isLoading: boolean = false;  atenciones: any;  lasAtenciones: any;
  results: any;  fHora: any;  atIndex: any;  elCliente: any;  elServicio: any;
  elColorEstado: any;  datosDeAtencion: any = [];  esClienteCompleto: boolean = false;

  constructor(private miModal:ModalController, private api:ApiService, private router:Router) {
    this.getAtenciones();
   }

  ngOnInit() {
  }

  async getAtenciones() {
    let resultados:any = localStorage.getItem('results');
    this.isLoading = true;
    if (resultados) {
      this.results = JSON.parse(resultados);
      this.atenciones = JSON.parse(resultados);

      if (this.atenciones) {
        let products = this.atenciones.sort((a: { Id: number; },b: { Id: number; })=> b.Id-a.Id);

      if (products.length > 0) {
        /*
        for (let index = 0; index < products.length; index++) {
          const element = products[index];
          //console.log(element.Fecha)
          let fechaFormateada = this.formatearFecha(element.Fecha);
          this.results[index].Fecha = fechaFormateada.fechaF;
          this.results[index].Hora = fechaFormateada.horaF;

          if (index == (products.length-1)) {}
        }
        */

        setTimeout(() => {
          const atencionesIds = document.getElementsByClassName('atencion-id');
          let IdEstado:any; let ColorEstado:any;
          //alert(atencionesIds.length)  
          if (this.atenciones) {
            for (let index = 0; index < this.atenciones.length; index++) {
              const element = this.atenciones[index];
              IdEstado = element.IdEstado;

              for (let indexC = 0; indexC < colorEstadosAtenciones.length; indexC++) {
                const elementC = colorEstadosAtenciones[indexC];
                if (elementC.id == IdEstado) {
                  ColorEstado = colorEstadosAtenciones[indexC].color;
                  $('.atencion-id').eq(index).attr('style', 'background:'+ColorEstado);
                  if (IdEstado == 1) {
                    //atencionesIds[index].setAttribute('style', 'height: 18px; border-radius:30px; border: 1px solid '+ColorEstado+'; color: brown');
                  }else{
                    //atencionesIds[index].setAttribute('style', 'height: 18px; border-radius:30px; border: 1px solid '+ColorEstado+'; color: '+ColorEstado);
                  }
                  
                }
              }
              
            }
          }
          
        }, 1000);

        this.atenciones.forEach((item: { IdAtencion: any; Cliente: any; Servicio: any; ColorEstado: any; }) => {
          this.atIndex = item.IdAtencion;
          this.elCliente = item.Cliente;
          this.elServicio = item.Servicio;
          this.elColorEstado = item.ColorEstado;
        });
      }else{

      }
      }
    }
    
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

  dismissModal(){
    this.modal.canDismiss = true;
    console.log('jue '+this.modal.canDismiss)
    if (this.modal) {
      this.modal.dismiss();
    }
  }

  handleInput(event:any) {
    const query = event.target.value.toLowerCase();

    if (query == '') {
      setTimeout(() => {
        const atencionesIds = document.getElementsByClassName('atencion-id-search');
        //alert(atencionesIds.length)  
        
          for (let index = 0; index < this.atenciones.length; index++) {
            const element = this.atenciones[index];
            atencionesIds[index].setAttribute('style', 'color:'+element.ColorEstado);
          }  
        
        
      }, 900);
    }
    
    if (this.atenciones) {
      this.results = this.atenciones.filter((d: { Cliente: string; Fecha: { toString: () => string; }; IdAtencion: { toString: () => string; }; }) => 
        d.Cliente.toLowerCase().indexOf(query) > -1 ||
        d.Fecha.toString().toLowerCase().indexOf(query) > -1 ||
        d.IdAtencion.toString().toLowerCase().indexOf(query) > -1
      );
  
      setTimeout(() => {
        const atencionesIds = document.getElementsByClassName('atencion-id-search');
        //alert(atencionesIds.length)  
        if (this.atenciones && (this.results.length == this.atenciones.length)) {
          for (let index = 0; index < this.atenciones.length; index++) {
            const element = this.atenciones[index];
            atencionesIds[index].setAttribute('style', 'color:'+element.ColorEstado);
          }  
        }
        
      }, 400);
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
    this.dismissModal();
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

  cancelSearch(){
    console.log('Hey vo cancel')
  }

}
