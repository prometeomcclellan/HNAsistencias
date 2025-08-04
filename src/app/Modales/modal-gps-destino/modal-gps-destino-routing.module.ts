import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ModalGpsDestinoPage } from './modal-gps-destino.page';

const routes: Routes = [
  {
    path: '',
    component: ModalGpsDestinoPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ModalGpsDestinoPageRoutingModule {}
