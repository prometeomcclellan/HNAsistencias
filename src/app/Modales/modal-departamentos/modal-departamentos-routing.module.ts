import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ModalDepartamentosPage } from './modal-departamentos.page';

const routes: Routes = [
  {
    path: '',
    component: ModalDepartamentosPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ModalDepartamentosPageRoutingModule {}
