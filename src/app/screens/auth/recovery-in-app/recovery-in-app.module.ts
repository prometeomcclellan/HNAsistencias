import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { RecoveryInAppPageRoutingModule } from './recovery-in-app-routing.module';

import { RecoveryInAppPage } from './recovery-in-app.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RecoveryInAppPageRoutingModule
  ],
  declarations: [RecoveryInAppPage]
})
export class RecoveryInAppPageModule {}
