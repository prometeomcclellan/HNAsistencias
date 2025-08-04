import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ModalLugaresPage } from './modal-lugares.page';

const routes: Routes = [
  {
    path: '',
    component: ModalLugaresPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ModalLugaresPageRoutingModule {}
