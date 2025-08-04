import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { VerificationPinPassPage } from './verification-pin-pass.page';

const routes: Routes = [
  {
    path: '',
    component: VerificationPinPassPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class VerificationPinPassPageRoutingModule {}
