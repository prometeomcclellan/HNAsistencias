import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ModalFechaPage } from './modal-fecha.page';

const routes: Routes = [
  {
    path: '',
    component: ModalFechaPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ModalFechaPageRoutingModule {}
