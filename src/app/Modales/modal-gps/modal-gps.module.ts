import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ModalGpsPageRoutingModule } from './modal-gps-routing.module';

import { ModalGpsPage } from './modal-gps.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ModalGpsPageRoutingModule
  ],
  declarations: [ModalGpsPage]
})
export class ModalGpsPageModule {}
