import { IonModal, NavParams } from '@ionic/angular';
import { Component, OnInit, ViewChild } from '@angular/core';
import { ImagenesPredeterminadas } from 'src/app/environments/imagenes-predeterminadas';
import { Router } from '@angular/router';

@Component({
  selector: 'app-modal-resultado',
  templateUrl: './modal-resultado.page.html',
  styleUrls: ['./modal-resultado.page.scss'],
})
export class ModalResultadoPage implements OnInit {
  @ViewChild(IonModal, { static: true }) modal!: IonModal;
  idAtencion: any; logoUrl:any;

  constructor(private navParams:NavParams, private router:Router) { 
    this.idAtencion = localStorage.getItem('nAtencionId'); //this.navParams.get('idAtencion');
    this.logoUrl = ImagenesPredeterminadas[0].logoFicohsaSeguros;
  }

  ngOnInit() {
  }

  goInicio(){
    this.dismissModal();
    this.router.navigateByUrl('/home', { replaceUrl: true });
  }

  dismissModal(){
    this.modal.canDismiss = true;
    console.log('jue '+this.modal.canDismiss)
    if (this.modal) {
      this.modal.dismiss();
    }
  }

}
