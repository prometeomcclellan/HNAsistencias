import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ModalCiudadesPage } from './modal-ciudades.page';

const routes: Routes = [
  {
    path: '',
    component: ModalCiudadesPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ModalCiudadesPageRoutingModule {}
