import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ModalConfirmacionDestinoPage } from './modal-confirmacion-destino.page';

const routes: Routes = [
  {
    path: '',
    component: ModalConfirmacionDestinoPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ModalConfirmacionDestinoPageRoutingModule {}
