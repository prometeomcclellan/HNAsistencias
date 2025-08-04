import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ModalDepartamentosPageRoutingModule } from './modal-departamentos-routing.module';

import { ModalDepartamentosPage } from './modal-departamentos.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ModalDepartamentosPageRoutingModule
  ],
  declarations: [ModalDepartamentosPage]
})
export class ModalDepartamentosPageModule {}
