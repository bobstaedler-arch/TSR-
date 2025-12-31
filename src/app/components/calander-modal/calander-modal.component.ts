import { Component, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { ApiService } from 'src/app/services/api/api.service';
import { MiscService } from 'src/app/services/misc/misc.service';
import { events } from 'src/environments/environment';
import * as moment from 'moment';

@Component({
  selector: 'app-calander-modal',
  templateUrl: './calander-modal.component.html',
  styleUrls: ['./calander-modal.component.scss'],
})
export class CalanderModalComponent implements OnInit {
  eventData: any = [];
  filter: any = [];
  selectedDate: any;
  today = moment().format('MMMM DD,yyyy');
  value = Date
  dayValues: any = [1,15,12,30];
  constructor(
    private modalController: ModalController,
    private api: ApiService,
    private misc: MiscService
  ) {}

  ngOnInit() {
    this.getEvents();
  }

  close() {
    this.modalController.dismiss({
      dismissed: true,
    });
  }

  getEvents() {
    this.api.get(events).then((result: any) => {
      this.eventData = result.events;
      this.filterDate();
    });
  }

  selectEvent(event) {
    this.selectedDate = moment(event.detail.value).format('MMMM DD,yyyy');
    this.filterDate();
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
