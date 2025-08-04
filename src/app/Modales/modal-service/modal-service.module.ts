import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ModalServicePageRoutingModule } from './modal-service-routing.module';

import { ModalServicePage } from './modal-service.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ModalServicePageRoutingModule
  ],
  declarations: [ModalServicePage]
})
export class ModalServicePageModule {}
