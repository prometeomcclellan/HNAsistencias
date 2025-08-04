import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { RegisterAnimatePage } from './register-animate.page';

const routes: Routes = [
  {
    path: '',
    component: RegisterAnimatePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class RegisterAnimatePageRoutingModule {}
