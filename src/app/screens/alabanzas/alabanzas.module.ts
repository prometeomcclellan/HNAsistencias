import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { AlabanzasPageRoutingModule } from './alabanzas-routing.module';

import { AlabanzasPage } from './alabanzas.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    AlabanzasPageRoutingModule
  ],
  declarations: [AlabanzasPage],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AlabanzasPageModule {}
