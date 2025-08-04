import { Component, OnInit, ViewChild } from '@angular/core';
import { IonModal, NavParams } from '@ionic/angular';

@Component({
  selector: 'app-modal-ciudades',
  templateUrl: './modal-ciudades.page.html',
  styleUrls: ['./modal-ciudades.page.scss'],
})
export class ModalCiudadesPage implements OnInit {
  @ViewChild(IonModal, { static: true }) modal!: IonModal;
  ciudadesHelp:any=[];
  constructor(private navParams:NavParams) {
    this.ciudadesHelp = this.navParams.get('ciudades');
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

  getCiudad(ciudadId:any, ciudadIndex:any){
    localStorage.setItem('ciudadIndex', ciudadIndex);
    this.dismissModal();
  }

}
