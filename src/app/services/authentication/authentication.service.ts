import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { ToastController, isPlatform } from '@ionic/angular';
import { BehaviorSubject } from 'rxjs';
import {
  allChannels,
  getQuestionslist,
  login,
  myProfile,
  register,
  resetPassword,
  validatetoken,
} from 'src/environments/environment';
import { ApiService } from '../api/api.service';
import { MiscService } from '../misc/misc.service';
import { Device } from '@capacitor/device';

@Injectable({
  providedIn: 'root',
})
export class AuthenticationService {
  authenticationState = new BehaviorSubject(null);
  imageState = new BehaviorSubject(false);
  userInfo: any = localStorage.getItem('USERDATA')
    ? JSON.parse(localStorage.getItem('USERDATA'))
    : null;
  token: string = localStorage.getItem('USERTOKEN')
    ? localStorage.getItem('USERTOKEN')
    : null;
  profileData: any = {};
  constructor(
    private api: ApiService,
    private misc: MiscService,
    private router: Router
  ) {
    this.validateToken();
  }

  validateToken() {
    return new Promise(async (resolve) => {

    const info = await Device.getId();
    localStorage.setItem('device_id', info.identifier);
    var device_token = localStorage.getItem('device_token');
    var device_type =  isPlatform("android") ? "android" : (isPlatform("ios") ? "ios" : "web");
      // console.log("this.token = ", this.token)
<<<<<<< HEAD
      // if (this.token) {
=======
       if (this.token) {
>>>>>>> 9a95c48b60c8acf2267a35731dda72fdbb7284ae
        localStorage.setItem('USERTOKEN',"");
        console.log(validatetoken);
        console.log(JSON.stringify({device_id:info.identifier, device_token: device_token, device_type:device_type}))
        this.api.post(validatetoken, {device_id:info.identifier, device_token: device_token, device_type:device_type}).then((result: any) => {
          if (result?.status == 200) {
            // console.log("true")
            result?.data?.token && localStorage.setItem("USERTOKEN",result?.data?.token)
            this.authenticationState.next(true);
          } else {
            // console.log("false")
            this.logout();
            this.authenticationState.next(false);
          }
          resolve(result);
        });
<<<<<<< HEAD
      // } else {
      //   console.log("false else")
       //  this.authenticationState.next(false);
       //}
=======
       } else {
      //   console.log("false else")
         this.authenticationState.next(false);
       }
>>>>>>> 9a95c48b60c8acf2267a35731dda72fdbb7284ae
    });
  }

  signupUp(payload) {
    return new Promise((resolve) => {
      this.api.post(register, payload).then((result: any) => {
        if (result.status == 200) {
          this.userInfo = result.data;
          this.token = result.data.token;
          localStorage.setItem('USERTOKEN', result.data.token);
          localStorage.setItem('USERDATA', JSON.stringify(result.data));
          this.authenticationState.next(true);
        }
        resolve(result);
      });
    });
  }

  login(data) {
    return new Promise((resolve) => {
      this.api.post(login, data).then((result: any) => {
        // console.log(result);
        if (result.status === 200) {
          this.userInfo = result.data;
          this.token = result.data.token;
          localStorage.setItem('USERTOKEN', result.data.token);
          localStorage.setItem('USERDATA', JSON.stringify(result.data));
          this.authenticationState.next(true);
        }
        resolve(result);
      });
    });
  }

  logout() {
    return new Promise((resolve) => {
      this.userInfo = null;
      this.token = null;
      localStorage.removeItem('USERTOKEN');
      localStorage.removeItem('USERDATA');
      this.authenticationState.next(false);
    });
  }

  getProfile() {
    return new Promise((resolve) => {
      this.api.get(myProfile).then((result: any) => {
        resolve(result);
      });
    });
  }

  setNotification(data) {
    this.userInfo.news_notification_setting = data.news_notification_setting;
    this.userInfo.campaign_notification_setting =
      data.campaign_notification_setting;
    this.userInfo.groupchat_notification_setting =
      data.groupchat_notification_setting;
    localStorage.setItem('USERDATA', JSON.stringify(this.userInfo));
  }

  getItems(id) {
    return new Promise((resolve) => {
      const url = `${allChannels}?channel_id=${id}`;
      this.api.get(url).then((result: any) => {
        resolve(result);
      });
    });
  }

}
