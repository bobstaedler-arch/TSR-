import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { CalenderEventsPageRoutingModule } from './calender-events-routing.module';

import { CalenderEventsPage } from './calender-events.page';
import { ComponentsModule } from '../components/components.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    CalenderEventsPageRoutingModule,
    ComponentsModule
  ],
  declarations: [CalenderEventsPage]
})
export class CalenderEventsPageModule {}
