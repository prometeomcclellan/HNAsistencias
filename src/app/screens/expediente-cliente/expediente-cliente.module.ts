import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ExpedienteClientePageRoutingModule } from './expediente-cliente-routing.module';

import { ExpedienteClientePage } from './expediente-cliente.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ExpedienteClientePageRoutingModule
  ],
  declarations: [ExpedienteClientePage]
})
export class ExpedienteClientePageModule {}
