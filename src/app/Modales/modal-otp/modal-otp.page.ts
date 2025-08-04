import { ToastService } from 'src/app/services/toast.service';
import { Route, Router } from '@angular/router';
import { ApiService } from 'src/app/services/api.service';
import { IonModal, ModalController, NavParams, ToastController } from '@ionic/angular';
import { Component, OnInit, ViewChild } from '@angular/core';
import { finalize } from 'rxjs';
import { emailpassResponse } from 'src/app/interfaces/variables';

@Component({
  selector: 'app-modal-otp',
  templateUrl: './modal-otp.page.html',
  styleUrls: ['./modal-otp.page.scss'],
})
export class ModalOtpPage implements OnInit {

  @ViewChild(IonModal, { static: true }) modal!: IonModal;
  identidad: any;  titulo: any;  mensaje: any;  clase: any;  currentCliente: any = [];
  registrarTelefono:any;  userId: any;  password: any;  email: any;  nombre: any;

  constructor(private miModal:ModalController, public navParams : NavParams, 
    private api:ApiService, private router:Router, private toaster:ToastService) { 
    this.identidad = navParams.get('identidad');    this.titulo = navParams.get('titulo');
    this.mensaje = navParams.get('mensaje');    this.identidad = navParams.get('identidad');
    this.clase = navParams.get('clase'); this.userId = navParams.get('userId'); this.password = navParams.get('password');
    this.email = navParams.get('email');
    this.nombre = navParams.get('nombre');

    this.currentCliente = this.api.currentCliente;
  }

  ngOnInit() {
    
  }

  dismissModal(){
    if (this.miModal) {
      this.miModal.dismiss();
      //this.toaster.dismissToast();
    }
  }

  completeReject(){
    this.modal.canDismiss = true;
    this.dismissModal();
  }

  completeAccept(){
    localStorage.setItem('telefono-recovery', this.registrarTelefono);
    const arregloOTP = {
      RefPerdonaId: this.currentCliente.DatosGeneral[0].Id,
      UsuarioId: this.currentCliente.UserId,
      TelefonoCeluldar: this.registrarTelefono,
      MensajeTxtCelular: '',
    }

    const mailpassJson = {
      IdUsuario: this.userId,
      Password: this.password,
      Correo: this.email,
    }

    this.api.ActualizarIngresaPasswordOrCorreo(mailpassJson).pipe(
      finalize(async () => {
      })
    ).subscribe(
      async (res) =>{
        console.log(res);
        const resultado = res.join('');
        console.log(resultado);
        if (resultado == emailpassResponse) {
          this.api.EnvioOTP(arregloOTP).pipe(
            finalize(async () => {
            })
          ).subscribe(
            async (res) =>{
              console.dir(res);
              this.modal.canDismiss = true;
              this.dismissModal();
              this.goTo('verification');
            },
            async (error) => {
              
              console.log('error');
              console.dir(error);

              this.toaster.presentToastAlert(error.error.Message, 'top', 'danger', 9000, true);
            }
          )
        }else{}
      }
    )
    
  }

  goTo(screen: any) {
    this.router.navigateByUrl(screen);
  }

  validatePhone(phone:any){
    let size = phone.length;
    console.log('El número de caracteres del teléfono es '+size);
    if (size < 8 || size > 8 ) {
      this.toaster.presentToastAlert('Ingrese un número de teléfono válido.', 'top', 'danger', 3000, true);
      //this.wrongCount.push(1);
    }
    else{
      this.completeAccept();
    }
  }

}
