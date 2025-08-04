import { IonModal, NavController, NavParams } from '@ionic/angular';
import { Component, OnInit, ViewChild } from '@angular/core';

@Component({
  selector: 'app-modal-vehiculos',
  templateUrl: './modal-vehiculos.page.html',
  styleUrls: ['./modal-vehiculos.page.scss'],
})
export class ModalVehiculosPage implements OnInit {
  @ViewChild(IonModal, { static: true }) modal!: IonModal;
  vehiculos: any = []; filtroVehiculos:any=[]; eliminarObjetos:any=[];

  constructor(private navController:NavController, private navParams:NavParams) { 
    this.vehiculos = this.navParams.get('vehiculos');
    console.dir(this.vehiculos);

    this.eliminarObjetos = this.encontrarDuplicados(this.vehiculos, ['AutomovilMarca', 'AutomovilModelo', 'Chasis', 'Motor']);
    this.filtroVehiculos = this.eliminarVehiculosDuplicados(this.vehiculos);
    console.log('filtrados son ');
    console.log(this.filtroVehiculos);

    
    /*
    for (let index = 0; index < this.vehiculos.length; index++) {
      const element = this.vehiculos[index];
      
      if (index>0) {
        const elementFiltered = this.vehiculos[index-1];
        if (elementFiltered.AutomovilMarca == element.AutomovilMarca && elementFiltered.AutomovilModelo == element.AutomovilModelo
          && elementFiltered.Chasis == element.Chasis && elementFiltered.Motor == element.Motor) {}else{
            this.filtroVehiculos.push(element);
          }
      }

      if (index==(this.vehiculos.length-1)) {
        console.log('Filtrados ');
        console.dir(this.filtroVehiculos);
      }
      

    }
    */
  }

  encontrarDuplicados(arreglo: any[], claves: string[]) {
    const mapa = arreglo.reduce((map: { [key: string]: number }, objeto) => {
        const claveCompuesta = claves.map(clave => objeto[clave]).join('|');
        map[claveCompuesta] = (map[claveCompuesta] || 0) + 1;
        return map;
    }, {});

    return arreglo.filter(objeto => {
        const claveCompuesta = claves.map(clave => objeto[clave]).join('|');
        return mapa[claveCompuesta] > 1;
    });
}

eliminarVehiculosDuplicados(arreglo: any[]) {
  const claves = ['AutomovilMarca', 'AutomovilModelo', 'Chasis', 'Motor'];
  const vistos = new Set<string>();

  return arreglo.filter(vehiculo => {
      const claveCompuesta = claves.map(campo =>
          (vehiculo[campo] || '').toString().trim().toUpperCase()
      ).join('|');

      if (vistos.has(claveCompuesta)) {
          return false; // Ya lo vimos
      }

      vistos.add(claveCompuesta);
      return true; // Primer vez que se ve este conjunto de campos
  });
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

  getVehiculoId(vehiculoId:any){
    localStorage.setItem('vehiculoId', vehiculoId);
    this.dismissModal();
  }

}
