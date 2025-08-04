import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ModalResultadoPageRoutingModule } from './modal-resultado-routing.module';

import { ModalResultadoPage } from './modal-resultado.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ModalResultadoPageRoutingModule
  ],
  declarations: [ModalResultadoPage]
})
export class ModalResultadoPageModule {}
