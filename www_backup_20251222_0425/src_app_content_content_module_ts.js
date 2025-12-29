(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_content_content_module_ts"],{

/***/ 38518:
/*!***************************************************!*\
  !*** ./src/app/content/content-routing.module.ts ***!
  \***************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ContentPageRoutingModule: () => (/* binding */ ContentPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var _content_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./content.page */ 56232);




const routes = [{
  path: '',
  component: _content_page__WEBPACK_IMPORTED_MODULE_0__.ContentPage
}];
let ContentPageRoutingModule = class ContentPageRoutingModule {};
ContentPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
  imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
  exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule]
})], ContentPageRoutingModule);


/***/ }),

/***/ 94431:
/*!*******************************************!*\
  !*** ./src/app/content/content.module.ts ***!
  \*******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ContentPageModule: () => (/* binding */ ContentPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/common */ 60316);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @ionic/angular */ 37401);
/* harmony import */ var _content_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./content-routing.module */ 38518);
/* harmony import */ var _content_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./content.page */ 56232);
/* harmony import */ var _components_components_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../components/components.module */ 55553);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/router */ 95072);









const routes = [{
  path: '',
  component: _content_page__WEBPACK_IMPORTED_MODULE_1__.ContentPage
}];
let ContentPageModule = class ContentPageModule {};
ContentPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.NgModule)({
  imports: [_angular_common__WEBPACK_IMPORTED_MODULE_5__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonicModule, _content_routing_module__WEBPACK_IMPORTED_MODULE_0__.ContentPageRoutingModule, _components_components_module__WEBPACK_IMPORTED_MODULE_2__.ComponentsModule, _angular_router__WEBPACK_IMPORTED_MODULE_8__.RouterModule.forChild(routes)],
  declarations: [_content_page__WEBPACK_IMPORTED_MODULE_1__.ContentPage]
})], ContentPageModule);


/***/ }),

/***/ 56232:
/*!*****************************************!*\
  !*** ./src/app/content/content.page.ts ***!
  \*****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ContentPage: () => (/* binding */ ContentPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _content_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./content.page.html?ngResource */ 35492);
/* harmony import */ var _content_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./content.page.scss?ngResource */ 1192);
/* harmony import */ var _content_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_content_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @ionic/angular */ 37401);
/* harmony import */ var _services_api_api_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../services/api/api.service */ 46929);
/* harmony import */ var _services_misc_misc_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../services/misc/misc.service */ 25399);
/* harmony import */ var _services_authentication_authentication_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../services/authentication/authentication.service */ 42059);
/* harmony import */ var _utils_enum_app_enum__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../utils/enum/app-enum */ 26065);
/* harmony import */ var src_environments_environment__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! src/environments/environment */ 45312);
var _ContentPage;











let ContentPage = (_ContentPage = class ContentPage {
  constructor(modalController, api, misc, activatedRoute, router, authService) {
    this.modalController = modalController;
    this.api = api;
    this.misc = misc;
    this.activatedRoute = activatedRoute;
    this.router = router;
    this.authService = authService;
    this.buttonColor = _utils_enum_app_enum__WEBPACK_IMPORTED_MODULE_5__.ButtonColor;
    this.channelContentList = [];
    this.imageUrl = src_environments_environment__WEBPACK_IMPORTED_MODULE_6__.imageUrl;
    this.finalChannelContentList = [];
    this.resultFlag = false;
    this.eventSlide = {
      initialSlide: 0,
      speed: 400,
      slidesPerView: 2.8,
      autoplay: false
    };
    this.featureSlideOpts = {
      initialSlide: 0,
      speed: 400,
      slidesPerView: 2,
      autoplay: false
    };
    this.AnnoucSlideOpts = {
      initialSlide: 0,
      speed: 400,
      slidesPerView: 1.8,
      autoplay: false
    };
    this.EventSlideOpts = {
      initialSlide: 0,
      speed: 400,
      slidesPerView: 1.6,
      autoplay: false
    };
    this.filterList = [];
    this.activeCategory = 'all';
  }
  ngOnInit() {
    this.resultFlag = true;
    if (this.activatedRoute.snapshot.paramMap.get('id')) this.channelsId = parseInt(this.activatedRoute.snapshot.paramMap.get('id'));
    if (this.channelsId) this.channelContent();else this.router.navigate(['/channel']);
    this.filterList = this.misc.filterList;
    this.categoryname();
  }
  filterContent(value) {
    this.activeCategory = value;
    // console.log("value", value)
    // console.log("this.activeCategory", this.activeCategory)
    this.prepareFilterList();
  }
  channelContent() {
    this.authService.getItems(this.channelsId).then(result => {
      if (result.status == '200') {
        this.allChannels = result === null || result === void 0 ? void 0 : result.data;
        this.prepareFilterList();
        this.resultFlag = false;
      } else {
        this.misc.showToast(0, "Something went wrong");
      }
    });
  }
  categoryname() {
    this.api.get(src_environments_environment__WEBPACK_IMPORTED_MODULE_6__.contenttype).then(result => {
      this.categorytype = result.data.content_type;
    });
  }
  prepareFilterList() {
    this.finalChannelContentList = [];
    // console.log(this.filterList)
    this.filterList.forEach(element => {
      var filteredList = this.allChannels.content.filter(function (event) {
        return event.content_type == element.name;
      });
      if (this.activeCategory == 'all') {
        this.finalChannelContentList.push({
          categoryValue: element,
          list: filteredList
        });
      } else {
        if (element.name == this.activeCategory) this.finalChannelContentList.push({
          categoryValue: element,
          list: filteredList
        });
      }
      // console.log(element)
    });
    // console.log('this.finalChannelContentList', this.finalChannelContentList);
  }

  getName(value) {
    return this.filterList.filter(x => x.value == value)[0].name;
  }
  getBgColor(value) {
    return this.buttonColor[value];
  }
}, _ContentPage.ctorParameters = () => [{
  type: _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.ModalController
}, {
  type: _services_api_api_service__WEBPACK_IMPORTED_MODULE_2__.ApiService
}, {
  type: _services_misc_misc_service__WEBPACK_IMPORTED_MODULE_3__.MiscService
}, {
  type: _angular_router__WEBPACK_IMPORTED_MODULE_8__.ActivatedRoute
}, {
  type: _angular_router__WEBPACK_IMPORTED_MODULE_8__.Router
}, {
  type: _services_authentication_authentication_service__WEBPACK_IMPORTED_MODULE_4__.AuthenticationService
}], _ContentPage);
ContentPage = (0,tslib__WEBPACK_IMPORTED_MODULE_9__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_10__.Component)({
  selector: 'app-content',
  template: _content_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
  styles: [(_content_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default())]
})], ContentPage);


/***/ }),

/***/ 1192:
/*!******************************************************!*\
  !*** ./src/app/content/content.page.scss?ngResource ***!
  \******************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 53142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ 35950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `ion-header ion-row {
  background-repeat: no-repeat;
  background-position: center;
  background-size: cover;
}
ion-header ion-row ion-col {
  background: rgba(0, 0, 0, 0.4);
  padding: 40px 10px 10px;
}
ion-header ion-row ion-col .back-btn {
  padding-bottom: 18px;
  display: flex;
  align-items: center;
  justify-content: start;
}
ion-header ion-row ion-col .back-btn ion-back-button {
  color: var(--ion-color-secondary-contrast);
  font-size: 16px;
  line-height: 19px;
  --icon-padding-end: 10px;
  --icon-font-size: 22px;
  --icon-padding-start: 0px;
}
ion-header ion-row ion-col h3 {
  color: var(--ion-color-secondary-contrast);
  font-family: var(--font-SSB);
  font-style: normal;
  font-size: 24px;
  line-height: 29px;
}

.frame-section {
  background-image: url('shade-background.png');
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;
}

.channel-name {
  font-family: var(--font-SSB);
  font-style: normal;
  font-size: 22px;
  line-height: 32px;
  color: var(--ion-color-warning-contrast);
  padding: 13px 14px;
}

.slider {
  display: flex;
  overflow: auto;
  padding: 10px 0px 0px;
}

ion-chip {
  background: none;
  font-family: var(--font-IB);
  font-style: normal;
  font-size: 16px;
  line-height: 24px;
  text-align: center;
  color: var(--ion-input-secondary);
  border-radius: 0px;
  font-family: var(--font-SSB);
}
ion-chip ion-label {
  margin: 0 auto;
  white-space: nowrap;
}

ion-chip.activeChip {
  background: var(--ion-color-primary-contrast);
  border-bottom: 2px solid #009CCB;
  color: #009CCB;
}

ion-row.featureRow {
  padding: 10px;
}
ion-row.featureRow ion-col swiper-container swiper-slide {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  padding: 7px;
}
ion-row.featureRow ion-col swiper-container swiper-slide ion-card {
  margin: 0px 0px 5px 0px;
  width: 100%;
  height: 120px;
  border-radius: 10px;
  background-size: cover;
  background-repeat: no-repeat;
  background-position: center;
}
ion-row.featureRow ion-col swiper-container swiper-slide div {
  font-family: var(--font-SM);
  font-size: 13px;
  line-height: 17px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  width: inherit;
  padding: 0px 10px;
  text-align: start;
}

.announcement-section {
  padding: 10px;
}
.announcement-section .announcement-slider swiper-slide {
  padding: 7px;
}
.announcement-section .announcement-slider swiper-slide ion-card {
  margin: 0px;
  width: 100%;
}
.announcement-section .announcement-slider swiper-slide ion-card .event-img {
  background: rgba(0, 0, 0, 0.3);
  height: 135px;
  background-size: cover;
  background-repeat: no-repeat;
  background-position: center;
  display: flex;
  align-items: end;
  justify-content: start;
}
.announcement-section .announcement-slider swiper-slide ion-card .bottom-content {
  padding: 5px 5px 0px;
  background: rgba(0, 0, 0, 0.15);
  -webkit-backdrop-filter: blur(19px);
          backdrop-filter: blur(19px);
  width: 100%;
  font-size: 13px;
  line-height: 18px;
  color: var(--ion-color-primary-contrast);
  text-align: initial;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  text-align: center;
}
.announcement-section .live-tag {
  position: absolute;
  z-index: 99;
  left: 4px;
  top: 20px;
}

.Events-section {
  padding: 10px;
}
.Events-section .event-slider swiper-slide {
  padding: 7px;
}
.Events-section .event-slider swiper-slide ion-card {
  margin: 0px;
  width: 100%;
}
.Events-section .event-slider swiper-slide ion-card .event-img {
  height: 191px;
  background-size: cover;
  background-repeat: no-repeat;
  background-position: center;
  display: flex;
  align-items: end;
  justify-content: start;
  border-radius: 10px;
}
.Events-section .event-slider swiper-slide ion-card .bottom-content {
  margin: 8px;
  background: var(--ion-color-primary-contrast);
  border-radius: 10px;
  padding: 8px;
  width: 100%;
}
.Events-section .event-slider swiper-slide ion-card .bottom-content p {
  font-size: 13px;
  line-height: 18px;
  color: #343A40;
  text-align: initial;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
}
.Events-section .event-slider swiper-slide ion-card .bottom-content .bottom-event ion-col {
  display: flex;
  align-items: center;
  font-size: 12px;
  line-height: 14px;
  color: var(--ion-input-secondary);
}
.Events-section .event-slider swiper-slide ion-card .bottom-content .bottom-event ion-col img {
  padding-right: 5px;
}
.Events-section .live-tag {
  position: absolute;
  z-index: 99;
  left: 2px;
  top: 20px;
}

.letter-section {
  padding: 10px;
}

.letter-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.letter-header p {
  font-size: 14px;
  line-height: 14px;
  font-family: var(--font-SM);
  color: #7F4F95;
}

.letter-slider {
  margin-right: 10px;
}

.letter-bottom div {
  border-radius: 8px;
  background-size: cover;
  background-repeat: no-repeat;
  background-position: center;
  height: 86px;
}
.letter-bottom div div {
  background: rgba(0, 33, 64, 0.7);
}
.letter-bottom div div p {
  font-size: 12px;
  line-height: 16px;
  padding: 8px 0px;
  text-align: center;
  color: var(--ion-color-primary-contrast);
  display: flex;
  align-items: center;
  justify-content: center;
  height: inherit;
}

.news-section {
  padding: 10px;
}

.img-section {
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;
  padding-top: 118px;
}

.details-section {
  padding: 10px;
}
.details-section div {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.details-section div p {
  font-size: 12px;
  line-height: 12px;
  color: #343A40;
  font-family: var(--font-SSB);
}
.details-section div span {
  font-size: 12px;
  line-height: 12px;
  display: flex;
  align-items: center;
}
.details-section div span img {
  padding-right: 5px;
}
.details-section h6 {
  font-size: 18px;
  line-height: 22px;
  font-family: var(--font-SSB);
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  color: var(--ion-color-warning-contrast);
  padding: 10px 0px 0px;
}
.details-section p {
  font-size: 12px;
  line-height: 16px;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  color: var(--ion-input-secondary);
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

.frame-skeleton {
  padding: 10px;
}

.skeltonText_1 {
  height: 25px;
}

.skeltonText_2 {
  height: 140px;
}

.skeltonText_3 {
  height: 40px;
}

.noContent ion-col {
  padding: 15px 0px;
  text-align: center;
}
.noContent ion-col p {
  font-size: 18px;
  line-height: 22px;
  color: var(--ion-login-primary);
  font-family: var(--font-SSB);
}

.title {
  font-family: var(--font-SSB);
}`, "",{"version":3,"sources":["webpack://./src/app/content/content.page.scss"],"names":[],"mappings":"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","sourcesContent":["ion-header {\n    ion-row{\n        // background-image: url(../../assets/images/content-header.png);\n        background-repeat: no-repeat;\n        background-position:center;\n        background-size: cover;\n        ion-col {\n            background: rgba(0, 0, 0, 0.4);\n            padding:40px 10px 10px;\n            .back-btn{\n                padding-bottom:18px;\n                display: flex;\n                align-items: center;\n                justify-content: start;\n                ion-back-button{\n                    color:var(--ion-color-secondary-contrast);\n                    font-size: 16px;\n                    line-height: 19px;\n                    --icon-padding-end: 10px;\n                    --icon-font-size: 22px;\n                    --icon-padding-start: 0px;\n                }\n            }\n            \n            h3 {\n                color:var(--ion-color-secondary-contrast);\n                font-family: var(--font-SSB);\n                font-style: normal;\n                font-size: 24px;\n                line-height: 29px;\n            }\n        }\n    }\n}\n.frame-section{\n    background-image:url(../../assets/images/shade-background.png);\n    background-position:center;\n    background-repeat: no-repeat;\n    background-size: cover;\n}\n.channel-name {\n    font-family: var(--font-SSB);\n    font-style: normal;\n    font-size: 22px;\n    line-height: 32px;\n    color: var(--ion-color-warning-contrast);\n    padding: 13px 14px;\n}\n\n.slider {\n    display: flex;\n    overflow: auto;\n    padding: 10px 0px 0px;\n}\n\nion-chip {\n    background: none;\n    font-family: var(--font-IB);\n    font-style: normal;\n    font-size: 16px;\n    line-height: 24px;\n    text-align: center;\n    color: var(--ion-input-secondary);\n    border-radius: 0px;\n    font-family: var(--font-SSB);\n\n\n    ion-label {\n        margin: 0 auto;\n        white-space: nowrap;\n    }\n}\n\nion-chip.activeChip {\n    background: var(--ion-color-primary-contrast);\n    border-bottom: 2px solid #009CCB;\n    color: #009CCB;\n}\n\n\n\n// ion-header {\n//     // background: url('../../assets/images/header-back.jpg');\n//     background-size: cover;\n\n//     ion-toolbar {\n//         --background: linear-gradient(180deg, #28303F 0%, rgba(45, 67, 121, 0) 100%);\n//         padding-top: 43px;\n//         padding-bottom: 28px;\n\n//         ion-back-button {\n//             color: #ffffff;\n//             --icon-padding-end: 15px;\n//             --icon-font-size: 19px;\n//             --icon-padding-start: 11px;\n//         }\n//     }\n\n//     .header-content-holder {\n//         width: 100%;\n\n//         .channel-name {\n//             font-family: var(--font-IB);\n//             font-style: normal;\n//             font-size: 24px;\n//             line-height: 29px;\n//             color: #FFFFFF;\n//             padding: 15px 14px;\n\n//         }\n\n//         .slider {\n//             display: flex;\n//             overflow: auto;\n//         }\n\n//         ion-chip {\n//             background: #FFFFFF;\n//             border: 1px solid #EEEEEE;\n//             border-radius: 25px;\n//             font-family: var(--font-IB);\n//             font-style: normal;\n//             font-size: 14px;\n//             line-height: 17px;\n//             text-align: center;\n//             color: #262262;\n//             // width: 100%;\n\n//             ion-label {\n//                 margin: 0 auto;\n//                 white-space: nowrap;\n//             }\n//         }\n\n//         ion-chip.activeChip {\n//             background: #9B51E0;\n//             border-color: #9B51E0;\n//             color: #FFFFFF;\n//         }\n//     }\n\n// }\n\nion-row.featureRow {\n    padding: 10px;\n\n    ion-col {\n        swiper-container {\n\n            swiper-slide {\n                display: flex;\n                align-items: center;\n                justify-content: center;\n                flex-direction: column;\n                padding: 7px;\n\n                ion-card {\n                    margin: 0px 0px 5px 0px;\n                    width: 100%;\n                    height: 120px;\n                    border-radius: 10px;\n                    background-size: cover;\n                    background-repeat: no-repeat;\n                    background-position: center;\n                }\n\n                div {\n                    font-family: var(--font-SM);\n                    font-size: 13px;\n                    line-height: 17px;\n                    display: -webkit-box;\n                    -webkit-line-clamp: 2;\n                    -webkit-box-orient: vertical;\n                    overflow: hidden;\n                    width: inherit;\n                    padding: 0px 10px;\n                    text-align: start;\n                }\n            }\n        }\n    }\n}\n\n.announcement-section {\n    padding: 10px;\n\n    .announcement-slider {\n        swiper-slide {\n            padding: 7px;\n\n            ion-card {\n                margin: 0px;\n                width:100%;\n\n                .event-img {\n                    background: rgba(0, 0, 0, 0.3);\n                    height: 135px;\n                    background-size: cover;\n                    background-repeat: no-repeat;\n                    background-position: center;\n                    display: flex;\n                    align-items: end;\n                    justify-content: start;\n                }\n\n                .bottom-content {\n                    padding: 5px 5px 0px;\n                    background: rgba(0, 0, 0, 0.15);\n                    backdrop-filter: blur(19px);\n                    width:100%;\n                    font-size: 13px;\n                    line-height: 18px;\n                    color: var(--ion-color-primary-contrast);\n                    text-align: initial;\n                    overflow: hidden;\n                    text-overflow: ellipsis;\n                    display: -webkit-box;\n                    -webkit-line-clamp: 2;\n                    -webkit-box-orient: vertical;\n                    text-align: center;\n\n                }\n\n            }\n        }\n    }\n\n    .live-tag {\n        position: absolute;\n        z-index: 99;\n        left: 4px;\n        top: 20px;\n    }\n}\n\n.Events-section {\n    padding: 10px;\n\n    .event-slider {\n        swiper-slide {\n            padding: 7px;\n\n            ion-card {\n                margin: 0px;\n                width: 100%;\n\n                .event-img {\n                    // background: rgba(0, 0, 0, 0.3);\n                    height: 191px;\n                    background-size: cover;\n                    background-repeat: no-repeat;\n                    background-position: center;\n                    display: flex;\n                    align-items: end;\n                    justify-content: start;\n                    border-radius: 10px;\n                }\n\n                .bottom-content {\n                    margin: 8px;\n                    background: var(--ion-color-primary-contrast);\n                    border-radius: 10px;\n                    padding: 8px;\n                    width:100%;\n                    p {\n                        font-size: 13px;\n                        line-height: 18px;\n                        color: #343A40;\n                        text-align: initial;\n                        overflow: hidden;\n                        text-overflow: ellipsis;\n                        display: -webkit-box;\n                        -webkit-line-clamp: 1;\n                        -webkit-box-orient: vertical;\n                    }\n\n                    .bottom-event {\n                        ion-col {\n                            display: flex;\n                            align-items: center;\n                            font-size: 12px;\n                            line-height: 14px;\n                            color: var(--ion-input-secondary);\n\n                            img {\n                                padding-right: 5px;\n                            }\n                        }\n                    }\n                }\n            }\n        }\n    }\n\n    .live-tag {\n        position: absolute;\n        z-index: 99;\n        left: 2px;\n        top: 20px;\n    }\n}\n\n.letter-section {\n    padding: 10px;\n}\n\n.letter-header {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    p {\n        font-size: 14px;\n        line-height: 14px;\n        font-family: var(--font-SM);\n        color: #7F4F95;\n    }\n}\n.letter-slider{\n    margin-right:10px;\n}\n.letter-bottom {\n    div {\n        border-radius: 8px;\n        background-size: cover;\n        background-repeat: no-repeat;\n        background-position: center;\n        height: 86px;\n\n        div {\n            background: rgba(0, 33, 64, 0.7);\n\n            p {\n                font-size: 12px;\n                line-height: 16px;\n                padding: 8px 0px;\n                text-align: center;\n                color: var(--ion-color-primary-contrast);\n                display: flex;\n                align-items: center;\n                justify-content: center;\n                height: inherit;\n            }\n        }\n    }\n}\n\n.news-section {\n    padding: 10px;\n}\n\n.img-section {\n    background-position: center;\n    background-repeat: no-repeat;\n    background-size: cover;\n    padding-top:118px;\n}\n\n.details-section {\n    padding: 10px;\n\n    div {\n        display: flex;\n        align-items: center;\n        justify-content: space-between;\n\n        p {\n            font-size: 12px;\n            line-height: 12px;\n            color: #343A40;\n            font-family: var(--font-SSB);\n        }\n\n        span {\n            font-size: 12px;\n            line-height: 12px;\n            display: flex;\n            align-items: center;\n\n            img {\n                padding-right: 5px;\n            }\n        }\n    }\n\n    h6 {\n        font-size: 18px;\n        line-height: 22px;\n        font-family: var(--font-SSB);\n        overflow: hidden;\n        text-overflow: ellipsis;\n        display: -webkit-box;\n        -webkit-line-clamp: 2;\n        -webkit-box-orient: vertical;\n        color: var(--ion-color-warning-contrast);\n        padding: 10px 0px 0px;\n    }\n\n    p {\n        font-size: 12px;\n        line-height: 16px;\n        overflow: hidden;\n        text-overflow: ellipsis;\n        display: -webkit-box;\n        -webkit-line-clamp: 2;\n        -webkit-box-orient: vertical;\n        color: var(--ion-input-secondary);\n    }\n}\n\nion-footer {\n    background: transparent;\n}\n\n.footer-section {\n    position: absolute;\n    width: 100%;\n    height: 98px;\n    left: 0px;\n    bottom: 0px;\n    background: linear-gradient(180deg, rgba(255, 255, 255, 0) 0%, #FFFFFF 100%);\n}\n\n// .footer-border {\n//     background: var(--ion-input-color);\n//     border-radius: 2.5px;\n//     position: absolute;\n//     bottom: 10px;\n//     width: 134px;\n//     height: 5px;\n//     left: 50%;\n//     transform: translateX(-50%);\n// }\n.frame-skeleton{\n    padding:10px;\n}\n.skeltonText_1{\n    height:25px;\n}\n.skeltonText_2{\n    height:140px;\n}\n.skeltonText_3{\n    height:40px;\n}\n\n.noContent{\n    ion-col{\n        padding:15px 0px;\n        text-align: center;\n        p{\n            font-size: 18px;\n            line-height: 22px;\n            color:var(--ion-login-primary);\n            font-family: var(--font-SSB);\n        }\n    }\n}\n.title{\n    font-family: var(--font-SSB);\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 35492:
/*!******************************************************!*\
  !*** ./src/app/content/content.page.html?ngResource ***!
  \******************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<ion-header>\n  <ion-row \n  style=\"background-image: url('{{imageUrl}}{{allChannels?.channel?.bg_img}}') , url('assets/images/content-header.png')\">\n    <ion-col size=\"12\">\n      <div class=\"back-btn\">\n        <ion-back-button mode=\"ios\" icon=\"chevron-back-outline\"></ion-back-button>\n      </div>\n      <div>\n        <h3 class=\"ion-no-margin\">{{allChannels?.channel?.name}}</h3>\n      </div>\n      <div class=\"ion-no-margin\" *ngIf=\"!allChannels\">\n        <ion-skeleton-text class=\"skeltonText_1\" animated></ion-skeleton-text>\n      </div>\n    </ion-col>\n  </ion-row>\n</ion-header>\n\n<ion-content>\n\n  <div class=\"frame-section\">\n    <div class=\"header-content-holder\" *ngIf=\"allChannels && allChannels.channel.template !== 'Template 2'\">\n      <div *ngIf=\"filterList.length > 0\" class=\"slider\">\n        <div>\n          <ion-chip [ngClass]=\"{'activeChip': 'all'==activeCategory }\" (click)=\"filterContent('all')\">\n            <ion-label>All</ion-label>\n          </ion-chip>\n        </div>\n        <div *ngFor=\"let filter of categorytype\">\n          <ion-chip [ngClass]=\"{'activeChip': filter.name==activeCategory }\" (click)=\"filterContent(filter.name)\">\n            <ion-label>{{filter.name}}</ion-label>\n          </ion-chip>\n        </div>\n      </div>\n    </div>\n\n    <!-- template 1  -->\n    <div *ngIf=\"allChannels && allChannels.channel.template !== 'Template 2'\">\n      <div *ngFor=\"let item of finalChannelContentList\">\n\n        <div *ngIf=\"item.list.length>0\">\n          <ion-row class=\"featureRow\"\n            *ngIf=\"item.categoryValue.name ==='About us' || item.categoryValue.name ==='Schedule' || item.categoryValue.name ==='Article'\">\n            <ion-col class=\"ion-no-padding\">\n              <h3 class=\"title ion-no-margin\" *ngIf=\"item.categoryValue.name ==='About us'\">{{item.categoryValue.name}}\n              </h3>\n              <h3 class=\"title ion-no-margin\" *ngIf=\"item.categoryValue.name ==='Schedule'\">{{item.categoryValue.name}}\n              </h3>\n              <h3 class=\"title ion-no-margin\" *ngIf=\"item.categoryValue.name ==='Article'\">{{item.categoryValue.name}}\n              </h3>\n              <swiper-container class=\"featureSlide\" [slidesPerView]=\"2\">\n                <swiper-slide *ngFor=\"let channel of item.list\">\n                  <ion-card [routerLink]=\"['/content-detail/' ,channel.id]\"\n                    style=\"background-image: url('{{imageUrl}}{{channel.feature_img}}') , url('assets/images/feature-image.jpg')\">\n                  </ion-card>\n                  <div>\n                    {{channel.title}}\n                  </div>\n                </swiper-slide>\n              </swiper-container>\n            </ion-col>\n          </ion-row>\n        </div>\n\n        <!-- Campaign section -->\n        <div *ngIf=\"item.list.length>0\">\n          <ion-row class=\"announcement-section\"\n            *ngIf=\"item.categoryValue.name ==='Campaign' || item.categoryValue.name ==='Presentations'\">\n            <ion-col size=\"12\" class=\"ion-no-padding\" *ngIf=\"item.categoryValue.name ==='Campaign'\">\n              <h3 class=\"title ion-no-margin\">{{item.categoryValue.name}}</h3>\n            </ion-col>\n            <ion-col size=\"12\" class=\"ion-no-padding\" *ngIf=\"item.categoryValue.name ==='Presentations'\">\n              <h3 class=\"title ion-no-margin\">{{item.categoryValue.name}}</h3>\n            </ion-col>\n            <ion-col class=\"ion-no-padding\">\n              <swiper-container class=\"announcement-slider\" [slidesPerView]=\"1.9\">\n                <swiper-slide *ngFor=\"let channel of item.list\">\n                  <img src=\"assets/icon/newtag.svg\" alt=\" \" class=\"live-tag\" />\n                  <ion-card [routerLink]=\"['/content-detail/' ,channel.id]\">\n                    <div class=\"event-img\"\n                      style=\"background-image: url('{{imageUrl}}{{channel.feature_img}}') , url('assets/images/feature-image.jpg')\">\n                      <div class=\"bottom-content\">\n                        {{channel.title}}\n                      </div>\n                    </div>\n                  </ion-card>\n                </swiper-slide>\n              </swiper-container>\n            </ion-col>\n          </ion-row>\n        </div>\n\n        <!-- Announcements section End -->\n\n        <!-- Event section -->\n        <div *ngIf=\"item.list.length>0\">\n          <ion-row class=\"Events-section\" *ngIf=\"item.categoryValue.name ==='Events'\">\n            <ion-col size=\"12\" class=\"ion-no-padding\">\n              <h3 class=\"title ion-no-margin\">{{item.categoryValue.name}}</h3>\n            </ion-col>\n            <ion-col class=\"ion-no-padding\">\n              <swiper-container class=\"event-slider\" [slidesPerView]=\"1.7\">\n                <swiper-slide *ngFor=\"let channel of item.list\">\n                  <img src=\"assets/icon/live-tag.svg\" alt=\" \" class=\"live-tag\" />\n                  <ion-card [routerLink]=\"['/content-detail/' ,channel.id]\">\n                    <div class=\"event-img\"\n                      style=\"background-image: url('{{imageUrl}}{{channel.feature_img}}') , url('assets/images/feature-image.jpg')\">\n                      <div class=\"bottom-content\">\n                        <p class=\"ion-no-margin\">\n                          {{channel.title}}\n                        </p>\n                        <ion-row class=\"bottom-event\">\n                          <ion-col class=\"ion-no-padding\" size=\"5\"><img src=\"assets/icon/location.svg\" alt=\" \" />12\n                            Km</ion-col>\n                          <ion-col class=\"ion-no-padding\" size=\"7\"><img src=\"assets/icon/clock.svg\"\n                              alt=\" \" />{{channel.created_at.replace(' ', 'T') | date: \"dd MMM,yyyy\"}}</ion-col>\n                        </ion-row>\n                      </div>\n                    </div>\n                  </ion-card>\n                </swiper-slide>\n              </swiper-container>\n            </ion-col>\n          </ion-row>\n        </div>\n\n        <!-- Event section end -->\n\n        <!-- Letter section -->\n        <div *ngIf=\"item.list.length>0\">\n          <ion-row class=\"letter-section\" *ngIf=\"item.categoryValue.name ==='Letters'\">\n            <ion-col size=\"12\" class=\"letter-header ion-no-padding\">\n              <h3 class=\"title ion-no-margin\">{{item.categoryValue.name}}</h3>\n              <!-- <p class=\"ion-no-margin\">Show All</p> -->\n            </ion-col>\n            <ion-col>\n              <swiper-container [slidesPerView]=\"3\">\n                <swiper-slide class=\"letter-slider\" *ngFor=\"let channel of item.list\">\n                  <div class=\"letter-bottom\" [routerLink]=\"['/content-detail/' ,channel.id]\">\n                    <div\n                      style=\"background-image: url('{{imageUrl}}{{channel.feature_img}}') , url('assets/images/feature-image.jpg')\">\n                      <div>\n                        <p class=\"ion-no-margin\">{{channel.title}}</p>\n                      </div>\n                    </div>\n                  </div>\n                </swiper-slide>\n              </swiper-container>\n            </ion-col>\n          </ion-row>\n        </div>\n\n        <!-- letter-section end -->\n\n        <!-- news section -->\n        <div *ngIf=\"item.list.length>0\">\n          <ion-row class=\"news-section\" *ngIf=\"item.categoryValue.name ==='News'\">\n            <ion-col size=\"12\" class=\"letter-header ion-no-padding\">\n              <h3 class=\"title ion-no-margin\">{{item.categoryValue.name}}</h3>\n              <!-- <p class=\"ion-no-margin\">Show All</p> -->\n            </ion-col>\n            <ion-col size=\"12\" class=\"ion-no-padding\">\n              <swiper-container>\n                <swiper-slide *ngFor=\"let channel of item.list\">\n                  <ion-card class=\"ion-no-margin\" [routerLink]=\"['/content-detail/' ,channel.id]\">\n                    <ion-row>\n                      <ion-col class=\"img-section ion-no-padding\" size=\"5\"\n                        style=\"background-image: url('{{imageUrl}}{{channel.feature_img}}') , url('assets/images/feature-image.jpg')\">\n                      </ion-col>\n                      <ion-col class=\"details-section ion-no-padding\" size=\"7\">\n                        <div class=\"ion-no-margin\">\n                          <p class=\"ion-no-margin\">Latest</p>\n                          <span><img src=\"assets/icon/clock.svg\" alt=\"\" />{{channel.created_at.replace(' ', 'T') | date:\n                            \"dd MMM,yyyy\"}}</span>\n                        </div>\n                        <h6 class=\"ion-no-margin\">{{channel.title}}</h6>\n                        <p class=\"ion-no-margin\" innerHTML=\"{{channel.description}}\"></p>\n                      </ion-col>\n                    </ion-row>\n                  </ion-card>\n                </swiper-slide>\n              </swiper-container>\n\n            </ion-col>\n          </ion-row>\n        </div>\n        <!-- news section end -->\n\n\n        <!-- <div id=\"skeleton\" class=\"featureRow\" *ngIf=\"item.list && !item.list.length>0\">\n        <div class=\"itemInner\">\n          <ion-label>\n            <h3><ion-skeleton-text class=\"skeltonText_h3\" animated></ion-skeleton-text></h3>\n            <p><ion-skeleton-text  *ngFor=\"let skel of [1,2]\" class=\"skeltonText_1\" animated></ion-skeleton-text></p>\n          </ion-label>\n        </div>\n      </div> -->\n      </div>\n      <ion-row class=\"noContent\" *ngIf=\"allChannels.content == 0\">\n        <ion-col size=\"12\">\n          <p class=\"ion-no-margin\">\n            There is no Content :)\n          </p>\n        </ion-col>\n      </ion-row>\n    </div>\n\n    <!-- Template 2 -->\n\n    <div *ngIf=\"allChannels && allChannels.channel.template === 'Template 2'\">\n      <div *ngFor=\"let item of finalChannelContentList\">\n\n        <ion-row class=\"featureRow\" *ngIf=\"item.list.length>0\">\n          <ion-col>\n            <h3 class=\"title ion-no-margin\">{{item.categoryValue.name}}</h3>\n            <swiper-container class=\"featureSlide\" [slidesPerView]=\"2\">\n              <swiper-slide *ngFor=\"let channel of item.list\">\n                <ion-card [routerLink]=\"['/content-detail/' ,channel.id]\"\n                  style=\"background-image: url('{{imageUrl}}{{channel.feature_img}}') , url('assets/images/feature-image.jpg')\">\n                </ion-card>\n                <div>\n                  {{channel.title}}\n                </div>\n              </swiper-slide>\n            </swiper-container>\n          </ion-col>\n        </ion-row>\n      </div>\n      <ion-row class=\"noContent\" *ngIf=\"allChannels.content == 0\">\n        <ion-col size=\"12\">\n          <p class=\"ion-no-margin\">\n            There is no Content :)\n          </p>\n        </ion-col>\n      </ion-row>\n    </div>\n\n\n\n    <ion-row class=\"frame-skeleton\" *ngIf=\"!allChannels\">\n      <ion-col size=\"12\">\n        <ion-skeleton-text class=\"skeltonText_1\" animated style=\"width:40%\"></ion-skeleton-text>\n      </ion-col>\n      <ion-col size=\"6\" *ngFor=\"let col of [1,2,3,4,5,6]\">\n        <ion-skeleton-text class=\"skeltonText_2\" animated></ion-skeleton-text>\n        <ion-skeleton-text class=\"skeltonText_3\" animated></ion-skeleton-text>\n      </ion-col>\n    </ion-row>\n  </div>\n</ion-content>\n\n<ion-footer class=\"ion-no-border\">\n  <ion-row class=\"footer-section\">\n    <ion-col>\n      <div class=\"footer-border\"></div>\n    </ion-col>\n  </ion-row>\n</ion-footer>";

/***/ })

}]);
//# sourceMappingURL=src_app_content_content_module_ts.js.map