import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { AllContentPageRoutingModule } from './all-content-routing.module';

import { AllContentPage } from './all-content.page';
import { ComponentsModule } from '../components/components.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    AllContentPageRoutingModule,
    ComponentsModule
  ],
  declarations: [AllContentPage]
})
export class AllContentPageModule {}
