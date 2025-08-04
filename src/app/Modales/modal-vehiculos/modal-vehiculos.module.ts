import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ModalVehiculosPageRoutingModule } from './modal-vehiculos-routing.module';

import { ModalVehiculosPage } from './modal-vehiculos.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ModalVehiculosPageRoutingModule
  ],
  declarations: [ModalVehiculosPage]
})
export class ModalVehiculosPageModule {}
