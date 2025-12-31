import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { allChannels, content, imageUrl } from 'src/environments/environment';
import { ApiService } from '../services/api/api.service';
import { MiscService } from '../services/misc/misc.service';
import { ButtonColor } from '../utils/enum/app-enum';

@Component({
  selector: 'app-explore',
  templateUrl: './explore.page.html',
  styleUrls: ['./explore.page.scss'],
})
export class ExplorePage implements OnInit {
  eventSlide = {
    initialSlide: 0,
    speed: 400,
    slidesPerView: 4,
    autoplay: false,
  };
  filterList: any = [];
  allChannels: any;
  finalChannelContentList: any[];
  activeCategory: string = 'all';
  channelsId: number;
  buttonColor = ButtonColor;
  searchlist: any[];
  finalList: any[];
  imageUrl = imageUrl;

  constructor(
    private misc: MiscService,
    private api: ApiService,
    private activatedRoute: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.exploreContent();
    this.filterList = this.misc.filterList;
  }

  filterContent(value) {
    this.activeCategory = value;
    this.prepareFilterList(this.allChannels);
  }
  
  exploreContent() {
    this.api.get(content).then((result: any) => {
      this.allChannels = result.data.content;
      // console.log(this.allChannels)
      this.prepareFilterList(this.allChannels);
    });
  }

  prepareFilterList(data) {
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


    this.finalList = [];
    this.finalChannelContentList.forEach((element) => {
      element.forEach((secondElement) => {
        secondElement.categoryValue = element.categoryValue;
        this.finalList.push(secondElement);
      });
    });
  }

  getName(name) {
    return this.filterList.filter((x) => x.value == name)[0].name;
  }

  getBgColor(name) {
    return this.buttonColor[name];
  }

  searchItems(searchTerm) {
    this.searchlist = this.allChannels.filter((item) => {
      return (
        item.title?.toLowerCase().indexOf(searchTerm.detail.value.toLowerCase()) >
        -1
      );
    });
    this.prepareFilterList(this.searchlist);
  } 
}
