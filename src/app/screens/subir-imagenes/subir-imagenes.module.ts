import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { SubirImagenesPageRoutingModule } from './subir-imagenes-routing.module';

import { SubirImagenesPage } from './subir-imagenes.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SubirImagenesPageRoutingModule
  ],
  declarations: [SubirImagenesPage]
})
export class SubirImagenesPageModule {}
