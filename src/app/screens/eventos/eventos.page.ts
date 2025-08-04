import { ToastService } from './../../services/toast.service';
import { calendarioEventos } from './../../environments/arrays';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NavController } from '@ionic/angular';
import { Prefijos } from 'src/app/environments/prefijos';
import * as $ from 'jquery';
import { InAppBrowser } from '@ionic-native/in-app-browser/ngx';

@Component({
  selector: 'app-eventos',
  templateUrl: './eventos.page.html',
  styleUrls: ['./eventos.page.scss'],
})
export class EventosPage implements OnInit {
  idEvento: any;  mesId: any;  dEvento: any;  dImagen: any;  elEvento: any = [];  eventConfirmed: boolean=false;
  dMes: any = [];  elMes: any; urlBase = Prefijos[0].urlBase;

  constructor(private navCtrl: NavController, private route:ActivatedRoute, private router: Router,
    private toaster:ToastService, 
    private Browser: InAppBrowser
    ) {
      
     }

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.mesId = params["id"];
      this.idEvento = params["position"];

      //alert('El mes Id '+this.mesId);

      this.elMes = calendarioEventos[this.mesId].mesNombre; 
      this.dMes = calendarioEventos[this.mesId].eventos;
      this.elEvento = this.dMes[this.idEvento];
      this.dEvento = this.dMes[this.idEvento].evento;
      this.dImagen = this.urlBase+calendarioEventos[this.mesId].urlFolder+this.dMes[this.idEvento].imagen; //this.dMes[this.idEvento].imagen;

      
      console.log(this.dImagen);
      console.log('El evento');
      console.dir(this.elEvento)

      //dCities?.forEach(cit =>{})
    })
  }

  goBack() {
    this.navCtrl.back();
  }

  whatsapp(number:any) {
    const browser = this.Browser.create('https://api.whatsapp.com/send/?phone=504'+number+'&text&type=phone_number&app_absent=0', "_system");
    browser.show();
  }

  openContactModal(){

  }

  openShare(){
    this.goTo('notifications');
  }

  goTo(screen: any) {
    this.router.navigateByUrl(screen);
  }

  toggleEventConfirm(event:any){
    console.dir(event.detail.checked);
    this.eventConfirmed = event.detail.checked;

    if (this.eventConfirmed===true) {
      this.toaster.presentToaster('Evento confirmado exitosamente!', 'top', 'primary', 60000, false);
    }else{
      this.toaster.presentToaster('Evento cancelado. Quizás puedas a la próxima.', 'top', 'dark', 60000, false);
    }
  }

  eventToggler(){
    $('#eventTogglerButton').click();
  }

}
