import { Component, OnInit } from '@angular/core';
import { Platform } from '@ionic/angular';
import { notifications } from 'src/environments/environment';
import { ApiService } from '../services/api/api.service';

@Component({
  selector: 'app-notification-center',
  templateUrl: './notification-center.page.html',
  styleUrls: ['./notification-center.page.scss'],
})
export class NotificationCenterPage implements OnInit {
  isIOS: boolean = false;
  notificationData: any = [];

  
  constructor(
    private platform: Platform,
    private api: ApiService, 
  ) { }

  ngOnInit() {
    this.isIOS = this.platform.is('ios');
    this.getnotification();
  }

  getnotification(){
    this.api.get(notifications).then((result:any) =>{
      this.notificationData = result.data;
      // console.log("Notification",this.notificationData)
    })
  }

}
