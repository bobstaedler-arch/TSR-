import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { NotificationCenterPageRoutingModule } from './notification-center-routing.module';

import { NotificationCenterPage } from './notification-center.page';
import { ComponentsModule } from '../components/components.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    NotificationCenterPageRoutingModule,
    ComponentsModule
  ],
  declarations: [NotificationCenterPage]
})
export class NotificationCenterPageModule {}
