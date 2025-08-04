import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ModalTipoServicioPage } from './modal-tipo-servicio.page';

const routes: Routes = [
  {
    path: '',
    component: ModalTipoServicioPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ModalTipoServicioPageRoutingModule {}
