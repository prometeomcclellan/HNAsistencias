import { Component, OnInit, ViewChild } from '@angular/core';
import { IonModal, NavParams } from '@ionic/angular';

@Component({
  selector: 'app-modal-departamentos',
  templateUrl: './modal-departamentos.page.html',
  styleUrls: ['./modal-departamentos.page.scss'],
})
export class ModalDepartamentosPage implements OnInit {
  @ViewChild(IonModal, { static: true }) modal!: IonModal;
  departamentosHelp: any = [];
  constructor(private navParams:NavParams) {
    this.departamentosHelp = this.navParams.get('departamentos');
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

  getDept(departamentoId:any, depIndex:any){
    localStorage.setItem('depIndex', depIndex);
    this.dismissModal();
  }

}
