import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, NavigationExtras, Router } from '@angular/router';
import { ModalController } from '@ionic/angular';
import * as moment from 'moment';
import { dashboard, events, imageUrl } from 'src/environments/environment';
import { CalanderModalComponent } from '../components/calander-modal/calander-modal.component';
import { ApiService } from '../services/api/api.service';
import { AuthenticationService } from '../services/authentication/authentication.service';
import { MiscService } from '../services/misc/misc.service';
import { ButtonColor } from '../utils/enum/app-enum';


@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss'],
})
export class DashboardPage implements OnInit {
 
  featureSlideOpts = {
    slidesPerView: 1,
    centeredSlides: true,
    loop:true, 
    // spaceBetween: 0,
  };
  blockSlideOpts = {
    initialSlide: 0,
    speed: 400,
    slidesPerView: 5,
    autoplay: false,
  };
  dashboardData: any = [];
  channelsId: number;
  profileData: any = {};
  filterList: any = [];
  buttonColor = ButtonColor;
  imageUrl = imageUrl;
  eventData: any = [];
  filter: any
  constructor(
    private api: ApiService,
    private misc: MiscService,
    private activatedRoute: ActivatedRoute,
    private authenticationService: AuthenticationService,
    private router: Router,

  ) {
    this.authenticationService.imageState.subscribe((resp) => {
      this.getImage();
    });
  }

  ionViewDidEnter() {
    this.getImage();
    this.dashboard();
    this.getEvents()
    if (this.activatedRoute.snapshot.paramMap.get('id'))
      this.channelsId = parseInt(
        this.activatedRoute.snapshot.paramMap.get('id')
      );
    this.filterList = this.misc.filterList;
  }

  getEvents() {
    this.api.get(events).then((result: any) => {
      this.eventData = result.data.event;
      // console.log("here",this.eventData)

      if (this.eventData && this.eventData.length > 0) {
         this.filter = this.eventData.filter(
          (event) =>
          moment(event.event_start_date).format('MMMM DD,yyyy') == moment().format('MMMM DD,yyyy')
          );
          // console.log("event",this.filter)
      }
    });
  }

  ngOnInit() {
    // this.getImage();
    // this.dashboard();
    // if (this.activatedRoute.snapshot.paramMap.get('id'))
    //   this.channelsId = parseInt(
    //     this.activatedRoute.snapshot.paramMap.get('id')
    //   );
    // this.filterList = this.misc.filterList;
  }



  dashboard() {
    this.api.get(dashboard).then((result: any) => {
      if (result.status == 200) {
        this.dashboardData = result.data;
      }
    });
  }

  getImage() {
    this.authenticationService.getProfile().then((result: any) => {
      if (result.status == 200) {
        this.profileData = result.data;
        // console.log('profile-here', this.profileData);
      }
    });
  }

  getName(value) {
    // return this.filterList.filter((x) => x.value == value)[0].name;
  }

  getBgColor(value) {
    return this.buttonColor[value];
  }


  showAlldata(event:string){
    const navigationExtras: NavigationExtras = {
      state: {
        datatype: event,
      }
    };
    this.router.navigate(['/all-content'], navigationExtras);
  }  
}
