(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_explore_explore_module_ts"],{

/***/ 30494:
/*!***************************************************!*\
  !*** ./src/app/explore/explore-routing.module.ts ***!
  \***************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ExplorePageRoutingModule: () => (/* binding */ ExplorePageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var _explore_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./explore.page */ 45824);




const routes = [{
  path: '',
  component: _explore_page__WEBPACK_IMPORTED_MODULE_0__.ExplorePage
}];
let ExplorePageRoutingModule = class ExplorePageRoutingModule {};
ExplorePageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
  imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
  exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule]
})], ExplorePageRoutingModule);


/***/ }),

/***/ 90983:
/*!*******************************************!*\
  !*** ./src/app/explore/explore.module.ts ***!
  \*******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ExplorePageModule: () => (/* binding */ ExplorePageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/common */ 60316);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @ionic/angular */ 37401);
/* harmony import */ var _explore_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./explore-routing.module */ 30494);
/* harmony import */ var _explore_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./explore.page */ 45824);
/* harmony import */ var _components_components_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../components/components.module */ 55553);








let ExplorePageModule = class ExplorePageModule {};
ExplorePageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.NgModule)({
  imports: [_angular_common__WEBPACK_IMPORTED_MODULE_5__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonicModule, _explore_routing_module__WEBPACK_IMPORTED_MODULE_0__.ExplorePageRoutingModule, _components_components_module__WEBPACK_IMPORTED_MODULE_2__.ComponentsModule],
  declarations: [_explore_page__WEBPACK_IMPORTED_MODULE_1__.ExplorePage]
})], ExplorePageModule);


/***/ }),

/***/ 45824:
/*!*****************************************!*\
  !*** ./src/app/explore/explore.page.ts ***!
  \*****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ExplorePage: () => (/* binding */ ExplorePage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _explore_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./explore.page.html?ngResource */ 77500);
/* harmony import */ var _explore_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./explore.page.scss?ngResource */ 392);
/* harmony import */ var _explore_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_explore_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var src_environments_environment__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/environments/environment */ 45312);
/* harmony import */ var _services_api_api_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../services/api/api.service */ 46929);
/* harmony import */ var _services_misc_misc_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../services/misc/misc.service */ 25399);
/* harmony import */ var _utils_enum_app_enum__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../utils/enum/app-enum */ 26065);
var _ExplorePage;









let ExplorePage = (_ExplorePage = class ExplorePage {
  constructor(misc, api, activatedRoute, router) {
    this.misc = misc;
    this.api = api;
    this.activatedRoute = activatedRoute;
    this.router = router;
    this.eventSlide = {
      initialSlide: 0,
      speed: 400,
      slidesPerView: 4,
      autoplay: false
    };
    this.filterList = [];
    this.activeCategory = 'all';
    this.buttonColor = _utils_enum_app_enum__WEBPACK_IMPORTED_MODULE_5__.ButtonColor;
    this.imageUrl = src_environments_environment__WEBPACK_IMPORTED_MODULE_2__.imageUrl;
  }
  ngOnInit() {
    this.exploreContent();
    this.filterList = this.misc.filterList;
  }
  filterContent(value) {
    this.activeCategory = value;
    this.prepareFilterList(this.allChannels);
  }
  exploreContent() {
    this.api.get(src_environments_environment__WEBPACK_IMPORTED_MODULE_2__.content).then(result => {
      this.allChannels = result.data.content;
      // console.log(this.allChannels)
      this.prepareFilterList(this.allChannels);
    });
  }
  prepareFilterList(data) {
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
    this.finalList = [];
    this.finalChannelContentList.forEach(element => {
      element.forEach(secondElement => {
        secondElement.categoryValue = element.categoryValue;
        this.finalList.push(secondElement);
      });
    });
  }
  getName(name) {
    return this.filterList.filter(x => x.value == name)[0].name;
  }
  getBgColor(name) {
    return this.buttonColor[name];
  }
  searchItems(searchTerm) {
    this.searchlist = this.allChannels.filter(item => {
      var _item$title;
      return ((_item$title = item.title) === null || _item$title === void 0 ? void 0 : _item$title.toLowerCase().indexOf(searchTerm.detail.value.toLowerCase())) > -1;
    });
    this.prepareFilterList(this.searchlist);
  }
}, _ExplorePage.ctorParameters = () => [{
  type: _services_misc_misc_service__WEBPACK_IMPORTED_MODULE_4__.MiscService
}, {
  type: _services_api_api_service__WEBPACK_IMPORTED_MODULE_3__.ApiService
}, {
  type: _angular_router__WEBPACK_IMPORTED_MODULE_6__.ActivatedRoute
}, {
  type: _angular_router__WEBPACK_IMPORTED_MODULE_6__.Router
}], _ExplorePage);
ExplorePage = (0,tslib__WEBPACK_IMPORTED_MODULE_7__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_8__.Component)({
  selector: 'app-explore',
  template: _explore_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
  styles: [(_explore_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default())]
})], ExplorePage);


/***/ }),

/***/ 392:
/*!******************************************************!*\
  !*** ./src/app/explore/explore.page.scss?ngResource ***!
  \******************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 53142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ 35950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `ion-content {
  --background: linear-gradient(82.08deg, #FFFFFF 3.01%, #F4F7FF 150.13%) !important;
  --padding-bottom: 69px !important;
}
ion-content ion-row.channelRow {
  padding-top: 25px;
}
ion-content ion-row.channelRow ion-col {
  padding: 0;
}
ion-content ion-row.channelRow ion-col h3 {
  font-family: var(--font-IB);
  font-style: normal;
  font-size: 24px;
  line-height: 29px;
  color: #0D253C;
  padding-left: 14px;
  float: left;
  margin: 0;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
}
ion-content ion-row.channelRow ion-col .slider {
  display: flex;
  overflow: auto;
}
ion-content ion-row.channelRow ion-col ion-chip {
  background: #FFFFFF;
  border: 1px solid #EEEEEE;
  border-radius: 25px;
  font-family: var(--font-IB);
  font-style: normal;
  font-size: 14px;
  line-height: 17px;
  text-align: center;
  color: #262262;
  height: 43px;
}
ion-content ion-row.channelRow ion-col ion-chip ion-label {
  margin: 0 auto;
  white-space: nowrap;
}
ion-content ion-row.channelRow ion-col ion-chip.activeChip {
  background: #93569e;
  border-color: #93569e;
  color: #FFFFFF;
}
ion-content ion-row.content-row {
  padding: 17px 0px;
}
ion-content ion-row.content-row .colPadding {
  padding-left: 15px;
  padding-right: 15px;
}
ion-content ion-row.content-row ion-col ion-card {
  margin: 0px;
  border-radius: 28px;
  background-size: cover;
  background-repeat: no-repeat;
  width: 95%;
  margin: 0 auto;
}
ion-content ion-row.content-row ion-col ion-card ion-card-content {
  height: 210px;
  padding: 0 20px;
  border-radius: 28px;
}
ion-content ion-row.content-row ion-col ion-card ion-card-content ion-button {
  border-radius: 10px;
  top: 17px;
  left: 50%;
  transform: translateX(-50%);
  position: absolute;
  font-family: var(--font-IB);
  font-style: normal;
  font-size: 14px;
  line-height: 17px;
  color: #FFFFFF;
}
ion-content ion-row.content-row ion-col ion-card ion-card-content h3 {
  font-family: var(--font-IB);
  font-style: normal;
  font-size: 16px;
  line-height: 19px;
  color: #000000;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-align: left;
  position: absolute;
  bottom: 30px;
  left: 14px;
  padding: 0;
  width: 78%;
}
ion-content #skeleton.featureRow {
  width: 100%;
  padding: 0;
}
ion-content #skeleton.featureRow .itemInner {
  width: 100%;
  padding: 0px 14px;
}
ion-content #skeleton.featureRow .itemInner ion-label {
  float: left;
  width: 100%;
}
ion-content #skeleton.featureRow .itemInner ion-label p {
  float: left;
  width: 100%;
}
ion-content #skeleton.featureRow .itemInner ion-label p .skeltonText_1 {
  float: left;
  margin: 5px;
  width: 163px;
  height: 190px;
  border-radius: 28px;
}

app-tabs {
  position: fixed;
  bottom: 0;
  width: 100%;
}`, "",{"version":3,"sources":["webpack://./src/app/explore/explore.page.scss"],"names":[],"mappings":"AAAA;EACI,kFAAA;EACA,iCAAA;AACJ;AACI;EACI,iBAAA;AACR;AACQ;EACI,UAAA;AACZ;AACY;EACI,2BAAA;EACA,kBAAA;EACA,eAAA;EACA,iBAAA;EACA,cAAA;EACA,kBAAA;EACA,WAAA;EACA,SAAA;EACA,oBAAA;EACA,qBAAA;EACA,4BAAA;EACA,gBAAA;EACA,uBAAA;AAChB;AAEY;EACI,aAAA;EACA,cAAA;AAAhB;AAGY;EACI,mBAAA;EACA,yBAAA;EACA,mBAAA;EACA,2BAAA;EACA,kBAAA;EACA,eAAA;EACA,iBAAA;EACA,kBAAA;EACA,cAAA;EACA,YAAA;AADhB;AAGgB;EACI,cAAA;EACA,mBAAA;AADpB;AAKY;EACI,mBAAA;EACA,qBAAA;EACA,cAAA;AAHhB;AAQI;EACI,iBAAA;AANR;AAQQ;EACI,kBAAA;EACA,mBAAA;AANZ;AAWY;EACI,WAAA;EACA,mBAAA;EACA,sBAAA;EACA,4BAAA;EAEA,UAAA;EACA,cAAA;AAVhB;AAYgB;EACI,aAAA;EACA,eAAA;EAGA,mBAAA;AAZpB;AAcoB;EACI,mBAAA;EACA,SAAA;EACA,SAAA;EACA,2BAAA;EACA,kBAAA;EACA,2BAAA;EACA,kBAAA;EACA,eAAA;EACA,iBAAA;EACA,cAAA;AAZxB;AAgBoB;EACI,2BAAA;EACA,kBAAA;EACA,eAAA;EACA,iBAAA;EACA,cAAA;EACA,oBAAA;EACA,qBAAA;EACA,4BAAA;EACA,gBAAA;EACA,gBAAA;EACA,kBAAA;EACA,YAAA;EACA,UAAA;EACA,UAAA;EACA,UAAA;AAdxB;AAqBI;EACI,WAAA;EACA,UAAA;AAnBR;AAqBQ;EACI,WAAA;EACA,iBAAA;AAnBZ;AAqBY;EACI,WAAA;EACA,WAAA;AAnBhB;AAqBgB;EACI,WAAA;EACA,WAAA;AAnBpB;AAqBoB;EACI,WAAA;EACA,WAAA;EACA,YAAA;EACA,aAAA;EACA,mBAAA;AAnBxB;;AA2BA;EACI,eAAA;EACA,SAAA;EACA,WAAA;AAxBJ","sourcesContent":["ion-content {\n    --background: linear-gradient(82.08deg, #FFFFFF 3.01%, #F4F7FF 150.13%) !important;\n    --padding-bottom: 69px !important;\n\n    ion-row.channelRow {\n        padding-top: 25px;\n\n        ion-col {\n            padding: 0;\n\n            h3 {\n                font-family: var(--font-IB);\n                font-style: normal;\n                font-size: 24px;\n                line-height: 29px;\n                color: #0D253C;\n                padding-left: 14px;\n                float: left;\n                margin: 0;\n                display: -webkit-box;\n                -webkit-line-clamp: 1;\n                -webkit-box-orient: vertical;\n                overflow: hidden;\n                text-overflow: ellipsis;\n            }\n\n            .slider {\n                display: flex;\n                overflow: auto;\n            }\n\n            ion-chip {\n                background: #FFFFFF;\n                border: 1px solid #EEEEEE;\n                border-radius: 25px;\n                font-family: var(--font-IB);\n                font-style: normal;\n                font-size: 14px;\n                line-height: 17px;\n                text-align: center;\n                color: #262262;\n                height: 43px;\n\n                ion-label {\n                    margin: 0 auto;\n                    white-space: nowrap;\n                }\n            }\n\n            ion-chip.activeChip {\n                background: #93569e;\n                border-color: #93569e;\n                color: #FFFFFF;\n            }\n        }\n    }\n\n    ion-row.content-row {\n        padding: 17px 0px;\n\n        .colPadding {\n            padding-left: 15px;\n            padding-right: 15px;\n        }\n\n        ion-col {\n\n            ion-card {\n                margin: 0px;\n                border-radius: 28px;\n                background-size: cover;\n                background-repeat: no-repeat;\n                // background-image: url('../../assets/images/feature-image.svg');\n                width: 95%;\n                margin: 0 auto;\n\n                ion-card-content {\n                    height: 210px;\n                    padding: 0 20px;\n                    // background: linear-gradient(180deg, rgba(255, 255, 255, 0.3) 27.6%, #262262 100%);\n                    // mix-blend-mode: multiply;\n                    border-radius: 28px;\n\n                    ion-button {\n                        border-radius: 10px;\n                        top: 17px;\n                        left: 50%;\n                        transform: translateX(-50%);\n                        position: absolute;\n                        font-family: var(--font-IB);\n                        font-style: normal;\n                        font-size: 14px;\n                        line-height: 17px;\n                        color: #FFFFFF;\n                    }\n\n\n                    h3 {\n                        font-family: var(--font-IB);\n                        font-style: normal;\n                        font-size: 16px;\n                        line-height: 19px;\n                        color: #000000;\n                        display: -webkit-box;\n                        -webkit-line-clamp: 2;\n                        -webkit-box-orient: vertical;\n                        overflow: hidden;\n                        text-align: left;\n                        position: absolute;\n                        bottom: 30px;\n                        left: 14px;\n                        padding: 0;\n                        width: 78%;\n                    }\n                }\n            }\n        }\n    }\n\n    #skeleton.featureRow {\n        width: 100%;\n        padding: 0;\n\n        .itemInner {\n            width: 100%;\n            padding: 0px 14px;\n\n            ion-label {\n                float: left;\n                width: 100%;\n\n                p {\n                    float: left;\n                    width: 100%;\n\n                    .skeltonText_1 {\n                        float: left;\n                        margin:5px;\n                        width: 163px;\n                        height: 190px;\n                        border-radius: 28px;\n                    }\n                }\n            }\n        }\n    }\n}\n\napp-tabs {\n    position: fixed;\n    bottom: 0;\n    width: 100%;\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 77500:
/*!******************************************************!*\
  !*** ./src/app/explore/explore.page.html?ngResource ***!
  \******************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<ion-header>\n  <app-header></app-header>\n</ion-header>\n\n<ion-content>\n  <ion-row class=\"channelRow\">\n    <ion-col size=\"12\">\n      <h3 class=\"title\">Search for Content or Channel</h3>\n      <ion-searchbar\n        placeholder=\"Search for article...\"\n        debounce=\"500\"\n        (ionChange)=\"searchItems($event)\"\n      ></ion-searchbar>\n      <div class=\"slider\" *ngIf=\"filterList.length > 0\">\n        <div>\n          <ion-chip\n            [ngClass]=\"{'activeChip': 'all'==activeCategory }\"\n            (click)=\"filterContent('all')\"\n          >\n            <ion-label>All</ion-label>\n          </ion-chip>\n        </div>\n        <div *ngFor=\"let filter of filterList\">\n          <ion-chip\n            [ngClass]=\"{'activeChip': filter.value==activeCategory }\"\n            (click)=\"filterContent(filter.value)\"\n          >\n            <ion-label>{{filter.name}}</ion-label>\n          </ion-chip>\n        </div>\n      </div>\n    </ion-col>\n  </ion-row>\n\n  <ion-row class=\"content-row\" *ngIf=\"finalList\">\n    <ion-col size=\"6\" *ngFor=\"let explore of finalList\">\n      <ion-card\n        [routerLink]=\"['/content-detail/' , explore.id]\"\n        style=\"background-image: url('{{imageUrl}}{{explore.feature_img}}') , url('assets/images/feature-image.jpg')\"\n        >\n        <ion-card-content>\n          <ion-button\n            mode=\"ios\"\n            class=\"announcement-btn\"\n            [style.--background]=\"getBgColor(explore.categoryValue.name)\"\n            >{{explore.categoryValue.name}}</ion-button\n          >\n          <h3>{{explore.name}}</h3>\n        </ion-card-content>\n      </ion-card>\n    </ion-col>\n  </ion-row>\n  <div id=\"skeleton\" class=\"featureRow\" *ngIf=\"!finalList\">\n    <div class=\"itemInner\">\n      <ion-label>        \n        <p><ion-skeleton-text  *ngFor=\"let skel of [1,2,3,4,5,6,7,8]\" class=\"skeltonText_1\" animated></ion-skeleton-text></p>\n      </ion-label>\n    </div>\n  </div>\n</ion-content>\n\n<!-- <ion-footer class=\"ion-no-border\"> -->\n  <app-tabs></app-tabs>\n<!-- </ion-footer> -->\n";

/***/ })

}]);
//# sourceMappingURL=src_app_explore_explore_module_ts.js.map