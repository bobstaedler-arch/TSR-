(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_dashboard_dashboard_module_ts"],{

/***/ 39542:
/*!*******************************************************!*\
  !*** ./src/app/dashboard/dashboard-routing.module.ts ***!
  \*******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DashboardPageRoutingModule: () => (/* binding */ DashboardPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var _dashboard_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./dashboard.page */ 69512);




const routes = [{
  path: '',
  component: _dashboard_page__WEBPACK_IMPORTED_MODULE_0__.DashboardPage
}];
let DashboardPageRoutingModule = class DashboardPageRoutingModule {};
DashboardPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
  imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
  exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule]
})], DashboardPageRoutingModule);


/***/ }),

/***/ 65631:
/*!***********************************************!*\
  !*** ./src/app/dashboard/dashboard.module.ts ***!
  \***********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DashboardPageModule: () => (/* binding */ DashboardPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/common */ 60316);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @ionic/angular */ 37401);
/* harmony import */ var _dashboard_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./dashboard-routing.module */ 39542);
/* harmony import */ var _dashboard_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./dashboard.page */ 69512);
/* harmony import */ var _components_components_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../components/components.module */ 55553);








let DashboardPageModule = class DashboardPageModule {};
DashboardPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.NgModule)({
  imports: [_angular_common__WEBPACK_IMPORTED_MODULE_5__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonicModule, _dashboard_routing_module__WEBPACK_IMPORTED_MODULE_0__.DashboardPageRoutingModule, _components_components_module__WEBPACK_IMPORTED_MODULE_2__.ComponentsModule],
  declarations: [_dashboard_page__WEBPACK_IMPORTED_MODULE_1__.DashboardPage]
})], DashboardPageModule);


/***/ }),

/***/ 69512:
/*!*********************************************!*\
  !*** ./src/app/dashboard/dashboard.page.ts ***!
  \*********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DashboardPage: () => (/* binding */ DashboardPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _dashboard_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./dashboard.page.html?ngResource */ 68004);
/* harmony import */ var _dashboard_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./dashboard.page.scss?ngResource */ 18864);
/* harmony import */ var _dashboard_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_dashboard_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var moment__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! moment */ 39545);
/* harmony import */ var moment__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(moment__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var src_environments_environment__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/environments/environment */ 45312);
/* harmony import */ var _services_api_api_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../services/api/api.service */ 46929);
/* harmony import */ var _services_authentication_authentication_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../services/authentication/authentication.service */ 42059);
/* harmony import */ var _services_misc_misc_service__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../services/misc/misc.service */ 25399);
/* harmony import */ var _utils_enum_app_enum__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../utils/enum/app-enum */ 26065);
var _DashboardPage;











let DashboardPage = (_DashboardPage = class DashboardPage {
  constructor(api, misc, activatedRoute, authenticationService, router) {
    this.api = api;
    this.misc = misc;
    this.activatedRoute = activatedRoute;
    this.authenticationService = authenticationService;
    this.router = router;
    this.featureSlideOpts = {
      slidesPerView: 1,
      centeredSlides: true,
      loop: true
      // spaceBetween: 0,
    };

    this.blockSlideOpts = {
      initialSlide: 0,
      speed: 400,
      slidesPerView: 5,
      autoplay: false
    };
    this.dashboardData = [];
    this.profileData = {};
    this.filterList = [];
    this.buttonColor = _utils_enum_app_enum__WEBPACK_IMPORTED_MODULE_7__.ButtonColor;
    this.imageUrl = src_environments_environment__WEBPACK_IMPORTED_MODULE_3__.imageUrl;
    this.eventData = [];
    this.authenticationService.imageState.subscribe(resp => {
      this.getImage();
    });
  }
  ionViewDidEnter() {
    this.getImage();
    this.dashboard();
    this.getEvents();
    if (this.activatedRoute.snapshot.paramMap.get('id')) this.channelsId = parseInt(this.activatedRoute.snapshot.paramMap.get('id'));
    this.filterList = this.misc.filterList;
  }
  getEvents() {
    this.api.get(src_environments_environment__WEBPACK_IMPORTED_MODULE_3__.events).then(result => {
      this.eventData = result.data.event;
      // console.log("here",this.eventData)
      if (this.eventData && this.eventData.length > 0) {
        this.filter = this.eventData.filter(event => moment__WEBPACK_IMPORTED_MODULE_2__(event.event_start_date).format('MMMM DD,yyyy') == moment__WEBPACK_IMPORTED_MODULE_2__().format('MMMM DD,yyyy'));
        // console.log("event",this.filter)
      }
    });
  }

  ngOnInit() {
    // this.getImage();
    // this.dashboard();
    // if (this.activatedRoute.snapshot.paramMap.get('id'))
    //   this.channelsId = parseInt(
    //     this.activatedRoute.snapshot.paramMap.get('id')
    //   );
    // this.filterList = this.misc.filterList;
  }
  dashboard() {
    this.api.get(src_environments_environment__WEBPACK_IMPORTED_MODULE_3__.dashboard).then(result => {
      if (result.status == 200) {
        this.dashboardData = result.data;
      }
    });
  }
  getImage() {
    this.authenticationService.getProfile().then(result => {
      if (result.status == 200) {
        this.profileData = result.data;
        // console.log('profile-here', this.profileData);
      }
    });
  }

  getName(value) {
    // return this.filterList.filter((x) => x.value == value)[0].name;
  }
  getBgColor(value) {
    return this.buttonColor[value];
  }
  showAlldata(event) {
    const navigationExtras = {
      state: {
        datatype: event
      }
    };
    this.router.navigate(['/all-content'], navigationExtras);
  }
}, _DashboardPage.ctorParameters = () => [{
  type: _services_api_api_service__WEBPACK_IMPORTED_MODULE_4__.ApiService
}, {
  type: _services_misc_misc_service__WEBPACK_IMPORTED_MODULE_6__.MiscService
}, {
  type: _angular_router__WEBPACK_IMPORTED_MODULE_8__.ActivatedRoute
}, {
  type: _services_authentication_authentication_service__WEBPACK_IMPORTED_MODULE_5__.AuthenticationService
}, {
  type: _angular_router__WEBPACK_IMPORTED_MODULE_8__.Router
}], _DashboardPage);
DashboardPage = (0,tslib__WEBPACK_IMPORTED_MODULE_9__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_10__.Component)({
  selector: 'app-dashboard',
  template: _dashboard_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
  styles: [(_dashboard_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default())]
})], DashboardPage);


/***/ }),

/***/ 18864:
/*!**********************************************************!*\
  !*** ./src/app/dashboard/dashboard.page.scss?ngResource ***!
  \**********************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 53142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ 35950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `ion-header {
  box-shadow: none;
}
ion-header .header-section {
  padding: 70px 0px;
  background-image: url('dashboard-group.png');
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
}
ion-header .header-section .profile-icon {
  display: flex;
  justify-content: center;
}
ion-header .header-section .header-user-inner {
  border-radius: 50%;
  width: 44px;
  height: 44px;
}
ion-header .header-section .header-user-inner .user {
  width: 44px;
  height: 44px;
  background-color: #fff;
  border-radius: 54px;
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
  margin: 0 auto;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
}
ion-header .header-section .search-section {
  position: absolute;
  top: 140px;
}

.logo-icon {
  display: flex;
  align-items: center;
  justify-content: center;
}
.logo-icon img {
  height: 100%;
  border-radius: 10px;
}

.setting-img {
  display: flex;
  justify-content: center;
}
.setting-img img {
  width: 44px;
  height: 44px;
}

ion-content {
  --background: url('GradientDaboard.png') no-repeat
    center/cover fixed;
}

.frame-section {
  padding-top: 220px;
}

.WhatsNew-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 25px 16px 5px;
}
.WhatsNew-header h6 {
  font-size: 18px !important;
  line-height: 22px;
  font-family: var(--font-SSB) !important;
  color: #343a40;
}
.WhatsNew-header p {
  font-size: 14px;
  line-height: 14px;
  font-family: var(--font-SM);
  color: #7eaf00;
}

.swiper-slide-active ion-card.ion-activatable.hydrated {
  height: 153px;
}

.add-img-section {
  float: left;
  margin-left: 16px;
  margin-right: 7px;
}

.slider-section swiper-container swiper-slide .channel-holder .channel1 {
  width: 60px;
  height: 60px;
  background-color: var(--ion-color-primary-contrast);
  border-radius: 54px;
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
  margin: 0 auto;
}
.slider-section swiper-container swiper-slide .channel-holder .channel1 .blur-Effect {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 60px;
  font-size: 12px;
  line-height: 11px;
  color: var(--ion-color-primary-contrast);
  font-family: var(--font-SM);
}
.slider-section swiper-container swiper-slide .channel-holder .channel1 .blur-Effect p {
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  padding: 0 10px;
}

#skeleton.blockRow {
  width: 100%;
  padding: 0;
}
#skeleton.blockRow .itemInner {
  width: 100%;
  padding: 0px 14px;
}
#skeleton.blockRow .itemInner ion-label {
  float: left;
  width: 100%;
}
#skeleton.blockRow .itemInner ion-label h3 {
  float: left;
  width: 100%;
}
#skeleton.blockRow .itemInner ion-label h3 .skeltonText_h3 {
  width: 24%;
  float: left;
  height: 20px;
  margin: 10px 0 5px;
}
#skeleton.blockRow .itemInner ion-label p {
  float: left;
  width: 100%;
}
#skeleton.blockRow .itemInner ion-label p .skeltonText_1 {
  float: left;
  margin: 5px 4px;
  width: 60px;
  height: 60px;
  border-radius: 54px;
}

.featureRow .WhatsNew-header.featured-header {
  padding: 20px 16px 5px;
}
.featureRow .featureSlide swiper-slide {
  display: flex;
  align-items: baseline;
  justify-content: center;
  flex-direction: column;
  padding: 10px 15px;
}
.featureRow .featured-content-title {
  font-size: 16px;
  line-height: 20px;
  font-weight: 500;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  text-align: left;
  padding-top: 6px;
}
.featureRow ion-card {
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
  width: 100%;
  height: 140px;
  box-shadow: none;
  border-radius: 12px;
  margin: 0px;
}
.featureRow ion-card ion-card-content {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding: 0px;
  position: absolute;
  width: 100%;
  padding: 8px;
}
.featureRow ion-card ion-card-content .announcement-btn {
  font-size: 10px;
  line-height: 12px;
  font-family: var(--font-SSB);
  color: var(--ion-color-primary-contrast);
  --background: #7eaf00;
  height: 22px;
}
.featureRow div {
  display: flex;
  align-items: center;
  padding: 6px 0px;
  font-size: 12px;
  line-height: 12px;
}
.featureRow div img {
  padding-right: 7px;
  height: 25px;
  width: 25px;
}
.featureRow .swiper-slide-active {
  transform: scale(1.05, 1.05);
}
.featureRow .swiper-slide {
  transform: 400ms all ease-in-out;
}

#skeleton.featureRow .itemInner .skeltonText_h3 {
  width: 24%;
  height: 20px;
  margin: 10px 0 5px;
}
#skeleton.featureRow .itemInner swiper-container swiper-slide {
  padding: 10px;
  display: flex;
  align-items: baseline;
  justify-content: center;
  flex-direction: column;
}
#skeleton.featureRow .itemInner swiper-container swiper-slide .skeltonText_1 {
  height: 140px;
}

.channel-row .WhatsNew-header.channel-header {
  padding: 20px 16px 5px;
}
.channel-row .channel-card {
  padding: 0px 10px 10px;
}
.channel-row ion-col.all-channels-holder {
  padding: 0px 7px;
}
.channel-row ion-col.all-channels-holder .all-channels {
  height: 100px;
  width: 105px;
  padding: 0 20px;
  mix-blend-mode: normal;
  border-radius: 8px;
  position: relative;
}
.channel-row ion-col.all-channels-holder .all-channels .channel-name {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  height: 50px;
}
.channel-row ion-col.all-channels-holder div {
  font-size: 14px;
  line-height: 14px;
  font-family: var(--font-SSB);
  text-align: center;
  padding: 8px 0px;
}
.channel-row ion-col.all-channels-holder ion-card {
  margin: 16px 0px 0px;
  width: 100%;
  box-shadow: unset;
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;
  border-radius: 8px;
}

.skeleton-section .skeltonText_h3 {
  width: 24%;
  height: 20px;
}
.skeleton-section ion-col {
  padding: 10px;
}
.skeleton-section ion-col .skeltonText_1 {
  height: 100px;
  width: 108px;
}
.skeleton-section ion-col .skeltonText {
  margin-top: 8px;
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
}`, "",{"version":3,"sources":["webpack://./src/app/dashboard/dashboard.page.scss"],"names":[],"mappings":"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","sourcesContent":["ion-header {\n  box-shadow: none;\n  .header-section {\n    padding: 70px 0px;\n    background-image: url(../../assets/images/dashboard-group.png);\n    background-position: center;\n    background-size: cover;\n    background-repeat: no-repeat;\n\n    .profile-icon {\n      display: flex;\n      justify-content: center;\n    }\n\n    .header-user-inner {\n      border-radius: 50%;\n      width: 44px;\n      height: 44px;\n\n      .user {\n        width: 44px;\n        height: 44px;\n        background-color: #fff;\n        border-radius: 54px;\n        background-position: center;\n        background-size: cover;\n        background-repeat: no-repeat;\n        margin: 0 auto;\n        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);\n      }\n    }\n\n    .search-section {\n      position: absolute;\n      top: 140px;\n    }\n  }\n}\n.logo-icon {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  img {\n    height: 100%;\n    border-radius: 10px;\n  }\n}\n.setting-img {\n  display: flex;\n  justify-content: center;\n\n  img {\n    width: 44px;\n    height: 44px;\n  }\n}\n\nion-content {\n  --background: url(../../assets/images/GradientDaboard.png) no-repeat\n    center/cover fixed;\n}\n\n.frame-section {\n  //   background-image: url(../../assets/images/shade-background.png);\n  //   background-position: center;\n  //   background-repeat: no-repeat;\n  //   background-size: cover;\n  padding-top: 220px;\n}\n.WhatsNew-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 25px 16px 5px;\n\n  h6 {\n    font-size: 18px !important;\n    line-height: 22px;\n    font-family: var(--font-SSB) !important;\n    color: #343a40;\n  }\n\n  p {\n    font-size: 14px;\n    line-height: 14px;\n    font-family: var(--font-SM);\n    color: #7eaf00;\n  }\n}\n.swiper-slide-active {\n  ion-card.ion-activatable.hydrated {\n    height: 153px;\n  }\n}\n.add-img-section {\n  float: left;\n  margin-left: 16px;\n  margin-right: 7px;\n}\n.slider-section {\n  swiper-container {\n    swiper-slide {\n      .channel-holder {\n        .channel1 {\n          width: 60px;\n          height: 60px;\n          background-color: var(--ion-color-primary-contrast);\n          border-radius: 54px;\n          background-position: center;\n          background-size: cover;\n          background-repeat: no-repeat;\n          margin: 0 auto;\n\n          .blur-Effect {\n            display: flex;\n            align-items: center;\n            justify-content: center;\n            height: 60px;\n            font-size: 12px;\n            line-height: 11px;\n            color: var(--ion-color-primary-contrast);\n            font-family: var(--font-SM);\n            p {\n              overflow: hidden;\n              text-overflow: ellipsis;\n              display: -webkit-box;\n              -webkit-line-clamp: 2;\n              -webkit-box-orient: vertical;\n              padding: 0 10px;\n            }\n          }\n        }\n      }\n    }\n  }\n}\n\n#skeleton.blockRow {\n  width: 100%;\n  padding: 0;\n\n  .itemInner {\n    width: 100%;\n    padding: 0px 14px;\n\n    ion-label {\n      float: left;\n      width: 100%;\n\n      h3 {\n        float: left;\n        width: 100%;\n\n        .skeltonText_h3 {\n          width: 24%;\n          float: left;\n          height: 20px;\n          margin: 10px 0 5px;\n        }\n      }\n\n      p {\n        float: left;\n        width: 100%;\n\n        .skeltonText_1 {\n          float: left;\n          margin: 5px 4px;\n          width: 60px;\n          height: 60px;\n          border-radius: 54px;\n        }\n      }\n    }\n  }\n}\n\n.featureRow {\n  .WhatsNew-header.featured-header {\n    padding: 20px 16px 5px;\n  }\n  .featureSlide {\n    swiper-slide {\n      display: flex;\n      align-items: baseline;\n      justify-content: center;\n      flex-direction: column;\n      padding: 10px 15px;\n    }\n  }\n  .featured-content-title {\n    font-size: 16px;\n    line-height: 20px;\n    font-weight: 500;\n    overflow: hidden;\n    text-overflow: ellipsis;\n    display: -webkit-box;\n    -webkit-line-clamp: 1;\n    -webkit-box-orient: vertical;\n    text-align: left;\n    padding-top: 6px;\n  }\n  ion-card {\n    background-position: center;\n    background-size: cover;\n    background-repeat: no-repeat;\n    width: 100%;\n    height: 140px;\n    box-shadow: none;\n    border-radius: 12px;\n    margin: 0px;\n\n    ion-card-content {\n      display: flex;\n      align-items: center;\n      justify-content: flex-end;\n      padding: 0px;\n      position: absolute;\n      width: 100%;\n      padding: 8px;\n\n      .announcement-btn {\n        font-size: 10px;\n        line-height: 12px;\n        font-family: var(--font-SSB);\n        color: var(--ion-color-primary-contrast);\n        --background: #7eaf00;\n        height: 22px;\n      }\n    }\n  }\n  div {\n    display: flex;\n    align-items: center;\n    padding: 6px 0px;\n    font-size: 12px;\n    line-height: 12px;\n    img {\n      padding-right: 7px;\n      height: 25px;\n      width: 25px;\n    }\n  }\n\n  .swiper-slide-active {\n    transform: scale(1.05, 1.05);\n  }\n\n  .swiper-slide {\n    transform: 400ms all ease-in-out;\n  }\n}\n\n#skeleton.featureRow {\n  .itemInner {\n    .skeltonText_h3 {\n      width: 24%;\n      height: 20px;\n      margin: 10px 0 5px;\n    }\n\n    swiper-container {\n      swiper-slide {\n        padding: 10px;\n        display: flex;\n        align-items: baseline;\n        justify-content: center;\n        flex-direction: column;\n        .skeltonText_1 {\n          height: 140px;\n        }\n      }\n    }\n  }\n}\n\n.channel-row {\n  .WhatsNew-header.channel-header {\n    padding: 20px 16px 5px;\n  }\n\n  .channel-card {\n    padding: 0px 10px 10px;\n  }\n\n  ion-col.all-channels-holder {\n    padding: 0px 7px;\n\n    .all-channels {\n      height: 100px;\n      width: 105px;\n      padding: 0 20px;\n      mix-blend-mode: normal;\n      border-radius: 8px;\n      position: relative;\n\n      .channel-name {\n        position: absolute;\n        top: 50%;\n        left: 50%;\n        transform: translate(-50%, -50%);\n        height: 50px;\n      }\n    }\n\n    div {\n      font-size: 14px;\n      line-height: 14px;\n      font-family: var(--font-SSB);\n      text-align: center;\n      padding: 8px 0px;\n    }\n\n    ion-card {\n      margin: 16px 0px 0px;\n      width: 100%;\n      box-shadow: unset;\n      background-repeat: no-repeat;\n      background-size: cover;\n      background-position: center;\n      border-radius: 8px;\n    }\n  }\n}\n\n.skeleton-section {\n  .skeltonText_h3 {\n    width: 24%;\n    height: 20px;\n  }\n\n  ion-col {\n    padding: 10px;\n\n    .skeltonText_1 {\n      height: 100px;\n      width: 108px;\n    }\n\n    .skeltonText {\n      margin-top: 8px;\n    }\n  }\n}\n\n.customHeaderDasboard {\n  position: fixed;\n  z-index: 9;\n  padding-top: 40px;\n  backdrop-filter: blur(10px); /* blur the background */\n  -webkit-backdrop-filter: blur(10px);\n}\n.whiteColor {\n  color: #fff !important;\n}\n.darkcolor {\n  color: #0a2342 !important;\n}\n"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 68004:
/*!**********************************************************!*\
  !*** ./src/app/dashboard/dashboard.page.html?ngResource ***!
  \**********************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<!-- <ion-header no-shadow mode=\"ios\">\n  <ion-row class=\"header-section\">\n    <ion-col size=\"2.5\" class=\"profile-icon\"> </ion-col>\n    <ion-col size=\"7\" class=\"logo-icon\">\n      <img src=\"assets/images/siliconvalley.jpeg\" alt=\" \" />\n    </ion-col>\n    <ion-col size=\"2.5\" class=\"setting-img\" routerLink=\"/settings\">\n      <img src=\"assets/icon/setting.svg\" alt=\" \" />\n    </ion-col>\n    <ion-col size=\"12\" class=\"search-section\">\n      <ion-searchbar\n        color=\"light\"\n        class=\"custom\"\n        search-icon=\"“undefined”\"\n        mode=\"ios\"\n      ></ion-searchbar>\n    </ion-col>\n  </ion-row>\n</ion-header> -->\n\n<ion-content>\n  <div class=\"\">\n    <ion-row class=\"customHeaderDasboard\">\n      <ion-row class=\"header-section\">\n        <ion-col size=\"2\" class=\"profile-icon\"> </ion-col>\n        <ion-col size=\"8\" class=\"logo-icon\">\n          <img src=\"assets/images/siliconvalley.png\" alt=\" \" />\n        </ion-col>\n        <ion-col size=\"2\" class=\"setting-img\" routerLink=\"/settings\">\n          <img src=\"assets/icon/setting.svg\" alt=\" \" />\n        </ion-col>\n        <ion-col size=\"12\" class=\"search-section\">\n          <ion-searchbar\n            color=\"light\"\n            class=\"custom customInput\"\n            search-icon=\"“undefined”\"\n            mode=\"ios\"\n          ></ion-searchbar>\n        </ion-col>\n      </ion-row>\n    </ion-row>\n    \n    <div class=\"frame-section\">\n      <ion-row class=\"featureRow\">\n        <ion-col size=\"12\" class=\"WhatsNew-header featured-header\">\n          <h6 class=\"ion-no-margin whiteColor\">Featured</h6>\n          <p class=\"ion-no-margin whiteColor\" (click)=\"showAlldata('featured')\">\n            Show All\n          </p>\n        </ion-col>\n\n        <ion-col\n          size=\"12\"\n          *ngIf=\"dashboardData?.featured\"\n          class=\"featured-section\"\n        >\n          <swiper-container class=\"featureSlide\">\n            <swiper-slide *ngFor=\"let feature of dashboardData.featured\">\n              <ion-card\n                [routerLink]=\"['/content-detail/', feature.id]\"\n                style=\"background-image: url('{{imageUrl}}{{feature.feature_img}}') ,url('assets/images/feature-image.jpg')\"\n              >\n                <ion-card-content>\n                  <ion-button\n                    mode=\"ios\"\n                    [style.--background]=\"getBgColor(getName(feature.content_type))\"\n                    class=\"announcement-btn\"\n                    >{{feature.content_type}}</ion-button\n                  >\n                </ion-card-content>\n              </ion-card>\n              <p class=\"ion-no-margin featured-content-title whiteColor\">\n                {{feature.title}}\n              </p>\n              <div class=\"ion-no-margin whiteColor\">\n                <!-- *ngIf=\"feature.content_type === 'Events' || feature.content_type === 'News'\" -->\n                <img src=\"assets/icon/Whiteclock.svg\" alt=\" \" />\n                {{feature.updated_at| date: \"dd MMM,yyyy\"}}\n              </div>\n            </swiper-slide>\n          </swiper-container>\n        </ion-col>\n      </ion-row>\n\n      <!-- Featured Skelton -->\n\n      <ion-row\n        id=\"skeleton\"\n        class=\"featureRow\"\n        *ngIf=\"!dashboardData?.featured\"\n      >\n        <ion-col class=\"itemInner\">\n          <!-- <ion-skeleton-text class=\"skeltonText_h3\" animated></ion-skeleton-text> -->\n          <swiper-container>\n            <swiper-slide *ngFor=\"let slide of [1,2,3]\">\n              <ion-skeleton-text\n                class=\"skeltonText_1\"\n                animated\n              ></ion-skeleton-text>\n              <ion-skeleton-text\n                style=\"width: 80%\"\n                animated\n              ></ion-skeleton-text>\n              <ion-skeleton-text\n                style=\"width: 50%\"\n                animated\n              ></ion-skeleton-text>\n            </swiper-slide>\n          </swiper-container>\n        </ion-col>\n      </ion-row>\n      <!-- Featured Skelton End -->\n\n      <!-- Featured Section End -->\n\n      <!-- channel section -->\n      <ion-row class=\"channel-row\">\n        <ion-col size=\"12\" class=\"WhatsNew-header channel-header\">\n          <h6 class=\"ion-no-margin darkcolor\">All Channels</h6>\n          <p class=\"ion-no-margin darkcolor\" (click)=\"showAlldata('channels')\">\n            Show All\n          </p>\n        </ion-col>\n\n        <ion-col\n          size=\"12\"\n          class=\"ion-no-padding\"\n          *ngIf=\"dashboardData?.channels\"\n        >\n          <ion-row class=\"channel-card\">\n            <ion-col\n              size=\"4\"\n              class=\"all-channels-holder\"\n              *ngFor=\"let channel of dashboardData.channels.slice(0, 6);\"\n            >\n              <ion-card\n                class=\"card1\"\n                [routerLink]=\"['/content/' , channel.id]\"\n                style=\"background-image: url({{imageUrl}}{{channel?.img}}), url('assets/images/feature-image.jpg')\"\n              >\n                <div class=\"all-channels\">\n                  <!-- <img [src]=\"imageUrl+channel?.img\" class=\"channel-name\" /> -->\n                </div>\n              </ion-card>\n              <div>{{channel.name}}</div>\n            </ion-col>\n          </ion-row>\n        </ion-col>\n      </ion-row>\n\n      <ion-row class=\"skeleton-section\" *ngIf=\"!dashboardData?.channels\">\n        <ion-col size=\"12\">\n          <!-- <ion-skeleton-text class=\"skeltonText_h3\" animated></ion-skeleton-text> -->\n        </ion-col>\n        <ion-col size=\"4\" *ngFor=\"let skel of [1,2,3,4,5,6,7,8,9]\">\n          <ion-skeleton-text class=\"skeltonText_1\" animated></ion-skeleton-text>\n          <ion-skeleton-text class=\"skeltonText\" animated></ion-skeleton-text>\n        </ion-col>\n      </ion-row>\n      <!-- Channel Section end -->\n    </div>\n  </div>\n</ion-content>\n\n<ion-footer class=\"ion-no-border footer-section\">\n  <app-tabs></app-tabs>\n</ion-footer>\n";

/***/ })

}]);
//# sourceMappingURL=src_app_dashboard_dashboard_module_ts.js.map