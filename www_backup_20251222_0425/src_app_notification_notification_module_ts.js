(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_notification_notification_module_ts"],{

/***/ 45322:
/*!*************************************************************!*\
  !*** ./src/app/notification/notification-routing.module.ts ***!
  \*************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   NotificationPageRoutingModule: () => (/* binding */ NotificationPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var _notification_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./notification.page */ 20828);




const routes = [{
  path: '',
  component: _notification_page__WEBPACK_IMPORTED_MODULE_0__.NotificationPage
}];
let NotificationPageRoutingModule = class NotificationPageRoutingModule {};
NotificationPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
  imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
  exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule]
})], NotificationPageRoutingModule);


/***/ }),

/***/ 30323:
/*!*****************************************************!*\
  !*** ./src/app/notification/notification.module.ts ***!
  \*****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   NotificationPageModule: () => (/* binding */ NotificationPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/common */ 60316);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @ionic/angular */ 37401);
/* harmony import */ var _notification_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./notification-routing.module */ 45322);
/* harmony import */ var _notification_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./notification.page */ 20828);
/* harmony import */ var _components_components_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../components/components.module */ 55553);








let NotificationPageModule = class NotificationPageModule {};
NotificationPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.NgModule)({
  imports: [_angular_common__WEBPACK_IMPORTED_MODULE_5__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonicModule, _notification_routing_module__WEBPACK_IMPORTED_MODULE_0__.NotificationPageRoutingModule, _components_components_module__WEBPACK_IMPORTED_MODULE_2__.ComponentsModule],
  declarations: [_notification_page__WEBPACK_IMPORTED_MODULE_1__.NotificationPage]
})], NotificationPageModule);


/***/ }),

/***/ 20828:
/*!***************************************************!*\
  !*** ./src/app/notification/notification.page.ts ***!
  \***************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   NotificationPage: () => (/* binding */ NotificationPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _notification_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./notification.page.html?ngResource */ 54432);
/* harmony import */ var _notification_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./notification.page.scss?ngResource */ 37944);
/* harmony import */ var _notification_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_notification_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 3920);
/* harmony import */ var src_environments_environment__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/environments/environment */ 45312);
/* harmony import */ var _services_api_api_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../services/api/api.service */ 46929);
/* harmony import */ var _services_authentication_authentication_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../services/authentication/authentication.service */ 42059);
/* harmony import */ var _services_misc_misc_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../services/misc/misc.service */ 25399);
var _NotificationPage;










let NotificationPage = (_NotificationPage = class NotificationPage {
  constructor(misc, api, router, authenticationService) {
    this.misc = misc;
    this.api = api;
    this.router = router;
    this.authenticationService = authenticationService;
    this.news_notification_setting = null;
    this.campaign_notification_setting = null;
    this.groupchat_notification_setting = null;
  }
  ngOnInit() {
    this.getNotification();
  }
  getNotification() {
    this.news_notification_setting = this.authenticationService.userInfo.news_notification_setting;
    this.campaign_notification_setting = this.authenticationService.userInfo.campaign_notification_setting;
    this.groupchat_notification_setting = this.authenticationService.userInfo.groupchat_notification_setting;
  }
  onSubmit() {
    var device_token = localStorage.getItem('device_token');
    var dataToSend = {
      device_type: (0,_ionic_angular__WEBPACK_IMPORTED_MODULE_6__.isPlatform)("android") ? "android" : (0,_ionic_angular__WEBPACK_IMPORTED_MODULE_6__.isPlatform)("ios") ? "ios" : "web",
      device_token: device_token,
      device_id: localStorage.getItem('device_id') || 123,
      news_notification_setting: this.news_notification_setting ? 1 : 0,
      campaign_notification_setting: this.campaign_notification_setting ? 1 : 0,
      groupchat_notification_setting: this.groupchat_notification_setting ? 1 : 0
    };
    this.misc.presentLoading();
    this.api.post(src_environments_environment__WEBPACK_IMPORTED_MODULE_2__.notification, dataToSend).then(result => {
      this.misc.closePresentLoading();
      if (result.type == 'success' && result.status == 200) {
        var _result$data;
        this.authenticationService.setNotification(dataToSend);
        this.misc.showToast(1, result === null || result === void 0 || (_result$data = result.data) === null || _result$data === void 0 ? void 0 : _result$data.message);
        this.router.navigate(['/settings']);
      } else {
        this.misc.showToast(0, result === null || result === void 0 ? void 0 : result.message);
      }
    });
  }
}, _NotificationPage.ctorParameters = () => [{
  type: _services_misc_misc_service__WEBPACK_IMPORTED_MODULE_5__.MiscService
}, {
  type: _services_api_api_service__WEBPACK_IMPORTED_MODULE_3__.ApiService
}, {
  type: _angular_router__WEBPACK_IMPORTED_MODULE_7__.Router
}, {
  type: _services_authentication_authentication_service__WEBPACK_IMPORTED_MODULE_4__.AuthenticationService
}], _NotificationPage);
NotificationPage = (0,tslib__WEBPACK_IMPORTED_MODULE_8__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_9__.Component)({
  selector: 'app-notification',
  template: _notification_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
  styles: [(_notification_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default())]
})], NotificationPage);


/***/ }),

/***/ 37944:
/*!****************************************************************!*\
  !*** ./src/app/notification/notification.page.scss?ngResource ***!
  \****************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 53142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ 35950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `ion-content {
  --background: linear-gradient(82.08deg, #FFFFFF 3.01%, #F4F7FF 150.13%);
}
ion-content ion-list {
  background: transparent;
  padding: 25px 0px;
}
ion-content ion-list ion-item {
  --background: transparent;
  --padding-end: 20px;
  --padding-top: 10px;
  --border-color: #ECECEC;
  --padding-start: 20px;
}
ion-content ion-list ion-item ion-label {
  font-family: var(--font-IB);
  font-style: normal;
  font-size: 16px;
  line-height: 19px;
  color: #0D253C;
  padding-left: 10px;
}
ion-content ion-list ion-item ion-toggle {
  width: 26px;
  height: 4px;
  --handle-max-height: 14px;
  --handle-width: 14px;
  --handle-background: #AAAAAA;
  --handle-background-checked: #18C1F3;
  --background: #D9D9D9;
}

ion-footer {
  padding: 0px 12px 15px;
  text-align: center;
  background-color: var(--ion-color-primary-contrast);
}
ion-footer ion-button {
  width: 100%;
  margin-top: 15px;
  font-family: var(--font-IB);
  font-style: normal;
  font-size: 14px;
  line-height: 17px;
  text-align: center;
  color: var(--ion-color-primary-contrast);
  height: 41px;
  --background: var(--ion-primary-color-3);
  --border-radius: 10px;
}`, "",{"version":3,"sources":["webpack://./src/app/notification/notification.page.scss"],"names":[],"mappings":"AAAA;EACI,uEAAA;AACJ;AACI;EACI,uBAAA;EACA,iBAAA;AACR;AACQ;EACI,yBAAA;EACA,mBAAA;EACA,mBAAA;EACA,uBAAA;EACA,qBAAA;AACZ;AAEY;EACI,2BAAA;EACA,kBAAA;EACA,eAAA;EACA,iBAAA;EACA,cAAA;EACA,kBAAA;AAAhB;AAGY;EACI,WAAA;EACA,WAAA;EACA,yBAAA;EACA,oBAAA;EACA,4BAAA;EACA,oCAAA;EACA,qBAAA;AADhB;;AAOA;EACI,sBAAA;EACA,kBAAA;EACA,mDAAA;AAJJ;AAMI;EACI,WAAA;EACA,gBAAA;EACA,2BAAA;EACA,kBAAA;EACA,eAAA;EACA,iBAAA;EACA,kBAAA;EACA,wCAAA;EACA,YAAA;EACA,wCAAA;EACA,qBAAA;AAJR","sourcesContent":["ion-content {\n    --background: linear-gradient(82.08deg, #FFFFFF 3.01%, #F4F7FF 150.13%);\n\n    ion-list {\n        background: transparent;\n        padding: 25px 0px;\n\n        ion-item {\n            --background: transparent;\n            --padding-end: 20px;\n            --padding-top: 10px;\n            --border-color: #ECECEC;\n            --padding-start: 20px;\n\n\n            ion-label {\n                font-family: var(--font-IB);\n                font-style: normal;\n                font-size: 16px;\n                line-height: 19px;\n                color: #0D253C;\n                padding-left: 10px;\n            }\n\n            ion-toggle {\n                width: 26px;\n                height: 4px;\n                --handle-max-height: 14px;\n                --handle-width: 14px;\n                --handle-background: #AAAAAA;\n                --handle-background-checked: #18C1F3;\n                --background: #D9D9D9;\n            }\n        }\n    }\n}\n\nion-footer {\n    padding: 0px 12px 15px;\n    text-align: center;\n    background-color:  var(--ion-color-primary-contrast);\n\n    ion-button {\n        width: 100%;\n        margin-top: 15px;\n        font-family: var(--font-IB);\n        font-style: normal;\n        font-size: 14px;\n        line-height: 17px;\n        text-align: center;\n        color: var(--ion-color-primary-contrast);\n        height: 41px;\n        --background: var(--ion-primary-color-3);\n        --border-radius: 10px;\n    }\n\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 54432:
/*!****************************************************************!*\
  !*** ./src/app/notification/notification.page.html?ngResource ***!
  \****************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<ion-header>\n  <app-header [headerName]=\"['Notifications']\"></app-header>\n</ion-header>\n\n<ion-content>\n  <ion-list>\n    <ion-item>\n      <ion-label>Notify for new posts</ion-label>\n      <ion-toggle\n        mode=\"md\"\n        [(ngModel)]=\"campaign_notification_setting\"\n      ></ion-toggle>\n    </ion-item>\n    <ion-item>\n      <ion-label>Notify for news</ion-label>\n      <ion-toggle\n        mode=\"md\"\n        [(ngModel)]=\"news_notification_setting\"\n      ></ion-toggle>\n    </ion-item>\n    <ion-item>\n      <ion-label>Custom notifications</ion-label>\n      <ion-toggle\n        mode=\"md\"\n        [(ngModel)]=\"groupchat_notification_setting\"\n      ></ion-toggle>\n    </ion-item>\n  </ion-list>\n</ion-content>\n\n<ion-footer class=\"ion-no-border\">\n  <ion-button (click)=\"onSubmit()\" mode=\"ios\">SAVE</ion-button>\n</ion-footer>\n";

/***/ })

}]);
//# sourceMappingURL=src_app_notification_notification_module_ts.js.map