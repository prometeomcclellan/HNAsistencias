import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ModalCategoriasPage } from './modal-categorias.page';

const routes: Routes = [
  {
    path: '',
    component: ModalCategoriasPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ModalCategoriasPageRoutingModule {}
