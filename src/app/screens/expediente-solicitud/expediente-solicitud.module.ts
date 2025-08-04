import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ExpedienteSolicitudPageRoutingModule } from './expediente-solicitud-routing.module';

import { ExpedienteSolicitudPage } from './expediente-solicitud.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ExpedienteSolicitudPageRoutingModule
  ],
  declarations: [ExpedienteSolicitudPage],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class ExpedienteSolicitudPageModule {}
