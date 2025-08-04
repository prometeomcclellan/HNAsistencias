import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ModalFechaPageRoutingModule } from './modal-fecha-routing.module';

import { ModalFechaPage } from './modal-fecha.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ModalFechaPageRoutingModule
  ],
  declarations: [ModalFechaPage]
})
export class ModalFechaPageModule {}
