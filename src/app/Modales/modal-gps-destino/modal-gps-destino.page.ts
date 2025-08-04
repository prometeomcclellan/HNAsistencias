import { ApiService } from 'src/app/services/api.service';
import { Component, OnInit, ViewChild } from '@angular/core';
import { IonModal, NavParams } from '@ionic/angular';
import * as $ from 'jquery';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-modal-gps-destino',
  templateUrl: './modal-gps-destino.page.html',
  styleUrls: ['./modal-gps-destino.page.scss'],
})
export class ModalGpsDestinoPage implements OnInit {
  @ViewChild(IonModal, { static: true }) modal!: IonModal;
  nuevaDireccion: any;  nuevasCoordenadas: any = [];   tipo: any;
  userId: any; latlngOrigen:any=[]; latlngDestino:any=[];
  geoloc!: Geolocation; paisesHelpInit:any =[]; departamentosHelpInit:any =[];ciudadesHelpInit:any =[];
  esEstePais:boolean=true; selectedCountry:any; destinoEsOrigen:boolean=false; selectedDept:any;
  selectedCiudad:any;  paises: any;  paisIndex: any;  depIndex: any;  ciudadIndex: any;

  constructor(private navParams:NavParams, private api:ApiService) { 
    let paises:any = localStorage.getItem('paisesHelpInit');
    let paisess:any = JSON.parse(paises);
    this.paisesHelpInit = paisess.Paises;

    let departamentos:any = localStorage.getItem('departamentosHelpInit');
    let departamentoss:any = JSON.parse(departamentos);
    this.departamentosHelpInit = departamentoss.Departamentos;

    let ciudades:any = localStorage.getItem('ciudadesHelpInit');
    let ciudadess:any = JSON.parse(ciudades);
    this.ciudadesHelpInit = ciudadess.Ciudades;


    /*
    localStorage.setItem('paisActual', this.paisSeleccionado);
      localStorage.setItem('paisIndex', index);

      localStorage.setItem('departamentoActual', this.deptSeleccionado);
      localStorage.setItem('depIndex', index);

      localstorage.getItem('paisesHelpInit');
      localstorage.getItem('departamentosHelpInit');
      localstorage.getItem('ciudadesHelpInit');
      
      
    
    */

    let elCliente = localStorage.getItem('currentCliente');
    if (elCliente) {
      let clienteData = JSON.parse(elCliente);
      this.userId = clienteData.UserId;
    }
    this.nuevaDireccion = this.navParams.get('nombreLugarDestino');
    this.nuevasCoordenadas = this.navParams.get('coordenadasDestino');
    let parseCoordenadas = this.nuevasCoordenadas;
    console.log('Coordenadas destino iniciales ');
    console.dir(parseCoordenadas)
    
    this.tipo = this.navParams.get('tipo');
  }

  ngOnInit() {
  }

  setDestino(){
    console.log('Se trasladará a otra ubicación? '+this.destinoEsOrigen);
    let locationListContainer = document.getElementsByClassName('location-list-item');
    let paisActualDestino:any; let departamentoActualDestino:any; let ciudadActualDestino:any;
    let paisActualDestinoIndex:any; let departamentoActualDestinoIndex:any; let ciudadActualDestinoIndex:any;
    let paisIndex:any; let departamentoIndex:any; let ciudadIndex:any;
    if (this.destinoEsOrigen == true) {
      paisActualDestino = localStorage.getItem('paisActual');
      departamentoActualDestino = localStorage.getItem('departamentoActual');
      ciudadActualDestino = localStorage.getItem('ciudadActual');
      paisActualDestinoIndex = localStorage.getItem('paisIndex');
      departamentoActualDestinoIndex = localStorage.getItem('depIndex');
      ciudadActualDestinoIndex = localStorage.getItem('ciudadIndex');
      localStorage.setItem('paisActualDestino', paisActualDestino);
      localStorage.setItem('ciudadActualDestino', ciudadActualDestino);
      localStorage.setItem('departamentoActualDestino', departamentoActualDestino);

      localStorage.setItem('paisActualDestinoIndex', paisActualDestinoIndex);
      localStorage.setItem('ciudadActualDestinoIndex', ciudadActualDestinoIndex);
      localStorage.setItem('departamentoActualDestinoIndex', departamentoActualDestinoIndex);
      
      for (let index = 0; index < locationListContainer.length; index++) {
        //$('.location-list-item').eq(index).fadeOut();
      }
    }else{
      paisActualDestinoIndex = this.selectedCountry;
      departamentoActualDestinoIndex = this.selectedDept;
      ciudadActualDestinoIndex = this.selectedCiudad;

      paisActualDestino = this.paisesHelpInit[paisActualDestinoIndex].Pais;
      departamentoActualDestino = localStorage.getItem('departamentoActual');
      ciudadActualDestino = localStorage.getItem('ciudadActual');
      
      localStorage.setItem('paisActualDestino', paisActualDestino);
      localStorage.setItem('ciudadActualDestino', ciudadActualDestino);
      localStorage.setItem('departamentoActualDestino', departamentoActualDestino);

      localStorage.setItem('paisActualDestinoIndex', paisActualDestinoIndex);
      localStorage.setItem('ciudadActualDestinoIndex', ciudadActualDestinoIndex);
      localStorage.setItem('departamentoActualDestinoIndex', departamentoActualDestinoIndex);

      for (let index = 0; index < locationListContainer.length; index++) {
        //$('.location-list-item').eq(index).fadeIn();
      }
    }
  }

  setPais(event:any){
    let paisId:any;
    console.log('Es el mismo país inicial '+this.destinoEsOrigen);
    if (this.destinoEsOrigen == false) {
      let indexPais:any = localStorage.getItem('paisIndex');
      this.paisIndex = parseInt(indexPais);
      paisId = this.paisesHelpInit[this.paisIndex].Id;
    }else{
      paisId = event.detail.value;
    }
    
    setTimeout(() => {
      //alert(paisId)
      this.api.ListadoDepartamentos(paisId).pipe(
        finalize(async () => {})
      ).subscribe(async (res) => {
        
      })
    }, 300);

    setTimeout(() => {
      localStorage.setItem('paisIdDestino', paisId);
      let deptos:any = localStorage.getItem('departamentosHelpInit');
      let departamentosHelp = JSON.parse(deptos);
      this.departamentosHelpInit = departamentosHelp.Departamentos;
    }, 400);
  }

  setDep(event:any){
    let deptId:any;

    console.log('Es el mismo país inicial '+this.destinoEsOrigen);
    if (this.destinoEsOrigen == false) {
      let indexDept:any = localStorage.getItem('depIndex');
      this.depIndex = parseInt(indexDept);
      deptId = this.departamentosHelpInit[this.depIndex].Id;
    }else{
      deptId = event.detail.value;
    }
    
    setTimeout(() => {
      //alert(paisId)
      this.api.ListadoCiudades(deptId).pipe(
        finalize(async () => {})
      ).subscribe(async (res) => {
        
      })
    }, 300);

    setTimeout(() => {
      localStorage.setItem('depIdDestino', deptId);
      let ciudades:any = localStorage.getItem('ciudadesHelpInit');
      let ciudadesHelp = JSON.parse(ciudades);
      this.ciudadesHelpInit = ciudadesHelp.Ciudades;
    }, 400);

  }

  setCiudad(event:any){
    let ciudadId:any;

    console.log('Es el mismo país inicial '+this.destinoEsOrigen);
    if (this.destinoEsOrigen == false) {
      let indexCiudad:any = localStorage.getItem('ciudadIndex');
      this.ciudadIndex = parseInt(indexCiudad);
      ciudadId = this.ciudadesHelpInit[this.ciudadIndex].Id;
    }else{
      ciudadId = event.detail.value;
    }
    
    setTimeout(() => {
    }, 300);

    setTimeout(() => {
      localStorage.setItem('ciudadIdDestino', ciudadId);
    }, 400);

  }

  seleccionarDestino(){
    localStorage.setItem('isRelocateDestiny', 'true');
    this.dismissModal();
  }

  marcarAqui(){
    localStorage.setItem('isRelocateDestiny', 'false');
    this.dismissModal();
  }

  dismissModal(){
    this.modal.canDismiss = true;
    console.log('jue '+this.modal.canDismiss)
    if (this.modal) {
      this.modal.dismiss();
    }
  }

}
