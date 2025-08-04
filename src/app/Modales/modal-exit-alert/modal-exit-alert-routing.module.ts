import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ModalExitAlertPage } from './modal-exit-alert.page';

const routes: Routes = [
  {
    path: '',
    component: ModalExitAlertPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ModalExitAlertPageRoutingModule {}
