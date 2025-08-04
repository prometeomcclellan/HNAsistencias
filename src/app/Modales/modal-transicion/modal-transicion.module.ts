import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ModalTransicionPageRoutingModule } from './modal-transicion-routing.module';

import { ModalTransicionPage } from './modal-transicion.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ModalTransicionPageRoutingModule
  ],
  declarations: [ModalTransicionPage]
})
export class ModalTransicionPageModule {}
