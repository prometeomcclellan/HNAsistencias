import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ModalAlertAcceptPage } from './modal-alert-accept.page';

const routes: Routes = [
  {
    path: '',
    component: ModalAlertAcceptPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ModalAlertAcceptPageRoutingModule {}
