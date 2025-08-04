import { Component, OnInit, ViewChild } from '@angular/core';
import { IonModal, NavParams } from '@ionic/angular';

@Component({
  selector: 'app-modal-lugares',
  templateUrl: './modal-lugares.page.html',
  styleUrls: ['./modal-lugares.page.scss'],
})
export class ModalLugaresPage implements OnInit {
  @ViewChild(IonModal, { static: true }) modal!: IonModal;
  lugares:any = [];
  constructor(private navParams:NavParams) { 
    this.lugares = this.navParams.get('lugares');

    console.log('En modal lugares ');
    console.dir(this.lugares);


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

  getLugar(lugaDescription:any, lugarPlaceId:any){
    const jsonLugar = {
      descripcion: lugaDescription,
      lugarId: lugarPlaceId
    }
    localStorage.setItem('jsonLugar', JSON.stringify(jsonLugar));
    this.dismissModal();
  }

}
