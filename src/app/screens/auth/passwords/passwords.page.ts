import { ApiService } from 'src/app/services/api.service';
import { Api } from 'src/app/environments/api';
import { ToastService } from './../../../services/toast.service';
import { flagIconPrefix } from './../../../environments/arrays';
import { NavController } from '@ionic/angular';
import { Component, OnInit } from '@angular/core';
import * as $ from 'jquery';
import { finalize } from 'rxjs';
import { Router } from '@angular/router';

@Component({
  selector: 'app-passwords',
  templateUrl: './passwords.page.html',
  styleUrls: ['./passwords.page.scss'],
})
export class PasswordsPage implements OnInit {
  recuperarPassword:any; recuperarConfirmarPassword:any;
  isVisible: boolean=false;  emptiesCount: any = [];  wrongCount: any = [];  recuperarTelefono: any;
  isLoading: boolean = false;
  constructor(private navCtrl:NavController, private toaster:ToastService, private api:ApiService,
    public router: Router) { }

  ngOnInit() {
  }

  goBack() {
    this.navCtrl.back()
  }

  toggleVisual(){
    this.isVisible = !this.isVisible;
  }

  validateForm(){
    $('#loaderCard').fadeIn();
    $('#loaderViewSubmit').fadeIn();
    this.emptiesCount = [];

    if (this.recuperarPassword == '' || this.recuperarPassword == undefined) {
      this.emptiesCount.push(1);
      $('.register-data').eq(2).attr('style', 'border-color: red');
    }else{$('.register-data').eq(2).attr('style', 'border-color: lightgray');}
    if (this.recuperarConfirmarPassword == '' || this.recuperarConfirmarPassword == undefined) {
      this.emptiesCount.push(1);
      $('.register-data').eq(3).attr('style', 'border-color: red');
    }else{
      $('.register-data').eq(3).attr('style', 'border-color: lightgray');
    }
   /* */
  
    setTimeout(() => {
      this.isLoading = true;
      let myEmail:any;
      if (this.emptiesCount.length==0) {
        this.wrongCount = [];
        this.validatePasswordMatch(this.recuperarPassword, this.recuperarConfirmarPassword);
        setTimeout(() => {
          if (this.wrongCount.length == 0) {
            myEmail = localStorage.getItem('email-recovery');
            //this.handleOTP(this.recuperarEmail, this.recuperarTelefono);
            this.api.ActualizarPassword(myEmail, this.recuperarPassword).pipe(
              finalize(async () => {
              })
            ).subscribe(
              async (res) =>{
                console.log('Cambio completo ');
                console.dir(res);
                this.isLoading = false;
                this.toaster.presentToastAlert(res, 'top', 'primary', 60000, true);
                this.router.navigateByUrl('login', { replaceUrl: true });
              }
            )
          }else{
            setTimeout(() => {
              $('#loaderCard').fadeOut();
              $('#loaderViewSubmit').fadeOut();
            }, 900);
          }
        }, 3000);
      }else{
        setTimeout(() => {
          $('#loaderCard').fadeOut();
          $('#loaderViewSubmit').fadeOut();
        }, 900);
        
      }
    }, 1500);
  
  }
  validateEmail(recuperarEmail: any) {
    throw new Error('Method not implemented.');
  }
  recuperarEmail(recuperarEmail: any) {
    throw new Error('Method not implemented.');
  }
  validatePhone(length: any) {
    throw new Error('Method not implemented.');
  }
  handleOTP(recuperarEmail: any, recuperarTelefono: any) {
    throw new Error('Method not implemented.');
  }

  validatePasswordMatch(password:any, confirmPassword:any){
    if (password == confirmPassword) {
      
    }else{
      this.toaster.presentToastAlert('Las contraseñas no coinciden.', 'top', 'danger', 9000, true);
      this.wrongCount.push(1);
      this.isLoading = false;
    }
  }

}
