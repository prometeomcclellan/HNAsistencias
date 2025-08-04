import { DataProviderService } from './../../services/data-provider.service';
import { ApiService } from './../../services/api.service';
import { SubirVideosPage } from './../subir-videos/subir-videos.page';
import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { IonModal, NavController, ModalController } from '@ionic/angular';
import { ToastService } from 'src/app/services/toast.service';
import { archivosTipo } from 'src/app/environments/arrays';
import { foto, video, pdf } from 'src/app/environments/arrays';
import { imagePrefix, pdfIconUrl } from 'src/app/environments/arrays';
import Sortable from 'sortablejs';
import * as $ from 'jquery';
import { ModalImagenPage } from 'src/app/Modales/modal-imagen/modal-imagen.page';
import { finalize } from 'rxjs';



@Component({
  selector: 'app-cargar-archivos',
  templateUrl: './cargar-archivos.page.html',
  styleUrls: ['./cargar-archivos.page.scss'],
})
export class CargarArchivosPage implements OnInit {
  
  message = 'This modal example uses triggers to automatically open a modal when the button is clicked.';
  name!: string;

  isVideo: boolean | undefined;  fotos: foto[]=[];
  videos: video[]=[]; pdfs: pdf[]=[];
  loadValue:number = 0;  loadInterval: any; isLoadingItem:boolean=false;
  archivoTipo: any; losArchivos:any = []; archivosTipo = archivosTipo
  cantidad: number | undefined;  daImagen: any;  img: foto={}; vid: video={}; pdf: pdf={};
  sizes: any = [];  gratestSize: number | undefined; sizesVids: any = [];
  sizesPdfs: any = [];  archivoTipoId: number | undefined;  items: any;
  canDismiss: boolean=false; idAtencion: any | undefined; esSolicitud:boolean=false;

  fotoData:any=[];  Expediente: any = [];

  constructor(private navCtrl: NavController, private route:ActivatedRoute, private router: Router,
    private toaster:ToastService, private myModal:ModalController, private api:ApiService, 
    private dataService:DataProviderService) { 
      
      this.esSolicitud = localStorage.getItem('esSolicitud') == 'true';

      if (this.esSolicitud == true) {}else{
        this.idAtencion = localStorage.getItem('idAtencion');
      }
      
    }

  ngOnInit() {

    setTimeout(() => {
      const fileInputs = (document.getElementById("fileInput") as HTMLInputElement).files;
      if (fileInputs) {
        for (let index = 0; index < fileInputs.length; index++) {
          const element = fileInputs[index];
          $('progress').eq(index).remove();
        }
      }
    }, 900);
  }

  ngAfterViewInit() {
    const el:any = document.getElementById('sortable-list');
    /*
    Sortable.create(el, {
      animation: 150,
      onEnd: (event) => {
        // Actualizar el arreglo en el orden correcto
        const movedItem = this.items.splice(event.oldIndex, 1)[0];
        this.items.splice(event.newIndex, 0, movedItem);
        console.log('Nuevo orden:', this.items);
      }
    });
    */
  }

  goBack() {
    localStorage.setItem('homeOrigen', 'false');
    this.navCtrl.back();
  }

  handleFileModal(tipo:any, file: any, index:number){
    console.log('Da File');
    console.dir(file);
    let daFile = file.Foto;
    //console.log(daFile);

    if (tipo==2) {
      this.openModalSetVideo(file, index);
    }else{
      this.openModalImagen(daFile.split(',')[1], 2, index, file.Descripcion);
    }
  }

  async openModalSetVideo(video: any, index:number) {
    //alert(postId)
    console.log('Video index '+index);
    console.dir(video);

    const modal = await this.myModal.create({
      component: SubirVideosPage,
      componentProps: { video: video, index: index },
      breakpoints: [0, 0.3, 0.5, 0.8, 0.9, 1],
      initialBreakpoint: 1,
      cssClass: 'modal-video'
    });
    
    setTimeout(() => {
      $('ion-modal').fadeIn('xslow');
      $('ion-modal').attr('style', '--height:100%; transition: height 0.25s ease-in;');
    }, 900);
    

    return await modal.present();

    
  }

  async openModalImagen(foto:string, tipo:number, index:any, descripcion:any) {
    console.log('foto index'+index);
    
  // user.Fotografia.split(',')[1], 0
    console.log('openModalImagen');
    const modal = await this.myModal.create({
      component: ModalImagenPage,
      componentProps: { foto:foto, tipo:tipo, index:index, descripcion:descripcion, delete:false },
      breakpoints: [0, 0.3, 0.5, 0.8, 0.9, 1],
      initialBreakpoint: 1,
      cssClass: 'modal-imagen',
      canDismiss: this.canDismiss
    });
    
    setTimeout(() => {
      $('ion-modal').fadeIn('xslow');
      $('ion-modal').attr('style', '--height:100%; transition: height 0.25s ease-in;');
      
    }, 900);

    modal.onDidDismiss().then(() => {
      console.log('Modal cerrado');
      let newDescription:any = localStorage.getItem('newDescription');
      let descriptionIndex:any = localStorage.getItem('descriptionIndex');
      let daIndex = parseInt(descriptionIndex);

      
      this.fotos[daIndex].Descripcion = newDescription;
      $('.chip-descripcion').eq(daIndex).text(newDescription);

      localStorage.setItem('fotos', JSON.stringify(this.fotos));
    });

    setTimeout(() => {}, 6000);
    await modal.present();
    
  }


  async openModalSetFile(type:any, file: any, index:number) {
    //alert(type)
    console.log('Video index '+index);
    console.dir(file);

    const modal = await this.myModal.create({
      component: SubirVideosPage,
      componentProps: {type:type, file: file, index: index },
      breakpoints: [0, 0.3, 0.5, 0.8, 0.9, 1],
      initialBreakpoint: 1,
      cssClass: 'modal-video'
    });
    
    setTimeout(() => {
      $('ion-modal').fadeIn('xslow');
      $('ion-modal').attr('style', '--height:100%; transition: height 0.25s ease-in;');
    }, 900);
    

    return await modal.present();

    
  }

  uploadVideos(){
    console.log('Los videos a subir');
    console.dir(this.videos)
  }

  randomIntFromInterval(min: number, max: number) { // min and max included 
    return Math.floor(Math.random() * (max - min + 1) + min)
  }

  loadingFiles(){
    this.isLoadingItem = true;
    let sizesArray:any=[];

    //alert(this.archivoTipoId)
    //sizesArray = 'this.'+archivosTipo[this.archivoTipo].sizeArray;
    if (this.archivoTipo == 0) {
      sizesArray = this.sizes;
    }

    if (this.archivoTipo == 1) {
      sizesArray = this.sizesVids;
    }

    if (this.archivoTipo == 2) {
      sizesArray = this.sizesPdfs;
    }

    setTimeout(() => {
      let lasProgres = document.getElementsByTagName('progress');
      if (lasProgres.length > 0) {

        for (let index = 0; index < lasProgres.length; index++) {
          this.loadInterval = setInterval(() => {
            this.loadValue += 2533;
            $('progress').eq(index).val(this.loadValue);
            console.log('Valor máximo de barra '+index+' es '+sizesArray[index]);
            $('progress').eq(index).attr('max', sizesArray[index]);

            console.log(this.gratestSize)
            console.log(this.loadValue+', '+this.gratestSize)

            if (this.gratestSize && (this.loadValue > this.gratestSize)) {
              clearInterval(this.loadInterval)
              this.isLoadingItem = false;
              this.toaster.presentToaster('Archivos subidos con éxito!', 'top', 'primary', 3000, false);
            }
          }, 300);

          if (index == (lasProgres.length-1)) {}
        }
        
      }
    }, 3000);

    setTimeout(() => {}, 10000);
  }

  
  findLargestSize(array:any){
    console.log('Estos son los tamaños que vienen en este arreglo ');
    console.dir(array)

    var largest = array[0];

    for (var i = 0; i < array.length; i++) {
      if (array[i] > largest ) {
        largest = array[i];
      }

      if (i < (array.length-1)) {
        return largest;
      }
    }
  }

  openModalSetVideoNo(video: any, index:number){
    console.log('Video index '+index);
    console.dir(video);
    $('#open-modal').click();
  }

  goTo(index: any, array:any) {
    console.log('Este arreglo envío ');
    console.dir(array);

    if (index == 1) {
      localStorage.setItem('dArray', JSON.stringify(array[0].Video));
    }
    if (index != 1) {
      localStorage.setItem('dArray', JSON.stringify(array));
    }
    
    let screen = archivosTipo[index].actionUrl;
    this.router.navigateByUrl(screen);
  }

  async openFilesInput(type: any){
    this.cantidad = 0;
    let lasProgres = document.getElementsByTagName('progress');
    const fileInputs = (document.getElementById("fileInput") as HTMLInputElement).files;
    if (fileInputs) {
      for (let index = 0; index < fileInputs.length; index++) {
        const element = fileInputs[index];
        $('progress').eq(index).remove();
      }
    }

    this.archivoTipo = archivosTipo[type].tipo;
    this.archivoTipoId = type;

    if (type == 0) {
      this.isVideo = false;
      this.fotos = [];
      this.sizes = [];
      $("#fileInput").click();
      $("#fileInput").on("change", evt => {
        evt.preventDefault();
        evt.stopPropagation();
        evt.stopImmediatePropagation();
        const fileInputs = (document.getElementById("fileInput") as HTMLInputElement).files;
        this.cantidad = fileInputs?.length;
        this.losArchivos = fileInputs;
        console.log('mis archivos son ');
        console.dir(this.losArchivos);
        setTimeout(() => {
          if (this.cantidad && this.cantidad > 0) {
            for (let index = 0; index < this.cantidad; index++) {

              if(fileInputs){
                const file = fileInputs[index];
                let sizeInMB = (file.size / (1024*1024)).toFixed(2); 
                var reader = new FileReader();
                reader.readAsDataURL(file);
      
                reader.onload = e => {
                  if (e.target) {
                    const b64 = e.target.result;
                    this.daImagen = b64; 
                    
                    const nuevaImagen = {
                      IdTipo: type,
                      Tipo: this.archivoTipo,
                      Foto: this.daImagen,
                      Fecha: new Date().toISOString(),
                      Nombre: file.name,
                      Descripcion: 'Imagen del cliente. Aquí puedes agregar una descripción.',
                      Size: file.size,
                      SizeMb: sizeInMB
                    };
                    /*
                    this.img.IdTipo=type;
                    this.img.Tipo=this.archivoTipo;
                    this.img.Foto= this.daImagen;//.split(',')[1];
                    this.img.Fecha = new Date().toISOString();
                    this.img.Nombre = file.name;
                    this.img.Descripcion = 'Imagen del proveedor del servicio. Aquí puedes agregar una descripción.';
                    this.img.Size = file.size;
                    this.img.SizeMb = sizeInMB;
*/

                    this.fotos.push(nuevaImagen);
                    this.sizes.push(file.size);
                    //this.img={};   
                  }
                  
                  if (index == (fileInputs.length-1)) {
                    $('#loadingHeader').fadeIn();
                    $('#title-list').fadeIn();
                    this.dataService.set(this.fotos);
                    localStorage.setItem('fotos', JSON.stringify(this.fotos));
                    this.gratestSize = this.findLargestSize(this.sizes);
                  }
                }; 
              }
            }
            
          }else{
            $("#imagenesConteo").fadeOut('slow');
            $("#buttonSubmit").fadeOut('slow');
          }
        }, this.randomIntFromInterval(1, 5));
        
        //setTimeout(() => {this.loadingFiles();}, 900);
        setTimeout(() => {
          //this.router.navigateByUrl("subir-imagenes");
        }, 900);
        
      });
    }

    if (type == 1) {
      this.isVideo = true;
      this.videos = [];
      $("#fileInputV").click();
      $("#fileInputV").on("change", evt => {
        evt.preventDefault();
        evt.stopPropagation();
        evt.stopImmediatePropagation();
        const fileInputVs = (document.getElementById("fileInputV") as HTMLInputElement).files;//const fileInputs = (document.getElementById("fileInputV") as HTMLInputElement).files;
        this.cantidad = fileInputVs?.length;
        this.losArchivos = fileInputVs;
        console.log('mis archivos son ');
        console.dir(this.losArchivos);
        setTimeout(() => {
          if (fileInputVs && fileInputVs.length > 0) {
            
            for (let index = 0; index < fileInputVs.length; index++) {
              const file = fileInputVs[index];
              let sizeInMB = (file.size / (1024*1024)).toFixed(2); 

              var reader = new FileReader();
              reader.readAsDataURL(file);

              reader.onload = e => {
                if (e.target?.result) {
                  const elVideo = e.target.result;
                  //alert(file.name)
                  this.vid.IdTipo = type;
                  this.vid.Tipo = this.archivoTipo;
                  this.vid.Video = elVideo.toString();
                  this.vid.Fecha = new Date().toISOString();
                  this.vid.Descripcion = file.name;
                  this.vid.Size = file.size;
                  this.vid.SizeMb = sizeInMB;
                  this.vid.SerieId = 0;
                  this.videos.push(this.vid);
                  this.sizesVids.push(file.size);
                  this.vid={};
                }
              };

              if (index == (fileInputVs.length-1)) {
                $('#loadingHeader').fadeIn();
                $('#title-list').fadeIn();
                
                console.log('Los videos son ');
                console.dir(this.videos);

                this.gratestSize = this.findLargestSize(this.sizesVids);
              }
              
            }
            
          }else{}
        }, this.randomIntFromInterval(1, 5));
        //setTimeout(() => {this.loadingFiles();}, 900);
        setTimeout(() => {
          //this.router.navigateByUrl("subir-videos");
        }, 900);
        
      });
    }

    if (type == 2) {
      this.isVideo = false;
      this.pdfs = [];
      $("#fileInputP").click();
      $("#fileInputP").on("change", evt => {
        evt.preventDefault();
        evt.stopPropagation();
        evt.stopImmediatePropagation();
        const fileInputsP = (document.getElementById("fileInputP") as HTMLInputElement).files;
        this.cantidad = fileInputsP?.length;
        this.losArchivos = fileInputsP;
        console.log('mis archivos son ');
        console.dir(this.losArchivos);

        setTimeout(() => {
          if (this.cantidad && this.cantidad > 0) {
            for (let index = 0; index < this.cantidad; index++) {
              if(fileInputsP){
                const file = fileInputsP[index];
                let sizeInMB = (file.size / (1024*1024)).toFixed(2); 
                var reader = new FileReader();
                reader.readAsDataURL(file);
      
                reader.onload = e => {
                  if (e.target) {
                    const b64 = e.target.result;
                    this.daImagen = b64?.toString().split(',')[1]; 
                    this.pdf.IdTipo=type;
                    this.pdf.Tipo=this.archivoTipo;
                    this.pdf.Pdf= pdfIconUrl;
                    this.pdf.Fecha = new Date().toISOString();
                    this.pdf.Descripcion = file.name;
                    this.pdf.Size = file.size;
                    this.pdf.SizeMb = sizeInMB;
                    this.pdfs.push(this.pdf);
                    this.sizesPdfs.push(file.size);
                    this.pdf={};   
                  }
                  
                  if (index == (fileInputsP.length-1)) {
                    $('#loadingHeader').fadeIn();
                    $('#title-list').fadeIn();
                    
                    this.gratestSize = this.findLargestSize(this.sizesPdfs);
                  }
                }; 
              }
            }
            
          }else{
            $("#imagenesConteo").fadeOut('slow');
            $("#buttonSubmit").fadeOut('slow');
          }
        }, this.randomIntFromInterval(1, 5));

        
        //setTimeout(() => {this.loadingFiles();}, 900);
        setTimeout(() => {
          this.router.navigateByUrl("comments");
        }, 900);
        
      });
    }

    
  }


  guardarArchivos(){
    //this.toaster.dismissToast();
    //alert(this.fileType)

    setTimeout(() => {
      //localStorage.setItem('fotos', JSON.stringify(this.fotos));
      //$('#botonAtras').click();  
      this.dataService.set(this.fotos);
      this.goBack();
    }, 900);
    

    if (this.fotos.length > 0) {
      //localStorage.setItem('fotos', JSON.stringify(this.fotos));
      //this.dataService.set('Aqui voy otra vez');
      //console.log('Voy a guardar estas fotos.');

      for (let index = 0; index < this.fotos.length; index++) {
        //const element = this.fotos[index];
      }
      
      //this.goBack();
      //this.router.navigateByUrl("/expediente-emergencia");
      /*
        for (let index = 0; index < this.fotos.length; index++) {
          const element = this.fotos[index];

          this.fotoData = [{
            Foto: element.Foto?.split(',')[1],
            IdAtencion: this.idAtencion,
            RefTipoFotoId: element.IdTipo,
            NombreFirmante: element.NombreFirmante,
            Descripcion: element.Descripcion,
            FechaFirma: element.Fecha
          }]

          
          this.api.GuardarFotos(this.fotoData).pipe( 
            finalize(async ()=>{
              if (index == (this.fotos.length-1)) {
              }
            })
          ).subscribe(
            async (res) =>{
                let codigo = res.status;
                if (index == (this.fotos.length-1)) {
                  this.toaster.presentToastNoButtons('Fotos subidas con éxito!', 'top', 'fotos');
                  $("#imagenesConteo").fadeOut("slow");
                  $("#buttonCancelImage").fadeOut("slow");
                  $("#buttonSubmit").fadeOut("slow");
                  $("#imagenesSubidas").fadeIn("xslow");
                  $("#buttonMore").fadeIn("xslow");

                }
            },
            async (res) => {
              let codigo = res.status;
              this.toaster.presentToastNoButtons(codigo, 'top', 'fotos');
            }
          )

          
        
          console.log("Data de una fotografia ");
            console.dir(this.fotoData);

            if (index==(this.fotos.length-1)) {
              localStorage
            }
        }
      */
      
    }else{
      this.toaster.presentToastNoButtons("Necesitas cargar una imagen o más para guardarlas.", "top", "fotos");
    }
    
  }
  
}
