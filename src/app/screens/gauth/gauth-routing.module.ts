import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { GauthPage } from './gauth.page';

const routes: Routes = [
  {
    path: '',
    component: GauthPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class GauthPageRoutingModule {}
