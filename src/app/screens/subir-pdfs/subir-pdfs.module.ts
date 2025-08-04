import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { SubirPdfsPageRoutingModule } from './subir-pdfs-routing.module';

import { SubirPdfsPage } from './subir-pdfs.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SubirPdfsPageRoutingModule
  ],
  declarations: [SubirPdfsPage]
})
export class SubirPdfsPageModule {}
