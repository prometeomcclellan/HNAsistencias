import { NavigationExtras, Router } from '@angular/router';
import { NavController, ModalController } from '@ionic/angular';
import { Component, OnInit } from '@angular/core';
import { Expedientes } from 'src/app/interfaces/expedientes';
import { personaHn } from 'src/app/interfaces/formulario';

@Component({
  selector: 'app-info-page',
  templateUrl: './info-page.page.html',
  styleUrls: ['./info-page.page.scss'],
})
export class InfoPagePage implements OnInit {

  isLoading:boolean=false; idAtencion:any;daTime: any; isTime:boolean=false; timer:any=360000; counter:number=0;
  expediente: Expedientes[] | undefined;miExpediente: Expedientes[] | undefined;laLocalidad:any=[];miLocalidad:any=[];latitud:any;longitud:any;openModal: boolean = false;esClienteCompleto:boolean = false;
  estadoAceptacion!: boolean;  proveedorLatitud!: number;  proveedorLongitud!: number; aceptacionEstado:any; esAceptada:boolean=false; stampPrefix:any; fabIcon:any; arrivalStatus:any=[];
  counter1:any; counter2:any; counter3:any; markerType:any=[];   horasInput: string | undefined;  minsInput: string | undefined;  stampSufix: string | undefined;  markType: any;persona: personaHn = {};
  showPersona: boolean = false; esOtras:boolean=false; miMoneda:any;moneda:any;
  daHoras!: any;  recalcLatitud!: number;  recalcLongitud!: number;  tiempoEstimado!: number;  daMinutes: any;  daSeconds: any;
  // private call: CallNumber,
  elEstadoRechazo:any;
  
  constructor(private navCtrl:NavController, private myModal:ModalController, private router:Router) { 
    this.idAtencion = localStorage.getItem('idAtencion');
  }

  ngOnInit() {
  }

  checkInput(entry:any){
    console.log(entry)
    if (entry == 1) {}
  }

  goBack() {
    this.navCtrl.back();
  }

  cerrarModal(){
    this.myModal.dismiss();
  }

  tiempoEstimadoPorConductor(){
    this.isLoading = true;
    if (this.horasInput && !this.minsInput) {
      this.minsInput = '0';
    }
    if (this.minsInput && !this.horasInput) {
      this.horasInput = '0';
    }
    if (this.horasInput && this.minsInput) {
      
    }
    
    /*
    setTimeout(() => {
      if (parseInt(this.horasInput) == 0 && parseInt(this.minsInput) == 0) {
        this.presentToastTimer('El tiempo estimado es 0. Eso indica que estás en el lugar de los hechos. Guardar este valor?', 'middle', 'tertiary');
      }else{

        if (this.idAtencion) {
          let timeData = 
        {
          "FechaRegistro": new Date().toISOString(),
          "hours": parseInt(this.horasInput),
          "minutes": parseInt(this.minsInput),
          "IdAtencion": parseInt(this.idAtencion) 
        }

        console.dir(timeData);
        this.api.GuardarTiempoEstimadoConductor(timeData).pipe( 
          finalize(async ()=>{
            this.isLoading = false;
          })
        ).subscribe(
          (res) =>{
            console.log('Tiempo Estimado Guardado con éxito');
            this.toastr.presentToastNoButtons('Tiempo Estimado Guardado con éxito', 'top', 'tertiary');
            console.dir(res);
          }
        )
        }
        
      }
    }, 1000);
    */
  }

  graficar(){
    this.cerrarModal();
    this.router.navigateByUrl('grafica');
  }

  firmar(){
    this.cerrarModal();
    localStorage.setItem('origin', window.location.pathname);
    const navigateExtras: NavigationExtras = 
    {
      state:{
        data: [
          {'origen': window.location.pathname},
          {'Id':this.idAtencion}
        ]
      }
    }

    this.router.navigateByUrl('esignature');
  }

}
