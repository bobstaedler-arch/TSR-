(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_content-detail_content-detail_module_ts"],{

/***/ 44846:
/*!*****************************************************************!*\
  !*** ./src/app/content-detail/content-detail-routing.module.ts ***!
  \*****************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ContentDetailPageRoutingModule: () => (/* binding */ ContentDetailPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var _content_detail_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./content-detail.page */ 97616);




const routes = [{
  path: '',
  component: _content_detail_page__WEBPACK_IMPORTED_MODULE_0__.ContentDetailPage
}];
let ContentDetailPageRoutingModule = class ContentDetailPageRoutingModule {};
ContentDetailPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
  imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
  exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule]
})], ContentDetailPageRoutingModule);


/***/ }),

/***/ 46487:
/*!*********************************************************!*\
  !*** ./src/app/content-detail/content-detail.module.ts ***!
  \*********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ContentDetailPageModule: () => (/* binding */ ContentDetailPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/common */ 60316);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @ionic/angular */ 37401);
/* harmony import */ var _content_detail_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./content-detail-routing.module */ 44846);
/* harmony import */ var _content_detail_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./content-detail.page */ 97616);
/* harmony import */ var _components_components_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../components/components.module */ 55553);
/* harmony import */ var _swipe_swipe_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../swipe/swipe.module */ 34487);









let ContentDetailPageModule = class ContentDetailPageModule {};
ContentDetailPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_4__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_5__.NgModule)({
  imports: [_angular_common__WEBPACK_IMPORTED_MODULE_6__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_7__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_8__.IonicModule, _content_detail_routing_module__WEBPACK_IMPORTED_MODULE_0__.ContentDetailPageRoutingModule, _components_components_module__WEBPACK_IMPORTED_MODULE_2__.ComponentsModule, _swipe_swipe_module__WEBPACK_IMPORTED_MODULE_3__.SwipeModule],
  declarations: [_content_detail_page__WEBPACK_IMPORTED_MODULE_1__.ContentDetailPage]
})], ContentDetailPageModule);


/***/ }),

/***/ 97616:
/*!*******************************************************!*\
  !*** ./src/app/content-detail/content-detail.page.ts ***!
  \*******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ContentDetailPage: () => (/* binding */ ContentDetailPage),
/* harmony export */   TYPE: () => (/* binding */ TYPE)
/* harmony export */ });
/* harmony import */ var _Volumes_MMWork_repo_silicon_valley_synergy_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _content_detail_page_html_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./content-detail.page.html?ngResource */ 39964);
/* harmony import */ var _content_detail_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./content-detail.page.scss?ngResource */ 41316);
/* harmony import */ var _content_detail_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_content_detail_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @ionic/angular */ 78205);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @ionic/angular */ 37401);
/* harmony import */ var _services_misc_misc_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../services/misc/misc.service */ 25399);
/* harmony import */ var _services_authentication_authentication_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../services/authentication/authentication.service */ 42059);
/* harmony import */ var src_environments_environment__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! src/environments/environment */ 45312);
/* harmony import */ var _services_api_api_service__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../services/api/api.service */ 46929);
/* harmony import */ var _components_quiz_quiz_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../components/quiz/quiz.component */ 58273);

var _ContentDetailPage;











var TYPE;
(function (TYPE) {
  TYPE[TYPE["quiz"] = 0] = "quiz";
  TYPE[TYPE["survey"] = 1] = "survey";
})(TYPE || (TYPE = {}));
let ContentDetailPage = (_ContentDetailPage = class ContentDetailPage {
  constructor(navCtrl, misc, authService, activatedRoute, api, authenticationService, modalCtrl, alertController) {
    this.navCtrl = navCtrl;
    this.misc = misc;
    this.authService = authService;
    this.activatedRoute = activatedRoute;
    this.api = api;
    this.authenticationService = authenticationService;
    this.modalCtrl = modalCtrl;
    this.alertController = alertController;
    this.TYPE = TYPE;
    this.slideOpts = {
      initialSlide: 0,
      speed: 400,
      slidesPerView: 1
    };
    this.user_id = null;
    this.quizResponse = null;
    this.swipeFlag = true;
    this.filterList = [];
    this.imageUrl = src_environments_environment__WEBPACK_IMPORTED_MODULE_5__.imageUrl;
  }
  ngOnInit() {
    if (this.activatedRoute.snapshot.paramMap.get('id')) {
      this.contentId = parseInt(this.activatedRoute.snapshot.paramMap.get('id'));
      if (this.activatedRoute.snapshot.paramMap.get('channelsId')) {
        this.channelsId = parseInt(this.activatedRoute.snapshot.paramMap.get('channelsId'));
        this.contentDetail();
        this.swipeFlag = false;
      } else {
        // console.log("this.contentId = ", this.contentId)
        this.swipeFlag = true;
        const url = `${src_environments_environment__WEBPACK_IMPORTED_MODULE_5__.content}/${this.contentId}`;
        this.api.get(url).then(result => {
          if (result.status == 200) {
            this.item = result.data;
            // console.log("allChannels",this.item)
          } else {
            var _result$data;
            this.misc.showToast(0, result === null || result === void 0 || (_result$data = result.data) === null || _result$data === void 0 ? void 0 : _result$data.message);
          }
        });
      }
    }
    this.filterList = this.misc.filterList;
  }
  ionViewDidEnter() {
    // this.user_id = this.authenticationService.userInfo ? this.authenticationService.userInfo.user_id : null
    this.getQuizSurvey();
  }
  getQuizSurvey() {
    if (this.contentId) {
      const url = `${src_environments_environment__WEBPACK_IMPORTED_MODULE_5__.getQuestionslist}/${this.contentId}`;
      this.api.get(url).then(result => {
        // if(result.type === "success" && result.status == "200"){
        this.quizResponse = result;
        // console.log("quizResponse = ",this.quizResponse)
        // }else if(result.type === 'error' && result.status =="204"){
        // this.alreadySubmitted = true
        // }
      });
    }
  }

  openUrl(url) {
    window.open(src_environments_environment__WEBPACK_IMPORTED_MODULE_5__.imageUrl + url, '_blank');
  }
  videoopenUrl(url) {
    window.open(url, '_blank');
  }
  contentDetail() {
    this.authService.getItems(this.channelsId).then(result => {
      if (result.type == 'success') {
        this.allChannels = result.data;
        this.item = this.allChannels.channel_content.find(item => item.id === this.contentId);
      } else {
        var _result$data2;
        this.misc.showToast(0, result === null || result === void 0 || (_result$data2 = result.data) === null || _result$data2 === void 0 ? void 0 : _result$data2.message);
      }
    });
  }
  getIndexById(id) {
    return this.allChannels.channel_content.findIndex(item => item.id === id);
  }
  onSwipeLeft($event) {
    if (!this.swipeFlag == true) {
      const currentIndex = this.getIndexById(this.item.id);
      const previousItem = this.allChannels.channel_content[currentIndex - 1] || null;
      if (previousItem) {
        this.navCtrl.navigateBack(['/', 'content-detail', previousItem.id, this.channelsId]);
      }
    }
  }
  onSwipeRight($event) {
    if (!this.swipeFlag == true) {
      const currentIndex = this.getIndexById(this.item.id);
      const nextItem = this.allChannels.channel_content[currentIndex + 1] || null;
      if (nextItem) {
        this.navCtrl.navigateForward(['/', 'content-detail', nextItem.id, this.channelsId]);
      }
    }
  }
  openModal() {
    var _this = this;
    return (0,_Volumes_MMWork_repo_silicon_valley_synergy_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const modal = yield _this.modalCtrl.create({
        component: _components_quiz_quiz_component__WEBPACK_IMPORTED_MODULE_7__.QuizComponent,
        cssClass: 'quiz-modal',
        componentProps: {
          post_id: _this.contentId
        }
      });
      yield modal.present();
    })();
  }
  getName(value) {
    return this.filterList.filter(x => x.value == value)[0].name;
  }
}, _ContentDetailPage.ctorParameters = () => [{
  type: _ionic_angular__WEBPACK_IMPORTED_MODULE_8__.NavController
}, {
  type: _services_misc_misc_service__WEBPACK_IMPORTED_MODULE_3__.MiscService
}, {
  type: _services_authentication_authentication_service__WEBPACK_IMPORTED_MODULE_4__.AuthenticationService
}, {
  type: _angular_router__WEBPACK_IMPORTED_MODULE_9__.ActivatedRoute
}, {
  type: _services_api_api_service__WEBPACK_IMPORTED_MODULE_6__.ApiService
}, {
  type: _services_authentication_authentication_service__WEBPACK_IMPORTED_MODULE_4__.AuthenticationService
}, {
  type: _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.ModalController
}, {
  type: _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.AlertController
}], _ContentDetailPage);
ContentDetailPage = (0,tslib__WEBPACK_IMPORTED_MODULE_11__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_12__.Component)({
  selector: 'app-content-detail',
  template: _content_detail_page_html_ngResource__WEBPACK_IMPORTED_MODULE_1__,
  styles: [(_content_detail_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_2___default())]
})], ContentDetailPage);


/***/ }),

/***/ 92334:
/*!******************************************!*\
  !*** ./src/app/swipe/swipe.directive.ts ***!
  \******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SwipeDirective: () => (/* binding */ SwipeDirective)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 37580);
var _SwipeDirective;


let SwipeDirective = (_SwipeDirective = class SwipeDirective {
  // @Output() swipeUp: EventEmitter<any>;
  // @Output() swipeDown: EventEmitter<any>;
  constructor(renderer, elRef) {
    this.renderer = renderer;
    this.elRef = elRef;
    /** x position at touchstart */
    this.xDown = null;
    /** y position at touchstart */
    this.yDown = null;
    /** Timestamp at touchstart */
    this.time = 0;
    this.swipeRight = new _angular_core__WEBPACK_IMPORTED_MODULE_0__.EventEmitter();
    this.swipeLeft = new _angular_core__WEBPACK_IMPORTED_MODULE_0__.EventEmitter();
    // this.swipeUp = new EventEmitter<any>();
    // this.swipeDown = new EventEmitter<any>();
  }

  ngAfterViewInit() {
    /** Listen for touchstart event on element directive is attached to */
    this.renderer.listen(this.elRef.nativeElement, 'touchstart', event => {
      this.handleTouchStart(event);
    });
    /** Listen for touchend event on element directive is attached to */
    this.renderer.listen(this.elRef.nativeElement, 'touchend', event => {
      this.handleTouchMove(event);
    });
  }
  handleTouchStart(event) {
    this.xDown = event.touches[0].pageX;
    this.yDown = event.touches[0].pageY;
    this.time = event.timeStamp;
  }
  handleTouchMove(event) {
    if (!this.xDown || !this.yDown) {
      return;
    }
    /** @see https://stackblitz.com/edit/angular-swipe-events-with-hostlistner */
    const touch = event.touches[0] || event.changedTouches[0];
    const xUp = touch.pageX;
    const yUp = touch.pageY;
    const xDiff = this.xDown - xUp;
    const yDiff = this.yDown - yUp;
    const timeDiff = event.timeStamp - this.time;
    // simulate a swipe -> less than 500 ms and more than 60 px
    if (timeDiff < 500) {
      // touch movement lasted less than 500 ms
      if (Math.abs(xDiff) > 60) {
        // delta x is at least 60 pixels
        if (xDiff > 0) {
          this.swipeRight.emit(event);
        } else {
          this.swipeLeft.emit(event);
        }
      }
      /*if (Math.abs(yDiff) > 60) {
        // delta y is at least 60 pixels
        if (yDiff > 0) {
          this.swipeDown.emit(event);
        } else {
          this.swipeUp.emit(event);
        }
      }*/
    }
    // Reset values.
    this.xDown = null;
    this.yDown = null;
  }
}, _SwipeDirective.ctorParameters = () => [{
  type: _angular_core__WEBPACK_IMPORTED_MODULE_0__.Renderer2
}, {
  type: _angular_core__WEBPACK_IMPORTED_MODULE_0__.ElementRef
}], _SwipeDirective.propDecorators = {
  swipeLeft: [{
    type: _angular_core__WEBPACK_IMPORTED_MODULE_0__.Output
  }],
  swipeRight: [{
    type: _angular_core__WEBPACK_IMPORTED_MODULE_0__.Output
  }]
}, _SwipeDirective);
SwipeDirective = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.Directive)({
  selector: '[appSwipe]'
})], SwipeDirective);


/***/ }),

/***/ 34487:
/*!***************************************!*\
  !*** ./src/app/swipe/swipe.module.ts ***!
  \***************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SwipeModule: () => (/* binding */ SwipeModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common */ 60316);
/* harmony import */ var _swipe_directive__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./swipe.directive */ 92334);




let SwipeModule = class SwipeModule {};
SwipeModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
  declarations: [_swipe_directive__WEBPACK_IMPORTED_MODULE_0__.SwipeDirective],
  imports: [_angular_common__WEBPACK_IMPORTED_MODULE_3__.CommonModule],
  exports: [_swipe_directive__WEBPACK_IMPORTED_MODULE_0__.SwipeDirective]
})], SwipeModule);


/***/ }),

/***/ 41316:
/*!********************************************************************!*\
  !*** ./src/app/content-detail/content-detail.page.scss?ngResource ***!
  \********************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 53142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ 35950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.header-section {
  background: transparent;
  position: absolute;
  top: 0px;
}
.header-section ion-col {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 45px 14px;
}
.header-section ion-back-button.back-btn {
  font-family: var(--font-IR);
  font-style: normal;
  font-size: 16px;
  line-height: 19px;
  color: var(--ion-color-primary-contrast);
  --icon-padding-end: 10px;
  --icon-font-size: 19px;
  --icon-padding-start: 0px;
}

.content-img {
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;
}

.shade-section {
  padding-top: 152px;
  background: rgba(0, 0, 0, 0.4);
}

.content-details {
  background-color: var(--ion-color-primary-contrast);
  position: relative;
  bottom: 20px;
  border-radius: 20px 20px 0px 0px;
  padding: 20px 16px 0px;
}
.content-details ion-col h6 {
  font-size: 24px;
  line-height: 34px;
  font-family: var(--font-SSB);
}
.content-details ion-col div {
  font-size: 16px;
  line-height: 24px;
}
.content-details ion-col div p {
  margin: 0px;
}
.content-details .leadrnmore {
  padding-top: 44px;
}
.content-details .leadrnmore ion-button {
  height: 44px;
  width: 100%;
  --background: #009CCB;
  --background-activated: #009CCB;
  font-size: 18px;
  line-height: 24px;
  font-family: var(--font-SSB);
}
.content-details .sync-calender {
  text-align: center;
}
.content-details .sync-calender p {
  color: #7F4F95;
  font-size: 16px;
  line-height: 24px;
  font-family: var(--font-SM);
}

ion-footer {
  background: transparent;
}

.footer-section {
  position: absolute;
  width: 100%;
  height: 98px;
  left: 0px;
  bottom: 0px;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0) 0%, #FFFFFF 100%);
}

ion-content #skeleton.itemList {
  border-radius: 7px;
  float: left;
  overflow: hidden;
  width: 100%;
  padding: 0;
}
ion-content #skeleton.itemList .itemInner {
  width: 100%;
  padding: 16px 12px;
}
ion-content #skeleton.itemList .itemInner .skeltonText_1 {
  height: 100px;
  margin: 10px 0 0;
}
ion-content #skeleton.itemList .itemInner .skeltonText_2 {
  width: 40%;
  margin: 10px 0 0;
  height: 30px;
}
ion-content #skeleton.itemList .itemInner .skeltonText_3 {
  width: 100%;
  margin: 10px 0 0;
  height: 15px;
}

.videos-row {
  margin-top: 10px;
}

.video-pdf {
  padding: 5px 5px 0px;
}

.card-back {
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  border-radius: 28px;
}
.card-back .card-overlay {
  border-radius: 28px;
  height: 150px;
  background: hsla(242, 2%, 47%, 0.4);
}
.card-back .card-overlay ion-icon {
  color: #ffffff;
  font-size: 45px;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}
.card-back .card-overlay-image {
  border-radius: 28px;
  height: 150px;
}

.btnmodel {
  --background: #009CCB !important;
  --background-activated: #009CCB;
  text-transform: capitalize;
  height: 45px;
  width: 100%;
}

.question-model {
  background-color: var(--ion-color-light);
  border-radius: 10px;
  padding: 15px;
}
.question-model h4 {
  font-size: 18px;
  font-family: var(--font-IM);
  padding: 10px 0px 10px 0px;
  color: #009CCB;
}
.question-model .question {
  padding: 10px 0px 10px 0px;
}

ion-badge {
  --background: var(--ion-color-quiz-secondary);
  --color: var(--ion-color-success-contrast);
  --padding-end: 20px;
  --padding-start: 20px;
}

.hrline {
  border-bottom: 1px solid var(--ion-color-medium);
}

.attempmsg {
  font-size: 16px;
  font-family: var(--font-IEB);
  color: var(--ion-register-text);
}

.description {
  font-size: 16px;
  line-height: 18px;
  color: #949494;
}

.pdfSection img {
  height: 70px;
}

.video-img {
  height: 150px;
}

.link-color {
  color: #3171e0;
}

.play-btn {
  position: absolute;
  z-index: 99;
  font-size: 44px;
  color: #ffffff;
  top: 80px;
  left: 50%;
  transform: translate(-50%, -50%);
}`, "",{"version":3,"sources":["webpack://./src/app/content-detail/content-detail.page.scss"],"names":[],"mappings":"AAAA;EACE,uBAAA;EACA,kBAAA;EACA,QAAA;AACF;AACE;EACE,aAAA;EACA,mBAAA;EACA,8BAAA;EAEA,kBAAA;AAAJ;AAGE;EACE,2BAAA;EACA,kBAAA;EACA,eAAA;EACA,iBAAA;EACA,wCAAA;EAEA,wBAAA;EACA,sBAAA;EACA,yBAAA;AAFJ;;AA4BA;EACE,4BAAA;EACA,sBAAA;EACA,2BAAA;AAzBF;;AA4BA;EACE,kBAAA;EACA,8BAAA;AAzBF;;AA4BA;EACE,mDAAA;EACA,kBAAA;EACA,YAAA;EACA,gCAAA;EACA,sBAAA;AAzBF;AA4BI;EACE,eAAA;EACA,iBAAA;EACA,4BAAA;AA1BN;AA6BI;EACE,eAAA;EACA,iBAAA;AA3BN;AA6BM;EACE,WAAA;AA3BR;AAgCE;EACE,iBAAA;AA9BJ;AAgCI;EACE,YAAA;EACA,WAAA;EACA,qBAAA;EACA,+BAAA;EACA,eAAA;EACA,iBAAA;EACA,4BAAA;AA9BN;AAkCE;EACE,kBAAA;AAhCJ;AAkCI;EACE,cAAA;EACA,eAAA;EACA,iBAAA;EACA,2BAAA;AAhCN;;AAuCA;EACE,uBAAA;AApCF;;AAuCA;EACE,kBAAA;EACA,WAAA;EACA,YAAA;EACA,SAAA;EACA,WAAA;EACA,4EAAA;AApCF;;AAmDE;EAEE,kBAAA;EACA,WAAA;EACA,gBAAA;EACA,WAAA;EACA,UAAA;AAjDJ;AAmDI;EACE,WAAA;EACA,kBAAA;AAjDN;AAmDM;EACE,aAAA;EACA,gBAAA;AAjDR;AAoDM;EACE,UAAA;EACA,gBAAA;EACA,YAAA;AAlDR;AAqDM;EACE,WAAA;EACA,gBAAA;EACA,YAAA;AAnDR;;AAyDA;EACE,gBAAA;AAtDF;;AAyDA;EACE,oBAAA;AAtDF;;AAyDA;EACE,sBAAA;EACA,2BAAA;EACA,4BAAA;EACA,mBAAA;AAtDF;AAwDE;EACE,mBAAA;EACA,aAAA;EACA,mCAAA;AAtDJ;AAwDI;EACE,cAAA;EACA,eAAA;EACA,kBAAA;EACA,QAAA;EACA,SAAA;EACA,gCAAA;AAtDN;AA2DE;EACE,mBAAA;EACA,aAAA;AAzDJ;;AA6DA;EACE,gCAAA;EACA,+BAAA;EACA,0BAAA;EACA,YAAA;EACA,WAAA;AA1DF;;AA6DA;EACE,wCAAA;EACA,mBAAA;EACA,aAAA;AA1DF;AA4DE;EACE,eAAA;EACA,2BAAA;EACA,0BAAA;EACA,cAAA;AA1DJ;AA8DE;EACE,0BAAA;AA5DJ;;AAiEA;EACE,6CAAA;EACA,0CAAA;EACA,mBAAA;EACA,qBAAA;AA9DF;;AAiEA;EACE,gDAAA;AA9DF;;AAiEA;EACE,eAAA;EACA,4BAAA;EACA,+BAAA;AA9DF;;AAiEA;EACE,eAAA;EACA,iBAAA;EACA,cAAA;AA9DF;;AAkEE;EACE,YAAA;AA/DJ;;AAuEA;EACE,aAAA;AApEF;;AAsEA;EACE,cAAA;AAnEF;;AAqEA;EACE,kBAAA;EACA,WAAA;EACA,eAAA;EACA,cAAA;EACA,SAAA;EACA,SAAA;EACA,gCAAA;AAlEF","sourcesContent":[".header-section {\n  background: transparent;\n  position: absolute;\n  top: 0px;\n\n  ion-col {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    // position: fixed;\n    padding: 45px 14px\n  }\n\n  ion-back-button.back-btn {\n    font-family: var(--font-IR);\n    font-style: normal;\n    font-size: 16px;\n    line-height: 19px;\n    color: var(--ion-color-primary-contrast);\n    // color:black;\n    --icon-padding-end: 10px;\n    --icon-font-size: 19px;\n    --icon-padding-start: 0px;\n  }\n}\n\n// ion-header {\n//   background: url(\"../../assets/images/header-back.jpg\");\n//   background-size: cover;\n\n//   ion-toolbar {\n//     --background: linear-gradient(\n//       180deg,\n//       #28303f 0%,\n//       rgba(45, 67, 121, 0) 100%\n//     );\n//     padding-top: 43px;\n//     padding-bottom: 28px;\n\n//     ion-back-button {\n//       color: #ffffff;\n//       --icon-padding-end: 15px;\n//       --icon-font-size: 19px;\n//       --icon-padding-start: 11px;\n//     }\n//   }\n// }\n\n.content-img {\n  background-repeat: no-repeat;\n  background-size: cover;\n  background-position: center;\n}\n\n.shade-section {\n  padding-top: 152px;\n  background: rgba(0, 0, 0, 0.4);\n}\n\n.content-details {\n  background-color: var(--ion-color-primary-contrast);\n  position: relative;\n  bottom: 20px;\n  border-radius: 20px 20px 0px 0px;\n  padding: 20px 16px 0px;\n\n  ion-col {\n    h6 {\n      font-size: 24px;\n      line-height: 34px;\n      font-family: var(--font-SSB);\n    }\n\n    div {\n      font-size: 16px;\n      line-height: 24px;\n\n      p {\n        margin: 0px;\n      }\n    }\n  }\n\n  .leadrnmore {\n    padding-top: 44px;\n\n    ion-button {\n      height: 44px;\n      width: 100%;\n      --background: #009CCB;\n      --background-activated: #009CCB;\n      font-size: 18px;\n      line-height: 24px;\n      font-family: var(--font-SSB);\n    }\n  }\n\n  .sync-calender {\n    text-align: center;\n\n    p {\n      color: #7F4F95;\n      font-size: 16px;\n      line-height: 24px;\n      font-family: var(--font-SM);\n    }\n  }\n}\n\n\n\nion-footer {\n  background: transparent;\n}\n\n.footer-section {\n  position: absolute;\n  width: 100%;\n  height: 98px;\n  left: 0px;\n  bottom: 0px;\n  background: linear-gradient(180deg, rgba(255, 255, 255, 0) 0%, #FFFFFF 100%);\n}\n\n// .footer-border {\n//   background: var(--ion-input-color);\n//   border-radius: 2.5px;\n//   position: absolute;\n//   bottom: 10px;\n//   width: 134px;\n//   height: 5px;\n//   left: 50%;\n//   transform: translateX(-50%);\n// }\n\nion-content {\n  #skeleton.itemList {\n    // border: 1px solid var(--zorba);\n    border-radius: 7px;\n    float: left;\n    overflow: hidden;\n    width: 100%;\n    padding: 0;\n\n    .itemInner {\n      width: 100%;\n      padding: 16px 12px;\n\n      .skeltonText_1 {\n        height: 100px;\n        margin: 10px 0 0;\n      }\n\n      .skeltonText_2 {\n        width: 40%;\n        margin: 10px 0 0;\n        height: 30px;\n      }\n\n      .skeltonText_3 {\n        width: 100%;\n        margin: 10px 0 0;\n        height: 15px;\n      }\n    }\n  }\n}\n\n.videos-row {\n  margin-top: 10px;\n}\n\n.video-pdf {\n  padding: 5px 5px 0px;\n}\n\n.card-back {\n  background-size: cover;\n  background-position: center;\n  background-repeat: no-repeat;\n  border-radius: 28px;\n\n  .card-overlay {\n    border-radius: 28px;\n    height: 150px;\n    background: hsl(242deg 2% 47% / 40%);\n\n    ion-icon {\n      color: #ffffff;\n      font-size: 45px;\n      position: absolute;\n      top: 50%;\n      left: 50%;\n      transform: translate(-50%, -50%);\n    }\n\n  }\n\n  .card-overlay-image {\n    border-radius: 28px;\n    height: 150px;\n  }\n}\n\n.btnmodel {\n  --background: #009CCB !important;\n  --background-activated: #009CCB;\n  text-transform: capitalize;\n  height: 45px;\n  width: 100%;\n}\n\n.question-model {\n  background-color: var(--ion-color-light);\n  border-radius: 10px;\n  padding: 15px;\n\n  h4 {\n    font-size: 18px;\n    font-family: var(--font-IM);\n    padding: 10px 0px 10px 0px;\n    color: #009CCB;\n\n  }\n\n  .question {\n    padding: 10px 0px 10px 0px;\n\n  }\n}\n\nion-badge {\n  --background: var(--ion-color-quiz-secondary);\n  --color: var(--ion-color-success-contrast);\n  --padding-end: 20px;\n  --padding-start: 20px;\n}\n\n.hrline {\n  border-bottom: 1px solid var(--ion-color-medium);\n}\n\n.attempmsg {\n  font-size: 16px;\n  font-family: var(--font-IEB);\n  color: var(--ion-register-text);\n}\n\n.description {\n  font-size: 16px;\n  line-height: 18px;\n  color: #949494;\n}\n\n.pdfSection {\n  img {\n    height: 70px;\n  }\n}\n\n// .video-background1 {\n//   display: flex;\n\n// }\n.video-img{\n  height:150px;\n}\n.link-color{\n  color: #3171e0;\n}\n.play-btn {\n  position: absolute;\n  z-index: 99;\n  font-size: 44px;\n  color: #ffffff;\n  top: 80px;\n  left: 50%;\n  transform: translate(-50%, -50%);\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 39964:
/*!********************************************************************!*\
  !*** ./src/app/content-detail/content-detail.page.html?ngResource ***!
  \********************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<ion-header>\n  <ion-row class=\"header-section\">\n    <ion-col size=\"12\">\n      <ion-back-button mode=\"ios\" class=\"back-btn\"></ion-back-button>\n    </ion-col>\n  </ion-row>\n</ion-header>\n\n<!-- <ion-header>\n  <ion-toolbar>\n    <ion-buttons>\n      <ion-back-button mode=\"ios\"></ion-back-button>\n    </ion-buttons>\n  </ion-toolbar>\n</ion-header> -->\n\n<ion-content>\n\n  <ion-row *ngIf=\"item\">\n    <ion-col class=\"ion-no-padding\">\n\n      <ion-row>\n        <ion-col class=\"content-img ion-no-padding\"\n          style=\"background-image: url({{imageUrl}}{{item.feature_img}}), url('assets/images/feature-image.jpg')\">\n          <div class=\"shade-section\"></div>\n        </ion-col>\n      </ion-row>\n\n      <ion-row class=\"content-details\">\n        <ion-col class=\"ion-no-padding\" size=\"12\">\n          <h6 class=\"ion-no-margin\">{{item.title}}</h6>\n          <div class=\"ion-no-margin\" innerHtml=\"{{item.description}}\"></div>\n        </ion-col>\n\n      </ion-row>\n\n    </ion-col>\n  </ion-row>\n\n  <ion-row *ngIf=\"item\">\n    <!-- <ion-col size=\"12\">\n      <div class=\"content-headers\">\n        <p class=\"content-detail\">\n          {{item.content_type}}\n        </p>\n        <h3 class=\"content-name\">{{item.title}}</h3>\n        <p class=\"content-city\">\n          <span class=\"content-time\">{{item.publish_time.replace(' ', 'T') | date: \"MMM dd,yyyy\"\n            }}</span>\n        </p>\n      </div>\n    </ion-col> -->\n    <ion-col size=\"12\">\n      <!-- <div innerHTML=\"{{item.description}}\" class=\"ion-no-margin content-details-inner\"></div> -->\n      <ion-row class=\"videos-row\">\n        <ion-col size=\"12\" class=\"video-pdf\" *ngFor=\"let media of item.meta\">\n          <div class=\"card-back\" (click)=\"openUrl(media.value);\" *ngIf=\"media.key == 'media_img'\"\n            style=\"background-image: url({{imageUrl}}{{media.value}})\">\n            <div class=\"card-overlay-image\"></div>\n          </div>\n\n          <div *ngIf=\"media.key == 'media_video_thumbnail'\" class=\"card-back video-img\"\n            style=\"background-image: url({{imageUrl}}{{media.value}}), url('assets/images/feature-image.jpg')\">\n          </div>\n\n          <div class=\"link-color\" *ngIf=\"media.key == 'media_video_url'\" (click)=\"videoopenUrl(media.value);\">\n            Link : {{media.value}}\n          </div>\n\n          <div *ngIf=\"media.key == 'media_vimeo_thumbnail'\" class=\"card-back video-img\"\n            style=\"background-image: url({{imageUrl}}{{media.value}}), url('assets/images/feature-image.jpg')\">\n          </div>\n\n          <div class=\"link-color\" *ngIf=\"media.key == 'media_vimeo_url'\" (click)=\"videoopenUrl(media.value);\">\n            Link : {{media.value}}\n          </div>\n\n          <!-- <div class=\"video-background\">\n            <div *ngIf=\"media.key == 'media_vimeo_thumbnail'\" class=\"card-back video-img\"\n              style=\"background-image: url({{media.value}}), url('assets/images/about-back.jpg')\">\n            </div>\n            <div class=\"play-btn card-overlay\" *ngIf=\"media.key == 'media_vimeo_url'\">\n              <ion-icon name=\"play-circle-outline\" (click)=\"videoopenUrl(media.value);\"></ion-icon>\n            </div>\n          </div> -->\n\n          <!-- <div *ngIf=\"media.key == 'media_video_thumbnail' || media.key == 'media_video_url'\" class=\"card-back\"\n            style=\"background-image: url({{imageUrl}}{{media.value}}), url('assets/images/about-back.jpg')\"\n            (click)=\"videoopenUrl(media.value);\">\n            <div class=\"card-overlay\">\n              <ion-icon name=\"play-circle-outline\"></ion-icon>\n            </div>\n          </div> -->\n\n          <!-- <div *ngIf=\"media.key == 'media_vimeo_thumbnail' || media.key == 'media_vimeo_url'\" class=\"card-back\"\n            style=\"background-image: url({{media.value}}), url('assets/images/about-back.jpg')\"\n            (click)=\"videoopenUrl(media.value);\">\n            <div class=\"card-overlay\">\n              <ion-icon name=\"play-circle-outline\"></ion-icon>\n            </div>\n          </div> -->\n\n          <div *ngIf=\"media.key == 'schedule_pdf' || media.key == 'schedule_pdf_file_name'\">\n            <div class=\"pdfSection\" (click)=\"openUrl(media.value)\" *ngIf=\"media.key == 'schedule_pdf'\">\n              <img src=\"assets/icon/pdf_file.png\" alt=\"\" />\n            </div>\n            <p class=\"ion-no-margin\" *ngIf=\"media.key == 'schedule_pdf_file_name'\">{{media.value}}.pdf</p>\n          </div>\n\n          <div *ngIf=\"media.key == 'learning_module_pdf' || media.key == 'learning_module_pdf_file_name'\">\n            <div class=\"pdfSection\" (click)=\"openUrl(media.value)\" *ngIf=\"media.key == 'learning_module_pdf'\">\n              <img src=\"assets/icon/pdf_file.png\" alt=\"\" />\n            </div>\n            <p class=\"ion-no-margin\" *ngIf=\"media.key == 'learning_module_pdf_file_name'\">{{media.value}}.pdf</p>\n          </div>\n\n          <div *ngIf=\"media.key == 'presentation_pdf' || media.key == 'presentation_pdf_file_name'\">\n            <div class=\"pdfSection\" (click)=\"openUrl(media.value)\" *ngIf=\"media.key == 'presentation_pdf'\">\n              <img src=\"assets/icon/pdf_file.png\" alt=\"\" />\n            </div>\n            <p class=\"ion-no-margin\" *ngIf=\"media.key == 'presentation_pdf_file_name'\">{{media.value}}.pdf</p>\n          </div>\n\n          <div *ngIf=\"media.key == 'letter_pdf' || media.key == 'letter_pdf_file_name'\">\n            <div class=\"pdfSection\" (click)=\"openUrl(media.value)\" *ngIf=\"media.key == 'letter_pdf'\">\n              <img src=\"assets/icon/pdf_file.png\" alt=\"\" />\n            </div>\n            <p class=\"ion-no-margin\" *ngIf=\"media.key == 'letter_pdf_file_name'\">{{media.value}}.pdf</p>\n          </div>\n\n        </ion-col>\n      </ion-row>\n    </ion-col>\n\n    <ion-col class=\"ion-no-padding\" *ngIf=\"quizResponse && quizResponse.code != 'question_not_exist'\">\n      <ion-card class=\"question-model\">\n        <ion-badge *ngIf='quizResponse.data.question_bank.type == TYPE.quiz'>Quiz</ion-badge>\n        <ion-badge *ngIf='quizResponse.data.question_bank.type == TYPE.survey'>Survey</ion-badge>\n        <h4 class=\"ion-no-margin\">{{quizResponse.data.question_bank.name}}</h4>\n        <hr class=\"hrline\">\n        <ion-row class=\"\" *ngIf=\"quizResponse.data\">\n          <ion-col class=\"ion-no-padding\">\n            <p class=\"ion-no-margin question\" *ngIf='quizResponse.code != \"already_submitted\"'>Question\n              <span>{{quizResponse.data.total_questions}}</span>\n            </p>\n            <p class=\"ion-no-margin question\"\n              *ngIf='quizResponse.code == \"already_submitted\" && quizResponse.data.question_bank.type == TYPE.quiz'>\n              Result\n              <span>({{quizResponse.data.result.correct}}</span>/<span>{{quizResponse.data.result.total}})</span>\n            </p>\n          </ion-col>\n          <ion-col class=\"ion-no-padding ion-text-right\">\n            <p class=\"ion-no-margin question\">Total Participants <span>{{quizResponse.data.count.attempted_user}}</span>\n            </p>\n          </ion-col>\n        </ion-row>\n\n        <ion-button expand=\"block\" (click)=\"openModal()\" class=\"btnmodel\"\n          *ngIf='quizResponse.code != \"already_submitted\"'>Click here to Participate</ion-button>\n\n        <ion-button class=\"ion-text-center btnmodel\" *ngIf='quizResponse.code == \"already_submitted\"'\n          [queryParams]=\"{type: quizResponse.data.question_bank.type,correct:quizResponse.data.result.correct,total:quizResponse.data.result.total }\"\n          routerLink=\"/thank-you\">\n          Result Show&nbsp;\n          <span *ngIf='quizResponse.data.question_bank.type == TYPE.quiz'> Quiz</span>\n          <span *ngIf='quizResponse.data.question_bank.type == TYPE.survey'> Survey</span>!\n        </ion-button>\n      </ion-card>\n    </ion-col>\n\n  </ion-row>\n\n  <!-- <p>{{ message }}</p> -->\n\n  <div id=\"skeleton\" class=\"itemList\" *ngIf=\"!item\">\n    <div class=\"itemInner\">\n      <ion-label>\n        <h3>\n          <ion-skeleton-text class=\"skeltonText_1\" animated></ion-skeleton-text>\n        </h3>\n        <h3>\n          <ion-skeleton-text class=\"skeltonText_2\" animated></ion-skeleton-text>\n        </h3>\n\n        <p *ngFor=\"let skel of [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,]\">\n          <ion-skeleton-text class=\"skeltonText_3\" animated></ion-skeleton-text>\n        </p>\n      </ion-label>\n    </div>\n  </div>\n\n\n</ion-content>\n\n\n<ion-footer class=\"ion-no-border\">\n  <ion-row class=\"footer-section\">\n    <ion-col>\n      <div class=\"footer-border\"></div>\n    </ion-col>\n  </ion-row>\n</ion-footer>";

/***/ })

}]);
//# sourceMappingURL=src_app_content-detail_content-detail_module_ts.js.map