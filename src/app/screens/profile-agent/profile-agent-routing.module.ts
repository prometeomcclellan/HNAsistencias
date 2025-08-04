import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ProfileAgentPage } from './profile-agent.page';

const routes: Routes = [
  {
    path: '',
    component: ProfileAgentPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ProfileAgentPageRoutingModule {}
