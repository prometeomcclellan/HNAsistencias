import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ModalPolizasEmergenciaPageRoutingModule } from './modal-polizas-emergencia-routing.module';

import { ModalPolizasEmergenciaPage } from './modal-polizas-emergencia.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ModalPolizasEmergenciaPageRoutingModule
  ],
  declarations: [ModalPolizasEmergenciaPage]
})
export class ModalPolizasEmergenciaPageModule {}
