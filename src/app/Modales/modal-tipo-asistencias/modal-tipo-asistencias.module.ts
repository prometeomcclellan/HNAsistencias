import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ModalTipoAsistenciasPageRoutingModule } from './modal-tipo-asistencias-routing.module';

import { ModalTipoAsistenciasPage } from './modal-tipo-asistencias.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ModalTipoAsistenciasPageRoutingModule
  ],
  declarations: [ModalTipoAsistenciasPage]
})
export class ModalTipoAsistenciasPageModule {}
