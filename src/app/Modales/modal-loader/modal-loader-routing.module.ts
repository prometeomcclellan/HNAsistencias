import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ModalLoaderPage } from './modal-loader.page';

const routes: Routes = [
  {
    path: '',
    component: ModalLoaderPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ModalLoaderPageRoutingModule {}
