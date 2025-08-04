import { Component, OnInit, ViewChild } from '@angular/core';
import { IonModal, NavParams } from '@ionic/angular';

@Component({
  selector: 'app-modal-servicios',
  templateUrl: './modal-servicios.page.html',
  styleUrls: ['./modal-servicios.page.scss'],
})
export class ModalServiciosPage implements OnInit {
  @ViewChild(IonModal, { static: true }) modal!: IonModal;
  selectedOption: any; servicios:any=[];
  constructor(private navParams:NavParams) { 
    this.servicios = navParams.get('servicios');
  }

  ngOnInit() {
  }

  selectServicio(){
    localStorage.setItem('servicioId', this.selectedOption);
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
