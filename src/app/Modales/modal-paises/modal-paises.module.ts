import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ModalPaisesPageRoutingModule } from './modal-paises-routing.module';

import { ModalPaisesPage } from './modal-paises.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ModalPaisesPageRoutingModule
  ],
  declarations: [ModalPaisesPage]
})
export class ModalPaisesPageModule {}
