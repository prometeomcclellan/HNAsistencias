import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Platform, NavController } from '@ionic/angular';
import { finalize } from 'rxjs/operators';
import SignaturePad from 'signature_pad';
import { emptySignature, emptySignatureWhite } from '../environments/signatures';
import { ApiService } from '../services/api.service';
import { ToastService } from '../services/toast.service';

@Component({
  selector: 'app-grafica',
  templateUrl: './grafica.page.html',
  styleUrls: ['./grafica.page.scss'],
})
export class GraficaPage implements OnInit {

  @ViewChild("canvas7", { static: true }) canvas: ElementRef | undefined;
  hoy: any = new Date().toISOString();  isLoading:boolean=false;  firmaPrecargada:any;  elCliente:any;  firma: any = [];  atIndex:any;  deviceWidth:any;  idAtencion:any;
  sig: SignaturePad | undefined; firmaPrecargadaAjustador: any;firmaDemo: any;firmaDemoAjustador: any = ""; firmaObtenida: any = []; currentUser: any;
    wait: any;  agenteId: number; origen:any;  deviceHeight: number;  fotoData: any = [];  fotos: any= [];  nombreAsegurado: any;
  constructor(private platform:Platform, private navController:NavController, private api:ApiService, private tostador:ToastService, private routeActive: ActivatedRoute,
    private toaster:ToastService) { 
    this.currentUser = this.api.currentUser;
    this.agenteId = this.currentUser.ProveedorAgenteId;
    this.idAtencion = localStorage.getItem('idAtencion');
    this.elCliente = localStorage.getItem('elCliente');
    this.nombreAsegurado = localStorage.getItem('nombreAsegurado');

    this.deviceHeight = this.platform.height()-250;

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

  alertar(){
    console.dir(this.canvas?.nativeElement)
  }

  scrollToElement() {
    $('#ele').animate({scrollTop:900}, 5000);
  }

  clear() {
    this.sig?.clear();
  }

  

  saveGraph(idAtencion:any) {
    idAtencion = parseInt(this.idAtencion);
    if (this.sig) {
      
    
    this.isLoading = true;this.sig.backgroundColor = "rgb(255, 255, 255)";this.sig.minWidth = 1;this.sig.maxWidth = 1.5;
    this.sig.dotSize = 3; const mySignature = this.sig.toDataURL("image/jpeg"); console.log(mySignature);
    let momento = new Date().toLocaleString();
    let now = new Date().toISOString();
    let mFecha = momento.split(', ')[0];
    let mHora = momento.split(', ')[1];
    let nHora = now.split('T')[1];
    let mFechaHora = mFecha+'T'+nHora;
      
    if (mySignature != emptySignature && mySignature != emptySignatureWhite) {
        this.firmaPrecargada = this.sig.toDataURL("image/jpeg");
        //console.dir(this.firmasAsegurados);

        this.fotoData = [{
          Foto: this.firmaPrecargada.split(',')[1],
          IdAtencion: idAtencion,
          RefTipoFotoId: 76,
          NombreFirmante: this.nombreAsegurado,
          Descripcion: 'Gráfica del siniestro, atención '+idAtencion,
          FechaFirma: mFechaHora
        }]

        this.api.GuardarFotos(this.fotoData).pipe( 
          finalize(async ()=>{
            console.log('Gráfica enviada')
          })
        ).subscribe(
          async (res) =>{
            this.isLoading = false;
              let codigo = res.status;
              this.toaster.presentToastNoButtons('Gráfica guardada con éxito!', 'top', 'fotos');  
          },
          async (res) => {
            let codigo = res.status;
            this.toaster.presentToastNoButtons(codigo, 'top', 'fotos');
          }
        )
      } else {
        this.tostador.presentToastNoButtons("Necesitas dibujar la gráfica para guardarla.", "top", "firma");
        this.isLoading = false;
      }
    }
  }

  goBack(){
    this.navController.back();
  }

}
