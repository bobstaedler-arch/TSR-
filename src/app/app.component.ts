import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthenticationService } from './services/authentication/authentication.service';
import { Device } from '@capacitor/device';
import { Browser } from '@capacitor/browser';
<<<<<<< HEAD
import { Plugins } from '@capacitor/core';
const { NativeMarket } = Plugins;

=======
import { Plugins} from '@capacitor/core';
const { NativeMarket } = Plugins;



>>>>>>> 9a95c48b60c8acf2267a35731dda72fdbb7284ae
import {
  ActionPerformed,
  PushNotificationSchema,
  PushNotifications,
  Token,
} from '@capacitor/push-notifications';
import { MiscService } from './services/misc/misc.service';
import { config, version } from 'src/environments/environment';
import { ApiService } from './services/api/api.service';
import { AlertController, isPlatform } from '@ionic/angular';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
})
export class AppComponent {
  constructor(
    private authenticationService: AuthenticationService,
    private router: Router,
    private misc: MiscService,
    private api: ApiService,
<<<<<<< HEAD
    private alertController: AlertController
  ) {}

  ngOnInit() {
=======
    private alertController: AlertController,
  ) 
  {}

   ngOnInit() {
>>>>>>> 9a95c48b60c8acf2267a35731dda72fdbb7284ae
    // this.normalPush();
    this.pushConfigure();
    // this.appUpdates();

    this.authenticationService.authenticationState.subscribe((state) => {
      if (state) {
        this.router.navigate(['/dashboard'], { replaceUrl: true });
      } else if (state === false) {
        this.router.navigate(['/login'], { replaceUrl: true });
      }
    });
  }

<<<<<<< HEAD
  appUpdates() {
    var versionString =
      (isPlatform('android') ? 'android_version=' : 'ios_version=') + version;
    this.api.get(config + '?' + versionString).then((result: any) => {
      if (result.type == 'success' && result.data.forceUpdate) {
        this.showUpdateDilaogue();
      }
    });
  }
  async showUpdateDilaogue() {
    const alert = await this.alertController.create({
      header: 'App update available',
      subHeader:
        "There's a new version available, please download in order to continue.",
=======

  appUpdates(){
      var versionString =(isPlatform("android") ? "android_version=": "ios_version=") + version
      this.api.get(config+"?"+versionString).then((result: any)=>{
        if(result.type == "success" && result.data.forceUpdate){
          this.showUpdateDilaogue()
        }
      })
  }
  async showUpdateDilaogue(){

    const alert = await this.alertController.create({
      header: 'App update available',
      subHeader: "There's a new version available, please download in order to continue.",
>>>>>>> 9a95c48b60c8acf2267a35731dda72fdbb7284ae
      buttons: [
        {
          text: 'Download',
          role: 'confirm',
          handler: () => {
<<<<<<< HEAD
            if (isPlatform('android')) {
              NativeMarket.openStoreListing({
                appId: 'com.splusni.app',
              });
            } else {
              window.open('itms-apps://itunes.apple.com/app/id1600234719');
=======
            if(isPlatform("android")){
              NativeMarket.openStoreListing({
                appId: "com.splusni.app"
              })
            }else{
              window.open("itms-apps://itunes.apple.com/app/id1600234719")
>>>>>>> 9a95c48b60c8acf2267a35731dda72fdbb7284ae
            }
          },
        },
      ],
    });

    await alert.present();
<<<<<<< HEAD
=======

>>>>>>> 9a95c48b60c8acf2267a35731dda72fdbb7284ae
  }
  pushConfigure() {
    PushNotifications.requestPermissions().then((result) => {
      if (result.receive === 'granted') {
        // Register with Apple / Google to receive push via APNS/FCM
        PushNotifications.register();
      } else {
        // Show some error
      }
    });

    // On success, we should be able to receive notifications
    PushNotifications.addListener('registration', (token: Token) => {
      localStorage.setItem('device_token', token.value.toString());
      this.logDeviceInfo();
      this.authenticationService.validateToken();
      console.log('Push registration success, token: ' + JSON.stringify(token));
    });

    // Some issue with our setup and push will not work
    PushNotifications.addListener('registrationError', (error: any) => {
      alert('Error on registration: ' + JSON.stringify(error));
      this.authenticationService.validateToken();
    });

    // Show us the notification payload if the app is open on our device
    PushNotifications.addListener(
      'pushNotificationReceived',
      (notification: PushNotificationSchema) => {
        this.misc.showToast(1, notification.data.aps.alert.title);
      }
    );

    // Method called when tapping on a notification
    PushNotifications.addListener(
      'pushNotificationActionPerformed',
      async (notification: ActionPerformed) => {
<<<<<<< HEAD
        if (notification.notification.data.link) {
          // alert(notification.notification.data.link )
          await Browser.open({ url: notification.notification.data.link });
        } else if (notification.notification.data.contentId) {
          this.router.navigate([
            '/content-detail/' + notification.notification.data.contentId,
          ]);
=======
        if(notification.notification.data.link){
          // alert(notification.notification.data.link )
          await Browser.open({ url: notification.notification.data.link });
        }else if(notification.notification.data.contentId){
          this.router.navigate(['/content-detail/'+notification.notification.data.contentId]);
>>>>>>> 9a95c48b60c8acf2267a35731dda72fdbb7284ae
        }
      }
    );
  }
<<<<<<< HEAD

=======
  
>>>>>>> 9a95c48b60c8acf2267a35731dda72fdbb7284ae
  async logDeviceInfo() {
    const info = await Device.getId();
    console.log(info);
    localStorage.setItem('device_id', info.identifier);
  }
}
