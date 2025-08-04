import { Component, OnInit, ViewChild } from '@angular/core';
import { IonModal, NavParams } from '@ionic/angular';

@Component({
  selector: 'app-modal-fecha',
  templateUrl: './modal-fecha.page.html',
  styleUrls: ['./modal-fecha.page.scss'],
})
export class ModalFechaPage implements OnInit {
  @ViewChild(IonModal, { static: true }) modal!: IonModal;  fechaActual: any;
  selectedDate:any; formattedDate:any;
  
  constructor(private navParams:NavParams) { 
    this.fechaActual = this.navParams.get('fecha');
    this.selectedDate = this.fechaActual;
  }

  ngOnInit() {
  }

  onDateChange(){
    const date:any = new Date(this.selectedDate);
    console.log('Fecha seleccionada:', date);

    this.formattedDate = date.toLocaleString();
    console.log(this.formattedDate)

    localStorage.setItem('selectedDate', date);
    localStorage.setItem('formattedDate', this.formattedDate);
    localStorage.setItem('isNewDate', 'true');
  }

  dismissModal(){
    this.modal.canDismiss = true;
    console.log('jue '+this.modal.canDismiss)
    if (this.modal) {
      this.modal.dismiss();
    }
  }

}
