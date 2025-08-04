import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { PolizaDetallePageRoutingModule } from './poliza-detalle-routing.module';

import { PolizaDetallePage } from './poliza-detalle.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    PolizaDetallePageRoutingModule
  ],
  declarations: [PolizaDetallePage]
})
export class PolizaDetallePageModule {}
