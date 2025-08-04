import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ModalPolizasEmergenciaPage } from './modal-polizas-emergencia.page';

const routes: Routes = [
  {
    path: '',
    component: ModalPolizasEmergenciaPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ModalPolizasEmergenciaPageRoutingModule {}
