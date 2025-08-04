import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ModalIndicadoresPageRoutingModule } from './modal-indicadores-routing.module';

import { ModalIndicadoresPage } from './modal-indicadores.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ModalIndicadoresPageRoutingModule
  ],
  declarations: [ModalIndicadoresPage]
})
export class ModalIndicadoresPageModule {}
