(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_news-detail_news-detail_module_ts"],{

/***/ 67294:
/*!***********************************************************!*\
  !*** ./src/app/news-detail/news-detail-routing.module.ts ***!
  \***********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   NewsDetailPageRoutingModule: () => (/* binding */ NewsDetailPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var _news_detail_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./news-detail.page */ 11104);




const routes = [{
  path: '',
  component: _news_detail_page__WEBPACK_IMPORTED_MODULE_0__.NewsDetailPage
}];
let NewsDetailPageRoutingModule = class NewsDetailPageRoutingModule {};
NewsDetailPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
  imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
  exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule]
})], NewsDetailPageRoutingModule);


/***/ }),

/***/ 91751:
/*!***************************************************!*\
  !*** ./src/app/news-detail/news-detail.module.ts ***!
  \***************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   NewsDetailPageModule: () => (/* binding */ NewsDetailPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/common */ 60316);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @ionic/angular */ 37401);
/* harmony import */ var _news_detail_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./news-detail-routing.module */ 67294);
/* harmony import */ var _news_detail_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./news-detail.page */ 11104);
/* harmony import */ var _components_components_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../components/components.module */ 55553);








let NewsDetailPageModule = class NewsDetailPageModule {};
NewsDetailPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.NgModule)({
  imports: [_angular_common__WEBPACK_IMPORTED_MODULE_5__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonicModule, _news_detail_routing_module__WEBPACK_IMPORTED_MODULE_0__.NewsDetailPageRoutingModule, _components_components_module__WEBPACK_IMPORTED_MODULE_2__.ComponentsModule],
  declarations: [_news_detail_page__WEBPACK_IMPORTED_MODULE_1__.NewsDetailPage]
})], NewsDetailPageModule);


/***/ }),

/***/ 11104:
/*!*************************************************!*\
  !*** ./src/app/news-detail/news-detail.page.ts ***!
  \*************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   NewsDetailPage: () => (/* binding */ NewsDetailPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _news_detail_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./news-detail.page.html?ngResource */ 45580);
/* harmony import */ var _news_detail_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./news-detail.page.scss?ngResource */ 50776);
/* harmony import */ var _news_detail_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_news_detail_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var src_environments_environment__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/environments/environment */ 45312);
/* harmony import */ var _services_api_api_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../services/api/api.service */ 46929);
/* harmony import */ var _services_misc_misc_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../services/misc/misc.service */ 25399);
var _NewsDetailPage;








let NewsDetailPage = (_NewsDetailPage = class NewsDetailPage {
  constructor(api, misc, activatedRoute, router) {
    this.api = api;
    this.misc = misc;
    this.activatedRoute = activatedRoute;
    this.router = router;
    this.newsId = null;
    this.imageUrl = src_environments_environment__WEBPACK_IMPORTED_MODULE_2__.imageUrl;
  }
  ngOnInit() {
    if (this.activatedRoute.snapshot.paramMap.get('id')) this.newsId = parseInt(this.activatedRoute.snapshot.paramMap.get('id'));
    if (this.newsId) this.newsDetail();else this.router.navigate(['/news']);
  }
  newsDetail() {
    const url = `${src_environments_environment__WEBPACK_IMPORTED_MODULE_2__.news}/${this.newsId}`;
    this.api.get(url).then(result => {
      if (result.status == 200) {
        this.news = result.data;
      } else {
        this.misc.showToast(0, result === null || result === void 0 ? void 0 : result.message);
      }
    });
  }
}, _NewsDetailPage.ctorParameters = () => [{
  type: _services_api_api_service__WEBPACK_IMPORTED_MODULE_3__.ApiService
}, {
  type: _services_misc_misc_service__WEBPACK_IMPORTED_MODULE_4__.MiscService
}, {
  type: _angular_router__WEBPACK_IMPORTED_MODULE_5__.ActivatedRoute
}, {
  type: _angular_router__WEBPACK_IMPORTED_MODULE_5__.Router
}], _NewsDetailPage);
NewsDetailPage = (0,tslib__WEBPACK_IMPORTED_MODULE_6__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_7__.Component)({
  selector: 'app-news-detail',
  template: _news_detail_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
  styles: [(_news_detail_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default())]
})], NewsDetailPage);


/***/ }),

/***/ 50776:
/*!**************************************************************!*\
  !*** ./src/app/news-detail/news-detail.page.scss?ngResource ***!
  \**************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 53142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ 35950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `ion-header ion-toolbar {
  --background: transparent;
  padding-top: 15px;
}
ion-header ion-toolbar ion-back-button {
  font-family: var(--font-IR);
  font-style: normal;
  font-size: 16px;
  line-height: 19px;
  color: #2D4379;
  --icon-padding-end: 15px;
  --icon-font-size: 19px;
  --icon-padding-start: 11px;
}

ion-content ion-row {
  padding-top: 25px;
}
ion-content ion-row ion-col {
  padding: 0 14px;
}
ion-content ion-row ion-col h3 {
  font-family: var(--font-IB);
  font-style: normal;
  font-size: 24px;
  line-height: 29px;
  color: #0D253C;
  margin: 0;
}
ion-content ion-row ion-col ion-card {
  background: #F3F3F3;
  border-radius: 28px;
  margin: 23px 0 0;
}
ion-content ion-row ion-col ion-card img {
  border-radius: 28px;
  width: 100%;
}
ion-content ion-row ion-col ion-card ion-card-content {
  font-family: var(--font-IR);
  font-style: normal;
  font-size: 16px;
  line-height: 28px;
  color: #000000;
  opacity: 0.6;
}
ion-content #skeleton.channelRow {
  width: 100%;
  padding: 0;
}
ion-content #skeleton.channelRow .itemInner {
  width: 100%;
  padding: 0px 14px;
}
ion-content #skeleton.channelRow .itemInner ion-label {
  float: left;
  width: 100%;
}
ion-content #skeleton.channelRow .itemInner ion-label h3 {
  float: left;
  width: 100%;
}
ion-content #skeleton.channelRow .itemInner ion-label h3 .skeltonText_h3 {
  width: 100%;
  float: left;
  height: 35px;
  margin: 28px 0 0px;
}
ion-content #skeleton.channelRow .itemInner ion-label p {
  float: left;
  width: 100%;
}
ion-content #skeleton.channelRow .itemInner ion-label p .skeltonText_1 {
  float: left;
  margin: 20px auto 0;
  height: 154px;
  border-radius: 28px;
}
ion-content #skeleton.channelRow .itemInner ion-label p .skeltonText_2 {
  float: left;
  margin: 12px auto 0;
  height: 14px;
  border-radius: 28px;
}`, "",{"version":3,"sources":["webpack://./src/app/news-detail/news-detail.page.scss"],"names":[],"mappings":"AACI;EACI,yBAAA;EACA,iBAAA;AAAR;AAEQ;EACI,2BAAA;EACA,kBAAA;EACA,eAAA;EACA,iBAAA;EACA,cAAA;EACA,wBAAA;EACA,sBAAA;EACA,0BAAA;AAAZ;;AAOI;EACI,iBAAA;AAJR;AAMQ;EACI,eAAA;AAJZ;AAMY;EACI,2BAAA;EACA,kBAAA;EACA,eAAA;EACA,iBAAA;EACA,cAAA;EAEA,SAAA;AALhB;AAQY;EACI,mBAAA;EACA,mBAAA;EACA,gBAAA;AANhB;AAQgB;EACI,mBAAA;EACA,WAAA;AANpB;AASgB;EACI,2BAAA;EACA,kBAAA;EACA,eAAA;EACA,iBAAA;EACA,cAAA;EACA,YAAA;AAPpB;AAeI;EACI,WAAA;EACA,UAAA;AAbR;AAeQ;EACI,WAAA;EACA,iBAAA;AAbZ;AAeY;EACI,WAAA;EACA,WAAA;AAbhB;AAegB;EACI,WAAA;EACA,WAAA;AAbpB;AAeoB;EACI,WAAA;EACA,WAAA;EACA,YAAA;EACA,kBAAA;AAbxB;AAkBgB;EACI,WAAA;EACA,WAAA;AAhBpB;AAkBoB;EACI,WAAA;EACA,mBAAA;EACA,aAAA;EACA,mBAAA;AAhBxB;AAmBoB;EACI,WAAA;EACA,mBAAA;EACA,YAAA;EACA,mBAAA;AAjBxB","sourcesContent":["ion-header {\n    ion-toolbar {\n        --background: transparent;\n        padding-top: 15px;\n\n        ion-back-button {\n            font-family: var(--font-IR);\n            font-style: normal;\n            font-size: 16px;\n            line-height: 19px;\n            color: #2D4379;\n            --icon-padding-end: 15px;\n            --icon-font-size: 19px;\n            --icon-padding-start: 11px;\n        }\n    }\n}\n\nion-content {\n\n    ion-row {\n        padding-top: 25px;\n\n        ion-col {\n            padding: 0 14px;\n\n            h3 {\n                font-family: var(--font-IB);\n                font-style: normal;\n                font-size: 24px;\n                line-height: 29px;\n                color: #0D253C;\n                // float: left;\n                margin: 0;\n            }\n\n            ion-card {\n                background: #F3F3F3;\n                border-radius: 28px;\n                margin: 23px 0 0;\n\n                img {\n                    border-radius: 28px;\n                    width: 100%;\n                }\n\n                ion-card-content {\n                    font-family: var(--font-IR);\n                    font-style: normal;\n                    font-size: 16px;\n                    line-height: 28px;\n                    color: #000000;\n                    opacity: 0.6;\n                }\n            }\n        }\n\n    }\n\n\n    #skeleton.channelRow {\n        width: 100%;\n        padding: 0;\n\n        .itemInner {\n            width: 100%;\n            padding: 0px 14px;\n\n            ion-label {\n                float: left;\n                width: 100%;\n\n                h3 {\n                    float: left;\n                    width: 100%;\n\n                    .skeltonText_h3 {\n                        width: 100%;\n                        float: left;\n                        height: 35px;\n                        margin: 28px 0 0px;\n                    }\n\n                }\n\n                p {\n                    float: left;\n                    width: 100%;\n\n                    .skeltonText_1 {\n                        float: left;\n                        margin: 20px auto 0;\n                        height: 154px;\n                        border-radius: 28px;\n                    }\n\n                    .skeltonText_2 {\n                        float: left;\n                        margin: 12px auto 0;\n                        height: 14px;\n                        border-radius: 28px;\n                    }\n                }\n\n\n            }\n        }\n    }\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 45580:
/*!**************************************************************!*\
  !*** ./src/app/news-detail/news-detail.page.html?ngResource ***!
  \**************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<ion-header>\n  <app-header></app-header>\n</ion-header>\n\n<ion-content>\n  <ion-row *ngIf=\"news\">\n    <ion-col size=\"12\">\n      <h3 class=\"title\">{{news.name}}</h3>\n    </ion-col>\n    <ion-col size=\"12\">\n      <ion-card>\n        <img\n          [src]=\"imageUrl+news.img\"\n          onerror=\"this.src='assets/images/feature-image.jpg'\"\n          alt=\"\"\n        />\n        <ion-card-content innerHTML=\"{{news.description}}\"> </ion-card-content>\n      </ion-card>\n    </ion-col>\n  </ion-row>\n  \n  <div id=\"skeleton\" class=\"channelRow\" *ngIf=\"!news\">\n    <div class=\"itemInner\">\n      <ion-label>\n        <h3><ion-skeleton-text class=\"skeltonText_h3\" animated></ion-skeleton-text></h3>\n        <p>\n          <ion-skeleton-text  class=\"skeltonText_1\" animated></ion-skeleton-text>\n          <ion-skeleton-text *ngFor=\"let item of [1,2,3,4,5,6]\" class=\"skeltonText_2\" animated></ion-skeleton-text>\n        </p>\n      </ion-label>\n    </div>\n  </div>\n</ion-content>\n\n<ion-footer class=\"ion-no-border\">\n  <app-tabs></app-tabs>\n</ion-footer>\n";

/***/ })

}]);
//# sourceMappingURL=src_app_news-detail_news-detail_module_ts.js.map