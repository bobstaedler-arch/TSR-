(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_otp_otp_module_ts"],{

/***/ 34762:
/*!*******************************************!*\
  !*** ./src/app/otp/otp-routing.module.ts ***!
  \*******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   OtpPageRoutingModule: () => (/* binding */ OtpPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var _otp_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./otp.page */ 14364);




const routes = [{
  path: '',
  component: _otp_page__WEBPACK_IMPORTED_MODULE_0__.OtpPage
}];
let OtpPageRoutingModule = class OtpPageRoutingModule {};
OtpPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
  imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
  exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule]
})], OtpPageRoutingModule);


/***/ }),

/***/ 94867:
/*!***********************************!*\
  !*** ./src/app/otp/otp.module.ts ***!
  \***********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   OtpPageModule: () => (/* binding */ OtpPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/common */ 60316);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @ionic/angular */ 37401);
/* harmony import */ var _otp_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./otp-routing.module */ 34762);
/* harmony import */ var _otp_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./otp.page */ 14364);
/* harmony import */ var _components_components_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../components/components.module */ 55553);








let OtpPageModule = class OtpPageModule {};
OtpPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.NgModule)({
  imports: [_angular_common__WEBPACK_IMPORTED_MODULE_5__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.ReactiveFormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonicModule, _components_components_module__WEBPACK_IMPORTED_MODULE_2__.ComponentsModule, _otp_routing_module__WEBPACK_IMPORTED_MODULE_0__.OtpPageRoutingModule],
  declarations: [_otp_page__WEBPACK_IMPORTED_MODULE_1__.OtpPage]
})], OtpPageModule);


/***/ }),

/***/ 14364:
/*!*********************************!*\
  !*** ./src/app/otp/otp.page.ts ***!
  \*********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   OtpPage: () => (/* binding */ OtpPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _otp_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./otp.page.html?ngResource */ 29552);
/* harmony import */ var _otp_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./otp.page.scss?ngResource */ 11044);
/* harmony import */ var _otp_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_otp_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var src_environments_environment__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/environments/environment */ 45312);
/* harmony import */ var _services_api_api_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../services/api/api.service */ 46929);
/* harmony import */ var _services_misc_misc_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../services/misc/misc.service */ 25399);
var _OtpPage;









let OtpPage = (_OtpPage = class OtpPage {
  constructor(formBuilder, router, api, misc) {
    this.formBuilder = formBuilder;
    this.router = router;
    this.api = api;
    this.misc = misc;
  }
  ngOnInit() {
    const extraState = this.router.getCurrentNavigation().extras.state;
    if (extraState) {
      console.log(extraState);
      const {
        email,
        otp
      } = extraState;
      this.email = email;
      this.otp = otp;
    }
    this.validations_form = this.formBuilder.group({
      otp: new _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormControl('', _angular_forms__WEBPACK_IMPORTED_MODULE_5__.Validators.compose([_angular_forms__WEBPACK_IMPORTED_MODULE_5__.Validators.required])),
      password: new _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormControl('', _angular_forms__WEBPACK_IMPORTED_MODULE_5__.Validators.compose([_angular_forms__WEBPACK_IMPORTED_MODULE_5__.Validators.required])),
      confirmPassword: new _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormControl('', _angular_forms__WEBPACK_IMPORTED_MODULE_5__.Validators.compose([_angular_forms__WEBPACK_IMPORTED_MODULE_5__.Validators.required]))
    });
    this.validation_messages = {
      email: [{
        type: 'required',
        message: 'Email is required.'
      }, {
        type: 'pattern',
        message: 'Please match the requested format.'
      }],
      password: [{
        type: 'required',
        message: 'Password is required.'
      }],
      confirmPassword: [{
        type: 'required',
        message: 'Confirm is required.'
      }]
    };
  }
  onSubmit(values) {
    if (values.password !== values.confirmPassword) {
      this.misc.showToast(0, "Password and confirm password should be same");
    } else if (values.otp != this.otp) {
      this.misc.showToast(0, "Invalid Otp");
    } else {
      var dataToSend = {
        otp: this.otp,
        email: this.email,
        password: values.password,
        confirm_password: values.confirmPassword
      };
      this.misc.presentLoading();
      this.api.post(src_environments_environment__WEBPACK_IMPORTED_MODULE_2__.changePasswordByEmail + '?email=' + this.email + "&password=" + values.password + "&confirm_password=" + values.confirmPassword, dataToSend).then(result => {
        if ((result === null || result === void 0 ? void 0 : result.status) === 200) {
          this.router.navigate(['/login']);
          this.misc.showToast(1, result === null || result === void 0 ? void 0 : result.data);
        } else {
          this.misc.showToast(0, result === null || result === void 0 ? void 0 : result.data);
        }
        this.misc.closePresentLoading();
      });
    }
  }
}, _OtpPage.ctorParameters = () => [{
  type: _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormBuilder
}, {
  type: _angular_router__WEBPACK_IMPORTED_MODULE_6__.Router
}, {
  type: _services_api_api_service__WEBPACK_IMPORTED_MODULE_3__.ApiService
}, {
  type: _services_misc_misc_service__WEBPACK_IMPORTED_MODULE_4__.MiscService
}], _OtpPage);
OtpPage = (0,tslib__WEBPACK_IMPORTED_MODULE_7__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_8__.Component)({
  selector: 'app-otp',
  template: _otp_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
  styles: [(_otp_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default())]
})], OtpPage);


/***/ }),

/***/ 11044:
/*!**********************************************!*\
  !*** ./src/app/otp/otp.page.scss?ngResource ***!
  \**********************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 53142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ 35950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `ion-content {
  --background: var(--ion-color-primary-contrast) !important;
}
ion-content .form-group {
  text-align: center;
}
ion-content .form-row form {
  position: relative;
  padding: 35px 28px 0;
}
ion-content .form-row form ion-item {
  --border-width: 0;
  --border-style: unset;
  --background: var(--ion-color-primary-contrast);
  --inner-padding-end: 0px;
  --inner-padding-start: 0px;
  --padding-start: 0;
}
ion-content .form-row form ion-item img {
  position: absolute;
  left: 18px;
  top: 26px;
}
ion-content .form-row form ion-item ion-input {
  --background: transparent;
  --padding-start: 50px;
  --padding-end: 25px;
  margin-top: 10px;
  --color: var(--ion-color-warning-contrast);
  font-weight: 500;
  font-family: var(--font--PM);
  --placeholder-color: var(--ion-color-warning-contrast);
  --placeholder-opacity: 0.4;
  height: 52px;
  border: 1px solid var(--ion-input-border);
  border-radius: 50px;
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
}
ion-footer p.signup {
  font-family: var(--font-IR);
  font-size: 14px;
  line-height: 17px;
  text-align: center;
  color: #000000;
  margin-top: 0;
  margin-bottom: 18px;
}
ion-footer p.signup span.highlight {
  color: var(--ion-primary-color-3);
}`, "",{"version":3,"sources":["webpack://./src/app/otp/otp.page.scss"],"names":[],"mappings":"AAAA;EACI,0DAAA;AACJ;AACI;EACI,kBAAA;AACR;AAGQ;EACI,kBAAA;EACA,oBAAA;AADZ;AAGY;EACI,iBAAA;EACA,qBAAA;EACA,+CAAA;EACA,wBAAA;EACA,0BAAA;EACA,kBAAA;AADhB;AAGgB;EACI,kBAAA;EACA,UAAA;EACA,SAAA;AADpB;AAIgB;EACI,yBAAA;EACA,qBAAA;EACA,mBAAA;EACA,gBAAA;EACA,0CAAA;EACA,gBAAA;EACA,4BAAA;EACA,sDAAA;EACA,0BAAA;EACA,YAAA;EACA,yCAAA;EACA,mBAAA;AAFpB;;AAUA;EACI,sBAAA;EACA,kBAAA;EACA,mDAAA;AAPJ;AASI;EACI,WAAA;EACA,gBAAA;EACA,2BAAA;EACA,kBAAA;EACA,eAAA;EACA,iBAAA;EACA,kBAAA;EACA,wCAAA;EACA,YAAA;EACA,wCAAA;EACA,qBAAA;AAPR;AAUI;EACI,2BAAA;EACA,eAAA;EACA,iBAAA;EACA,kBAAA;EACA,cAAA;EACA,aAAA;EACA,mBAAA;AARR;AAUQ;EACI,iCAAA;AARZ","sourcesContent":["ion-content {\n    --background: var(--ion-color-primary-contrast) !important;\n\n    .form-group {\n        text-align: center;\n    }\n\n    .form-row {\n        form {\n            position: relative;\n            padding: 35px 28px 0;\n\n            ion-item {\n                --border-width: 0;\n                --border-style: unset;\n                --background: var(--ion-color-primary-contrast);\n                --inner-padding-end: 0px;\n                --inner-padding-start: 0px;\n                --padding-start: 0;\n\n                img {\n                    position: absolute;\n                    left: 18px;\n                    top: 26px;\n                }\n\n                ion-input {\n                    --background: transparent;\n                    --padding-start: 50px;\n                    --padding-end: 25px;\n                    margin-top: 10px;\n                    --color: var(--ion-color-warning-contrast);\n                    font-weight: 500;\n                    font-family: var(--font--PM);\n                    --placeholder-color: var(--ion-color-warning-contrast);\n                    --placeholder-opacity: 0.4;\n                    height: 52px;\n                    border: 1px solid var(--ion-input-border);\n                    border-radius: 50px;\n                }\n            }\n\n        }\n    }\n}\n\nion-footer {\n    padding: 0px 12px 15px;\n    text-align: center;\n    background-color:  var(--ion-color-primary-contrast);\n\n    ion-button {\n        width: 100%;\n        margin-top: 15px;\n        font-family: var(--font-IB);\n        font-style: normal;\n        font-size: 14px;\n        line-height: 17px;\n        text-align: center;\n        color: var(--ion-color-primary-contrast);\n        height: 41px;\n        --background: var(--ion-primary-color-3);\n        --border-radius: 10px;\n    }\n\n    p.signup {\n        font-family: var(--font-IR);\n        font-size: 14px;\n        line-height: 17px;\n        text-align: center;\n        color: #000000;\n        margin-top: 0;\n        margin-bottom: 18px;\n\n        span.highlight {\n            color: var(--ion-primary-color-3);\n        }\n    }\n\n    // .footer-border {\n    //     background: var(--ion-footer-border);\n    //     border-radius: 2.5px;\n    //     position: absolute;\n    //     bottom: 0;\n    //     width: 152px;\n    //     height: 5px;\n    //     left: 50%;\n    //     transform: translateX(-50%);\n    // }\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 29552:
/*!**********************************************!*\
  !*** ./src/app/otp/otp.page.html?ngResource ***!
  \**********************************************/
/***/ ((module) => {

"use strict";
module.exports = "<ion-header>\n  <app-header [headerName]=\"['Reset Password']\"></app-header>\n</ion-header>\n\n<ion-content>\n  <ion-row class=\"form-row\">\n    <ion-col size=\"12\">\n      <div class=\"form-group\">\n        <form [formGroup]=\"validations_form\">\n          <ion-item>\n            <img src=\"assets/images/envelope.svg\" class=\"envelope\" alt=\"\" />\n            <ion-input\n              type=\"number\"\n              placeholder=\"OTP\"\n              formControlName=\"otp\"\n            ></ion-input>\n          </ion-item>\n          <div class=\"inputHelpText\">\n            <ng-container *ngFor=\"let validation of validation_messages.otp\">\n              <div\n                class=\"error-message\"\n                *ngIf=\"validations_form.get('otp').hasError(validation.type) && (validations_form.get('otp').dirty || validations_form.get('otp').touched)\"\n              >\n                {{validation.message}}\n              </div>\n            </ng-container>\n          </div>\n          <ion-item>\n            <img src=\"assets/images/key.svg\" class=\"key\" alt=\"\" />\n            <ion-input\n              type=\"password\"\n              placeholder=\"Password\"\n              formControlName=\"password\"\n            ></ion-input>\n          </ion-item>\n          <div class=\"inputHelpText\">\n            <ng-container *ngFor=\"let validation of validation_messages.password\">\n              <div\n                class=\"error-message\"\n                *ngIf=\"validations_form.get('password').hasError(validation.type) && (validations_form.get('password').dirty || validations_form.get('password').touched)\"\n              >\n                {{validation.message}}\n              </div>\n            </ng-container>\n          </div>\n          <ion-item>\n            <img src=\"assets/images/key.svg\" class=\"key\" alt=\"\" />\n            <ion-input\n              type=\"password\"\n              placeholder=\"Confirm Password\"\n              formControlName=\"confirmPassword\"\n            ></ion-input>\n          </ion-item>\n          <div class=\"inputHelpText\">\n            <ng-container *ngFor=\"let validation of validation_messages.confirmPassword\">\n              <div\n                class=\"error-message\"\n                *ngIf=\"validations_form.get('confirmPassword').hasError(validation.type) && (validations_form.get('confirmPassword').dirty || validations_form.get('confirmPassword').touched)\"\n              >\n                {{validation.message}}\n              </div>\n            </ng-container>\n          </div>\n        </form>\n      </div>\n    </ion-col>\n  </ion-row>\n</ion-content>\n<ion-footer class=\"ion-no-border\">\n  <ion-row>\n    <ion-col>\n      <ion-button\n        [disabled]=\"!validations_form.valid\"\n        (click)=\"onSubmit(validations_form.value)\"\n        >Submit</ion-button>\n      <div class=\"footer-border\"></div>\n    </ion-col>\n  </ion-row>\n</ion-footer>\n";

/***/ })

}]);
//# sourceMappingURL=src_app_otp_otp_module_ts.js.map