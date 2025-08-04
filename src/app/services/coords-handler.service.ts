import { Injectable } from '@angular/core';
import { coordsTypes } from '../environments/geo';
import { ApiService } from './api.service';
import { finalize } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CoordsHandlerService {
  geoloc!: Geolocation;  clienteLatitudInicial: any | undefined;  clienteLongitudInicial: any | undefined;
  direccionActual: any;  datosGenerales: any = [];  clienteExpediente: any = [];
  constructor(private api:ApiService) { }

  marcarTipo(tipoId:any){
    for (let index = 0; index < coordsTypes.length; index++) {
      const element = coordsTypes[index];
      
      let verificacion:any = (tipoId == element.tipoId);
      if (verificacion==true) {
        localStorage.setItem('coordsType-'+element.tipoId, 'true');
      }else{
        localStorage.setItem('coordsType-'+element.tipoId, 'false');
      }
    }
  }

  handleCoords(lat:any, lng:any, tipoId:any, lugar:any, idAtencion:any){
    
    if (tipoId == 0) {
      this.ubicarSinMapa();
    }

    if (tipoId == 1) {
      //alert('En busca de '+lat)
      this.ubicarEnBusqueda(lat, lng, lugar);
    }

    if (tipoId == 2) {
      this.ubicarCliente(idAtencion);
      this.ubicarProveedor(idAtencion);
    }

  }

  ubicarCliente(idAtencion:any) {
//    alert('Tengo un Id de Atencion '+idAtencion);
    this.api.Expediente(idAtencion).pipe(
            finalize(async () => {
            })
          ).subscribe(
            async (res) => {
              this.clienteExpediente = res;
              console.log('El expediente para el mapa');
              console.dir(this.clienteExpediente);

              let latlngExpediente:any = {
                lat: this.clienteExpediente[0].datosAtencio[0].LatitudCliente,
                lng: this.clienteExpediente[0].datosAtencio[0].LongitudCliente
              }

              localStorage.setItem('latitudExpediente', this.clienteExpediente[0].datosAtencio[0].LatitudCliente);
              localStorage.setItem('longitudExpediente', this.clienteExpediente[0].datosAtencio[0].LongitudCliente);

              console.log('Ahora las copordenadas del expediente');
              console.dir(latlngExpediente)

            },
            async (error) => {
              let latitudOrigenBusqueda:any = localStorage.getItem('latitudOrigenBusqueda');
              let longitudOrigenBusqueda:any = localStorage.getItem('longitudOrigenBusqueda'); 
              localStorage.setItem('latitudExpediente', latitudOrigenBusqueda);
              localStorage.setItem('longitudExpediente', longitudOrigenBusqueda);
            }
          )
  }

  ubicarProveedor(idAtencion:any) {
    //alert('Tengo un Id de Atencion '+idAtencion);
  }

  ubicarEnBusqueda(lat:any, lng:any, lugar:any) {
    localStorage.setItem('latitudOrigenBusqueda', lat);
    localStorage.setItem('longitudOrigenBusqueda', lng);
    localStorage.setItem('direccionOrigenBusqueda', lugar);
  }

  ubicarSinMapa(){
    this.geoloc = navigator.geolocation;
    this.geoloc.getCurrentPosition(pos=>{
      localStorage.setItem('isFirstLocation', 'true');
      localStorage.setItem('esBusqueda', 'false');
      this.clienteLatitudInicial = pos.coords.latitude;
      this.clienteLongitudInicial = pos.coords.longitude;
      localStorage.setItem('latitudOrigen', this.clienteLatitudInicial);
      localStorage.setItem('longitudOrigen', this.clienteLongitudInicial);

      const geocoder = new google.maps.Geocoder();
      const latlng:any = { lat: this.clienteLatitudInicial, lng: this.clienteLongitudInicial };

      geocoder.geocode({ location: latlng }, (results, status) => {
        if (results && status === "OK") {
          //alert('Aqui en la cabaña');
          if (results[0]) {
            const nombreLugar = results[0].formatted_address;
            //alert('Donde? '+nombreLugar);
            localStorage.setItem('direccionOrigen', nombreLugar);
            
          }
        }else{
          console.log('Me jodi')
        }
      })
    })
  }
}
