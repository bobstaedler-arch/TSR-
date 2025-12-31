import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { imageUrl, news } from 'src/environments/environment';
import { ApiService } from '../services/api/api.service';
import { MiscService } from '../services/misc/misc.service';

@Component({
  selector: 'app-news-detail',
  templateUrl: './news-detail.page.html',
  styleUrls: ['./news-detail.page.scss'],
})
export class NewsDetailPage implements OnInit {
  news: any;
  newsId: number= null;
  imageUrl = imageUrl;


  constructor(private api: ApiService, 
    private misc: MiscService,
    private activatedRoute: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    if(this.activatedRoute.snapshot.paramMap.get('id'))
      this.newsId = parseInt(this.activatedRoute.snapshot.paramMap.get('id'));
    
    if(this.newsId)
      this.newsDetail();
    else
      this.router.navigate(['/news'])
  }

  newsDetail() {
    const url = `${news}/${this.newsId}`;
    this.api.get(url).then((result: any) => {
      if (result.status == 200) {
        this.news = result.data;
      } else {
        this.misc.showToast(0, result?.message);
      }
    });
  }
}
