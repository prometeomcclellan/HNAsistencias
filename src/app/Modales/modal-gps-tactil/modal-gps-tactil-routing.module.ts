import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ModalGpsTactilPage } from './modal-gps-tactil.page';

const routes: Routes = [
  {
    path: '',
    component: ModalGpsTactilPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ModalGpsTactilPageRoutingModule {}
