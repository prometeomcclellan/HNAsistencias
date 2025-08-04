import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ModalVehiculosPage } from './modal-vehiculos.page';

const routes: Routes = [
  {
    path: '',
    component: ModalVehiculosPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ModalVehiculosPageRoutingModule {}
