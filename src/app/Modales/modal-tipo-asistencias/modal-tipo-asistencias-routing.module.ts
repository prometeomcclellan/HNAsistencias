import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ModalTipoAsistenciasPage } from './modal-tipo-asistencias.page';

const routes: Routes = [
  {
    path: '',
    component: ModalTipoAsistenciasPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ModalTipoAsistenciasPageRoutingModule {}
