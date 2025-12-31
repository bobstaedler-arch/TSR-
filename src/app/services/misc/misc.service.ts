import { Injectable } from '@angular/core';
import { LoadingController, ToastController } from '@ionic/angular';

@Injectable({
  providedIn: 'root',
})
export class MiscService {
  presenLoading: any;
  filterList: any;

  constructor(
    private loadingController: LoadingController,
    private toastController: ToastController
  ) {
    this.filterList = [
      { name: 'Article', value: 'article', color: '#2D9CDB' },
      { name: 'About us', value: 'challenges', color: '#2D9CDB' },
      { name: 'Campaign', value: 'announcements', color: '#EB5757' },
      { name: 'Events', value: 'events', color: '#9B51E0' },
      { name: 'Letters', value: 'letters', color: '#262262' },
      { name: 'News', value: 'learning_module_pdf', color: '#2D9CDB' },
      { name: 'Presentations', value: 'presentations', color: '#18C1F3' },
      { name: 'Schedule', value: 'schedule', color: '#18C1F3' },
    ];
  }

  presentLoading = async () => {
    this.presenLoading = await this.loadingController.create({
      message: 'Please wait...',
    });
    this.presenLoading.present();
  };

  closePresentLoading = () => {
    if (this.presenLoading) {
      this.presenLoading.dismiss();
    }
  };

  async showToast(type, message) {
    const toast = await this.toastController.create({
      message: message,
      duration: 3000,
      cssClass: type == 0 ? 'errorToaster' : 'successToaster',
    });
    toast.present();
  }
}
