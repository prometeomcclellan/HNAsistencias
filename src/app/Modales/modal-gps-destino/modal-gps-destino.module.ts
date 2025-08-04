import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ModalGpsDestinoPageRoutingModule } from './modal-gps-destino-routing.module';

import { ModalGpsDestinoPage } from './modal-gps-destino.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ModalGpsDestinoPageRoutingModule
  ],
  declarations: [ModalGpsDestinoPage]
})
export class ModalGpsDestinoPageModule {}
