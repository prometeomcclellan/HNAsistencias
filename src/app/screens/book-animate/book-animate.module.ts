import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { BookAnimatePageRoutingModule } from './book-animate-routing.module';

import { BookAnimatePage } from './book-animate.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    BookAnimatePageRoutingModule
  ],
  declarations: [BookAnimatePage]
})
export class BookAnimatePageModule {}
