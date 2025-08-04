import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { UploadPdfPage } from './upload-pdf.page';

const routes: Routes = [
  {
    path: '',
    component: UploadPdfPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class UploadPdfPageRoutingModule {}
