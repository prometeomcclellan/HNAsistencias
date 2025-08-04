import { Component, OnInit } from '@angular/core';
import { NavParams, ModalController } from '@ionic/angular';
import { seriesList } from 'src/app/environments/arrays';
import * as $ from 'jquery';

@Component({
  selector: 'app-subir-videos',
  templateUrl: './subir-videos.page.html',
  styleUrls: ['./subir-videos.page.scss'],
})
export class SubirVideosPage implements OnInit {
  video: any; tipo: any;
  seriesList = seriesList
  serieId: any;  serie: string | undefined;
  

  constructor(public navParams : NavParams, private modalController:ModalController) {
    this.tipo = navParams.get('type');
    this.video = this.navParams.get('video');
    this.serie = 'Seleccionar serie';
   }

  ngOnInit() {
    console.dir(this.video);
  }

  goBack() {
    this.modalController.dismiss();
    //this.navCtrl.back();
  }



  listSeries(){
    $('#videoContent').fadeOut();
    $('#seriesListContent').fadeIn();
  }

  selectSerie(index:any){
//alert(index)
    this.serieId = index;
    this.serie = seriesList[index].nombre;
    $('#videoContent').fadeIn();
    $('#seriesListContent').fadeOut();
  }

  editVideoName(event: any){
    console.log(event.detail.value)
  }

}
