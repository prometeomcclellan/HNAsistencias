import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ModalColoniasPageRoutingModule } from './modal-colonias-routing.module';

import { ModalColoniasPage } from './modal-colonias.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ModalColoniasPageRoutingModule
  ],
  declarations: [ModalColoniasPage]
})
export class ModalColoniasPageModule {}
