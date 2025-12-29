(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_news_news_module_ts"],{

/***/ 49070:
/*!*********************************************!*\
  !*** ./src/app/news/news-routing.module.ts ***!
  \*********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   NewsPageRoutingModule: () => (/* binding */ NewsPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var _news_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./news.page */ 8752);




const routes = [{
  path: '',
  component: _news_page__WEBPACK_IMPORTED_MODULE_0__.NewsPage
}];
let NewsPageRoutingModule = class NewsPageRoutingModule {};
NewsPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
  imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
  exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule]
})], NewsPageRoutingModule);


/***/ }),

/***/ 55799:
/*!*************************************!*\
  !*** ./src/app/news/news.module.ts ***!
  \*************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   NewsPageModule: () => (/* binding */ NewsPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/common */ 60316);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @ionic/angular */ 37401);
/* harmony import */ var _news_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./news-routing.module */ 49070);
/* harmony import */ var _news_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./news.page */ 8752);
/* harmony import */ var _components_components_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../components/components.module */ 55553);








let NewsPageModule = class NewsPageModule {};
NewsPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.NgModule)({
  imports: [_angular_common__WEBPACK_IMPORTED_MODULE_5__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonicModule, _news_routing_module__WEBPACK_IMPORTED_MODULE_0__.NewsPageRoutingModule, _components_components_module__WEBPACK_IMPORTED_MODULE_2__.ComponentsModule],
  declarations: [_news_page__WEBPACK_IMPORTED_MODULE_1__.NewsPage]
})], NewsPageModule);


/***/ }),

/***/ 8752:
/*!***********************************!*\
  !*** ./src/app/news/news.page.ts ***!
  \***********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   NewsPage: () => (/* binding */ NewsPage)
/* harmony export */ });
/* harmony import */ var _Volumes_MMWork_repo_silicon_valley_synergy_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _news_page_html_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./news.page.html?ngResource */ 82892);
/* harmony import */ var _news_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./news.page.scss?ngResource */ 77400);
/* harmony import */ var _news_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_news_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @ionic/angular */ 37401);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @ionic/angular */ 78205);
/* harmony import */ var src_environments_environment__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/environments/environment */ 45312);
/* harmony import */ var _components_calander_modal_calander_modal_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../components/calander-modal/calander-modal.component */ 22899);
/* harmony import */ var _services_api_api_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../services/api/api.service */ 46929);
/* harmony import */ var _services_misc_misc_service__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../services/misc/misc.service */ 25399);

var _NewsPage;









let NewsPage = (_NewsPage = class NewsPage {
  constructor(modalController, api, misc, platform) {
    this.modalController = modalController;
    this.api = api;
    this.misc = misc;
    this.platform = platform;
    this.imageUrl = src_environments_environment__WEBPACK_IMPORTED_MODULE_3__.imageUrl;
    this.isIOS = false;
    this.segment = "News";
  }
  ngOnInit() {
    this.isIOS = this.platform.is('ios');
    this.news();
    this.newsMedia();
    this.poadCast();
  }
  presentModal() {
    var _this = this;
    return (0,_Volumes_MMWork_repo_silicon_valley_synergy_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const modal = yield _this.modalController.create({
        component: _components_calander_modal_calander_modal_component__WEBPACK_IMPORTED_MODULE_4__.CalanderModalComponent,
        cssClass: 'my-custom-class'
      });
      return yield modal.present();
    })();
  }
  news() {
    this.api.get(src_environments_environment__WEBPACK_IMPORTED_MODULE_3__.news).then(result => {
      if (result.status == 200) {
        this.newsData = result.data;
      } else {
        var _result$data;
        this.misc.showToast(0, result === null || result === void 0 || (_result$data = result.data) === null || _result$data === void 0 ? void 0 : _result$data.message);
      }
    });
  }
  newsMedia() {
    this.api.get(src_environments_environment__WEBPACK_IMPORTED_MODULE_3__.newsMedia).then(result => {
      if (result.status == 200) {
        this.mediaData = result.data;
      } else {
        var _result$data2;
        this.misc.showToast(0, result === null || result === void 0 || (_result$data2 = result.data) === null || _result$data2 === void 0 ? void 0 : _result$data2.message);
      }
    });
  }
  poadCast() {
    this.api.get(src_environments_environment__WEBPACK_IMPORTED_MODULE_3__.podcast).then(result => {
      if (result.status == 200) {
        this.podcastData = result.data;
      } else {
        this.misc.showToast(0, result === null || result === void 0 ? void 0 : result.message);
      }
    });
  }
  segmentChanged(ev) {
    this.segment = ev.detail.value;
  }
}, _NewsPage.ctorParameters = () => [{
  type: _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.ModalController
}, {
  type: _services_api_api_service__WEBPACK_IMPORTED_MODULE_5__.ApiService
}, {
  type: _services_misc_misc_service__WEBPACK_IMPORTED_MODULE_6__.MiscService
}, {
  type: _ionic_angular__WEBPACK_IMPORTED_MODULE_8__.Platform
}], _NewsPage);
NewsPage = (0,tslib__WEBPACK_IMPORTED_MODULE_9__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_10__.Component)({
  selector: 'app-news',
  template: _news_page_html_ngResource__WEBPACK_IMPORTED_MODULE_1__,
  styles: [(_news_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_2___default())]
})], NewsPage);


/***/ }),

/***/ 77400:
/*!************************************************!*\
  !*** ./src/app/news/news.page.scss?ngResource ***!
  \************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 53142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ 35950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `ion-header {
  background-image: url('channer-header.png');
  background-repeat: no-repeat;
  background-position: center;
  background-size: cover;
}
ion-header ion-col {
  background: rgba(0, 0, 0, 0.1);
  padding: 40px 10px 10px;
}
ion-header ion-col .back-btn {
  padding-bottom: 40px;
  display: flex;
  align-items: center;
  justify-content: start;
}
ion-header ion-col .back-btn ion-back-button {
  color: var(--ion-color-secondary-contrast);
  font-size: 14px;
}
ion-header ion-col .title-section h3 {
  font-family: var(--font-SSB);
  font-style: normal;
  font-size: 24px;
  line-height: 29px;
  color: var(--ion-color-secondary-contrast);
  float: left;
}

ion-segment-button {
  --indicator-color: #0a2342;
}

ion-segment-button.ios {
  --color: #0a2342;
  --color-checked: #fff;
}

.main-section {
  padding: 5px;
}

.WhatsNew-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 10px 5px;
}
.WhatsNew-header h6 {
  font-size: 18px !important;
  line-height: 22px;
  font-family: var(--font-SSB) !important;
  color: #343A40;
}
.WhatsNew-header p {
  font-size: 14px;
  line-height: 14px;
  font-family: var(--font-SM);
  color: #7EAF00;
}

.news-section {
  padding: 5px;
}

.news-img {
  border-radius: 10px 10px 0px 0px;
  padding-top: 115px;
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;
}
.news-img ion-badge {
  position: absolute;
  top: 15px;
  left: 15px;
  background-color: #7EAF00;
}

.bottom-content {
  background: rgba(0, 156, 203, 0.55);
  padding: 10px;
  overflow: hidden;
  height: 78px;
}
.bottom-content p {
  display: -webkit-box;
  -webkit-line-clamp: 4;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  color: var(--ion-color-secondary-contrast);
  font-size: 12px;
  line-height: 16px;
}

.skeleton-section {
  padding: 5px;
}

.header-skeleton {
  height: 30px;
}

.content-skeleton {
  height: 180px;
}

.podcast-section {
  margin-top: 5px;
}
.podcast-section ion-row {
  padding: 10px;
  background-color: #009CCB;
  border-radius: 6px;
}

.podcast-img {
  border-radius: 10px;
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;
}

.podcastcontent-section {
  padding: 0px 5px;
  color: #ffffff;
}
.podcastcontent-section h6 {
  font-size: 16px;
  line-height: 19px;
  font-weight: 700;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
}
.podcastcontent-section p {
  font-size: 11px;
  line-height: 13px;
  display: -webkit-box;
  -webkit-line-clamp: 4;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
}

.audio-dowanload audio {
  width: 100%;
}

.audio-dowanload audio::-webkit-media-controls-panel {
  background-color: #009CCB;
  --border: 3px solid #009CCB;
  border-radius: 30px;
}

audio::-webkit-media-controls-play-button {
  background-color: rgb(126, 175, 0);
  border-radius: 50%;
}

audio::-webkit-media-controls-play-button:hover {
  background-color: rgb(126, 175, 0);
}

.dataNotFound {
  padding: 20px 10px;
}
.dataNotFound p {
  font-size: 16px;
  line-height: 20px;
  font-family: var(--font-SSB);
  color: #343A40;
}

.frame-section {
  padding-top: 235px;
}

ion-content {
  --background: url('GradientDaboard.png') no-repeat
    center/cover fixed;
}

.customHeaderDasboard {
  position: fixed;
  z-index: 9;
  padding-top: 40px;
  backdrop-filter: blur(10px); /* blur the background */
  -webkit-backdrop-filter: blur(10px);
}

.whiteColor {
  color: #fff !important;
}

.darkcolor {
  color: #0a2342 !important;
}

.titleSection h3 {
  color: var(--ion-color-secondary-contrast);
  font-family: var(--font-SSB);
  font-style: normal;
  font-size: 24px;
  line-height: 29px;
  padding: 0px 10px 10px;
  text-align: center;
}`, "",{"version":3,"sources":["webpack://./src/app/news/news.page.scss"],"names":[],"mappings":"AAAA;EACI,2CAAA;EACA,4BAAA;EACA,2BAAA;EACA,sBAAA;AACJ;AACI;EACI,8BAAA;EACA,uBAAA;AACR;AACQ;EACI,oBAAA;EACA,aAAA;EACA,mBAAA;EACA,sBAAA;AACZ;AACY;EACI,0CAAA;EACA,eAAA;AAChB;AAIY;EACI,4BAAA;EACA,kBAAA;EACA,eAAA;EACA,iBAAA;EACA,0CAAA;EACA,WAAA;AAFhB;;AAQA;EACI,0BAAA;AALJ;;AAQA;EACI,gBAAA;EACA,qBAAA;AALJ;;AAQA;EACI,YAAA;AALJ;;AAQA;EACI,aAAA;EACA,mBAAA;EACA,8BAAA;EACA,sBAAA;AALJ;AAOI;EACI,0BAAA;EACA,iBAAA;EACA,uCAAA;EACA,cAAA;AALR;AAQI;EACI,eAAA;EACA,iBAAA;EACA,2BAAA;EACA,cAAA;AANR;;AAUA;EACI,YAAA;AAPJ;;AAUA;EACI,gCAAA;EACA,kBAAA;EACA,2BAAA;EACA,4BAAA;EACA,sBAAA;AAPJ;AASI;EACI,kBAAA;EACA,SAAA;EACA,UAAA;EACA,yBAAA;AAPR;;AAWA;EACI,mCAAA;EACA,aAAA;EACA,gBAAA;EACA,YAAA;AARJ;AAUI;EACI,oBAAA;EACA,qBAAA;EACA,4BAAA;EACA,gBAAA;EACA,uBAAA;EACA,0CAAA;EACA,eAAA;EACA,iBAAA;AARR;;AAYA;EACI,YAAA;AATJ;;AAYA;EACI,YAAA;AATJ;;AAYA;EACI,aAAA;AATJ;;AAaA;EACI,eAAA;AAVJ;AAYI;EACI,aAAA;EACA,yBAAA;EACA,kBAAA;AAVR;;AAcA;EACI,mBAAA;EACA,2BAAA;EACA,4BAAA;EACA,sBAAA;AAXJ;;AAeA;EACI,gBAAA;EACA,cAAA;AAZJ;AAcI;EACI,eAAA;EACA,iBAAA;EACA,gBAAA;EACA,oBAAA;EACA,qBAAA;EACA,4BAAA;EACA,gBAAA;EACA,uBAAA;AAZR;AAeI;EACI,eAAA;EACA,iBAAA;EACA,oBAAA;EACA,qBAAA;EACA,4BAAA;EACA,gBAAA;EACA,uBAAA;AAbR;;AAkBI;EACI,WAAA;AAfR;;AAmBA;EACI,yBAAA;EACA,2BAAA;EACA,mBAAA;AAhBJ;;AAmBA;EACI,kCAAA;EACA,kBAAA;AAhBJ;;AAmBA;EACI,kCAAA;AAhBJ;;AAmBA;EACI,kBAAA;AAhBJ;AAiBI;EACI,eAAA;EACA,iBAAA;EACA,4BAAA;EACA,cAAA;AAfR;;AAmBA;EACI,kBAAA;AAhBJ;;AAkBA;EACE;sBAAA;AAdF;;AAiBA;EACE,eAAA;EACA,UAAA;EACA,iBAAA;EACA,2BAAA,EAAA,wBAAA;EACA,mCAAA;AAdF;;AAgBA;EACE,sBAAA;AAbF;;AAeA;EACE,yBAAA;AAZF;;AAeE;EACE,0CAAA;EACA,4BAAA;EACA,kBAAA;EACA,eAAA;EACA,iBAAA;EACA,sBAAA;EACA,kBAAA;AAZJ","sourcesContent":["ion-header {\n    background-image: url(../../assets/images/channer-header.png);\n    background-repeat: no-repeat;\n    background-position: center;\n    background-size: cover;\n\n    ion-col {\n        background: rgba(0, 0, 0, 0.1);\n        padding: 40px 10px 10px;\n\n        .back-btn {\n            padding-bottom: 40px;\n            display: flex;\n            align-items: center;\n            justify-content: start;\n\n            ion-back-button {\n                color: var(--ion-color-secondary-contrast);\n                font-size: 14px;\n            }\n        }\n\n        .title-section {\n            h3 {\n                font-family: var(--font-SSB);\n                font-style: normal;\n                font-size: 24px;\n                line-height: 29px;\n                color: var(--ion-color-secondary-contrast);\n                float: left;\n            }\n        }\n    }\n}\n\nion-segment-button {\n    --indicator-color: #0a2342;\n}\n\nion-segment-button.ios {\n    --color: #0a2342;\n    --color-checked: #fff;\n}\n\n.main-section {\n    padding: 5px;\n}\n\n.WhatsNew-header {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    padding: 10px 10px 5px;\n\n    h6 {\n        font-size: 18px !important;\n        line-height: 22px;\n        font-family: var(--font-SSB) !important;\n        color: #343A40;\n    }\n\n    p {\n        font-size: 14px;\n        line-height: 14px;\n        font-family: var(--font-SM);\n        color: #7EAF00;\n    }\n}\n\n.news-section {\n    padding: 5px;\n}\n\n.news-img {\n    border-radius: 10px 10px 0px 0px;\n    padding-top: 115px;\n    background-position: center;\n    background-repeat: no-repeat;\n    background-size: cover;\n\n    ion-badge {\n        position: absolute;\n        top: 15px;\n        left: 15px;\n        background-color: #7EAF00;\n    }\n}\n\n.bottom-content {\n    background: rgba(0, 156, 203, 0.55);\n    padding: 10px;\n    overflow: hidden;\n    height: 78px;\n\n    p {\n        display: -webkit-box;\n        -webkit-line-clamp: 4;\n        -webkit-box-orient: vertical;\n        overflow: hidden;\n        text-overflow: ellipsis;\n        color: var(--ion-color-secondary-contrast);\n        font-size: 12px;\n        line-height: 16px;\n    }\n}\n\n.skeleton-section {\n    padding: 5px;\n}\n\n.header-skeleton {\n    height: 30px;\n}\n\n.content-skeleton {\n    height: 180px;\n}\n\n\n.podcast-section {\n    margin-top: 5px;\n\n    ion-row {\n        padding: 10px;\n        background-color: #009CCB;\n        border-radius: 6px;\n    }\n}\n\n.podcast-img {\n    border-radius: 10px;\n    background-position: center;\n    background-repeat: no-repeat;\n    background-size: cover;\n    // img {\n    // }\n}\n.podcastcontent-section {\n    padding:0px 5px;\n    color: #ffffff;\n\n    h6 {\n        font-size: 16px;\n        line-height: 19px;\n        font-weight: 700;\n        display: -webkit-box;\n        -webkit-line-clamp: 2;\n        -webkit-box-orient: vertical;\n        overflow: hidden;\n        text-overflow: ellipsis;\n    }\n\n    p {\n        font-size: 11px;\n        line-height: 13px;\n        display: -webkit-box;\n        -webkit-line-clamp: 4;\n        -webkit-box-orient: vertical;\n        overflow: hidden;\n        text-overflow: ellipsis;\n    }\n}\n\n.audio-dowanload {\n    audio {\n        width: 100%;\n    }\n}\n\n.audio-dowanload audio::-webkit-media-controls-panel {\n    background-color: #009CCB;\n    --border: 3px solid #009CCB;\n    border-radius: 30px;\n}\n\naudio::-webkit-media-controls-play-button {\n    background-color: rgba(126, 175, 0, 1);\n    border-radius: 50%;\n}\n\naudio::-webkit-media-controls-play-button:hover {\n    background-color: rgba(126, 175, 0, 1);\n}\n\n.dataNotFound{\n    padding:20px 10px;\n    p{\n        font-size: 16px;\n        line-height: 20px;\n        font-family: var(--font-SSB);\n        color: #343A40;\n    }\n}\n\n.frame-section{\n    padding-top: 235px;\n}\nion-content {\n  --background: url(../../assets/images/GradientDaboard.png) no-repeat\n    center/cover fixed;\n}\n.customHeaderDasboard {\n  position: fixed;\n  z-index: 9;\n  padding-top: 40px;\n  backdrop-filter: blur(10px); /* blur the background */\n  -webkit-backdrop-filter: blur(10px);\n}\n.whiteColor {\n  color: #fff !important;\n}\n.darkcolor {\n  color: #0a2342 !important;\n}\n.titleSection {\n  h3 {\n    color: var(--ion-color-secondary-contrast);\n    font-family: var(--font-SSB);\n    font-style: normal;\n    font-size: 24px;\n    line-height: 29px;\n    padding: 0px 10px 10px;\n    text-align: center;\n  }\n}\n"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 82892:
/*!************************************************!*\
  !*** ./src/app/news/news.page.html?ngResource ***!
  \************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<!-- <ion-header>\n  <ion-row>\n    <ion-col size=\"12\" class=\"ion-no-padding\">\n      <div class=\"back-btn\">\n      </div>\n      <div class=\"title-section\">\n        <h3 class=\"ion-no-margin\" *ngIf=\"segment === 'News'\">News</h3>\n        <h3 class=\"ion-no-margin\" *ngIf=\"segment === 'Media'\">Media</h3>\n        <h3 class=\"ion-no-margin\" *ngIf=\"segment === 'Podcast'\">Podcast</h3>\n      </div>\n    </ion-col>\n  </ion-row>\n</ion-header> -->\n\n<ion-content>\n  <ion-row class=\"customHeaderDasboard\">\n    <ion-row class=\"header-section\">\n      <ion-col size=\"2\" class=\"profile-icon\"> </ion-col>\n      <ion-col size=\"8\" class=\"logo-icon\">\n        <img src=\"assets/images/siliconvalley.png\" alt=\" \" />\n      </ion-col>\n      <ion-col size=\"2\" class=\"setting-img\">\n        <!-- <img src=\"assets/icon/setting.svg\" alt=\" \" /> -->\n      </ion-col>\n      <ion-col size=\"12\" class=\"search-section\">\n        <ion-searchbar\n          color=\"light\"\n          class=\"custom customInput\"\n          search-icon=\"“undefined”\"\n          mode=\"ios\"\n        ></ion-searchbar>\n      </ion-col>\n      <!-- <ion-col size=\"12\" class=\"titleSection\">\n        <h3 class=\"ion-no-margin\" *ngIf=\"segment === 'News'\">News</h3>\n        <h3 class=\"ion-no-margin\" *ngIf=\"segment === 'Media'\">Media</h3>\n        <h3 class=\"ion-no-margin\" *ngIf=\"segment === 'Podcast'\">Podcast</h3>\n      </ion-col> -->\n    </ion-row>\n  </ion-row>\n\n  <!-- <ion-row>\n    <ion-col size=\"12\" class=\"search-section ion-no-padding\">\n      <ion-searchbar color=\"light\" class=\"custom\" search-icon=“undefined” mode=\"ios\"></ion-searchbar>\n    </ion-col>\n  </ion-row> -->\n\n  <ion-row class=\"frame-section\">\n    <ion-col size=\"12\">\n      <ion-segment value=\"News\" (ionChange)=\"segmentChanged($event)\" mode=\"ios\">\n        <ion-segment-button value=\"News\">\n          <ion-label>News</ion-label>\n        </ion-segment-button>\n        <ion-segment-button value=\"Media\">\n          <ion-label>Media</ion-label>\n        </ion-segment-button>\n        <ion-segment-button value=\"Podcast\">\n          <ion-label>Podcast</ion-label>\n        </ion-segment-button>\n      </ion-segment>\n    </ion-col>\n  </ion-row>\n\n  <ion-row class=\"main-section\" *ngIf=\"newsData && segment === 'News' \">\n    <ion-col size=\"12\" class=\"WhatsNew-header\">\n      <h6 class=\"ion-no-margin\">News</h6>\n      <!-- <p class=\"ion-no-margin\">Show All</p> -->\n    </ion-col>\n    <ion-col size=\"6\" class=\"news-section\" *ngFor=\"let news of newsData.news\">\n      <div\n        class=\"news-img\"\n        [routerLink]=\"['/news-detail/', news.id]\"\n        style=\"background-image: url('{{imageUrl}}{{news.img}}') , url('assets/images/feature-image.jpg')\"\n      >\n        <!-- <ion-badge>Business</ion-badge> -->\n        <div class=\"bottom-content\">\n          <p class=\"ion-no-margin\" innerHTML=\"{{news.name}}\"></p>\n        </div>\n      </div>\n    </ion-col>\n\n    <ion-col size=\"12\" *ngIf=\"newsData.news == 0\" class=\"dataNotFound\">\n      <p class=\"ion-text-center ion-no-margin\">There is no News :)</p>\n    </ion-col>\n  </ion-row>\n\n  <ion-row class=\"main-section\" *ngIf=\"mediaData && segment === 'Media'\">\n    <ion-col size=\"12\" class=\"WhatsNew-header\">\n      <h6 class=\"ion-no-margin\">Media</h6>\n      <!-- <p class=\"ion-no-margin\">Show All</p> -->\n    </ion-col>\n    <ion-col size=\"6\" class=\"news-section\" *ngFor=\"let media of mediaData.news\">\n      <div\n        class=\"news-img\"\n        [routerLink]=\"['/news-detail/', media.id]\"\n        style=\"background-image: url('{{imageUrl}}{{media.img}}') , url('assets/images/feature-image.jpg')\"\n      >\n        <!-- <ion-badge>Business</ion-badge> -->\n        <div class=\"bottom-content\">\n          <p class=\"ion-no-margin\" innerHTML=\"{{media.name}}\"></p>\n        </div>\n      </div>\n    </ion-col>\n\n    <ion-col size=\"12\" *ngIf=\"mediaData.news == 0\" class=\"dataNotFound\">\n      <p class=\"ion-text-center ion-no-margin\">There is no Media :)</p>\n    </ion-col>\n  </ion-row>\n\n  <ion-row class=\"main-section\" *ngIf=\"podcastData && segment === 'Podcast'\">\n    <ion-col size=\"12\" class=\"WhatsNew-header\">\n      <h6 class=\"ion-no-margin\">Latest Podcast Episodes</h6>\n      <!-- <p class=\"ion-no-margin\">Show All</p> -->\n    </ion-col>\n    <ion-col\n      size=\"12\"\n      class=\"podcast-section\"\n      *ngFor=\"let podCastDetails of podcastData.podcast\"\n    >\n      <ion-row>\n        <ion-col\n          size=\"4\"\n          class=\"podcast-img\"\n          style=\"background-image: url('{{imageUrl}}{{podCastDetails.img}}') , url('assets/images/feature-image.jpg')\"\n        >\n          >\n          <!-- <img [src]=\"imageUrl+podCastDetails.img\" /> -->\n        </ion-col>\n        <ion-col size=\"8\" class=\"podcastcontent-section\">\n          <h6 class=\"ion-no-margin\">{{podCastDetails.name}}</h6>\n          <p\n            class=\"ion-no-margin\"\n            innerHTML=\"{{podCastDetails.description}}\"\n          ></p>\n        </ion-col>\n        <ion-col size=\"12\" class=\"audio-dowanload\">\n          <audio controls>\n            <source\n              src=\"{{imageUrl}}{{podCastDetails.audio_file}}\"\n              [type]=\"'audio/'+podCastDetails.audio_file.split('.')[1]\"\n            />\n            Your browser does not support the audio element.\n          </audio>\n        </ion-col>\n      </ion-row>\n    </ion-col>\n    <ion-col size=\"12\" *ngIf=\"podcastData.podcast == 0\" class=\"dataNotFound\">\n      <p class=\"ion-text-center ion-no-margin\">There is no Podcast :)</p>\n    </ion-col>\n  </ion-row>\n\n  <ion-row class=\"skeleton-section\" *ngIf=\"!newsData\">\n    <ion-col size=\"12\">\n      <ion-skeleton-text\n        [animated]=\"true\"\n        class=\"header-skeleton\"\n        style=\"width: 40%\"\n      ></ion-skeleton-text>\n    </ion-col>\n    <ion-col size=\"6\" *ngFor=\"let col of [1,2,3,4,5,6]\">\n      <ion-skeleton-text\n        [animated]=\"true\"\n        class=\"content-skeleton\"\n      ></ion-skeleton-text>\n    </ion-col>\n  </ion-row>\n</ion-content>\n<ion-footer class=\"ion-no-border footer-section\">\n  <app-tabs></app-tabs>\n</ion-footer>\n";

/***/ })

}]);
//# sourceMappingURL=src_app_news_news_module_ts.js.map