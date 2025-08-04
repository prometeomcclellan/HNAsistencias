import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ModalConfirmacionPageRoutingModule } from './modal-confirmacion-routing.module';

import { ModalConfirmacionPage } from './modal-confirmacion.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ModalConfirmacionPageRoutingModule
  ],
  declarations: [ModalConfirmacionPage]
})
export class ModalConfirmacionPageModule {}
