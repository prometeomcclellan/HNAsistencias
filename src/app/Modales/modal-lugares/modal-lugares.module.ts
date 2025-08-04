import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ModalLugaresPageRoutingModule } from './modal-lugares-routing.module';

import { ModalLugaresPage } from './modal-lugares.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ModalLugaresPageRoutingModule
  ],
  declarations: [ModalLugaresPage]
})
export class ModalLugaresPageModule {}
