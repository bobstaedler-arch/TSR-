import { Component, Input, OnInit } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
})
export class HeaderComponent implements OnInit {
  @Input() showBackToMain: boolean = false;
  @Input() headerName;
  constructor(private router: Router) {}

  ngOnInit() {
    this.checkPageRoute()
  }

  checkPageRoute(){
    this.router.events.subscribe((event) => {
      var detectPage = null
      if (event instanceof NavigationEnd) {
        detectPage = event.url.split('/')[1];
        if(detectPage && detectPage=='items') {
          this.showBackToMain = true;
        }
      }
    });
  }

  goToHome() {
    this.router.navigate(['/dashboard']);
  }
}
