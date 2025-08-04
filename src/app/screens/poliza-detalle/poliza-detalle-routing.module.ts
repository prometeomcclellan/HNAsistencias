import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { PolizaDetallePage } from './poliza-detalle.page';

const routes: Routes = [
  {
    path: '',
    component: PolizaDetallePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PolizaDetallePageRoutingModule {}
