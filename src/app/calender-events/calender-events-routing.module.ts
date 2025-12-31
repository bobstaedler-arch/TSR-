import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { CalenderEventsPage } from './calender-events.page';

const routes: Routes = [
  {
    path: '',
    component: CalenderEventsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CalenderEventsPageRoutingModule {}
