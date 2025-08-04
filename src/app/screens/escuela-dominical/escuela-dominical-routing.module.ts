import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { EscuelaDominicalPage } from './escuela-dominical.page';

const routes: Routes = [
  {
    path: '',
    component: EscuelaDominicalPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class EscuelaDominicalPageRoutingModule {}
