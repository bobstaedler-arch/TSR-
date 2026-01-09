(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_notification-center_notification-center_module_ts"],{

/***/ 26638:
/*!***************************************************************************!*\
  !*** ./src/app/notification-center/notification-center-routing.module.ts ***!
  \***************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   NotificationCenterPageRoutingModule: () => (/* binding */ NotificationCenterPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var _notification_center_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./notification-center.page */ 51536);




const routes = [{
  path: '',
  component: _notification_center_page__WEBPACK_IMPORTED_MODULE_0__.NotificationCenterPage
}];
let NotificationCenterPageRoutingModule = class NotificationCenterPageRoutingModule {};
NotificationCenterPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
  imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
  exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule]
})], NotificationCenterPageRoutingModule);


/***/ }),

/***/ 34743:
/*!*******************************************************************!*\
  !*** ./src/app/notification-center/notification-center.module.ts ***!
  \*******************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   NotificationCenterPageModule: () => (/* binding */ NotificationCenterPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/common */ 60316);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @ionic/angular */ 37401);
/* harmony import */ var _notification_center_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./notification-center-routing.module */ 26638);
/* harmony import */ var _notification_center_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./notification-center.page */ 51536);
/* harmony import */ var _components_components_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../components/components.module */ 55553);








let NotificationCenterPageModule = class NotificationCenterPageModule {};
NotificationCenterPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.NgModule)({
  imports: [_angular_common__WEBPACK_IMPORTED_MODULE_5__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonicModule, _notification_center_routing_module__WEBPACK_IMPORTED_MODULE_0__.NotificationCenterPageRoutingModule, _components_components_module__WEBPACK_IMPORTED_MODULE_2__.ComponentsModule],
  declarations: [_notification_center_page__WEBPACK_IMPORTED_MODULE_1__.NotificationCenterPage]
})], NotificationCenterPageModule);


/***/ }),

/***/ 51536:
/*!*****************************************************************!*\
  !*** ./src/app/notification-center/notification-center.page.ts ***!
  \*****************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   NotificationCenterPage: () => (/* binding */ NotificationCenterPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _notification_center_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./notification-center.page.html?ngResource */ 84268);
/* harmony import */ var _notification_center_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./notification-center.page.scss?ngResource */ 92584);
/* harmony import */ var _notification_center_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_notification_center_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic/angular */ 78205);
/* harmony import */ var src_environments_environment__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/environments/environment */ 45312);
/* harmony import */ var _services_api_api_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../services/api/api.service */ 46929);
var _NotificationCenterPage;







let NotificationCenterPage = (_NotificationCenterPage = class NotificationCenterPage {
  constructor(platform, api) {
    this.platform = platform;
    this.api = api;
    this.isIOS = false;
    this.notificationData = [];
  }
  ngOnInit() {
    this.isIOS = this.platform.is('ios');
    this.getnotification();
  }
  getnotification() {
    this.api.get(src_environments_environment__WEBPACK_IMPORTED_MODULE_2__.notifications).then(result => {
      this.notificationData = result.data;
      // console.log("Notification",this.notificationData)
    });
  }
}, _NotificationCenterPage.ctorParameters = () => [{
  type: _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.Platform
}, {
  type: _services_api_api_service__WEBPACK_IMPORTED_MODULE_3__.ApiService
}], _NotificationCenterPage);
NotificationCenterPage = (0,tslib__WEBPACK_IMPORTED_MODULE_5__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_6__.Component)({
  selector: 'app-notification-center',
  template: _notification_center_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
  styles: [(_notification_center_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default())]
})], NotificationCenterPage);


/***/ }),

/***/ 92584:
/*!******************************************************************************!*\
  !*** ./src/app/notification-center/notification-center.page.scss?ngResource ***!
  \******************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 53142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ 35950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.notification-section {
  padding-top: 230px;
}
.notification-section ion-col {
  margin-bottom: 8px;
}

.message-card {
  background: #FFFFFF;
  box-shadow: 0px 1.86589px 10px rgba(80, 80, 80, 0.16);
  border-radius: 10px;
  padding: 10px;
}

.notification-message p {
  margin: 0px;
}
.notification-message p img {
  height: 100px;
  width: auto;
}

.name-section {
  font-family: var(--font-SSB);
}

.time {
  font-size: 12px;
  line-height: 12px;
  color: var(--ion-input-secondary);
}

.read-more {
  font-size: 16px;
  line-height: 24px;
  font-family: var(--font-SSB);
  color: var(--ion-secondary-color-text) !important;
}

.btn-section {
  width: 100%;
  font-size: 18px;
  line-height: 24px;
  color: #009CCB;
  font-family: var(--font-SSB);
  --background: rgba(127, 79, 149, 0.2);
  --background-activated: rgba(127, 79, 149, 0.2);
  box-shadow: 1px solid rgba(127, 79, 149, 0.2);
  text-transform: capitalize;
}

.no-notification {
  text-align: center;
}
.no-notification p {
  font-size: 18px;
  line-height: 24px;
  font-weight: 900;
}

.upper-skeleton {
  height: 80px;
  border-radius: 10px 10px 0px 0px;
}

.lower-skeleton {
  height: 10px;
  border-radius: 0px 0px 10px 10px;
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
}`, "",{"version":3,"sources":["webpack://./src/app/notification-center/notification-center.page.scss"],"names":[],"mappings":"AACA;EAMI,kBAAA;AALJ;AAOI;EACI,kBAAA;AALR;;AASA;EACI,mBAAA;EACA,qDAAA;EACA,mBAAA;EACA,aAAA;AANJ;;AAUI;EACI,WAAA;AAPR;AAQQ;EACI,aAAA;EACA,WAAA;AANZ;;AAWA;EACI,4BAAA;AARJ;;AAWA;EACI,eAAA;EACA,iBAAA;EACA,iCAAA;AARJ;;AAWA;EACI,eAAA;EACA,iBAAA;EACA,4BAAA;EACA,iDAAA;AARJ;;AAWA;EACI,WAAA;EACA,eAAA;EACA,iBAAA;EACA,cAAA;EACA,4BAAA;EACA,qCAAA;EACA,+CAAA;EACA,6CAAA;EACA,0BAAA;AARJ;;AAWA;EACI,kBAAA;AARJ;AASI;EACI,eAAA;EACA,iBAAA;EACA,gBAAA;AAPR;;AAWA;EACI,YAAA;EACA,gCAAA;AARJ;;AAUA;EACI,YAAA;EACA,gCAAA;AAPJ;;AAyDA;EACE;sBAAA;AArDF;;AAwDA;EACE,eAAA;EACA,UAAA;EACA,iBAAA;EACA,2BAAA,EAAA,wBAAA;EACA,mCAAA;AArDF;;AAuDA;EACE,sBAAA;AApDF;;AAsDA;EACE,yBAAA;AAnDF;;AAsDE;EACE,0CAAA;EACA,4BAAA;EACA,kBAAA;EACA,eAAA;EACA,iBAAA;EACA,sBAAA;EACA,kBAAA;AAnDJ","sourcesContent":["\n.notification-section {\n    // background-image:url(../../assets/images/shade-background.png);\n    // background-position:center;\n    // background-repeat: no-repeat;\n    // background-size: cover;\n    // padding: 10px 16px 16px;\n    padding-top: 230px;\n\n    ion-col {\n        margin-bottom: 8px;\n    }\n}\n\n.message-card {\n    background: #FFFFFF;\n    box-shadow: 0px 1.86589px 10px rgba(80, 80, 80, 0.16);\n    border-radius: 10px;\n    padding: 10px;\n}\n\n.notification-message {\n    p {\n        margin: 0px;\n        img{\n            height:100px;\n            width:auto;\n        }\n    }\n}\n\n.name-section {\n    font-family: var(--font-SSB);\n}\n\n.time {\n    font-size: 12px;\n    line-height: 12px;\n    color: var(--ion-input-secondary);\n}\n\n.read-more {\n    font-size: 16px;\n    line-height: 24px;\n    font-family: var(--font-SSB);\n    color: var(--ion-secondary-color-text) !important;\n}\n\n.btn-section {\n    width: 100%;\n    font-size: 18px;\n    line-height: 24px;\n    color: #009CCB;\n    font-family: var(--font-SSB);\n    --background: rgba(127, 79, 149, 0.2);;\n    --background-activated: rgba(127, 79, 149, 0.2);;\n    box-shadow: 1px solid rgba(127, 79, 149, 0.2);;\n    text-transform: capitalize;\n}\n\n.no-notification{\n    text-align: center;\n    p{\n        font-size: 18px;\n        line-height: 24px;\n        font-weight: 900;\n    }\n}\n\n.upper-skeleton{\n    height:80px;\n    border-radius: 10px 10px 0px 0px;\n}\n.lower-skeleton{\n    height:10px;\n    border-radius: 0px 0px 10px 10px;\n}\n// .message-section {\n//     padding:16px 16px 0px;\n//     h6 {\n//         font-size: 18px;\n//         line-height: 22px;\n//         color: var(--ion-input-color);\n//         padding-bottom: 10px;\n//         font-family: var(--font-SM);\n//     }\n// }\n\n// .img-section {\n//     img {\n//         border-radius: 50%;\n//         height: 36px;\n//         width: 36px;\n//     }\n// }\n\n\n// .outer-champion{\n//     display: flex;\n//     align-items: center;\n//     font-size: 14px;\n//     line-height: 20px;\n//     font-family: var(--font-SM);\n//     color:var(--ion-secondary-color-text);\n//     img{\n//         padding-right:5px;\n//     }\n// }\n// .details-section {\n//     p {\n//         font-size: 16px;\n//         line-height: 22px;\n//         color: var(--ion-login-primary);\n//         overflow: hidden;\n//         text-overflow: ellipsis;\n//         display: -webkit-box;\n//         -webkit-line-clamp: 3; /* number of lines to show */\n//         -webkit-box-orient: vertical;\n//         span{\n//             font-size: 16px;\n//         }\n//     }  \n// }\n\n\nion-content {\n  --background: url(../../assets/images/GradientDaboard.png) no-repeat\n    center/cover fixed;\n}\n.customHeaderDasboard {\n  position: fixed;\n  z-index: 9;\n  padding-top: 40px;\n  backdrop-filter: blur(10px); /* blur the background */\n  -webkit-backdrop-filter: blur(10px);\n}\n.whiteColor {\n  color: #fff !important;\n}\n.darkcolor {\n  color: #0a2342 !important;\n}\n.titleSection {\n  h3 {\n    color: var(--ion-color-secondary-contrast);\n    font-family: var(--font-SSB);\n    font-style: normal;\n    font-size: 24px;\n    line-height: 29px;\n    padding: 0px 10px 10px;\n    text-align: center;\n  }\n}\n"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 84268:
/*!******************************************************************************!*\
  !*** ./src/app/notification-center/notification-center.page.html?ngResource ***!
  \******************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<!-- <ion-header [ngClass]=\"{'iosmode': isIOS}\">\n  <h6 class=\"ion-no-margin\">Notification Center</h6>\n</ion-header> -->\n\n<ion-content>\n  <ion-row class=\"customHeaderDasboard\">\n    <ion-row class=\"header-section\">\n      <ion-col size=\"2\" class=\"profile-icon\"> </ion-col>\n      <ion-col size=\"8\" class=\"logo-icon\">\n        <img src=\"assets/images/siliconvalley.png\" alt=\" \" />\n      </ion-col>\n      <ion-col size=\"2\" class=\"setting-img\"> </ion-col>\n      <ion-col size=\"12\" class=\"titleSection\">\n        <h3 class=\"ion-no-margin\">Notification Center</h3>\n      </ion-col>\n    </ion-row>\n  </ion-row>\n\n  <ion-row class=\"notification-section\">\n    <ion-col\n      size=\"12\"\n      class=\"ion-no-padding message-card\"\n      *ngFor=\"let datanotification of notificationData.event\"\n    >\n      <h5 class=\"ion-no-margin name-section\">{{datanotification.title}}</h5>\n      <div\n        class=\"ion-no-margin notification-message\"\n        innerHTML=\"{{datanotification.message}}\"\n      ></div>\n      <span class=\"time\"\n        >{{datanotification.updated_at.replace(' ', 'T') | date: \"HH:mm\"}}\n        ago</span\n      >\n    </ion-col>\n\n    <ion-col size=\"12\" *ngIf=\"!notificationData.event\">\n      <ion-skeleton-text\n        [animated]=\"true\"\n        class=\"header-skeleton\"\n        style=\"width: 40%\"\n      ></ion-skeleton-text>\n      <ion-skeleton-text\n        [animated]=\"true\"\n        class=\"upper-skeleton\"\n      ></ion-skeleton-text>\n      <ion-skeleton-text\n        [animated]=\"true\"\n        class=\"lower-skeleton\"\n      ></ion-skeleton-text>\n    </ion-col>\n\n    <ion-col\n      size=\"12\"\n      class=\"ion-no-padding no-notification\"\n      *ngIf=\"notificationData.event == 0\"\n    >\n      <p class=\"ion-no-margin\">No Notification :)</p>\n    </ion-col>\n  </ion-row>\n\n  <!-- <ion-row class=\"message-section\">\n    <h6 class=\"ion-no-margin\">Today</h6>\n    <ion-col size=\"12\" class=\"ion-no-padding message-card\">\n      <ion-row>\n        <ion-col size=\"2\" class=\"img-section ion-no-padding\">\n          <img src=\"../../assets/images/profile.png\" alt=\" \" />\n        </ion-col>\n        <ion-col size=\"10\" class=\"details-section ion-no-padding\">\n          <p class=\"ion-no-margin\">David Warner Added newpost.</p>\n          <span class=\"time\">8h ago</span>\n        </ion-col>\n      </ion-row>\n    </ion-col>\n\n    <ion-col size=\"12\" class=\"ion-no-padding message-card\">\n      <ion-row>\n        <ion-col size=\"2\" class=\"img-section ion-no-padding\">\n          <img src=\"../../assets/images/profile.png\" alt=\" \" />\n        </ion-col>\n        <ion-col size=\"10\" class=\"details-section ion-no-padding\">\n          <p class=\"ion-no-margin name-section\">Cheyen Levin <span> posted a shout-out</span></p>\n          <span class=\"time\">1h ago</span>\n        </ion-col>\n      </ion-row>\n      <p class=\"outer-champion ion-no-margin\"><img src=\"../../assets/icon/Place-Medal.svg\" alt=\" \" />\"Champion of the\n        quarter\"</p>\n    </ion-col>\n\n  </ion-row>\n\n  <ion-row class=\"message-section\">\n    <h6 class=\"ion-no-margin\">Yesterday</h6>\n    <ion-col size=\"12\" class=\"ion-no-padding message-card\">\n      <ion-row>\n        <ion-col size=\"2\" class=\"img-section ion-no-padding\">\n          <img src=\"../../assets/images/profile.png\" alt=\" \" />\n        </ion-col>\n        <ion-col size=\"10\" class=\"details-section ion-no-padding\">\n          <p class=\"ion-no-margin\">Nikki cross from your \"Business leaders\" groupwants to complete“donstion work” ema\n            You have new friend suggestions:\n            CDMI and 2 others. </p>\n          <h6 class=\"read-more ion-no-margin\">read more <span class=\"time\">8h ago</span></h6>\n        </ion-col>\n      </ion-row>\n    </ion-col>\n\n    <ion-col size=\"12\" class=\"ion-no-padding message-card\">\n      <ion-row>\n        <ion-col size=\"2\" class=\"img-section ion-no-padding\">\n          <img src=\"../../assets/images/profile.png\" alt=\" \" />\n        </ion-col>\n        <ion-col size=\"10\" class=\"details-section ion-no-padding\">\n          <p class=\"ion-no-margin\">You have new friend suggestions:\n            CDMI and 2 others. </p>\n          <span class=\"time\">1h ago</span>\n        </ion-col>\n      </ion-row>\n    </ion-col>\n\n  </ion-row> -->\n</ion-content>\n\n<ion-footer class=\"ion-no-border footer-section\">\n  <app-tabs></app-tabs>\n</ion-footer>\n";

/***/ })

}]);
//# sourceMappingURL=src_app_notification-center_notification-center_module_ts.js.map