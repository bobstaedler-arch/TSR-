(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_thank-you_thank-you_module_ts"],{

/***/ 770:
/*!*******************************************************!*\
  !*** ./src/app/thank-you/thank-you-routing.module.ts ***!
  \*******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ThankYouPageRoutingModule: () => (/* binding */ ThankYouPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var _thank_you_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./thank-you.page */ 27204);




const routes = [{
  path: '',
  component: _thank_you_page__WEBPACK_IMPORTED_MODULE_0__.ThankYouPage
}];
let ThankYouPageRoutingModule = class ThankYouPageRoutingModule {};
ThankYouPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
  imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
  exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule]
})], ThankYouPageRoutingModule);


/***/ }),

/***/ 84011:
/*!***********************************************!*\
  !*** ./src/app/thank-you/thank-you.module.ts ***!
  \***********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ThankYouPageModule: () => (/* binding */ ThankYouPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 60316);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 37401);
/* harmony import */ var _thank_you_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./thank-you-routing.module */ 770);
/* harmony import */ var _thank_you_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./thank-you.page */ 27204);







let ThankYouPageModule = class ThankYouPageModule {};
ThankYouPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.NgModule)({
  imports: [_angular_common__WEBPACK_IMPORTED_MODULE_4__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonicModule, _thank_you_routing_module__WEBPACK_IMPORTED_MODULE_0__.ThankYouPageRoutingModule],
  declarations: [_thank_you_page__WEBPACK_IMPORTED_MODULE_1__.ThankYouPage]
})], ThankYouPageModule);


/***/ }),

/***/ 27204:
/*!*********************************************!*\
  !*** ./src/app/thank-you/thank-you.page.ts ***!
  \*********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ThankYouPage: () => (/* binding */ ThankYouPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _thank_you_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./thank-you.page.html?ngResource */ 69656);
/* harmony import */ var _thank_you_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./thank-you.page.scss?ngResource */ 56028);
/* harmony import */ var _thank_you_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_thank_you_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 95072);
var _ThankYouPage;





let ThankYouPage = (_ThankYouPage = class ThankYouPage {
  constructor(route, router) {
    this.route = route;
    this.router = router;
    this.type = null;
    this.correct = null;
    this.total = null;
    this.route.queryParams.subscribe(params => {
      if (params && params.type) {
        this.type = params.type;
        this.correct = params.correct;
        this.total = params.total;
      } else {
        this.gotoDashboard();
      }
    });
  }
  gotoDashboard() {
    this.router.navigate(['/dashboard'], {
      replaceUrl: true
    });
  }
}, _ThankYouPage.ctorParameters = () => [{
  type: _angular_router__WEBPACK_IMPORTED_MODULE_2__.ActivatedRoute
}, {
  type: _angular_router__WEBPACK_IMPORTED_MODULE_2__.Router
}], _ThankYouPage);
ThankYouPage = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.Component)({
  selector: 'app-thank-you',
  template: _thank_you_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
  styles: [(_thank_you_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default())]
})], ThankYouPage);


/***/ }),

/***/ 56028:
/*!**********************************************************!*\
  !*** ./src/app/thank-you/thank-you.page.scss?ngResource ***!
  \**********************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 53142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ 35950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.instruction-section {
  text-align: center;
}
.instruction-section h5 {
  font-size: 24px;
  line-height: 24px;
  font-family: var(--font-SSB);
  color: var(--ion-input-color);
  padding-bottom: 10px;
}
.instruction-section p {
  font-size: 16px;
  line-height: 24px;
  padding-bottom: 30px;
}
.instruction-section h6 {
  font-size: 16px;
  line-height: 24px;
  font-family: var(--font-SM);
  padding: 0px 44px;
}

.pie {
  --b: 12px;
  --c: var(--ion-secondary-color-text);
  --w: 114px;
  width: var(--w);
  aspect-ratio: 1;
  position: relative;
  display: inline-grid;
  margin: 5px;
  place-content: center;
  font-size: 22px;
  font-family: var(--font-SSB);
}

.pie:before,
.pie:after {
  content: "";
  position: absolute;
  border-radius: 50%;
  background-color: #ECE5EF !important;
}

.pie:before {
  inset: 0;
  background: radial-gradient(farthest-side, var(--c) 98%, rgba(0, 0, 0, 0)) top/var(--b) var(--b) no-repeat, conic-gradient(var(--c) calc(var(--p) * 1%), rgba(0, 0, 0, 0) 0);
  -webkit-mask: radial-gradient(farthest-side, rgba(0, 0, 0, 0) calc(99% - var(--b)), #000 calc(100% - var(--b)));
  mask: radial-gradient(farthest-side, rgba(0, 0, 0, 0) calc(99% - var(--b)), #000 calc(100% - var(--b)));
}

.pie:after {
  inset: calc(50% - var(--b) / 2);
  background: var(--ion-secondary-color-text) !important;
  transform: rotate(calc(var(--p) * 3.6deg)) translateY(calc(50% - var(--w) / 2));
}

.animate {
  animation: p 1s 0.5s both;
}

.no-round:before {
  background-size: 0 0, auto;
}

.no-round:after {
  content: none;
}

@keyframes p {
  from {
    --p: 0 ;
  }
}
body {
  background: #ddd;
}

.btn-section {
  text-align: center;
  padding: 25px 16px;
}
.btn-section ion-button {
  width: 100%;
  --background: var(--ion-secondary-color-text);
  --background-activated: var(--ion-secondary-color-text);
  color: var(--ion-color-secondary-contrast);
  font-size: 18px;
  line-height: 24px;
  text-transform: capitalize;
}
.btn-section h6 {
  font-size: 16px;
  line-height: 24px;
  color: var(--ion-login-primary);
  padding-top: 10px;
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
}`, "",{"version":3,"sources":["webpack://./src/app/thank-you/thank-you.page.scss"],"names":[],"mappings":"AAkCA;EACI,kBAAA;AAjCJ;AAmCI;EACI,eAAA;EACA,iBAAA;EACA,4BAAA;EACA,6BAAA;EACA,oBAAA;AAjCR;AAoCI;EACI,eAAA;EACA,iBAAA;EACA,oBAAA;AAlCR;AAqCI;EACI,eAAA;EACA,iBAAA;EACA,2BAAA;EACA,iBAAA;AAnCR;;AAuCA;EACI,SAAA;EACA,oCAAA;EACA,UAAA;EAEA,eAAA;EACA,eAAA;EACA,kBAAA;EACA,oBAAA;EACA,WAAA;EACA,qBAAA;EACA,eAAA;EACA,4BAAA;AArCJ;;AAwCA;;EAEI,WAAA;EACA,kBAAA;EACA,kBAAA;EACA,oCAAA;AArCJ;;AAwCA;EACI,QAAA;EACA,4KACI;EAEJ,+GAAA;EACA,uGAAA;AAvCJ;;AA0CA;EACI,+BAAA;EACA,sDAAA;EACA,+EAAA;AAvCJ;;AA0CA;EACI,yBAAA;AAvCJ;;AA0CA;EACI,0BAAA;AAvCJ;;AA0CA;EACI,aAAA;AAvCJ;;AA0CA;EACI;IACI,OAAA;EAvCN;AACF;AA0CA;EACI,gBAAA;AAxCJ;;AA2CA;EACI,kBAAA;EACA,kBAAA;AAxCJ;AAyCI;EACI,WAAA;EACA,6CAAA;EACA,uDAAA;EACA,0CAAA;EACA,eAAA;EACA,iBAAA;EACA,0BAAA;AAvCR;AA0CI;EACI,eAAA;EACA,iBAAA;EACA,+BAAA;EACA,iBAAA;AAxCR;;AA6CA;EACI,uBAAA;AA1CJ;;AA6CA;EACI,kBAAA;EACA,WAAA;EACA,YAAA;EACA,SAAA;EACA,WAAA;EACA,4EAAA;AA1CJ","sourcesContent":["// .thankdiv{\n//     padding:12rem 0rem 1rem 0rem;\n//     text-align: center;\n//     font-size: 38px;\n//     // padding:10px;\n// }\n// .tickdiv{\n//     text-align: center;\n//     justify-content: center;\n//     padding:1rem;\n// }\n// .tickicon{\n//     font-size: 70px;\n//     color:#262262;\n//     border:2px solid #262262;\n//     border-radius: 50px; \n// }\n// .msgdiv{\n//     text-align: center;\n//     font-size: 20px;\n//     padding:1rem;\n// }\n// .btndiv{\n//     text-align: center;\n//     justify-content: center;\n//     padding:1rem;\n// }\n// .homebtn{\n//     background-color: #262262;\n//     font-size: 16px;\n//     border-radius: 15px;\n//     padding:15px 40px 15px 40px;\n//     color:white;\n// }\n.instruction-section {\n    text-align: center;\n\n    h5 {\n        font-size: 24px;\n        line-height: 24px;\n        font-family: var(--font-SSB);\n        color: var(--ion-input-color);\n        padding-bottom: 10px;\n    }\n\n    p {\n        font-size: 16px;\n        line-height: 24px;\n        padding-bottom: 30px;\n    }\n\n    h6 {\n        font-size: 16px;\n        line-height: 24px;\n        font-family: var(--font-SM);\n        padding: 0px 44px;\n    }\n}\n\n.pie {\n    --b: 12px;\n    --c: var(--ion-secondary-color-text);\n    --w: 114px;\n\n    width: var(--w);\n    aspect-ratio: 1;\n    position: relative;\n    display: inline-grid;\n    margin: 5px;\n    place-content: center;\n    font-size: 22px;\n    font-family: var(--font-SSB);\n}\n\n.pie:before,\n.pie:after {\n    content: \"\";\n    position: absolute;\n    border-radius: 50%;\n    background-color: #ECE5EF !important;\n}\n\n.pie:before {\n    inset: 0;\n    background:\n        radial-gradient(farthest-side, var(--c) 98%, #0000) top/var(--b) var(--b) no-repeat,\n        conic-gradient(var(--c) calc(var(--p)*1%), #0000 0);\n    -webkit-mask: radial-gradient(farthest-side, #0000 calc(99% - var(--b)), #000 calc(100% - var(--b)));\n    mask: radial-gradient(farthest-side, #0000 calc(99% - var(--b)), #000 calc(100% - var(--b)));\n}\n\n.pie:after {\n    inset: calc(50% - var(--b)/2);\n    background: var(--ion-secondary-color-text) !important;\n    transform: rotate(calc(var(--p)*3.6deg)) translateY(calc(50% - var(--w)/2));\n}\n\n.animate {\n    animation: p 1s .5s both;\n}\n\n.no-round:before {\n    background-size: 0 0, auto;\n}\n\n.no-round:after {\n    content: none;\n}\n\n@keyframes p {\n    from {\n        --p: 0\n    }\n}\n\nbody {\n    background: #ddd;\n}\n\n.btn-section {\n    text-align: center;\n    padding:25px 16px;\n    ion-button {\n        width: 100%;\n        --background: var(--ion-secondary-color-text);\n        --background-activated: var(--ion-secondary-color-text);\n        color: var(--ion-color-secondary-contrast);\n        font-size: 18px;\n        line-height: 24px;\n        text-transform: capitalize;\n    }\n\n    h6 {\n        font-size: 16px;\n        line-height: 24px;\n        color: var(--ion-login-primary);\n        padding-top: 10px;\n    }\n}\n\n\nion-footer {\n    background: transparent;\n}\n\n.footer-section {\n    position: absolute;\n    width: 100%;\n    height: 98px;\n    left: 0px;\n    bottom: 0px;\n    background: linear-gradient(180deg, rgba(255, 255, 255, 0) 0%, #FFFFFF 100%);\n}\n\n// .footer-border {\n//     background: var(--ion-input-color);\n//     border-radius: 2.5px;\n//     position: absolute;\n//     bottom: 10px;\n//     width: 134px;\n//     height: 5px;\n//     left: 50%;\n//     transform: translateX(-50%);\n// }"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 69656:
/*!**********************************************************!*\
  !*** ./src/app/thank-you/thank-you.page.html?ngResource ***!
  \**********************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<!-- <ion-content>\n  <ion-row>\n    <ion-col size=\"12\" class=\"thankdiv\">Thank You !</ion-col>\n    <ion-col size=\"12\" class=\"tickdiv\">\n      <ion-icon name=\"checkmark-outline\" class=\"tickicon\"></ion-icon>\n    </ion-col>\n    <ion-col size=\"12\" class=\"msgdiv\">\n      Thank you for participating in our {{type==0 ? \"quiz competition\" : \"survey\"}}.\n    </ion-col>\n    <ion-col *ngIf=\"type==0\" size=\"12\" class=\"ion-text-center\">\n      Your Correct Answer is (<span>{{correct}}</span>/<span>{{total}}</span>)\n    </ion-col>\n    <ion-col class=\"btndiv\">\n      <button class=\"homebtn\" (click)=\"gotoDashboard()\">\n        GO TO HOME\n      </button>\n    </ion-col> \n  </ion-row>\n</ion-content> -->\n\n<ion-content>\n  <ion-row>\n    <ion-col size=\"12\" class=\"ion-no-padding\">\n      <img src=\"assets/icon/price-frame.svg\" alt=\"\"/>\n    </ion-col>\n\n    <ion-col size=\"12\" class=\"instruction-section\">\n      <h5 class=\"ion-no-margin\">Congratulations!!</h5>\n      <p class=\"ion-no-margin\">You have earned silver star badge in this {{type==0 ? \"quiz competition\" : \"survey\"}}</p>\n      <h6 class=\"ion-no-margin\" *ngIf=\"type==1\">You have completed the Survey</h6>\n      <h6 class=\"ion-no-margin\" *ngIf=\"type==0\">You have completed the Quiz and Your Score is</h6>\n    </ion-col>\n\n    <ion-col *ngIf=\"type==0\" size=\"12\" class=\"ion-text-center\">\n      <div class=\"pie\" style=\"--p:{{(correct/total)*100}}\">{{correct}}/{{total}}</div>\n    </ion-col>\n\n    <ion-col size=\"12\" class=\"btn-section\">\n      <ion-button (click)=\"gotoDashboard()\">Continue</ion-button>\n      <h6 class=\"ion-no-margin\">Check your all badges</h6>\n    </ion-col>\n  </ion-row>\n\n</ion-content>\n\n<ion-footer class=\"ion-no-border\">\n  <ion-row class=\"footer-section\">\n    <ion-col>\n      <div class=\"footer-border\"></div>\n    </ion-col>\n  </ion-row>\n</ion-footer>\n";

/***/ })

}]);
//# sourceMappingURL=src_app_thank-you_thank-you_module_ts.js.map