import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ModalFirmaPage } from './modal-firma.page';

const routes: Routes = [
  {
    path: '',
    component: ModalFirmaPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ModalFirmaPageRoutingModule {}
