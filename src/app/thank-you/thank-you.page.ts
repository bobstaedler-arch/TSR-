import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-thank-you',
  templateUrl: './thank-you.page.html',
  styleUrls: ['./thank-you.page.scss'],
})
export class ThankYouPage {
  type:any = null;
  correct:any = null;
  total: any = null;
  constructor(private route: ActivatedRoute, 
    private router: Router
  ) {   
    this.route.queryParams.subscribe(params => {
      if (params && params.type) {
        this.type = params.type
        this.correct = params.correct
        this.total = params.total
      }else{
        this.gotoDashboard();
      }
    });
  }

  gotoDashboard(){
    this.router.navigate(['/dashboard'], { replaceUrl: true })
  }
}
