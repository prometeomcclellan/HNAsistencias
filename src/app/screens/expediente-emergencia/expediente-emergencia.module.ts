import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ExpedienteEmergenciaPageRoutingModule } from './expediente-emergencia-routing.module';

import { ExpedienteEmergenciaPage } from './expediente-emergencia.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ExpedienteEmergenciaPageRoutingModule
  ],
  declarations: [ExpedienteEmergenciaPage]
})
export class ExpedienteEmergenciaPageModule {}
