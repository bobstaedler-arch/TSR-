import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { ModalController } from '@ionic/angular';
import { CalanderModalComponent } from '../calander-modal/calander-modal.component';

@Component({
  selector: 'app-tabs',
  templateUrl: './tabs.component.html',
  styleUrls: ['./tabs.component.scss'],
})
export class TabsComponent implements OnInit {
  activeTab: string;
  constructor(
    private router: Router,
    private modalController: ModalController
  ) { }

  ngOnInit() {
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        this.activeTab = event.url.split('/')[1];
        // console.log(this.activeTab);
      }
    });
  }



  goToNews() {
    this.router.navigate(['/news']);
  }
  
  event() {
    this.router.navigate(['/calender-events']);
  }

  goToHome() {
    this.router.navigate(['/dashboard']);
  }
  goToNetwork() {
    this.router.navigate(['/network']);
  }
  notification() {
    this.router.navigate(['/notification-center']);
  }
  explore() {
    this.router.navigate(['/explore']);
  }
}
