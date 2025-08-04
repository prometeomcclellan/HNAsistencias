import { Component, OnInit, ViewChild } from '@angular/core';
import { banderasPaisesHelp } from 'src/app/environments/imagenes-predeterminadas';
import { IonModal, NavParams } from '@ionic/angular';

@Component({
  selector: 'app-modal-paises',
  templateUrl: './modal-paises.page.html',
  styleUrls: ['./modal-paises.page.scss'],
})
export class ModalPaisesPage implements OnInit {
  @ViewChild(IonModal, { static: true }) modal!: IonModal;
  paisesHelp: any = []; banderasPaisesHelp = banderasPaisesHelp;
  constructor(private navParams:NavParams) {
    this.paisesHelp = this.navParams.get('paises');
    console.log('Las banderas de los paises ');
    console.dir(this.banderasPaisesHelp)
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

  getPais(paisId:any, paisIndex:any){
    console.log('El país es ');
    console.dir(this.paisesHelp[paisIndex]);
    localStorage.setItem('paisIndex', paisIndex);
    this.dismissModal();
  }

}
