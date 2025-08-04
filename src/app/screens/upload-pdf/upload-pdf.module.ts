import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { UploadPdfPageRoutingModule } from './upload-pdf-routing.module';

import { UploadPdfPage } from './upload-pdf.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    UploadPdfPageRoutingModule
  ],
  declarations: [UploadPdfPage]
})
export class UploadPdfPageModule {}
