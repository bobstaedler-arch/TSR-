import { Component, OnInit } from '@angular/core';
import { ModalController, Platform } from '@ionic/angular';
import { imageUrl, news, newsMedia, podcast } from 'src/environments/environment';
import { CalanderModalComponent } from '../components/calander-modal/calander-modal.component';
import { ApiService } from '../services/api/api.service';
import { MiscService } from '../services/misc/misc.service';

@Component({
  selector: 'app-news',
  templateUrl: './news.page.html',
  styleUrls: ['./news.page.scss'],
})
export class NewsPage implements OnInit {
  newsData: any;
  mediaData:any;
  podcastData:any;
  imageUrl = imageUrl;
  isIOS: boolean = false;
  public segment: string = "News";

  constructor(
    private modalController: ModalController,
    private api: ApiService,
    private misc: MiscService,
    private platform: Platform,
  ) {}

  ngOnInit() {
    this.isIOS = this.platform.is('ios');
    this.news();
    this.newsMedia();
    this.poadCast();
  }

  async presentModal() {
    const modal = await this.modalController.create({
      component: CalanderModalComponent,
      cssClass: 'my-custom-class',
    });
    return await modal.present();
  }

  news() {
    this.api.get(news).then((result: any) => {
      if (result.status == 200) {
        this.newsData = result.data;
      } else {
        this.misc.showToast(0, result?.data?.message);
      }
    });
  }

  newsMedia() {
    this.api.get(newsMedia).then((result: any) => {
      if (result.status == 200) {
        this.mediaData = result.data;
      } else {
        this.misc.showToast(0, result?.data?.message);
      }
    });
  }

  poadCast() {
    this.api.get(podcast).then((result: any) => {
      if (result.status == 200) {
        this.podcastData = result.data;
      } else {
        this.misc.showToast(0, result?.message);
      }
    });
  }

  segmentChanged(ev: any) {
    this.segment = ev.detail.value;
  }
}
