import { Component, OnInit, ViewChild } from '@angular/core';
import { IonModal, ModalController, NavParams, Platform } from '@ionic/angular';
import { Keyboard } from '@capacitor/keyboard';
import * as $ from 'jquery';

@Component({
  selector: 'app-modal-empresa-conductor',
  templateUrl: './modal-empresa-conductor.page.html',
  styleUrls: ['./modal-empresa-conductor.page.scss'],
})
export class ModalEmpresaConductorPage implements OnInit {
  @ViewChild(IonModal, { static: true }) modal!: IonModal;
  titulo: any;  mensaje: string; empresas:any = []; registrarUnidad:any;
  isIPAD:boolean=false; isConfirm:boolean = false; empresaId:any;

  constructor(private miModal:ModalController, public navParams : NavParams, private platform:Platform) {
    this.empresas = this.navParams.get('empresas');
    console.log('Empresas: ', this.empresas);
    console.dir(this.empresas);

    this.mensaje = 'Porfavor seleccione la empresa para quien labora e ingrese el número de la unidad asignada a usted. SI no cuenta con dicha información, consulte con su empresa.'
   }

  ngOnInit() {
    this.platform.ready().then(() => {
      Keyboard.addListener('keyboardDidShow', info => {
        console.log('keyboard did show with height:', info.keyboardHeight)

        setTimeout(() => {
          //$('#warningText').fadeOut();
          
        }, 600);
        
      });
      Keyboard.addListener('keyboardDidHide', () => {
        console.log('el teclado se escondio keyboardDidHide');
       $('#warningTextConfirm').fadeIn();
      });  
    });
  }

  hideText(){
    setTimeout(() => {
      $('#warningTextConfirm').fadeOut();

    }, 600);
    

  }

  dismissModal(){
    if (this.miModal) {
      this.miModal.dismiss();
      //this.toaster.dismissToast();
    }
  }

  completeReject(){
    this.modal.canDismiss = true;
    localStorage.setItem('isConfirm', 'false');
    this.dismissModal();
  }

  handleSelect(){
    //alert('El id '+(this.empresaId+1)+' ha sido seleccionado');
    //alert('handleSelect '+this.empresas[this.empresaId].Empresa);
    localStorage.setItem('empresaSeleccionada', this.empresas[this.empresaId].Empresa);
    localStorage.setItem('empresaId', this.empresas[this.empresaId].Id);
  }

  confirmarChofer(){
    this.modal.canDismiss = true;
    localStorage.setItem('isConfirm', 'true');
    localStorage.setItem('registrarUnidad', this.registrarUnidad);
    this.dismissModal();
  }

}
