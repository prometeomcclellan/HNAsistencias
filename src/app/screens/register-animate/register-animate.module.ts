import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { RegisterAnimatePageRoutingModule } from './register-animate-routing.module';

import { RegisterAnimatePage } from './register-animate.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RegisterAnimatePageRoutingModule
  ],
  declarations: [RegisterAnimatePage]
})
export class RegisterAnimatePageModule {}
