(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_calender-events_calender-events_module_ts"],{

/***/ 16514:
/*!*******************************************************************!*\
  !*** ./src/app/calender-events/calender-events-routing.module.ts ***!
  \*******************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CalenderEventsPageRoutingModule: () => (/* binding */ CalenderEventsPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var _calender_events_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./calender-events.page */ 78020);




const routes = [{
  path: '',
  component: _calender_events_page__WEBPACK_IMPORTED_MODULE_0__.CalenderEventsPage
}];
let CalenderEventsPageRoutingModule = class CalenderEventsPageRoutingModule {};
CalenderEventsPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
  imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
  exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule]
})], CalenderEventsPageRoutingModule);


/***/ }),

/***/ 38091:
/*!***********************************************************!*\
  !*** ./src/app/calender-events/calender-events.module.ts ***!
  \***********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CalenderEventsPageModule: () => (/* binding */ CalenderEventsPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/common */ 60316);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @ionic/angular */ 37401);
/* harmony import */ var _calender_events_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./calender-events-routing.module */ 16514);
/* harmony import */ var _calender_events_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./calender-events.page */ 78020);
/* harmony import */ var _components_components_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../components/components.module */ 55553);








let CalenderEventsPageModule = class CalenderEventsPageModule {};
CalenderEventsPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.NgModule)({
  imports: [_angular_common__WEBPACK_IMPORTED_MODULE_5__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonicModule, _calender_events_routing_module__WEBPACK_IMPORTED_MODULE_0__.CalenderEventsPageRoutingModule, _components_components_module__WEBPACK_IMPORTED_MODULE_2__.ComponentsModule],
  declarations: [_calender_events_page__WEBPACK_IMPORTED_MODULE_1__.CalenderEventsPage]
})], CalenderEventsPageModule);


/***/ }),

/***/ 78020:
/*!*********************************************************!*\
  !*** ./src/app/calender-events/calender-events.page.ts ***!
  \*********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CalenderEventsPage: () => (/* binding */ CalenderEventsPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _calender_events_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./calender-events.page.html?ngResource */ 20296);
/* harmony import */ var _calender_events_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./calender-events.page.scss?ngResource */ 26868);
/* harmony import */ var _calender_events_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_calender_events_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ionic/angular */ 78205);
/* harmony import */ var src_app_services_api_api_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/services/api/api.service */ 46929);
/* harmony import */ var src_environments_environment__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/environments/environment */ 45312);
/* harmony import */ var moment__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! moment */ 39545);
/* harmony import */ var moment__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(moment__WEBPACK_IMPORTED_MODULE_4__);
var _CalenderEventsPage;








let CalenderEventsPage = (_CalenderEventsPage = class CalenderEventsPage {
  constructor(api, platform) {
    this.api = api;
    this.platform = platform;
    this.eventData = [];
    this.filter = [];
    this.today = moment__WEBPACK_IMPORTED_MODULE_4__().format('MMMM DD,yyyy');
    this.value = Date;
    this.dayValues = [1, 15, 12, 30];
    this.loadFirst = true;
    this.imageUrl = src_environments_environment__WEBPACK_IMPORTED_MODULE_3__.imageUrl;
    this.isIOS = false;
  }
  ngOnInit() {
    this.isIOS = this.platform.is('ios');
    this.currentDate = this.today;
    // this.getEvents();
    // console.log(this.currentDate);
  }

  ionViewWillEnter() {
    this.getEvents();
  }
  getEvents() {
    // console.log("this.currentDate", this.currentDate)
    this.api.get(src_environments_environment__WEBPACK_IMPORTED_MODULE_3__.events).then(result => {
      this.eventData = result.data.event;
      // console.log(this.eventData)
      this.filterDate();
      this.selectEvent(this.selectedDate ? this.selectedDate : this.currentDate, 1);
      this.loadFirst = false;
    });
  }
  selectEvent(event, trigger) {
    // console.log("trigger", trigger)
    // console.log("event", event)
    this.selectedDate = moment__WEBPACK_IMPORTED_MODULE_4__(trigger === 1 ? event : event.target.value).format('MMMM DD,yyyy');
    this.filterDate();
    // console.log(this.selectedDate)
  }

  filterDate() {
    if (this.eventData && this.eventData.length > 0) {
      this.filter = this.eventData.filter(event => moment__WEBPACK_IMPORTED_MODULE_4__(event.event_start_date).format('MMMM DD,yyyy') == this.selectedDate);
    }
  }
}, _CalenderEventsPage.ctorParameters = () => [{
  type: src_app_services_api_api_service__WEBPACK_IMPORTED_MODULE_2__.ApiService
}, {
  type: _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.Platform
}], _CalenderEventsPage);
CalenderEventsPage = (0,tslib__WEBPACK_IMPORTED_MODULE_6__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_7__.Component)({
  selector: 'app-calender-events',
  template: _calender_events_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
  styles: [(_calender_events_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default())]
})], CalenderEventsPage);


/***/ }),

/***/ 26868:
/*!**********************************************************************!*\
  !*** ./src/app/calender-events/calender-events.page.scss?ngResource ***!
  \**********************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 53142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ 35950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `ion-header {
  background-image: url('event-header.png');
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
}
ion-header div {
  padding: 82px 10px 10px;
}
ion-header div p {
  font-size: 22px;
  line-height: 32px;
  text-align: center;
  color: var(--ion-color-primary-contrast);
  font-family: var(--font-SSB);
}

.calanderCol ion-col {
  padding-top: 25px;
}

.event-details ion-col ion-card div {
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
}
.event-details ion-col ion-card div div {
  background: rgba(0, 0, 0, 0.4);
}
.event-details ion-col ion-card div div img {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-left: auto;
  margin-right: 10px;
  padding: 10px 10px 13px;
}
.event-details ion-col ion-card div div p {
  font-size: 22px;
  line-height: 22px;
  font-family: var(--font-SSB);
  color: var(--ion-color-primary-contrast);
  text-align: center;
  padding-bottom: 45px;
}

.event-details-bottom {
  padding: 5px 10px;
}
.event-details-bottom ion-col h6 {
  font-size: 16px;
  line-height: 24px;
  font-family: var(--font-SSB);
}

.event-date-section p {
  display: flex;
  align-items: center;
  font-size: 12px;
  line-height: 12px;
}
.event-date-section p img {
  padding-right: 5px;
}

.event-description p {
  font-size: 12px;
  line-height: 12px;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
}

.calender-custom .calendar-day {
  background-color: red !important;
  color: green !important;
}

.no-event ion-col {
  text-align: center;
}
.no-event ion-col p {
  font-size: 18px;
  line-height: 22px;
  font-family: var(--font-SSB);
}

.event-skeleton {
  padding: 24px 16px;
}

.upper-skeleton {
  height: 120px;
  border-radius: 10px 10px 0px 0px;
}

.lower-skeleton {
  height: 50px;
  border-radius: 0px 0px 10px 10px;
}

.frame-section {
  padding-top: 200px;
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
}`, "",{"version":3,"sources":["webpack://./src/app/calender-events/calender-events.page.scss"],"names":[],"mappings":"AAAA;EACI,yCAAA;EACA,2BAAA;EACA,sBAAA;EACA,4BAAA;AACJ;AAAI;EACI,uBAAA;AAER;AADQ;EACI,eAAA;EACA,iBAAA;EACA,kBAAA;EACA,wCAAA;EACA,4BAAA;AAGZ;;AAEI;EACI,iBAAA;AACR;;AAMY;EACI,2BAAA;EACA,sBAAA;EACA,4BAAA;AAHhB;AAKgB;EACI,8BAAA;AAHpB;AAKoB;EACI,aAAA;EACA,mBAAA;EACA,uBAAA;EACA,iBAAA;EACA,kBAAA;EACA,uBAAA;AAHxB;AAMoB;EACI,eAAA;EACA,iBAAA;EACA,4BAAA;EACA,wCAAA;EACA,kBAAA;EACA,oBAAA;AAJxB;;AAYA;EACI,iBAAA;AATJ;AAYQ;EACI,eAAA;EACA,iBAAA;EACA,4BAAA;AAVZ;;AAeI;EACI,aAAA;EACA,mBAAA;EACA,eAAA;EACA,iBAAA;AAZR;AAaQ;EACI,kBAAA;AAXZ;;AAgBI;EACI,eAAA;EACA,iBAAA;EACA,gBAAA;EACA,uBAAA;EACA,oBAAA;EACA,qBAAA;EACA,4BAAA;AAbR;;AAiBI;EACI,gCAAA;EACA,uBAAA;AAdR;;AAkBI;EACI,kBAAA;AAfR;AAgBQ;EACI,eAAA;EACA,iBAAA;EACA,4BAAA;AAdZ;;AAkBA;EACI,kBAAA;AAfJ;;AAiBA;EACI,aAAA;EACA,gCAAA;AAdJ;;AAgBA;EACI,YAAA;EACA,gCAAA;AAbJ;;AAgBA;EACE,kBAAA;AAbF;;AAeA;EACE;sBAAA;AAXF;;AAcA;EACE,eAAA;EACA,UAAA;EACA,iBAAA;EACA,2BAAA,EAAA,wBAAA;EACA,mCAAA;AAXF;;AAaA;EACE,sBAAA;AAVF;;AAYA;EACE,yBAAA;AATF;;AAYE;EACE,0CAAA;EACA,4BAAA;EACA,kBAAA;EACA,eAAA;EACA,iBAAA;EACA,sBAAA;EACA,kBAAA;AATJ","sourcesContent":["ion-header{\n    background-image: url(../../assets/images/event-header.png);\n    background-position: center;\n    background-size: cover;\n    background-repeat: no-repeat;\n    div{\n        padding:82px 10px 10px;\n        p{\n            font-size: 22px;\n            line-height: 32px;\n            text-align: center;\n            color:var(--ion-color-primary-contrast);\n            font-family: var(--font-SSB);\n        }\n    }\n}\n.calanderCol {\n    ion-col {\n        padding-top: 25px;\n    }\n}\n\n.event-details {\n    ion-col {\n        ion-card {\n            div {\n                background-position: center;\n                background-size: cover;\n                background-repeat: no-repeat;\n\n                div {\n                    background: rgba(0, 0, 0, 0.4);\n\n                    img {\n                        display: flex;\n                        align-items: center;\n                        justify-content: center;\n                        margin-left: auto;\n                        margin-right: 10px;\n                        padding: 10px 10px 13px;\n                    }\n\n                    p {\n                        font-size: 22px;\n                        line-height: 22px;\n                        font-family: var(--font-SSB);\n                        color: var(--ion-color-primary-contrast);\n                        text-align: center;\n                        padding-bottom: 45px;\n                    }\n                }\n            }\n        }\n    }\n}\n\n.event-details-bottom {\n    padding: 5px 10px;\n\n    ion-col {\n        h6 {\n            font-size: 16px;\n            line-height: 24px;\n            font-family: var(--font-SSB);\n        }\n    }\n}\n.event-date-section{\n    p {\n        display: flex;\n        align-items: center;\n        font-size: 12px;\n        line-height: 12px;\n        img {\n            padding-right: 5px;\n        }\n    }\n}\n.event-description{\n    p{\n        font-size: 12px;\n        line-height: 12px;\n        overflow: hidden;\n        text-overflow: ellipsis;\n        display: -webkit-box;\n        -webkit-line-clamp: 1;\n        -webkit-box-orient: vertical;\n    }\n}\n.calender-custom {\n    .calendar-day {\n        background-color: red !important;\n        color: green !important;\n    }\n}\n.no-event{\n    ion-col{\n        text-align: center;\n        p{\n            font-size: 18px;\n            line-height: 22px;\n            font-family: var(--font-SSB);\n        }\n    }\n}\n.event-skeleton{\n    padding:24px 16px;\n}\n.upper-skeleton{\n    height:120px;\n    border-radius: 10px 10px 0px 0px;\n}\n.lower-skeleton{\n    height:50px;\n    border-radius: 0px 0px 10px 10px;\n}\n\n.frame-section {\n  padding-top: 200px;\n}\nion-content {\n  --background: url(../../assets/images/GradientDaboard.png) no-repeat\n    center/cover fixed;\n}\n.customHeaderDasboard {\n  position: fixed;\n  z-index: 9;\n  padding-top: 40px;\n  backdrop-filter: blur(10px); /* blur the background */\n  -webkit-backdrop-filter: blur(10px);\n}\n.whiteColor {\n  color: #fff !important;\n}\n.darkcolor {\n  color: #0a2342 !important;\n}\n.titleSection {\n  h3 {\n    color: var(--ion-color-secondary-contrast);\n    font-family: var(--font-SSB);\n    font-style: normal;\n    font-size: 24px;\n    line-height: 29px;\n    padding: 0px 10px 10px;\n    text-align: center;\n  }\n}\n"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 20296:
/*!**********************************************************************!*\
  !*** ./src/app/calender-events/calender-events.page.html?ngResource ***!
  \**********************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<!-- <ion-header>\n  <div>\n    <p class=\"ion-no-margin\">Events and Announcements</p>\n  </div>\n</ion-header> -->\n\n<ion-content>\n  <ion-row class=\"customHeaderDasboard\">\n    <ion-row class=\"header-section\">\n      <ion-col size=\"2\" class=\"profile-icon\"> </ion-col>\n      <ion-col size=\"8\" class=\"logo-icon\">\n        <img src=\"assets/images/siliconvalley.png\" alt=\" \" />\n      </ion-col>\n      <ion-col size=\"2\" class=\"setting-img\"> </ion-col>\n      <ion-col size=\"12\" class=\"titleSection\">\n        <h3 class=\"ion-no-margin\">Events and Announcements</h3>\n      </ion-col>\n    </ion-row>\n  </ion-row>\n  <div class=\"frame-section\">\n    <ion-row class=\"calanderCol\">\n      <ion-col size=\"12\">\n        <ion-datetime\n          presentation=\"date\"\n          size=\"cover\"\n          mode=\"md\"\n          (ionChange)=\"selectEvent($event, 0)\"\n          time=\"hide\"\n          class=\"calender-custom\"\n        ></ion-datetime>\n      </ion-col>\n    </ion-row>\n\n    <ion-row *ngIf=\"filter.length > 0\" class=\"event-details\">\n      <ion-col>\n        <ion-card\n          *ngFor=\"let event of filter\"\n          [routerLink]=\"[ '/events/', event.id]\"\n        >\n          <div\n            style=\"background-image: url('{{imageUrl}}{{event.feature_img}}') , url('assets/images/feature-image.jpg')\"\n            class=\"img-section\"\n          >\n            <div>\n              <img src=\"assets/icon/plus.svg\" alt=\" \" />\n              <p class=\"ion-no-margin\">{{event.event_name}}</p>\n            </div>\n          </div>\n          <ion-row class=\"event-details-bottom\">\n            <ion-col size=\"6\" class=\"event-date-section\">\n              <h6 class=\"ion-no-margin\">Event Date:</h6>\n              <p class=\"ion-no-margin\">\n                <img src=\"assets/icon/clock.svg\" alt=\"\" /> {{\n                event.event_start_date| date: \"dd MMM,yyyy\"}}\n              </p>\n            </ion-col>\n            <ion-col size=\"6\" class=\"event-description\">\n              <h6 class=\"ion-no-margin\">Event Description</h6>\n              <p class=\"ion-no-margin\" innerHTML=\"{{event.event_details}}\"></p>\n            </ion-col>\n          </ion-row>\n        </ion-card>\n      </ion-col>\n    </ion-row>\n\n    <ion-row class=\"event-skeleton\" *ngIf=\"!filter\">\n      <ion-col size=\"12\">\n        <ion-skeleton-text\n          [animated]=\"true\"\n          class=\"upper-skeleton\"\n        ></ion-skeleton-text>\n        <ion-skeleton-text\n          [animated]=\"true\"\n          class=\"lower-skeleton\"\n        ></ion-skeleton-text>\n      </ion-col>\n    </ion-row>\n\n    <ion-row class=\"no-event\" *ngIf=\"filter.length == 0\">\n      <ion-col size=\"12\">\n        <p class=\"ion-no-margin\">No events on selected date</p>\n      </ion-col>\n    </ion-row>\n  </div>\n</ion-content>\n\n<ion-footer class=\"ion-no-border footer-section\">\n  <app-tabs></app-tabs>\n</ion-footer>\n";

/***/ })

}]);
//# sourceMappingURL=src_app_calender-events_calender-events_module_ts.js.map