import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ModalPolizasPage } from './modal-polizas.page';

const routes: Routes = [
  {
    path: '',
    component: ModalPolizasPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ModalPolizasPageRoutingModule {}
