(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_network_network_module_ts"],{

/***/ 5106:
/*!***************************************************!*\
  !*** ./src/app/network/network-routing.module.ts ***!
  \***************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   NetworkPageRoutingModule: () => (/* binding */ NetworkPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var _network_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./network.page */ 54132);




const routes = [{
  path: '',
  component: _network_page__WEBPACK_IMPORTED_MODULE_0__.NetworkPage
}];
let NetworkPageRoutingModule = class NetworkPageRoutingModule {};
NetworkPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
  imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
  exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule]
})], NetworkPageRoutingModule);


/***/ }),

/***/ 12347:
/*!*******************************************!*\
  !*** ./src/app/network/network.module.ts ***!
  \*******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   NetworkPageModule: () => (/* binding */ NetworkPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/common */ 60316);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @ionic/angular */ 37401);
/* harmony import */ var _network_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./network-routing.module */ 5106);
/* harmony import */ var _network_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./network.page */ 54132);
/* harmony import */ var _components_components_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../components/components.module */ 55553);








let NetworkPageModule = class NetworkPageModule {};
NetworkPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.NgModule)({
  imports: [_angular_common__WEBPACK_IMPORTED_MODULE_5__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonicModule, _network_routing_module__WEBPACK_IMPORTED_MODULE_0__.NetworkPageRoutingModule, _components_components_module__WEBPACK_IMPORTED_MODULE_2__.ComponentsModule],
  declarations: [_network_page__WEBPACK_IMPORTED_MODULE_1__.NetworkPage]
})], NetworkPageModule);


/***/ }),

/***/ 54132:
/*!*****************************************!*\
  !*** ./src/app/network/network.page.ts ***!
  \*****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   NetworkPage: () => (/* binding */ NetworkPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _network_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./network.page.html?ngResource */ 24672);
/* harmony import */ var _network_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./network.page.scss?ngResource */ 54196);
/* harmony import */ var _network_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_network_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ionic/angular */ 78205);
/* harmony import */ var src_environments_environment__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/environments/environment */ 45312);
/* harmony import */ var _services_api_api_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../services/api/api.service */ 46929);
/* harmony import */ var _services_misc_misc_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../services/misc/misc.service */ 25399);
var _NetworkPage;








let NetworkPage = (_NetworkPage = class NetworkPage {
  constructor(api, misc, platform) {
    this.api = api;
    this.misc = misc;
    this.platform = platform;
    this.isIOS = false;
    this.featureSlideOpts = {
      initialSlide: 0,
      speed: 400,
      slidesPerView: 2.4,
      autoplay: false
    };
    this.travelSlideOpts = {
      initialSlide: 0,
      speed: 400,
      slidesPerView: 2,
      autoplay: false
    };
    this.EventSlideOpts = {
      initialSlide: 0,
      speed: 400,
      slidesPerView: 1.9,
      autoplay: false
    };
    this.activeCategory = 'all';
    this.resultFlag = false;
    this.imageUrl = src_environments_environment__WEBPACK_IMPORTED_MODULE_2__.imageUrl;
  }
  ngOnInit() {
    this.isIOS = this.platform.is('ios');
    this.resultFlag = true;
    this.getNetwork();
    this.filterList = this.misc.filterList;
    this.categoryname();
    this.communityDetails('');
  }
  getNetwork() {
    this.api.get(src_environments_environment__WEBPACK_IMPORTED_MODULE_2__.content).then(result => {
      this.allChannels = result.data.content;
      this.resultFlag = false;
      // console.log("network",this.allChannels);
      this.prepareFilterList(this.allChannels);
    });
  }
  filterContent(value) {
    // console.log(value)
    this.activeCategory = value === "all" ? value : value === null || value === void 0 ? void 0 : value.name;
    // console.log(this.activeCategory)
    this.communityDetails(value.id);
    // this.prepareFilterList(this.allChannels);
  }

  categoryname() {
    this.api.get(`${src_environments_environment__WEBPACK_IMPORTED_MODULE_2__.category}?type=2`).then(result => {
      this.categorytype = result.data.category;
    });
  }
  communityDetails(category = '') {
    this.api.get(`${src_environments_environment__WEBPACK_IMPORTED_MODULE_2__.community}?category=${category}`).then(result => {
      this.communitydetail = result.data.community;
    });
  }
  prepareFilterList(data) {
    // console.log(data)
    return;
    this.finalChannelContentList = [];
    this.filterList.forEach(element => {
      var filteredList = data.filter(function (event) {
        return event.content_type == element.name;
      });
      if (filteredList.length > 0) {
        filteredList.categoryValue = element;
        if (this.activeCategory == 'all') {
          this.finalChannelContentList.push(filteredList);
        } else {
          if (element.value == this.activeCategory) this.finalChannelContentList.push(filteredList);
        }
      }
    });
  }
}, _NetworkPage.ctorParameters = () => [{
  type: _services_api_api_service__WEBPACK_IMPORTED_MODULE_3__.ApiService
}, {
  type: _services_misc_misc_service__WEBPACK_IMPORTED_MODULE_4__.MiscService
}, {
  type: _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.Platform
}], _NetworkPage);
NetworkPage = (0,tslib__WEBPACK_IMPORTED_MODULE_6__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_7__.Component)({
  selector: 'app-network',
  template: _network_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
  styles: [(_network_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default())]
})], NetworkPage);


/***/ }),

/***/ 54196:
/*!******************************************************!*\
  !*** ./src/app/network/network.page.scss?ngResource ***!
  \******************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 53142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ 35950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `ion-header {
  background-image: url('community.png');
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
  font-size: 16px;
  line-height: 19px;
  --icon-padding-end: 10px;
  --icon-font-size: 22px;
  --icon-padding-start: 0px;
}
ion-header ion-col h3 {
  color: var(--ion-color-secondary-contrast);
  font-family: var(--font-SSB);
  font-style: normal;
  font-size: 24px;
  line-height: 29px;
}

ion-content ion-row.featureRow {
  padding: 25px 0 0;
}
ion-content ion-row.featureRow ion-col {
  padding: 0;
}
ion-content ion-row.featureRow ion-col .title {
  font-family: var(--font-SSB);
  font-size: 20px;
  line-height: 20px;
  color: #0d253c;
  padding-left: 14px;
}
ion-content ion-row.featureRow ion-col swiper-container swiper-slide {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  padding: 10px;
}
ion-content ion-row.featureRow ion-col swiper-container swiper-slide ion-card {
  margin: 0px 0px 7px 0px;
  width: 100%;
  height: 120px;
  background-size: cover;
  background-repeat: no-repeat;
  background-position: center;
}
ion-content ion-row.featureRow ion-col swiper-container swiper-slide div {
  font-family: var(--font-SM);
  font-size: 15px;
  line-height: 17px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  padding: 0;
}
ion-content #skeleton.featureRow {
  width: 100%;
}
ion-content #skeleton.featureRow .itemInner {
  width: 100%;
  padding: 10px;
}
ion-content #skeleton.featureRow .itemInner ion-label {
  float: left;
  width: 100%;
}
ion-content #skeleton.featureRow .itemInner ion-label h3 {
  float: left;
  width: 100%;
}
ion-content #skeleton.featureRow .itemInner ion-label h3 .skeltonText_h3 {
  width: 24%;
  float: left;
  height: 20px;
}
ion-content #skeleton.featureRow .itemInner ion-label p {
  float: left;
  width: 100%;
}
ion-content #skeleton.featureRow .itemInner ion-label p .skeltonText_1 {
  float: left;
  margin: 10px;
  width: 141px;
  height: 133px;
}

.frame-section {
  padding-top: 200px;
}

.default ion-col {
  padding-top: 100px;
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
}

.dataNotFound p {
  font-size: 16px;
  line-height: 20px;
  font-family: var(--font-SSB);
  color: #343a40;
  padding: 20px 10px;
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
}`, "",{"version":3,"sources":["webpack://./src/app/network/network.page.scss"],"names":[],"mappings":"AAAA;EACE,sCAAA;EACA,4BAAA;EACA,2BAAA;EACA,sBAAA;AACF;AAAE;EACE,8BAAA;EACA,uBAAA;AAEJ;AADI;EACE,oBAAA;EACA,aAAA;EACA,mBAAA;EACA,sBAAA;AAGN;AAFM;EACE,0CAAA;EACA,eAAA;EACA,iBAAA;EACA,wBAAA;EACA,sBAAA;EACA,yBAAA;AAIR;AAAI;EACE,0CAAA;EACA,4BAAA;EACA,kBAAA;EACA,eAAA;EACA,iBAAA;AAEN;;AAIE;EACE,iBAAA;AADJ;AAGI;EACE,UAAA;AADN;AAGM;EACE,4BAAA;EACA,eAAA;EACA,iBAAA;EACA,cAAA;EACA,kBAAA;AADR;AAKQ;EACE,aAAA;EACA,mBAAA;EACA,uBAAA;EACA,sBAAA;EACA,aAAA;AAHV;AAKU;EACE,uBAAA;EACA,WAAA;EACA,aAAA;EACA,sBAAA;EACA,4BAAA;EACA,2BAAA;AAHZ;AAMU;EACE,2BAAA;EACA,eAAA;EACA,iBAAA;EACA,oBAAA;EACA,qBAAA;EACA,4BAAA;EACA,gBAAA;EACA,UAAA;AAJZ;AAWE;EACE,WAAA;AATJ;AAWI;EACE,WAAA;EACA,aAAA;AATN;AAWM;EACE,WAAA;EACA,WAAA;AATR;AAWQ;EACE,WAAA;EACA,WAAA;AATV;AAWU;EACE,UAAA;EACA,WAAA;EACA,YAAA;AATZ;AAaQ;EACE,WAAA;EACA,WAAA;AAXV;AAaU;EACE,WAAA;EACA,YAAA;EACA,YAAA;EACA,aAAA;AAXZ;;AAmBA;EAKE,kBAAA;AApBF;;AAuBE;EACE,kBAAA;EACA,2BAAA;EACA,sBAAA;EACA,4BAAA;AApBJ;;AAwBE;EACE,eAAA;EACA,iBAAA;EACA,4BAAA;EACA,cAAA;EACA,kBAAA;AArBJ;;AAyBA;EACE;sBAAA;AArBF;;AAwBA;EACE,eAAA;EACA,UAAA;EACA,iBAAA;EACA,2BAAA,EAAA,wBAAA;EACA,mCAAA;AArBF;;AAuBA;EACE,sBAAA;AApBF;;AAsBA;EACE,yBAAA;AAnBF;;AAsBE;EACE,0CAAA;EACA,4BAAA;EACA,kBAAA;EACA,eAAA;EACA,iBAAA;EACA,sBAAA;EACA,kBAAA;AAnBJ","sourcesContent":["ion-header {\n  background-image: url(../../assets/images/community.png);\n  background-repeat: no-repeat;\n  background-position: center;\n  background-size: cover;\n  ion-col {\n    background: rgba(0, 0, 0, 0.1);\n    padding: 40px 10px 10px;\n    .back-btn {\n      padding-bottom: 40px;\n      display: flex;\n      align-items: center;\n      justify-content: start;\n      ion-back-button {\n        color: var(--ion-color-secondary-contrast);\n        font-size: 16px;\n        line-height: 19px;\n        --icon-padding-end: 10px;\n        --icon-font-size: 22px;\n        --icon-padding-start: 0px;\n      }\n    }\n\n    h3 {\n      color: var(--ion-color-secondary-contrast);\n      font-family: var(--font-SSB);\n      font-style: normal;\n      font-size: 24px;\n      line-height: 29px;\n    }\n  }\n}\n\nion-content {\n  ion-row.featureRow {\n    padding: 25px 0 0;\n\n    ion-col {\n      padding: 0;\n\n      .title {\n        font-family: var(--font-SSB);\n        font-size: 20px;\n        line-height: 20px;\n        color: #0d253c;\n        padding-left: 14px;\n      }\n\n      swiper-container {\n        swiper-slide {\n          display: flex;\n          align-items: center;\n          justify-content: center;\n          flex-direction: column;\n          padding: 10px;\n\n          ion-card {\n            margin: 0px 0px 7px 0px;\n            width: 100%;\n            height: 120px;\n            background-size: cover;\n            background-repeat: no-repeat;\n            background-position: center;\n          }\n\n          div {\n            font-family: var(--font-SM);\n            font-size: 15px;\n            line-height: 17px;\n            display: -webkit-box;\n            -webkit-line-clamp: 2;\n            -webkit-box-orient: vertical;\n            overflow: hidden;\n            padding: 0;\n          }\n        }\n      }\n    }\n  }\n\n  #skeleton.featureRow {\n    width: 100%;\n\n    .itemInner {\n      width: 100%;\n      padding: 10px;\n\n      ion-label {\n        float: left;\n        width: 100%;\n\n        h3 {\n          float: left;\n          width: 100%;\n\n          .skeltonText_h3 {\n            width: 24%;\n            float: left;\n            height: 20px;\n          }\n        }\n\n        p {\n          float: left;\n          width: 100%;\n\n          .skeltonText_1 {\n            float: left;\n            margin: 10px;\n            width: 141px;\n            height: 133px;\n          }\n        }\n      }\n    }\n  }\n}\n\n.frame-section {\n  // background-image:url(../../assets/images/shade-background.png);\n  // background-position:center;\n  // background-repeat: no-repeat;\n  // background-size: cover;\n  padding-top: 200px;\n}\n.default {\n  ion-col {\n    padding-top: 100px;\n    background-position: center;\n    background-size: cover;\n    background-repeat: no-repeat;\n  }\n}\n.dataNotFound {\n  p {\n    font-size: 16px;\n    line-height: 20px;\n    font-family: var(--font-SSB);\n    color: #343a40;\n    padding: 20px 10px;\n  }\n}\n\nion-content {\n  --background: url(../../assets/images/GradientDaboard.png) no-repeat\n    center/cover fixed;\n}\n.customHeaderDasboard {\n  position: fixed;\n  z-index: 9;\n  padding-top: 40px;\n  backdrop-filter: blur(10px); /* blur the background */\n  -webkit-backdrop-filter: blur(10px);\n}\n.whiteColor {\n  color: #fff !important;\n}\n.darkcolor {\n  color: #0a2342 !important;\n}\n.titleSection {\n  h3 {\n    color: var(--ion-color-secondary-contrast);\n    font-family: var(--font-SSB);\n    font-style: normal;\n    font-size: 24px;\n    line-height: 29px;\n    padding: 0px 10px 10px;\n    text-align: center;\n  }\n}\n"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 24672:
/*!******************************************************!*\
  !*** ./src/app/network/network.page.html?ngResource ***!
  \******************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<!-- <ion-header>\n  <ion-row>\n    <ion-col size=\"12\">\n      <div class=\"back-btn\">\n      </div>\n      <div>\n        <h3 class=\"ion-no-margin\">Community Partners</h3>\n      </div>\n    </ion-col>\n  </ion-row>\n</ion-header> -->\n<ion-content>\n  <div class=\"\">\n    <ion-row class=\"customHeaderDasboard\">\n      <ion-row class=\"header-section\">\n        <ion-col size=\"2\" class=\"profile-icon\"> </ion-col>\n        <ion-col size=\"8\" class=\"logo-icon\">\n          <img src=\"assets/images/siliconvalley.png\" alt=\" \" />\n        </ion-col>\n        <ion-col size=\"2\" class=\"setting-img\"> </ion-col>\n        <ion-col size=\"12\" class=\"titleSection\">\n          <h3 class=\"ion-no-margin \">Community Partners</h3>\n        </ion-col>\n      </ion-row>\n    </ion-row>\n\n    <div class=\"frame-section\">\n      <div *ngFor=\"let categorytitle of communitydetail\">\n        <div>\n          <ion-row\n            class=\"featureRow\"\n            *ngIf=\"communitydetail?.length > 0 && !resultFlag\"\n          >\n            <ion-col>\n              <h3 class=\"title ion-no-margin\">{{categorytitle.name}}</h3>\n              <swiper-container class=\"featureSlide\" [slidesPerView]=\"2\">\n                <swiper-slide *ngFor=\"let data of categorytitle.community\">\n                  <ion-card\n                    [routerLink]=\"['/community-network/' , data.id]\"\n                    style=\"background-image: url('{{imageUrl}}{{data.img}}') , url('assets/images/feature-image.jpg')\"\n                  >\n                  </ion-card>\n                  <div>{{data.name}}</div>\n                </swiper-slide>\n              </swiper-container>\n            </ion-col>\n          </ion-row>\n        </div>\n      </div>\n\n      <div class=\"dataNotFound\" *ngIf=\"communitydetail?.length == 0\">\n        <p class=\"ion-text-center ion-no-margin\">\n          There is no Community Partners :)\n        </p>\n      </div>\n\n      <div id=\"skeleton\" class=\"featureRow\" *ngIf=\"resultFlag\">\n        <div class=\"itemInner\">\n          <ion-label *ngFor=\"let item of [1,2,3,4,5,6,7]\">\n            <h3 class=\"ion-no-margin\">\n              <ion-skeleton-text\n                class=\"skeltonText_h3\"\n                animated\n              ></ion-skeleton-text>\n            </h3>\n            <p class=\"ion-no-margin\">\n              <ion-skeleton-text\n                *ngFor=\"let skel of [1,2]\"\n                class=\"skeltonText_1\"\n                animated\n              ></ion-skeleton-text>\n            </p>\n          </ion-label>\n        </div>\n      </div>\n    </div>\n  </div>\n</ion-content>\n\n<ion-footer class=\"ion-no-border footer-section\">\n  <app-tabs></app-tabs>\n</ion-footer>\n";

/***/ })

}]);
//# sourceMappingURL=src_app_network_network_module_ts.js.map