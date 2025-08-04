import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ModalLoaderPageRoutingModule } from './modal-loader-routing.module';

import { ModalLoaderPage } from './modal-loader.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ModalLoaderPageRoutingModule
  ],
  declarations: [ModalLoaderPage]
})
export class ModalLoaderPageModule {}
