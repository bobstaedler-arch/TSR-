import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { AllContentPage } from './all-content.page';

const routes: Routes = [
  {
    path: '',
    component: AllContentPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AllContentPageRoutingModule {}
