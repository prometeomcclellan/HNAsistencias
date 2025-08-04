import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ModalGpsTactilPageRoutingModule } from './modal-gps-tactil-routing.module';

import { ModalGpsTactilPage } from './modal-gps-tactil.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ModalGpsTactilPageRoutingModule
  ],
  declarations: [ModalGpsTactilPage]
})
export class ModalGpsTactilPageModule {}
