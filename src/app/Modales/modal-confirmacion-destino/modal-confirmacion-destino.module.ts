import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ModalConfirmacionDestinoPageRoutingModule } from './modal-confirmacion-destino-routing.module';

import { ModalConfirmacionDestinoPage } from './modal-confirmacion-destino.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ModalConfirmacionDestinoPageRoutingModule
  ],
  declarations: [ModalConfirmacionDestinoPage]
})
export class ModalConfirmacionDestinoPageModule {}
