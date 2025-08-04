import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { SubirPdfsPage } from './subir-pdfs.page';

const routes: Routes = [
  {
    path: '',
    component: SubirPdfsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SubirPdfsPageRoutingModule {}
