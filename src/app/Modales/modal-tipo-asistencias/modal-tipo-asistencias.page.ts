import { Component, OnInit, ViewChild } from '@angular/core';
import { IonModal, NavParams } from '@ionic/angular';

@Component({
  selector: 'app-modal-tipo-asistencias',
  templateUrl: './modal-tipo-asistencias.page.html',
  styleUrls: ['./modal-tipo-asistencias.page.scss'],
})
export class ModalTipoAsistenciasPage implements OnInit {
  @ViewChild(IonModal, { static: true }) modal!: IonModal;
  categorias: any = [];

  constructor(private navParams:NavParams) { 
    let lasCats:any = localStorage.getItem('lasCategorias');
    this.categorias =  JSON.parse(lasCats); //this.navParams.get('categorias');
    console.log('categorias', this.categorias);
    //alert(this.categorias.length)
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

  getTipoAsistencia(tipoAsistenciaId:any){
    localStorage.setItem('tipoAsistenciaId', tipoAsistenciaId);
    this.dismissModal();
  }

}
