import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ModalTransicionPage } from './modal-transicion.page';

const routes: Routes = [
  {
    path: '',
    component: ModalTransicionPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ModalTransicionPageRoutingModule {}
