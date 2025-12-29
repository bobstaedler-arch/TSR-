import { Component, OnInit } from '@angular/core';
import { ApiService } from '../services/api/api.service';
import { MiscService } from '../services/misc/misc.service';
import { ActivatedRoute, Router } from '@angular/router';
import { events, imageUrl } from 'src/environments/environment';
import { Calendar } from '@awesome-cordova-plugins/calendar/ngx';


@Component({
  selector: 'app-events',
  templateUrl: './events.page.html',
  styleUrls: ['./events.page.scss'],
})
export class EventsPage implements OnInit {
  events: any = null;
  eventsId: number = null;
  imageUrl = imageUrl;
  availableCalendar: any = null;

  constructor(
    private api: ApiService,
    private misc: MiscService,
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private calendar: Calendar
  ) { }

  ngOnInit() {
    if (this.activatedRoute.snapshot.paramMap.get('id'))
      this.eventsId = parseInt(this.activatedRoute.snapshot.paramMap.get('id'));

    if (this.eventsId) this.eventDetail();
    else this.router.navigate(['/calender-events']);
  }

  eventDetail() {
    const url = `${events}/${this.eventsId}`;
    this.api.get(url).then((result: any) => {
      if (result.status == "200") {
        this.events = result.data;
      } else {
        this.misc.showToast(0, result?.data?.message);
      }
    });
  }

  eventsave() {

    console.log("this.events", this.events)
    if (this.events) {
      this.calendar.createEventInteractively(
        this.events.event_name, // title
        this.events.event_details, // Details
        this.events.event_address, // Address
        new Date(this.events.event_start_date), // start date
        this.events.event_end_date // end date
      );
      this.availableCalendar = this.calendar.listCalendars();
      console.log("save-event", this.availableCalendar);
    } else {
      console.log("Could not able to set the calendar")
    }
  }
}
