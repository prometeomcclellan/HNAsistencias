import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ExpedienteClientePage } from './expediente-cliente.page';

const routes: Routes = [
  {
    path: '',
    component: ExpedienteClientePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ExpedienteClientePageRoutingModule {}
