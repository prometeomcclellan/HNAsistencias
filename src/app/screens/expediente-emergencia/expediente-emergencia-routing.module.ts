import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ExpedienteEmergenciaPage } from './expediente-emergencia.page';

const routes: Routes = [
  {
    path: '',
    component: ExpedienteEmergenciaPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ExpedienteEmergenciaPageRoutingModule {}
