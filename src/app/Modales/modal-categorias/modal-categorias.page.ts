import { Category } from './../../environments/category';
import { ApiService } from 'src/app/services/api.service';
import { Component, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { IonModal, NavParams } from '@ionic/angular';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-modal-categorias',
  templateUrl: './modal-categorias.page.html',
  styleUrls: ['./modal-categorias.page.scss'],
})
export class ModalCategoriasPage implements OnInit {
  @ViewChild(IonModal, { static: true }) modal!: IonModal;
  polizasArray:any=[]; polizaActual:any=[]; categorias:any=[];
  polizasActivas:any=[]; polizasExpiradas:any=[]; categoriaASeleccionar:any;
  tipo: any;  selectedOption: any;
  constructor( private api:ApiService, private navParams:NavParams, private router:Router) {
    //this.categorias = this.navParams.get('categorias');
    let misCategorias:any = localStorage.getItem('lasCategorias');
    this.categorias = JSON.parse(misCategorias);
    //console.log('Las categorias en el modal');
    //console.dir(this.categorias)
    /*
    this.api.ObtenerCategorias().pipe(
      finalize(async () => {
        //this.isLoading = false;
      })
    ).subscribe(
      async (res) => {
        console.log('Las categorias ');
        console.dir(res)
        this.categorias = res;
      }
    )
    */
   }

   ionViewDidEnter(){
    setTimeout(() => {
      //this.categorias = this.navParams.get('categorias');
      console.log('Las categorias en el modal');
      console.dir(this.categorias)  
    }, 2000);
    
   }

  ngOnInit() {
  }

  selectCategory(){
    localStorage.setItem('currentCategoryIndex', this.selectedOption);
    this.dismissModal();
  }

  dismissModal(){
    this.modal.canDismiss = true;
    this.categorias = [];
    console.log('jue '+this.modal.canDismiss)
    if (this.modal) {
      this.modal.dismiss();
    }
  }

}
