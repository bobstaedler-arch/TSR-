import { Component, OnInit } from '@angular/core';
import { ApiService } from '../services/api/api.service';
import { allChannel, dashboard, imageUrl } from 'src/environments/environment';
import { Router } from '@angular/router';
import { MiscService } from '../services/misc/misc.service';

@Component({
  selector: 'app-all-content',
  templateUrl: './all-content.page.html',
  styleUrls: ['./all-content.page.scss'],
})
export class AllContentPage implements OnInit {

  contentData: any = [];
  imageUrl = imageUrl;
  confirmtype: any;
  channelData: any;


  constructor(
    private api: ApiService,
    private router: Router,
    private misc: MiscService
  ) { }

  ngOnInit() {
    this.contentSection();
    if (this.router.getCurrentNavigation()?.extras?.state) {
      this.confirmtype = this.router.getCurrentNavigation()?.extras?.state;
    }
    this.channels();
  }

  contentSection() {
    this.api.get(dashboard).then((result: any) => {
      if (result.status == 200) {
        this.contentData = result.data;
      }
    });
  }

  channels() {
    this.api.get(allChannel).then((result: any) => {
      if (result.status == 200) {
        this.channelData = result.data.channel;
      } else {
        this.misc.showToast(0, result?.data?.message);
      }
    });
  }
}
