import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ModalPolizasPageRoutingModule } from './modal-polizas-routing.module';

import { ModalPolizasPage } from './modal-polizas.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ModalPolizasPageRoutingModule
  ],
  declarations: [ModalPolizasPage]
})
export class ModalPolizasPageModule {}
