import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ModalPaisesPage } from './modal-paises.page';

const routes: Routes = [
  {
    path: '',
    component: ModalPaisesPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ModalPaisesPageRoutingModule {}
