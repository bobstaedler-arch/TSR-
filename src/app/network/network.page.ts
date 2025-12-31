import { Component, OnInit } from '@angular/core';
import { Platform } from '@ionic/angular';
import { category, community, content, imageUrl } from 'src/environments/environment';
import { ApiService } from '../services/api/api.service';
import { MiscService } from '../services/misc/misc.service';

@Component({
  selector: 'app-network',
  templateUrl: './network.page.html',
  styleUrls: ['./network.page.scss'],
})
export class NetworkPage implements OnInit {
  isIOS: boolean = false;

  featureSlideOpts = {
    initialSlide: 0,
    speed: 400,
    slidesPerView: 2.4,
    autoplay: false,
  };

  travelSlideOpts = {
    initialSlide: 0,
    speed: 400,
    slidesPerView: 2,
    autoplay: false,
  };

  EventSlideOpts = {
    initialSlide: 0,
    speed: 400,
    slidesPerView: 1.9,
    autoplay: false,
  }

  allChannels: any;
  finalChannelContentList: any[];
  activeCategory: string = 'all';
  filterList: any;
  resultFlag: boolean = false;
  imageUrl = imageUrl;
  categorytype: Array<{
    name: string
  }>;
  communitydetail: Array<{
    name: string,
    community: any
  }>;

  constructor(
    private api: ApiService,
    private misc: MiscService,
    private platform: Platform
  ) { }

  ngOnInit() {
    this.isIOS = this.platform.is('ios');

    this.resultFlag = true;
    this.getNetwork();
    this.filterList = this.misc.filterList;
    this.categoryname();
    this.communityDetails('');
  }

  getNetwork() {
    this.api.get(content).then((result: any) => {
      this.allChannels = result.data.content;
      this.resultFlag = false;
      // console.log("network",this.allChannels);
      this.prepareFilterList(this.allChannels);
    });
  }

  filterContent(value) {
    // console.log(value)
    this.activeCategory = value === "all" ? value : value?.name;
    // console.log(this.activeCategory)
    this.communityDetails(value.id)
    // this.prepareFilterList(this.allChannels);
  }

  categoryname() {
    this.api.get(`${category}?type=2`).then((result: any) => {
      this.categorytype = result.data.category;
    });
  }

  communityDetails(category: string = '') {
    this.api.get(`${community}?category=${category}`).then((result: any) => {
      this.communitydetail = result.data.community;
    });
  }

  prepareFilterList(data) {
    // console.log(data)
    return
    this.finalChannelContentList = [];

    this.filterList.forEach((element) => {
      var filteredList = data.filter(function (event) {
        return event.content_type == element.name;
      });
      if (filteredList.length > 0) {
        filteredList.categoryValue = element;
        if (this.activeCategory == 'all') {
          this.finalChannelContentList.push(filteredList);
        } else {
          if (element.value == this.activeCategory)
            this.finalChannelContentList.push(filteredList);
        }
      }
    });
  }
}
