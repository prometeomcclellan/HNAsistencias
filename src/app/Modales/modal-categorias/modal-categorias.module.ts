import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ModalCategoriasPageRoutingModule } from './modal-categorias-routing.module';

import { ModalCategoriasPage } from './modal-categorias.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ModalCategoriasPageRoutingModule
  ],
  declarations: [ModalCategoriasPage]
})
export class ModalCategoriasPageModule {}
