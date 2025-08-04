import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { AlabanzasPage } from './alabanzas.page';

const routes: Routes = [
  {
    path: '',
    component: AlabanzasPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AlabanzasPageRoutingModule {}
