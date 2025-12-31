import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { NotificationCenterPage } from './notification-center.page';

const routes: Routes = [
  {
    path: '',
    component: NotificationCenterPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class NotificationCenterPageRoutingModule {}
