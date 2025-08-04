import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ModalGpsPage } from './modal-gps.page';

const routes: Routes = [
  {
    path: '',
    component: ModalGpsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ModalGpsPageRoutingModule {}
