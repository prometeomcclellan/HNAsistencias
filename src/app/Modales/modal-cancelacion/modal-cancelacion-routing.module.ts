import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ModalCancelacionPage } from './modal-cancelacion.page';

const routes: Routes = [
  {
    path: '',
    component: ModalCancelacionPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ModalCancelacionPageRoutingModule {}
