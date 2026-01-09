(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_community-network_community-network_module_ts"],{

/***/ 21554:
/*!***********************************************************************!*\
  !*** ./src/app/community-network/community-network-routing.module.ts ***!
  \***********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CommunityNetworkPageRoutingModule: () => (/* binding */ CommunityNetworkPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var _community_network_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./community-network.page */ 86868);




const routes = [{
  path: '',
  component: _community_network_page__WEBPACK_IMPORTED_MODULE_0__.CommunityNetworkPage
}];
let CommunityNetworkPageRoutingModule = class CommunityNetworkPageRoutingModule {};
CommunityNetworkPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
  imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
  exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule]
})], CommunityNetworkPageRoutingModule);


/***/ }),

/***/ 27835:
/*!***************************************************************!*\
  !*** ./src/app/community-network/community-network.module.ts ***!
  \***************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CommunityNetworkPageModule: () => (/* binding */ CommunityNetworkPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 60316);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 37401);
/* harmony import */ var _community_network_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./community-network-routing.module */ 21554);
/* harmony import */ var _community_network_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./community-network.page */ 86868);







let CommunityNetworkPageModule = class CommunityNetworkPageModule {};
CommunityNetworkPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.NgModule)({
  imports: [_angular_common__WEBPACK_IMPORTED_MODULE_4__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonicModule, _community_network_routing_module__WEBPACK_IMPORTED_MODULE_0__.CommunityNetworkPageRoutingModule],
  declarations: [_community_network_page__WEBPACK_IMPORTED_MODULE_1__.CommunityNetworkPage]
})], CommunityNetworkPageModule);


/***/ }),

/***/ 86868:
/*!*************************************************************!*\
  !*** ./src/app/community-network/community-network.page.ts ***!
  \*************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CommunityNetworkPage: () => (/* binding */ CommunityNetworkPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _community_network_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./community-network.page.html?ngResource */ 61576);
/* harmony import */ var _community_network_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./community-network.page.scss?ngResource */ 78596);
/* harmony import */ var _community_network_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_community_network_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _services_api_api_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../services/api/api.service */ 46929);
/* harmony import */ var src_environments_environment__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/environments/environment */ 45312);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var _services_misc_misc_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../services/misc/misc.service */ 25399);
var _CommunityNetworkPage;








let CommunityNetworkPage = (_CommunityNetworkPage = class CommunityNetworkPage {
  constructor(api, activatedRoute, router, misc) {
    this.api = api;
    this.activatedRoute = activatedRoute;
    this.router = router;
    this.misc = misc;
    this.communityId = null;
    this.imageUrl = src_environments_environment__WEBPACK_IMPORTED_MODULE_3__.imageUrl;
  }
  ngOnInit() {
    if (this.activatedRoute.snapshot.paramMap.get('id')) this.communityId = parseInt(this.activatedRoute.snapshot.paramMap.get('id'));
    if (this.communityId) {
      this.communitypartner();
    } else {
      this.router.navigate(['/network']);
    }
  }
  communitypartner() {
    const url = `${src_environments_environment__WEBPACK_IMPORTED_MODULE_3__.community}/${this.communityId}`;
    this.api.get(url).then(result => {
      if (result.status == 200) {
        this.Communitydetails = result.data;
      } else {
        this.misc.showToast(0, result === null || result === void 0 ? void 0 : result.message);
      }
    });
  }
}, _CommunityNetworkPage.ctorParameters = () => [{
  type: _services_api_api_service__WEBPACK_IMPORTED_MODULE_2__.ApiService
}, {
  type: _angular_router__WEBPACK_IMPORTED_MODULE_5__.ActivatedRoute
}, {
  type: _angular_router__WEBPACK_IMPORTED_MODULE_5__.Router
}, {
  type: _services_misc_misc_service__WEBPACK_IMPORTED_MODULE_4__.MiscService
}], _CommunityNetworkPage);
CommunityNetworkPage = (0,tslib__WEBPACK_IMPORTED_MODULE_6__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_7__.Component)({
  selector: 'app-community-network',
  template: _community_network_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
  styles: [(_community_network_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default())]
})], CommunityNetworkPage);


/***/ }),

/***/ 78596:
/*!**************************************************************************!*\
  !*** ./src/app/community-network/community-network.page.scss?ngResource ***!
  \**************************************************************************/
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
  --background: #7F4F95;
  --background-activated: #7F4F95;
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
  --background: #7F4F95 !important;
  --background-activated: #7F4F95;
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
  color: #7F4F95;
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
}`, "",{"version":3,"sources":["webpack://./src/app/community-network/community-network.page.scss"],"names":[],"mappings":"AAAA;EACI,uBAAA;EACA,kBAAA;EACA,QAAA;AACJ;AACI;EACE,aAAA;EACA,mBAAA;EACA,8BAAA;EAEA,kBAAA;AAAN;AAGI;EACE,2BAAA;EACA,kBAAA;EACA,eAAA;EACA,iBAAA;EACA,wCAAA;EAEA,wBAAA;EACA,sBAAA;EACA,yBAAA;AAFN;;AA8BE;EACE,4BAAA;EACA,sBAAA;EACA,2BAAA;AA3BJ;;AA6BE;EACE,kBAAA;EACA,8BAAA;AA1BJ;;AA4BE;EACE,mDAAA;EACA,kBAAA;EACA,YAAA;EACA,gCAAA;EACA,sBAAA;AAzBJ;AA4BM;EACE,eAAA;EACA,iBAAA;EACA,4BAAA;AA1BR;AA6BM;EACE,eAAA;EACA,iBAAA;AA3BR;AA6BQ;EACE,WAAA;AA3BV;AAgCI;EACE,iBAAA;AA9BN;AAgCM;EACE,YAAA;EACA,WAAA;EACA,qBAAA;EACA,+BAAA;EACA,eAAA;EACA,iBAAA;EACA,4BAAA;AA9BR;AAkCI;EACE,kBAAA;AAhCN;AAkCM;EACE,cAAA;EACA,eAAA;EACA,iBAAA;EACA,2BAAA;AAhCR;;AAuCE;EACE,uBAAA;AApCJ;;AAuCE;EACE,kBAAA;EACA,WAAA;EACA,YAAA;EACA,SAAA;EACA,WAAA;EACA,4EAAA;AApCJ;;AAmDI;EAEE,kBAAA;EACA,WAAA;EACA,gBAAA;EACA,WAAA;EACA,UAAA;AAjDN;AAmDM;EACE,WAAA;EACA,kBAAA;AAjDR;AAmDQ;EACE,aAAA;EACA,gBAAA;AAjDV;AAoDQ;EACE,UAAA;EACA,gBAAA;EACA,YAAA;AAlDV;AAqDQ;EACE,WAAA;EACA,gBAAA;EACA,YAAA;AAnDV;;AAyDE;EACE,gBAAA;AAtDJ;;AAyDE;EACE,sBAAA;EACA,2BAAA;EACA,4BAAA;EACA,mBAAA;AAtDJ;AAwDI;EACE,mBAAA;EACA,aAAA;EACA,mCAAA;AAtDN;AAwDM;EACE,cAAA;EACA,eAAA;EACA,kBAAA;EACA,QAAA;EACA,SAAA;EACA,gCAAA;AAtDR;AA2DI;EACE,mBAAA;EACA,aAAA;AAzDN;;AA6DE;EACE,gCAAA;EACA,+BAAA;EACA,0BAAA;EACA,YAAA;EACA,WAAA;AA1DJ;;AA6DE;EACE,wCAAA;EACA,mBAAA;EACA,aAAA;AA1DJ;AA4DI;EACE,eAAA;EACA,2BAAA;EACA,0BAAA;EACA,cAAA;AA1DN;AA8DI;EACE,0BAAA;AA5DN;;AAiEE;EACE,6CAAA;EACA,0CAAA;EACA,mBAAA;EACA,qBAAA;AA9DJ;;AAiEE;EACE,gDAAA;AA9DJ;;AAiEE;EACE,eAAA;EACA,4BAAA;EACA,+BAAA;AA9DJ;;AAiEE;EACE,eAAA;EACA,iBAAA;EACA,cAAA;AA9DJ;;AAiEI;EACE,YAAA;AA9DN","sourcesContent":[".header-section {\n    background: transparent;\n    position: absolute;\n    top: 0px;\n  \n    ion-col {\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      // position: fixed;\n      padding: 45px 14px\n    }\n  \n    ion-back-button.back-btn {\n      font-family: var(--font-IR);\n      font-style: normal;\n      font-size: 16px;\n      line-height: 19px;\n      color: var(--ion-color-primary-contrast);\n      // color:black;\n      --icon-padding-end: 10px;\n      --icon-font-size: 19px;\n      --icon-padding-start: 0px;\n    }\n    \n   \n  }\n  \n  // ion-header {\n  //   background: url(\"../../assets/images/header-back.jpg\");\n  //   background-size: cover;\n  \n  //   ion-toolbar {\n  //     --background: linear-gradient(\n  //       180deg,\n  //       #28303f 0%,\n  //       rgba(45, 67, 121, 0) 100%\n  //     );\n  //     padding-top: 43px;\n  //     padding-bottom: 28px;\n  \n  //     ion-back-button {\n  //       color: #ffffff;\n  //       --icon-padding-end: 15px;\n  //       --icon-font-size: 19px;\n  //       --icon-padding-start: 11px;\n  //     }\n  //   }\n  // }\n  \n  .content-img {\n    background-repeat: no-repeat;\n    background-size: cover;\n    background-position: center;\n  }\n  .shade-section{\n    padding-top: 152px;\n    background: rgba(0, 0, 0, 0.4);\n  }\n  .content-details {\n    background-color: var(--ion-color-primary-contrast);\n    position: relative;\n    bottom: 20px;\n    border-radius: 20px 20px 0px 0px;\n    padding: 20px 16px 0px;\n  \n    ion-col {\n      h6 {\n        font-size: 24px;\n        line-height: 34px;\n        font-family: var(--font-SSB);\n      }\n  \n      div {\n        font-size: 16px;\n        line-height: 24px;\n  \n        p {\n          margin: 0px;\n        }\n      }\n    }\n  \n    .leadrnmore {\n      padding-top: 44px;\n  \n      ion-button {\n        height: 44px;\n        width: 100%;\n        --background: #7F4F95;\n        --background-activated: #7F4F95;\n        font-size: 18px;\n        line-height: 24px;\n        font-family: var(--font-SSB);\n      }\n    }\n  \n    .sync-calender {\n      text-align: center;\n  \n      p {\n        color: #7F4F95;\n        font-size: 16px;\n        line-height: 24px;\n        font-family: var(--font-SM);\n      }\n    }\n  }\n  \n  \n  \n  ion-footer {\n    background: transparent;\n  }\n  \n  .footer-section {\n    position: absolute;\n    width: 100%;\n    height: 98px;\n    left: 0px;\n    bottom: 0px;\n    background: linear-gradient(180deg, rgba(255, 255, 255, 0) 0%, #FFFFFF 100%);\n  }\n  \n  // .footer-border {\n  //   background: var(--ion-input-color);\n  //   border-radius: 2.5px;\n  //   position: absolute;\n  //   bottom: 10px;\n  //   width: 134px;\n  //   height: 5px;\n  //   left: 50%;\n  //   transform: translateX(-50%);\n  // }\n  \n  ion-content {\n    #skeleton.itemList {\n      // border: 1px solid var(--zorba);\n      border-radius: 7px;\n      float: left;\n      overflow: hidden;\n      width: 100%;\n      padding: 0;\n  \n      .itemInner {\n        width: 100%;\n        padding: 16px 12px;\n  \n        .skeltonText_1 {\n          height: 100px;\n          margin: 10px 0 0;\n        }\n  \n        .skeltonText_2 {\n          width: 40%;\n          margin: 10px 0 0;\n          height: 30px;\n        }\n  \n        .skeltonText_3 {\n          width: 100%;\n          margin: 10px 0 0;\n          height: 15px;\n        }\n      }\n    }\n  }\n  \n  .videos-row {\n    margin-top: 10px;\n  }\n  \n  .card-back {\n    background-size: cover;\n    background-position: center;\n    background-repeat: no-repeat;\n    border-radius: 28px;\n  \n    .card-overlay {\n      border-radius: 28px;\n      height: 150px;\n      background: hsl(242deg 2% 47% / 40%);\n  \n      ion-icon {\n        color: #ffffff;\n        font-size: 45px;\n        position: absolute;\n        top: 50%;\n        left: 50%;\n        transform: translate(-50%, -50%);\n      }\n  \n    }\n  \n    .card-overlay-image {\n      border-radius: 28px;\n      height: 150px;\n    }\n  }\n  \n  .btnmodel {\n    --background: #7F4F95 !important;\n    --background-activated: #7F4F95;\n    text-transform: capitalize;\n    height: 45px;\n    width: 100%;\n  }\n  \n  .question-model {\n    background-color: var(--ion-color-light);\n    border-radius: 10px;\n    padding: 15px;\n  \n    h4 {\n      font-size: 18px;\n      font-family: var(--font-IM);\n      padding: 10px 0px 10px 0px;\n      color: #7F4F95;\n  \n    }\n  \n    .question {\n      padding: 10px 0px 10px 0px;\n  \n    }\n  }\n  \n  ion-badge {\n    --background: var(--ion-color-quiz-secondary);\n    --color: var(--ion-color-success-contrast);\n    --padding-end: 20px;\n    --padding-start: 20px;\n  }\n  \n  .hrline {\n    border-bottom: 1px solid var(--ion-color-medium);\n  }\n  \n  .attempmsg {\n    font-size: 16px;\n    font-family: var(--font-IEB);\n    color: var(--ion-register-text);\n  }\n  \n  .description {\n    font-size: 16px;\n    line-height: 18px;\n    color: #949494;\n  }\n  .pdfSection{\n    img{\n      height:70px;\n    }\n  }"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 61576:
/*!**************************************************************************!*\
  !*** ./src/app/community-network/community-network.page.html?ngResource ***!
  \**************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<ion-header>\n  <ion-row class=\"header-section\">\n    <ion-col size=\"12\">\n      <ion-back-button mode=\"ios\" class=\"back-btn\"></ion-back-button>\n    </ion-col>\n  </ion-row>\n</ion-header>\n\n<ion-content>\n\n  <ion-row *ngIf=\"Communitydetails\">\n    <ion-col class=\"ion-no-padding\">\n\n      <ion-row>\n        <ion-col class=\"content-img ion-no-padding\"\n          style=\"background-image: url({{imageUrl}}{{Communitydetails.feature_img}}), url('assets/images/feature-image.jpg')\">\n          <div class=\"shade-section\"></div>\n        </ion-col>\n      </ion-row>\n\n      <ion-row class=\"content-details\">\n        <ion-col class=\"ion-no-padding\" size=\"12\">\n          <h6 class=\"ion-no-margin\">{{Communitydetails.title}}</h6>\n          <div class=\"ion-no-margin\" innerHtml=\"{{Communitydetails.description}}\"></div>\n        </ion-col>\n\n      \n      </ion-row>  \n\n    </ion-col>\n  </ion-row>\n  \n  <!-- <ion-row *ngIf=\"item\">\n    <ion-col size=\"12\">\n      <ion-row class=\"videos-row\">\n        <ion-col size=\"6\" *ngFor=\"let media of item.meta\">\n          <div class=\"card-back\" (click)=\"openUrl(media.image);\" *ngIf=\"media.media_type == 'image'\"\n            style=\"background-image: url({{imageUrl}}{{media.image}})\">\n            <div class=\"card-overlay-image\"></div>\n          </div>\n          <div *ngIf=\"media.media_type == 'video'\" class=\"card-back\" (click)=\"openUrl(media.video);\"\n            style=\"background-image: url({{imageUrl}}{{media.video_thumbnail}}), url('../../assets/images/about-back.jpg')\">\n            <div class=\"card-overlay\">\n              <ion-icon name=\"play-circle-outline\"></ion-icon>\n            </div>\n          </div>\n          <div *ngIf=\"media.media_type == 'vimeo'\" class=\"card-back\"\n            style=\"background-image: url({{imageUrl}}{{media.video_direct_thumbnail}}), url('../../assets/images/about-back.jpg')\"\n            (click)=\"openUrl(media.vimeo_direct_url);\">\n            <div class=\"card-overlay\">\n              <ion-icon name=\"play-circle-outline\"></ion-icon>\n            </div>\n          </div>\n          <div *ngIf=\"media.key == 'schedule_pdf'\">\n            <div class=\"pdfSection\" (click)=\"openUrl(media.value)\">\n              <img src=\"assets/icon/pdf_file.png\" alt=\"\" />\n              <p class=\"ion-no-margin\">{{media.value}}</p>\n            </div>\n          </div>\n          <div *ngIf=\"media.key == 'learning_module_pdf'\">\n            <div class=\"pdfSection\" (click)=\"openUrl(media.value)\">\n              <img src=\"assets/icon/pdf_file.png\" alt=\"\"/>\n              <p class=\"ion-no-margin\">{{media.value}}</p>\n            </div>\n          </div>\n          <div *ngIf=\"media.key == 'presentation_pdf'\">\n            <div class=\"pdfSection\" (click)=\"openUrl(media.value)\">\n              <img src=\"assets/icon/pdf_file.png\" alt=\"\"/>\n              <p class=\"ion-no-margin\">{{media.value}}</p>\n            </div>\n          </div>\n          <div *ngIf=\"media.key == 'letter_pdf'\">\n            <div class=\"pdfSection\" (click)=\"openUrl(media.value)\">\n              <img src=\"assets/icon/pdf_file.png\" alt=\"\"/>\n              <p class=\"ion-no-margin\">{{media.value}}</p>\n            </div>\n          </div>\n        </ion-col>\n      </ion-row>\n    </ion-col>\n\n    <ion-col class=\"ion-no-padding\" *ngIf=\"quizResponse && quizResponse.code != 'question_not_exist'\">\n      <ion-card class=\"question-model\">\n        <ion-badge *ngIf='quizResponse.data.question_bank.type == TYPE.quiz'>Quiz</ion-badge>\n        <ion-badge *ngIf='quizResponse.data.question_bank.type == TYPE.survey'>Survey</ion-badge>\n        <h4 class=\"ion-no-margin\">{{quizResponse.data.question_bank.name}}</h4>\n        <hr class=\"hrline\">\n        <ion-row class=\"\" *ngIf=\"quizResponse.data\">\n          <ion-col class=\"ion-no-padding\">\n            <p class=\"ion-no-margin question\" *ngIf='quizResponse.code != \"already_submitted\"'>Question\n              <span>{{quizResponse.data.total_questions}}</span></p>\n            <p class=\"ion-no-margin question\" *ngIf='quizResponse.code == \"already_submitted\" && quizResponse.data.question_bank.type == TYPE.quiz'>Result\n              <span>({{quizResponse.data.result.correct}}</span>/<span>{{quizResponse.data.result.total}})</span></p>\n          </ion-col>\n          <ion-col class=\"ion-no-padding ion-text-right\">\n            <p class=\"ion-no-margin question\">Total Participants <span>{{quizResponse.data.count.attempted_user}}</span>\n            </p>\n          </ion-col>\n        </ion-row>\n\n        <ion-button expand=\"block\" (click)=\"openModal()\" class=\"btnmodel\"\n          *ngIf='quizResponse.code != \"already_submitted\"'>Click here to Participate</ion-button>\n          \n          <ion-button class=\"ion-text-center btnmodel\" *ngIf='quizResponse.code == \"already_submitted\"'  [queryParams]=\"{type: quizResponse.data.question_bank.type,correct:quizResponse.data.result.correct,total:quizResponse.data.result.total }\" routerLink=\"/thank-you\">\n            Result Show&nbsp;\n            <span *ngIf='quizResponse.data.question_bank.type == TYPE.quiz'> Quiz</span>\n            <span *ngIf='quizResponse.data.question_bank.type == TYPE.survey'> Survey</span>!\n          </ion-button>\n      </ion-card>\n    </ion-col>\n\n  </ion-row> -->\n\n\n  <div id=\"skeleton\" class=\"itemList\" *ngIf=\"!Communitydetails\">\n    <div class=\"itemInner\">\n      <ion-label>\n        <h3>\n          <ion-skeleton-text class=\"skeltonText_1\" animated></ion-skeleton-text>\n        </h3>\n        <h3>\n          <ion-skeleton-text class=\"skeltonText_2\" animated></ion-skeleton-text>\n        </h3>\n      \n        <p *ngFor=\"let skel of [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,]\">\n          <ion-skeleton-text class=\"skeltonText_3\" animated></ion-skeleton-text>\n        </p>\n      </ion-label>\n    </div>\n  </div>\n\n\n</ion-content>\n\n\n<ion-footer class=\"ion-no-border\">\n  <ion-row class=\"footer-section\">\n    <ion-col>\n      <div class=\"footer-border\"></div>\n    </ion-col>\n  </ion-row>\n</ion-footer>\n";

/***/ })

}]);
//# sourceMappingURL=src_app_community-network_community-network_module_ts.js.map