import { Component, OnInit } from '@angular/core';
import {
  AlertController,
  MenuController,
  Platform,
  PopoverController,
} from '@ionic/angular';
import { AuthenticationService } from '../services/authentication/authentication.service';
import { MiscService } from '../services/misc/misc.service';
import { Browser } from '@capacitor/browser';


@Component({
  selector: 'app-settings',
  templateUrl: './settings.page.html',
  styleUrls: ['./settings.page.scss'],
})
export class SettingsPage implements OnInit {
  isIOS: boolean = false;

  constructor(
    private alertController: AlertController,
    private popoverController: PopoverController,
    public menuCtrl: MenuController,
    private authenticationService: AuthenticationService,
    private misc: MiscService,
    private platform: Platform

  ) {}

  ngOnInit() {
    this.isIOS = this.platform.is('ios');

  }

  async logout() {
    const alert = await this.alertController.create({
      cssClass: 'my-custom-class',
      header: 'Confirm!',
      mode:'ios',
      message: 'Are you sure you want to logout?',
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel',
          cssClass: 'secondary',
          handler: (blah) => {
          },
        },
        {
          text: 'Yes',
          handler: () => {
            this.authenticationService.logout();
            this.misc.showToast(1, 'Log Out Successfully');
          },
        },
      ],
    });
    await alert.present();
  }

  async privacy(){
    await Browser.open({ url: 'https://svsynergy.com/PrivacyPolicy' });
  }
  async terms(){
    await Browser.open({ url: 'https://svsynergy.com/termsandconditions' });
  }
}
