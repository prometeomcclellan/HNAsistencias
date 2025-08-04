import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ProfileAgentPageRoutingModule } from './profile-agent-routing.module';

import { ProfileAgentPage } from './profile-agent.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ProfileAgentPageRoutingModule
  ],
  declarations: [ProfileAgentPage]
})
export class ProfileAgentPageModule {}
