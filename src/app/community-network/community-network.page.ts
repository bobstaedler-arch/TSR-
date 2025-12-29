import { Component, OnInit } from '@angular/core';
import { ApiService } from '../services/api/api.service';
import { category, community, imageUrl } from 'src/environments/environment';
import { ActivatedRoute, Router } from '@angular/router';
import { MiscService } from '../services/misc/misc.service';

@Component({
  selector: 'app-community-network',
  templateUrl: './community-network.page.html',
  styleUrls: ['./community-network.page.scss'],
})
export class CommunityNetworkPage implements OnInit {

  Communitydetails: any;
  communityId: number = null;
  imageUrl = imageUrl;

  constructor(
    private api: ApiService,
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private misc: MiscService,
  ) { }

  ngOnInit() {
    if (this.activatedRoute.snapshot.paramMap.get('id'))
      this.communityId = parseInt(this.activatedRoute.snapshot.paramMap.get('id'));

    if (this.communityId) {
      this.communitypartner();
    }
    else {
      this.router.navigate(['/network']);
    }
  }

  communitypartner() {
    const url = `${community}/${this.communityId}`;
    this.api.get(url).then((result: any) => {
      if (result.status == 200) {
        this.Communitydetails = result.data;
      } else {
        this.misc.showToast(0, result?.message);
      }
    })
  }
}
