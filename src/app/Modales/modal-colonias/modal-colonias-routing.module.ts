import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ModalColoniasPage } from './modal-colonias.page';

const routes: Routes = [
  {
    path: '',
    component: ModalColoniasPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ModalColoniasPageRoutingModule {}
