import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { EscuelaDominicalPageRoutingModule } from './escuela-dominical-routing.module';

import { EscuelaDominicalPage } from './escuela-dominical.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    EscuelaDominicalPageRoutingModule
  ],
  declarations: [EscuelaDominicalPage]
})
export class EscuelaDominicalPageModule {}
