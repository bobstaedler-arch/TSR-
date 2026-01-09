(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_all-content_all-content_module_ts"],{

/***/ 53782:
/*!***********************************************************!*\
  !*** ./src/app/all-content/all-content-routing.module.ts ***!
  \***********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AllContentPageRoutingModule: () => (/* binding */ AllContentPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var _all_content_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./all-content.page */ 35592);




const routes = [{
  path: '',
  component: _all_content_page__WEBPACK_IMPORTED_MODULE_0__.AllContentPage
}];
let AllContentPageRoutingModule = class AllContentPageRoutingModule {};
AllContentPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
  imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
  exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule]
})], AllContentPageRoutingModule);


/***/ }),

/***/ 671:
/*!***************************************************!*\
  !*** ./src/app/all-content/all-content.module.ts ***!
  \***************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AllContentPageModule: () => (/* binding */ AllContentPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/common */ 60316);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @ionic/angular */ 37401);
/* harmony import */ var _all_content_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./all-content-routing.module */ 53782);
/* harmony import */ var _all_content_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./all-content.page */ 35592);
/* harmony import */ var _components_components_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../components/components.module */ 55553);








let AllContentPageModule = class AllContentPageModule {};
AllContentPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.NgModule)({
  imports: [_angular_common__WEBPACK_IMPORTED_MODULE_5__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonicModule, _all_content_routing_module__WEBPACK_IMPORTED_MODULE_0__.AllContentPageRoutingModule, _components_components_module__WEBPACK_IMPORTED_MODULE_2__.ComponentsModule],
  declarations: [_all_content_page__WEBPACK_IMPORTED_MODULE_1__.AllContentPage]
})], AllContentPageModule);


/***/ }),

/***/ 35592:
/*!*************************************************!*\
  !*** ./src/app/all-content/all-content.page.ts ***!
  \*************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AllContentPage: () => (/* binding */ AllContentPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _all_content_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./all-content.page.html?ngResource */ 51052);
/* harmony import */ var _all_content_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./all-content.page.scss?ngResource */ 41744);
/* harmony import */ var _all_content_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_all_content_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _services_api_api_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../services/api/api.service */ 46929);
/* harmony import */ var src_environments_environment__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/environments/environment */ 45312);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var _services_misc_misc_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../services/misc/misc.service */ 25399);
var _AllContentPage;








let AllContentPage = (_AllContentPage = class AllContentPage {
  constructor(api, router, misc) {
    this.api = api;
    this.router = router;
    this.misc = misc;
    this.contentData = [];
    this.imageUrl = src_environments_environment__WEBPACK_IMPORTED_MODULE_3__.imageUrl;
  }
  ngOnInit() {
    var _this$router$getCurre;
    this.contentSection();
    if ((_this$router$getCurre = this.router.getCurrentNavigation()) !== null && _this$router$getCurre !== void 0 && (_this$router$getCurre = _this$router$getCurre.extras) !== null && _this$router$getCurre !== void 0 && _this$router$getCurre.state) {
      var _this$router$getCurre2;
      this.confirmtype = (_this$router$getCurre2 = this.router.getCurrentNavigation()) === null || _this$router$getCurre2 === void 0 || (_this$router$getCurre2 = _this$router$getCurre2.extras) === null || _this$router$getCurre2 === void 0 ? void 0 : _this$router$getCurre2.state;
    }
    this.channels();
  }
  contentSection() {
    this.api.get(src_environments_environment__WEBPACK_IMPORTED_MODULE_3__.dashboard).then(result => {
      if (result.status == 200) {
        this.contentData = result.data;
      }
    });
  }
  channels() {
    this.api.get(src_environments_environment__WEBPACK_IMPORTED_MODULE_3__.allChannel).then(result => {
      if (result.status == 200) {
        this.channelData = result.data.channel;
      } else {
        var _result$data;
        this.misc.showToast(0, result === null || result === void 0 || (_result$data = result.data) === null || _result$data === void 0 ? void 0 : _result$data.message);
      }
    });
  }
}, _AllContentPage.ctorParameters = () => [{
  type: _services_api_api_service__WEBPACK_IMPORTED_MODULE_2__.ApiService
}, {
  type: _angular_router__WEBPACK_IMPORTED_MODULE_5__.Router
}, {
  type: _services_misc_misc_service__WEBPACK_IMPORTED_MODULE_4__.MiscService
}], _AllContentPage);
AllContentPage = (0,tslib__WEBPACK_IMPORTED_MODULE_6__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_7__.Component)({
  selector: 'app-all-content',
  template: _all_content_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
  styles: [(_all_content_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default())]
})], AllContentPage);


/***/ }),

/***/ 41744:
/*!**************************************************************!*\
  !*** ./src/app/all-content/all-content.page.scss?ngResource ***!
  \**************************************************************/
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
  padding-bottom: 20px;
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

ion-content ion-row.channelRow {
  background-image: url('shade-background.png');
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;
  padding: 10px;
}
ion-content ion-row.channelRow ion-col.all-channels-holder {
  padding: 0px 7px;
}
ion-content ion-row.channelRow ion-col.all-channels-holder .all-channels {
  height: 100px;
  width: 105px;
  padding: 0 20px;
  mix-blend-mode: normal;
  border-radius: 8px;
  position: relative;
}
ion-content ion-row.channelRow ion-col.all-channels-holder .all-channels .channel-name {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  height: 50px;
}
ion-content ion-row.channelRow ion-col.all-channels-holder div {
  font-size: 14px;
  line-height: 14px;
  font-family: var(--font-SSB);
  text-align: center;
  padding-top: 8px;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}
ion-content ion-row.channelRow ion-col.all-channels-holder ion-card {
  margin: 16px 0px 0px;
  width: 100%;
  box-shadow: unset;
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;
  border-radius: 8px;
}

.skeleton-section ion-col .skeltonText_1 {
  height: 100px;
  width: 108px;
}
.skeleton-section ion-col .skeltonText {
  margin-top: 8px;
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
}`, "",{"version":3,"sources":["webpack://./src/app/all-content/all-content.page.scss"],"names":[],"mappings":"AAAA;EACI,2CAAA;EACA,4BAAA;EACA,2BAAA;EACA,sBAAA;AACJ;AACI;EACI,8BAAA;EACA,uBAAA;AACR;AAAQ;EACI,oBAAA;EACA,aAAA;EACA,mBAAA;EACA,sBAAA;AAEZ;AADY;EACI,0CAAA;EACA,eAAA;AAGhB;AACY;EACI,4BAAA;EACA,kBAAA;EACA,eAAA;EACA,iBAAA;EACA,0CAAA;EACA,WAAA;AAChB;;AASI;EACI,6CAAA;EACA,2BAAA;EACA,4BAAA;EACA,sBAAA;EACA,aAAA;AANR;AAQQ;EACI,gBAAA;AANZ;AAQY;EACI,aAAA;EACA,YAAA;EACA,eAAA;EAEA,sBAAA;EACA,kBAAA;EACA,kBAAA;AAPhB;AASgB;EACI,kBAAA;EACA,QAAA;EACA,SAAA;EACA,gCAAA;EACA,YAAA;AAPpB;AAWY;EACI,eAAA;EACA,iBAAA;EACA,4BAAA;EACA,kBAAA;EACA,gBAAA;EACA,gBAAA;EACA,oBAAA;EACA,qBAAA;EACA,4BAAA;AAThB;AAYY;EACI,oBAAA;EACA,WAAA;EACA,iBAAA;EACA,4BAAA;EACA,sBAAA;EACA,2BAAA;EACA,kBAAA;AAVhB;;AAkBQ;EACI,aAAA;EACA,YAAA;AAfZ;AAkBQ;EACI,eAAA;AAhBZ;;AAqBA;EACI,uBAAA;AAlBJ;;AAqBA;EACI,kBAAA;EACA,WAAA;EACA,YAAA;EACA,SAAA;EACA,WAAA;EACA,4EAAA;AAlBJ","sourcesContent":["ion-header {\n    background-image: url(../../assets/images/channer-header.png);\n    background-repeat: no-repeat;\n    background-position:center;\n    background-size: cover;\n    \n    ion-col {\n        background: rgba(0, 0, 0, 0.1);\n        padding:40px 10px 10px;\n        .back-btn{\n            padding-bottom:20px;\n            display: flex;\n            align-items: center;\n            justify-content: start;\n            ion-back-button{\n                color:var(--ion-color-secondary-contrast);\n                font-size: 14px;\n            }\n        }\n        .title-section{\n            h3 {\n                font-family: var(--font-SSB);\n                font-style: normal;\n                font-size: 24px;\n                line-height: 29px;\n                color: var(--ion-color-secondary-contrast);\n                float: left;\n            }\n        }\n    }\n}\n\nion-content {\n   \n    // --background: linear-gradient(82.08deg, #FFFFFF 3.01%, #F4F7FF 150.13%);\n\n    ion-row.channelRow {\n        background-image:url(../../assets/images/shade-background.png);\n        background-position:center;\n        background-repeat: no-repeat;\n        background-size: cover;\n        padding: 10px;\n\n        ion-col.all-channels-holder {\n            padding: 0px 7px;\n\n            .all-channels {\n                height: 100px;\n                width: 105px;\n                padding: 0 20px;\n                // background: rgba(13, 37, 60, 0.7);\n                mix-blend-mode: normal;\n                border-radius: 8px;\n                position: relative;\n\n                .channel-name {\n                    position: absolute;\n                    top: 50%;\n                    left: 50%;\n                    transform: translate(-50%, -50%);\n                    height: 50px;\n                }\n            }\n\n            div {\n                font-size: 14px;\n                line-height: 14px;\n                font-family: var(--font-SSB);\n                text-align: center;\n                padding-top: 8px;\n                overflow: hidden;\n                display: -webkit-box;\n                -webkit-line-clamp: 2;\n                -webkit-box-orient: vertical;\n            }\n\n            ion-card {\n                margin: 16px 0px 0px;\n                width: 100%;\n                box-shadow: unset;\n                background-repeat: no-repeat;\n                background-size: cover;\n                background-position: center;\n                border-radius: 8px;\n            }\n        }\n    }\n}\n\n.skeleton-section {\n    ion-col {\n        .skeltonText_1 {\n            height: 100px;\n            width: 108px;\n        }\n\n        .skeltonText {\n            margin-top: 8px;\n        }\n    }\n}\n\nion-footer {\n    background: transparent;\n}\n\n.footer-section {\n    position: absolute;\n    width: 100%;\n    height: 98px;\n    left: 0px;\n    bottom: 0px;\n    background: linear-gradient(180deg, rgba(255, 255, 255, 0) 0%, #FFFFFF 100%);\n}\n\n// .footer-border {\n//     background: var(--ion-input-color);\n//     border-radius: 2.5px;\n//     position: absolute;\n//     bottom: 10px;\n//     width: 134px;\n//     height: 5px;\n//     left: 50%;\n//     transform: translateX(-50%);\n// }"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 51052:
/*!**************************************************************!*\
  !*** ./src/app/all-content/all-content.page.html?ngResource ***!
  \**************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<ion-header>\n  <ion-row>\n    <ion-col size=\"12\" class=\"ion-no-padding\">\n      <div class=\"back-btn\">\n        <ion-back-button icon=\"chevron-back-outline\"></ion-back-button>\n      </div>\n      <div class=\"title-section\">\n        <h3 class=\"ion-no-margin\" *ngIf=\"confirmtype.datatype == 'featured'\">Featured</h3>\n        <h3 class=\"ion-no-margin\" *ngIf=\"confirmtype.datatype == 'recent'\">Recent</h3>\n        <h3 class=\"ion-no-margin\" *ngIf=\"confirmtype.datatype == 'channels'\">All Channels</h3>\n      </div>\n    </ion-col>\n  </ion-row>\n</ion-header>\n\n<ion-content class=\"content-section\">\n  <ion-row class=\"channelRow\">\n    <ion-col  class=\"ion-no-padding\" size=\"12\" *ngIf=\"confirmtype.datatype == 'featured'\">\n      <ion-row *ngIf=\"contentData.featured && contentData.featured.length > 0\">\n        <ion-col size=\"4\" class=\"all-channels-holder\" *ngFor=\"let featured of contentData.featured\">\n          <ion-card class=\"card1\" [routerLink]=\"['/content-detail/' , featured.id]\"\n            style=\"background-image: url({{imageUrl}}{{featured.feature_img}}), url('assets/images/feature-image.jpg')\">\n            <div class=\"all-channels\">\n            </div>\n          </ion-card>\n          <div>{{featured.title}}</div>\n        </ion-col>\n      </ion-row>\n    </ion-col>\n\n    <ion-col  class=\"ion-no-padding\" size=\"12\" *ngIf=\"confirmtype.datatype == 'recent'\">\n      <ion-row *ngIf=\"contentData.recent && contentData.recent.length > 0\">\n        <ion-col size=\"4\" class=\"all-channels-holder\" *ngFor=\"let recent of contentData.recent\">\n          <ion-card class=\"card1\" [routerLink]=\"['/content-detail/' , recent.id]\"\n            style=\"background-image: url({{imageUrl}}{{recent.feature_img}}), url('assets/images/feature-image.jpg')\">\n            <div class=\"all-channels\">\n            </div>\n          </ion-card>\n          <div>{{recent.title}}</div>\n        </ion-col>\n      </ion-row>\n    </ion-col>\n\n    <ion-col class=\"ion-no-padding\" size=\"12\" *ngIf=\"confirmtype.datatype == 'channels'\">\n      <ion-row>\n        <ion-col class=\"ion-no-padding\" size=\"12\" *ngIf=\"channelData && channelData.length > 0\">\n          <ion-row *ngFor=\"let cat of channelData\">\n            <ion-col size=\"12\"><b class=\"catTitle\">{{cat.name}}</b></ion-col>\n            <ion-col size=\"4\" class=\"all-channels-holder\" *ngFor=\"let channel of cat.channels\">\n              <ion-card class=\"card1\" [routerLink]=\"['/content/' , channel.id]\"\n                style=\"background-image: url({{imageUrl}}{{channel?.img}}), url('assets/images/feature-image.jpg')\">\n                <div class=\"all-channels\">\n                  <!-- <img [src]=\"imageUrl+channel.img\" class=\"channel-name\" /> -->\n                </div>\n              </ion-card>\n              <div>{{channel.name}}</div>\n            </ion-col>\n          </ion-row>\n        </ion-col>\n      </ion-row>\n    </ion-col>\n\n    <ion-row class=\"skeleton-section\" *ngIf=\"!contentData.featured && !contentData.recent\">\n      <ion-col size=\"4\" *ngFor=\"let skel of [1,2,3,4,5,6,7,8,9]\">\n        <ion-skeleton-text class=\"skeltonText_1\" animated></ion-skeleton-text>\n        <ion-skeleton-text class=\"skeltonText\" animated></ion-skeleton-text>\n      </ion-col>\n    </ion-row>\n  </ion-row>\n</ion-content>\n\n\n<ion-footer class=\"ion-no-border\">\n  <ion-row class=\"footer-section\">\n    <ion-col>\n      <div class=\"footer-border\"></div>\n    </ion-col>\n  </ion-row>\n</ion-footer>";

/***/ })

}]);
//# sourceMappingURL=src_app_all-content_all-content_module_ts.js.map