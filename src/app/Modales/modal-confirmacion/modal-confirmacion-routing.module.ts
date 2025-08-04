import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ModalConfirmacionPage } from './modal-confirmacion.page';

const routes: Routes = [
  {
    path: '',
    component: ModalConfirmacionPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ModalConfirmacionPageRoutingModule {}
