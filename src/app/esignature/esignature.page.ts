import { ToastService } from 'src/app/services/toast.service';
import { ViewChild, ElementRef } from '@angular/core';
import { Platform, NavController } from '@ionic/angular';
import { Component, OnInit } from '@angular/core';
import SignaturePad from 'signature_pad';
import { finalize } from 'rxjs/operators';
import { emptySignature, emptySignatureWhite, firmaDemoAjustador } from '../environments/signatures';
import { ApiService } from '../services/api.service';
import * as $ from 'jquery';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-esignature',
  templateUrl: './esignature.page.html',
  styleUrls: ['./esignature.page.scss'],
})
export class EsignaturePage implements OnInit {
  @ViewChild("canvas6", { static: true }) canvas: ElementRef | undefined;
  hoy: any = new Date().toISOString();  isLoading:boolean=false;  firmaPrecargada:any;  elCliente:any;  firma: any = [];  atIndex:any;  deviceWidth:any;  idAtencion:any;
  sig: SignaturePad | undefined; firmaPrecargadaAjustador: any;firmaDemo: any;firmaDemoAjustador: any = ""; firmaObtenida: any = []; currentUser: any;
   wait: any;  agenteId: number; origen:any;
  constructor(private platform:Platform, private navController:NavController, private api:ApiService, private tostador:ToastService, private routeActive: ActivatedRoute) { 
  /*  this.routeActive.queryParams.subscribe(params => {
      console.log('params en signature');
      console.dir(params)

      this.idAtencion= params.Id;
      
    })
*/
    this.origen= localStorage.getItem('origin');//params.origen;

    this.currentUser = this.api.currentUser;
    this.agenteId = this.currentUser.ProveedorAgenteId;
    this.idAtencion = localStorage.getItem('idAtencion');
    this.elCliente = localStorage.getItem('elCliente');
    if (this.platform.is('android')) {
      this.deviceWidth = this.platform.width()-90;
    }else{
      this.deviceWidth = this.platform.width()-100;
    }
  }

  ngOnInit() {


    this.sig = new SignaturePad(this.canvas?.nativeElement);
    this.sig.fromDataURL(emptySignatureWhite);

    setTimeout(() => {
      this.sig?.clear();
      //alert(this.origen)
    }, 1000);

    this.sig.backgroundColor = "rgb(255, 255, 255)";this.sig.minWidth = 1;this.sig.maxWidth = 1.5;
    this.sig.dotSize = 3;
  }

  saveSignatureAsegurado(idAtencion:any) {
    idAtencion = parseInt(this.idAtencion);
    if (this.sig) {
      
    
    this.isLoading = true;this.sig.backgroundColor = "rgb(255, 255, 255)";this.sig.minWidth = 1;this.sig.maxWidth = 1.5;
    this.sig.dotSize = 3; const mySignature = this.sig.toDataURL("image/jpeg"); console.log(mySignature);
      
    if (mySignature != emptySignature && mySignature != emptySignatureWhite) {
        this.firmaPrecargada = this.sig.toDataURL("image/jpeg");
        //console.dir(this.firmasAsegurados);

        this.firma.push({
          IdAtencion: idAtencion,
          RefTipoFotoId: 3,
          Foto: this.firmaPrecargada.split(',')[1],
          NombreFirmante: this.elCliente,
          FechaFirma: this.hoy
        });

        this.api.GuardarFirmaAsegurado(this.firma).pipe(
          finalize(async () => {this.isLoading = false;})
        ).subscribe(
          (res) => {
            console.log(res, 'token respuesta');
            this.tostador.presentToastNoButtons("Firma guardada exitosamente! Ya puedes reutilizarla cuando sea necesario.", "top", "firma");
            const element = document.getElementById('cardAsegurado');
            const elementInput = document.getElementById('nombreInput');
            if (element && elementInput) {
              element.setAttribute('style', 'border: none');
              elementInput.setAttribute('style', 'border: none');
              //this.isSignature = true;
            }
            
          },
          async (res) => {
            this.tostador.presentToastDataMissing(res.error.Message, 'top', 'firma');
            //this.isSignature = false;
            this.isLoading = false;
          }
        )
      } else {
        this.tostador.presentToastNoButtons("Necesitas escribir una firma para guardarla.", "top", "firma");
        this.isLoading = false;
      }
    }
  }

  scrollToElement() {
    $('#ele').animate({scrollTop:600}, 5000);
  }

  saveSignature(agenteId:any) {
    //alert(agenteId)
    if (this.sig) {
      
    
    this.sig.backgroundColor = "rgb(255, 255, 255)";
    this.sig.minWidth = 1;
    this.sig.maxWidth = 1.5;
    this.sig.dotSize = 3;
    const mySignature = this.sig.toDataURL("image/jpeg");

    if (mySignature != emptySignature) {
      this.firmaPrecargadaAjustador = this.sig.toDataURL("image/jpeg");
      localStorage.setItem("dSignature", this.firmaPrecargadaAjustador.toString());
      this.firmaObtenida = {
        IdAgente: agenteId,
        Firma: this.firmaPrecargadaAjustador.split(',')[1]
      }

      this.api.GuardarFirmaAgenteProveedor(this.firmaObtenida).pipe(
        finalize(async () => {
          this.isLoading = false;
        })
      ).subscribe(
        (res) => {
          console.log(res, 'token respuesta');
          this.tostador.presentToastNoButtons("Firma guardada exitosamente! Ya puedes reutilizarla cuando sea necesario.", "top", "primary");
        },
        async (res) => {
          this.tostador.presentToastDataMissing(res.error.Message, 'top', 'primary');
        }
      )
    } else {
      this.tostador.presentToastNoButtons("Necesitas escribir una firma para guardarla.", "top", "primary");
    }
    }
  }

  clear() {
    this.sig?.clear();
  }

  goBack(){
    this.navController.back();
  }

}
