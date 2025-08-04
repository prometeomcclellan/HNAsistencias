import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ModalTipoServicioPageRoutingModule } from './modal-tipo-servicio-routing.module';

import { ModalTipoServicioPage } from './modal-tipo-servicio.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ModalTipoServicioPageRoutingModule
  ],
  declarations: [ModalTipoServicioPage]
})
export class ModalTipoServicioPageModule {}
