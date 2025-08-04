import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { NavigationExtras, Router } from '@angular/router';
import { AlertController, LoadingController } from '@ionic/angular';
import { finalize } from 'rxjs';
import { ApiService } from 'src/app/services/api.service';

@Component({
  selector: 'app-recovery-in-app',
  templateUrl: './recovery-in-app.page.html',
  styleUrls: ['./recovery-in-app.page.scss'],
})
export class RecoveryInAppPage implements OnInit {
  @Input() data: any;

  @Output() onSend = new EventEmitter();
  oTP: any =  {
    first: '',
    second: '',
    third: '',
    forth: ''
  };
  isOtp= false;

  isEmailValid = true;
  load = false;
  private regex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;

  item = {
    email: "",
    userid:""
  };
  constructor(private router: Router,
    private api: ApiService,
    private alert: AlertController,
    private loading: LoadingController) { }

  ngOnInit() {
  }


  onSendFunc(): void {
    if (event) {
      event.stopPropagation();
    }
    if (this.validate()) {
      this.load= true;
      this.onSend.emit(this.item);
      this.api.recuperarContrasena(this.item.email).subscribe(async res=>{
        if(res){
          this.isOtp=true;
          this.load=false;
        }else{
          const alert = await this.alert.create({
            header:'HELP',
            message:'re',
            buttons:['Ok']
            
          });
          await alert.present();
        }
      });
      
    }
  }
  
  async otpController(event:any, next:any, prev:any, index:any){


    if(index == 4) {
     
      const otp = this.oTP.first + this.oTP.second +  this.oTP.third + this.oTP.forth;
      console.log(otp);
      if (otp.length === 4 && this.oTP.forth != (null && '') ){
        const loading = await  this.loading.create({
        })
        loading.present();
        let data ={
          clave: otp.toString(),
          user: this.item.email
        }
        this.api.validarOtp(otp, this.item.email).pipe(
          finalize(()=>{
            loading.dismiss();
          })
        ).subscribe((res)=>{
          const nav:  NavigationExtras={
            state: this.item
          }
          this.router.navigate(['./new-password'],nav);
        }, async (err)=> {
          console.log(err)
          const load = await  this.alert.create({
            header:"HELP",
            message:err.error.Message,
            buttons:['OK']
          }) 
          load.present();

        })
        
      }
    }
    if(event.target.value.length < 1 && prev){
      prev.setFocus();
      return 0;
    }
    else if(next && event.target.value.length>0){
      next.setFocus();
      return 0;
    }
    else {
     return 0;
    } 
    /**/
 }
  validate(): boolean {
    this.isEmailValid = this.regex.test(this.item.email);
    return this.isEmailValid;
   //return true;
  }

}
