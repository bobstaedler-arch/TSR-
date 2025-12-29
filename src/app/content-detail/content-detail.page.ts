import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AlertController, ModalController, NavController } from '@ionic/angular';
import { MiscService } from '../services/misc/misc.service';
import { AuthenticationService } from '../services/authentication/authentication.service';
import { content, getQuestionslist, imageUrl } from 'src/environments/environment';
import { ApiService } from '../services/api/api.service';
import { QuizComponent } from '../components/quiz/quiz.component';

export enum TYPE{
  quiz = 0,
  survey = 1
}

@Component({
  selector: 'app-content-detail',
  templateUrl: './content-detail.page.html',
  styleUrls: ['./content-detail.page.scss'],
})
export class ContentDetailPage implements OnInit {  
  readonly TYPE = TYPE
  item: any;
  slideOpts = {
    initialSlide: 0,
    speed: 400,
    slidesPerView: 1,
  };
  contentId: number;
  items: any;
  user_id: any = null;
  quizResponse: any = null
  allChannels: any;
  channelsId: number;
  swipeFlag: boolean = true;
  filterList: any = [];
  imageUrl = imageUrl;

  constructor(
    private navCtrl: NavController,
    private misc: MiscService,
    private authService: AuthenticationService,
    private activatedRoute: ActivatedRoute,
    private api: ApiService,
    private authenticationService: AuthenticationService,
    private modalCtrl: ModalController,
    private alertController: AlertController
  ) {}

  ngOnInit() { 
    if (this.activatedRoute.snapshot.paramMap.get('id')) {
      this.contentId = parseInt(
        this.activatedRoute.snapshot.paramMap.get('id')
      );
      if (this.activatedRoute.snapshot.paramMap.get('channelsId')) {
        this.channelsId = parseInt(
          this.activatedRoute.snapshot.paramMap.get('channelsId')
        );
        this.contentDetail();
        this.swipeFlag = false;
      } else {
        // console.log("this.contentId = ", this.contentId)
        this.swipeFlag = true;
        const url = `${content}/${this.contentId}`;
        this.api.get(url).then((result: any) => {
          if (result.status == 200) {
            this.item = result.data;
            // console.log("allChannels",this.item)
          } else {
            this.misc.showToast(0, result?.data?.message);
          }
        });
      }
    }
    this.filterList = this.misc.filterList;

  
    

    }

    ionViewDidEnter(){
      // this.user_id = this.authenticationService.userInfo ? this.authenticationService.userInfo.user_id : null
      this.getQuizSurvey()
    }
    

    getQuizSurvey(){
      if(this.contentId){
        const url = `${getQuestionslist}/${this.contentId}`;
        this.api.get(url).then((result: any) => {
          // if(result.type === "success" && result.status == "200"){
            this.quizResponse = result;
            // console.log("quizResponse = ",this.quizResponse)
          // }else if(result.type === 'error' && result.status =="204"){
            // this.alreadySubmitted = true
          // }
        });
      }
    }


  
  openUrl(url){
    window.open(imageUrl+url,'_blank');
  }
  videoopenUrl(url){
    window.open(url,'_blank');
  }

  contentDetail() {
    this.authService.getItems(this.channelsId).then((result: any) => {
      if (result.type == 'success') {
        this.allChannels = result.data;
        this.item = this.allChannels.channel_content.find(
          (item) => item.id === this.contentId
        );
      } else {
        this.misc.showToast(0, result?.data?.message);
      }
    });
  }

  getIndexById(id: ['id']) {
    return this.allChannels.channel_content.findIndex((item) => item.id === id);
  }

  onSwipeLeft($event) {
    if (!this.swipeFlag == true) {
      const currentIndex = this.getIndexById(this.item.id);
      const previousItem =
        this.allChannels.channel_content[currentIndex - 1] || null;
      if (previousItem) {
        this.navCtrl.navigateBack([
          '/',
          'content-detail',
          previousItem.id,
          this.channelsId,
        ]);
      }
    }
  }

  onSwipeRight($event) {
    if (!this.swipeFlag == true) {
      const currentIndex = this.getIndexById(this.item.id);
      const nextItem =
        this.allChannels.channel_content[currentIndex + 1] || null;
      if (nextItem) {
        this.navCtrl.navigateForward([
          '/',
          'content-detail',
          nextItem.id,
          this.channelsId,
        ]);
      }
    }
  }

  async openModal() {
    const modal = await this.modalCtrl.create({
      component: QuizComponent,
      cssClass: 'quiz-modal',
      componentProps :{
        post_id: this.contentId
      }
    });
    await modal.present();
  }

  getName(value) {
    return this.filterList.filter((x) => x.value == value)[0].name;
  }
}
