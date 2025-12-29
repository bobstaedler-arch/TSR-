import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { CommunityNetworkPageRoutingModule } from './community-network-routing.module';

import { CommunityNetworkPage } from './community-network.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    CommunityNetworkPageRoutingModule
  ],
  declarations: [CommunityNetworkPage]
})
export class CommunityNetworkPageModule {}
