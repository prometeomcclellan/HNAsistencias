import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { VerificationPinPassPageRoutingModule } from './verification-pin-pass-routing.module';

import { VerificationPinPassPage } from './verification-pin-pass.page';

@NgModule({
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    VerificationPinPassPageRoutingModule
  ],
  declarations: [VerificationPinPassPage]
})
export class VerificationPinPassPageModule {}
