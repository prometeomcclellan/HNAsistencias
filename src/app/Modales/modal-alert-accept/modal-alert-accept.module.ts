import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ModalAlertAcceptPageRoutingModule } from './modal-alert-accept-routing.module';

import { ModalAlertAcceptPage } from './modal-alert-accept.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ModalAlertAcceptPageRoutingModule
  ],
  schemas:[CUSTOM_ELEMENTS_SCHEMA],
  declarations: [ModalAlertAcceptPage]
})
export class ModalAlertAcceptPageModule {}
