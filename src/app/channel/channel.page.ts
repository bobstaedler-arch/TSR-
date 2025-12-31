import { Component, OnInit } from '@angular/core';
import { allChannel, imageUrl } from 'src/environments/environment';
import { ApiService } from '../services/api/api.service';
import { MiscService } from '../services/misc/misc.service';

@Component({
  selector: 'app-channel',
  templateUrl: './channel.page.html',
  styleUrls: ['./channel.page.scss'],
})
export class ChannelPage implements OnInit {
  channelData: any ;
  imageUrl = imageUrl;

  constructor(private api: ApiService, private misc: MiscService) {}

  ngOnInit() {
    this.channels();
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
