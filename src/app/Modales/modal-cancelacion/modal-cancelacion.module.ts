import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ModalCancelacionPageRoutingModule } from './modal-cancelacion-routing.module';

import { ModalCancelacionPage } from './modal-cancelacion.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ModalCancelacionPageRoutingModule
  ],
  declarations: [ModalCancelacionPage]
})
export class ModalCancelacionPageModule {}
