import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ModalServicePage } from './modal-service.page';

const routes: Routes = [
  {
    path: '',
    component: ModalServicePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ModalServicePageRoutingModule {}
