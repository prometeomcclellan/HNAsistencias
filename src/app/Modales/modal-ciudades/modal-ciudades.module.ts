import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ModalCiudadesPageRoutingModule } from './modal-ciudades-routing.module';

import { ModalCiudadesPage } from './modal-ciudades.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ModalCiudadesPageRoutingModule
  ],
  declarations: [ModalCiudadesPage]
})
export class ModalCiudadesPageModule {}
