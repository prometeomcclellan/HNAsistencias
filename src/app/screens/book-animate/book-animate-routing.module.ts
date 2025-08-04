import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { BookAnimatePage } from './book-animate.page';

const routes: Routes = [
  {
    path: '',
    component: BookAnimatePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class BookAnimatePageRoutingModule {}
