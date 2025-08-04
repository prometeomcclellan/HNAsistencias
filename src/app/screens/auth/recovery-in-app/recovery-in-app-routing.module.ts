import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { RecoveryInAppPage } from './recovery-in-app.page';

const routes: Routes = [
  {
    path: '',
    component: RecoveryInAppPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class RecoveryInAppPageRoutingModule {}
