import { Injectable } from '@angular/core';
import { Network, ConnectionStatus } from '@capacitor/network';
import { ApiService } from './api.service';
import { ToastService } from './toast.service';

@Injectable({
  providedIn: 'root'
})
export class ConnectionServiceService {
  conectividad: boolean | undefined; conexion: ConnectionStatus | undefined;
  constructor(private api:ApiService, private toast:ToastService) {
    this.checkConnection();                                                   
   }


  checkConnection() {
    if (Network) {
      Network.getStatus().then((status) => {
        this.conexion = status;
        console.log("Connection stat7xcc"+status.connected)
        this.conectividad = status.connected;
        if (this.conectividad == false) {
          this.toast.presentToastAlert('No hay conexión a internet', 'top', 'dark', 9000, false);
        }
      })
    } else {
      this.conectividad = false;
    }

    Network.addListener("networkStatusChange", status => {
      this.conexion = status;
      this.conectividad = status.connected;
      if (this.conectividad == false) {
        this.toast.presentToastAlert('No hay conexión a internet', 'top', 'dark', 9000, false);
      }
    })
  }
}
