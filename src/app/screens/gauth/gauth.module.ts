import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { GauthPageRoutingModule } from './gauth-routing.module';

import { GauthPage } from './gauth.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    GauthPageRoutingModule
  ],
  declarations: [GauthPage]
})
export class GauthPageModule {}
