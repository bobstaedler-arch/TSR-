import { Component, OnInit } from '@angular/core';
import { ModalController, Platform } from '@ionic/angular';
import { ApiService } from 'src/app/services/api/api.service';
import { MiscService } from 'src/app/services/misc/misc.service';
import { events, imageUrl } from 'src/environments/environment';
import * as moment from 'moment';
@Component({
  selector: 'app-calender-events',
  templateUrl: './calender-events.page.html',
  styleUrls: ['./calender-events.page.scss'],
})
export class CalenderEventsPage implements OnInit {
  eventData: any = [];
  filter: any = [];
  selectedDate: any;
  today = moment().format('MMMM DD,yyyy');
  value = Date;
  dayValues: any = [1, 15, 12, 30];
  currentDate: any;
  loadFirst: boolean = true;
  imageUrl = imageUrl;
  isIOS: boolean = false;


  constructor(
    private api: ApiService,
    private platform: Platform
  ) { }

  ngOnInit() {
    this.isIOS = this.platform.is('ios');

    this.currentDate = this.today;
    // this.getEvents();
    // console.log(this.currentDate);
  }
  ionViewWillEnter() {
    this.getEvents();
  }

  getEvents() {
    // console.log("this.currentDate", this.currentDate)
    this.api.get(events).then((result: any) => {
      this.eventData = result.data.event;
      // console.log(this.eventData)
      this.filterDate();
      this.selectEvent(this.selectedDate ? this.selectedDate : this.currentDate, 1);
      this.loadFirst = false;
    });
  }

  selectEvent(event, trigger) {
    // console.log("trigger", trigger)
    // console.log("event", event)
    this.selectedDate = moment(trigger === 1 ? event : event.target.value).format('MMMM DD,yyyy');
    this.filterDate();
    // console.log(this.selectedDate)
  }

  filterDate() {
    if (this.eventData && this.eventData.length > 0) {
      this.filter = this.eventData.filter(
        (event) =>
          moment(event.event_start_date).format('MMMM DD,yyyy') ==
          this.selectedDate
      );
    }
  }
}
