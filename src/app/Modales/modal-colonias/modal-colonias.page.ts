import { Component, OnInit, ViewChild } from '@angular/core';
import { IonModal, NavParams } from '@ionic/angular';

@Component({
  selector: 'app-modal-colonias',
  templateUrl: './modal-colonias.page.html',
  styleUrls: ['./modal-colonias.page.scss'],
})
export class ModalColoniasPage implements OnInit {
  @ViewChild(IonModal, { static: true }) modal!: IonModal;
  coloniasHelp:any=[];
  constructor(private navParams:NavParams) {
    this.coloniasHelp = this.navParams.get('colonias');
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

  getColonia(coloniaId:any, index:any){
    localStorage.setItem('coloniaIndex', index);
    this.dismissModal();
  }

}
