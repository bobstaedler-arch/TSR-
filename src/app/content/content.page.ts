import { Component, Inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ModalController } from '@ionic/angular';
import { ApiService } from '../services/api/api.service';
import { MiscService } from '../services/misc/misc.service';
import { AuthenticationService } from '../services/authentication/authentication.service';
import { ButtonColor } from '../utils/enum/app-enum';
import { contenttype, imageUrl } from 'src/environments/environment';

@Component({
  selector: 'app-content',
  templateUrl: './content.page.html',
  styleUrls: ['./content.page.scss'],
})
export class ContentPage implements OnInit {
  buttonColor = ButtonColor;
  allChannels: any;
  channelContentList: any = [];
  channelsId: number;
  imageUrl = imageUrl;
  categorytype: Array<{
    name: string
  }>;


  finalChannelContentList: any = [];
  items: any;
  filteredResult: any;
  resultFlag: boolean = false;
  eventSlide = {
    initialSlide: 0,
    speed: 400,
    slidesPerView: 2.8,
    autoplay: false,
  };
  featureSlideOpts = {
    initialSlide: 0,
    speed: 400,
    slidesPerView: 2,
    autoplay: false,
  };
  AnnoucSlideOpts = {
    initialSlide: 0,
    speed: 400,
    slidesPerView: 1.8,
    autoplay: false,
  }
  EventSlideOpts = {
    initialSlide: 0,
    speed: 400,
    slidesPerView: 1.6,
    autoplay: false,
  }
  filterList: any = [];
  activeCategory: string = 'all';
  constructor(
    private modalController: ModalController,
    private api: ApiService,
    private misc: MiscService,
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private authService: AuthenticationService
  ) { }

  ngOnInit() {
    this.resultFlag = true;
    if (this.activatedRoute.snapshot.paramMap.get('id'))
    this.channelsId = parseInt(
      this.activatedRoute.snapshot.paramMap.get('id')
      );
      if (this.channelsId) this.channelContent();
      else this.router.navigate(['/channel']);
      this.filterList = this.misc.filterList;

      this.categoryname();
  }

  filterContent(value) {
    this.activeCategory = value;
    // console.log("value", value)
    // console.log("this.activeCategory", this.activeCategory)
    this.prepareFilterList();
  }

  channelContent() {
    this.authService.getItems(this.channelsId).then((result: any) => {
      if (result.status == '200') {
        this.allChannels = result?.data;
        this.prepareFilterList();
        this.resultFlag = false;
      } else {
        this.misc.showToast(0, "Something went wrong");
      }
    });
  }

  categoryname() {
    this.api.get(contenttype).then((result: any) => {
      this.categorytype = result.data.content_type;
    });
  }

  prepareFilterList() {
    this.finalChannelContentList = [];
    // console.log(this.filterList)
    this.filterList.forEach((element) => {
      var filteredList = this.allChannels.content.filter(function (
        event
      ) {
        return event.content_type == element.name;
      });
      if (this.activeCategory == 'all') {
        this.finalChannelContentList.push({
          categoryValue: element,
          list: filteredList,
        });
      } else {
        if (element.name == this.activeCategory)
          this.finalChannelContentList.push({
            categoryValue: element,
            list: filteredList,
          });
      }
      // console.log(element)
    });
    // console.log('this.finalChannelContentList', this.finalChannelContentList);
  }

  getName(value) {
    return this.filterList.filter((x) => x.value == value)[0].name;
  }
  
  getBgColor(value) {
    return this.buttonColor[value];
  }
}
