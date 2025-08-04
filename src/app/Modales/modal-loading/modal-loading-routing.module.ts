import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ModalLoadingPage } from './modal-loading.page';

const routes: Routes = [
  {
    path: '',
    component: ModalLoadingPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ModalLoadingPageRoutingModule {}
