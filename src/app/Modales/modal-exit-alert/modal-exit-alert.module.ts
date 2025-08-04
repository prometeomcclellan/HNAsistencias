import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ModalExitAlertPageRoutingModule } from './modal-exit-alert-routing.module';

import { ModalExitAlertPage } from './modal-exit-alert.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ModalExitAlertPageRoutingModule
  ],
  declarations: [ModalExitAlertPage]
})
export class ModalExitAlertPageModule {}
