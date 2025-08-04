import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ModalIndicadoresPage } from './modal-indicadores.page';

const routes: Routes = [
  {
    path: '',
    component: ModalIndicadoresPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ModalIndicadoresPageRoutingModule {}
