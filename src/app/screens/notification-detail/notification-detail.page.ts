import { Router } from '@angular/router';
import { NavController } from '@ionic/angular';
import { ApiService } from 'src/app/services/api.service';
import { Component, OnInit } from '@angular/core';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-notification-detail',
  templateUrl: './notification-detail.page.html',
  styleUrls: ['./notification-detail.page.scss'],
})
export class NotificationDetailPage implements OnInit {
  idAtencion: number;
  contentUser:any=[];

  scrollValue = 0;
  isFollow = false;
  selectedTabIndex = 0;
  showLogoutDialog=false;
  idUsuario: any;

  constructor(private api:ApiService, private navCtrl:NavController, private router:Router) { 
    
    let atencionId:any = localStorage.getItem('idAtencion');
    console.log('atencionId', atencionId);
    
    this.idAtencion = parseInt(atencionId);
    console.log('idAtencion', this.idAtencion);

    
    api.ActualizarEstadoNotificacion(this.idAtencion, 2).pipe(
      finalize(async () => {
      })
    ).subscribe(
      async (res) => {
        console.log('Atención leída con éxito!');

      }
    );
    /**/
  }

  ngOnInit() {
  }

  goBack() {
    this.navCtrl.back();
  }

  goTo(screen: any) {
    this.router.navigateByUrl(screen);
  }

  goRate(){
    this.router.navigateByUrl('rate');
  }

}
