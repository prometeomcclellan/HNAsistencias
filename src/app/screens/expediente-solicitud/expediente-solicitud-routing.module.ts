import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ExpedienteSolicitudPage } from './expediente-solicitud.page';

const routes: Routes = [
  {
    path: '',
    component: ExpedienteSolicitudPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ExpedienteSolicitudPageRoutingModule {}
