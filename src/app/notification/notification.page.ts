import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { isPlatform } from '@ionic/angular';
import { login, notification } from 'src/environments/environment';
import { ApiService } from '../services/api/api.service';
import { AuthenticationService } from '../services/authentication/authentication.service';
import { MiscService } from '../services/misc/misc.service';

@Component({
  selector: 'app-notification',
  templateUrl: './notification.page.html',
  styleUrls: ['./notification.page.scss'],
})
export class NotificationPage implements OnInit {
  notifyData: object;
  news_notification_setting: number = null
  campaign_notification_setting: number = null
  groupchat_notification_setting: number = null 
  constructor(
    private misc: MiscService,
    private api: ApiService,
    private router: Router,
    private authenticationService: AuthenticationService
  ) {}

  ngOnInit() {
    this.getNotification();
  }

  getNotification() {
    this.news_notification_setting = this.authenticationService.userInfo.news_notification_setting;
    this.campaign_notification_setting = this.authenticationService.userInfo.campaign_notification_setting;
    this.groupchat_notification_setting = this.authenticationService.userInfo.groupchat_notification_setting;
  }

  onSubmit() {
    var device_token = localStorage.getItem('device_token');
    var dataToSend = {
      device_type: isPlatform("android") ? "android" : (isPlatform("ios") ? "ios" : "web"),
      device_token: device_token,
      device_id: localStorage.getItem('device_id') || 123,
      news_notification_setting: this.news_notification_setting ? 1 : 0,
      campaign_notification_setting: this.campaign_notification_setting ? 1 : 0,
      groupchat_notification_setting: this.groupchat_notification_setting ? 1 : 0
    };
    this.misc.presentLoading();
    this.api.post(notification, dataToSend).then((result: any) => {
      this.misc.closePresentLoading();
      if (result.type == 'success' && result.status == 200) {
        this.authenticationService.setNotification(dataToSend)
        this.misc.showToast(1, result?.data?.message);
        this.router.navigate(['/settings']);
      } else {
        this.misc.showToast(0, result?.message);
      }
    });
  }
}
