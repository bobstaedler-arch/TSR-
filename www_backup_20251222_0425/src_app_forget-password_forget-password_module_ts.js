(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_forget-password_forget-password_module_ts"],{

/***/ 18810:
/*!*******************************************************************!*\
  !*** ./src/app/forget-password/forget-password-routing.module.ts ***!
  \*******************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ForgetPasswordPageRoutingModule: () => (/* binding */ ForgetPasswordPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var _forget_password_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./forget-password.page */ 57484);




const routes = [{
  path: '',
  component: _forget_password_page__WEBPACK_IMPORTED_MODULE_0__.ForgetPasswordPage
}];
let ForgetPasswordPageRoutingModule = class ForgetPasswordPageRoutingModule {};
ForgetPasswordPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
  imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
  exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule]
})], ForgetPasswordPageRoutingModule);


/***/ }),

/***/ 46851:
/*!***********************************************************!*\
  !*** ./src/app/forget-password/forget-password.module.ts ***!
  \***********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ForgetPasswordPageModule: () => (/* binding */ ForgetPasswordPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/common */ 60316);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @ionic/angular */ 37401);
/* harmony import */ var _forget_password_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./forget-password-routing.module */ 18810);
/* harmony import */ var _forget_password_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./forget-password.page */ 57484);
/* harmony import */ var _components_components_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../components/components.module */ 55553);








let ForgetPasswordPageModule = class ForgetPasswordPageModule {};
ForgetPasswordPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.NgModule)({
  imports: [_angular_common__WEBPACK_IMPORTED_MODULE_5__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonicModule, _forget_password_routing_module__WEBPACK_IMPORTED_MODULE_0__.ForgetPasswordPageRoutingModule, _components_components_module__WEBPACK_IMPORTED_MODULE_2__.ComponentsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.ReactiveFormsModule],
  declarations: [_forget_password_page__WEBPACK_IMPORTED_MODULE_1__.ForgetPasswordPage]
})], ForgetPasswordPageModule);


/***/ }),

/***/ 57484:
/*!*********************************************************!*\
  !*** ./src/app/forget-password/forget-password.page.ts ***!
  \*********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ForgetPasswordPage: () => (/* binding */ ForgetPasswordPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _forget_password_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./forget-password.page.html?ngResource */ 86312);
/* harmony import */ var _forget_password_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./forget-password.page.scss?ngResource */ 95500);
/* harmony import */ var _forget_password_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_forget_password_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @ionic/angular */ 37401);
/* harmony import */ var src_environments_environment__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/environments/environment */ 45312);
/* harmony import */ var _services_api_api_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../services/api/api.service */ 46929);
/* harmony import */ var _services_authentication_authentication_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../services/authentication/authentication.service */ 42059);
/* harmony import */ var _services_misc_misc_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../services/misc/misc.service */ 25399);
var _ForgetPasswordPage;











let ForgetPasswordPage = (_ForgetPasswordPage = class ForgetPasswordPage {
  constructor(formBuilder, authenticationService, loadingController, router, api, misc) {
    this.formBuilder = formBuilder;
    this.authenticationService = authenticationService;
    this.loadingController = loadingController;
    this.router = router;
    this.api = api;
    this.misc = misc;
  }
  ngOnInit() {
    this.validations_form = this.formBuilder.group({
      email: new _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormControl('', _angular_forms__WEBPACK_IMPORTED_MODULE_6__.Validators.compose([_angular_forms__WEBPACK_IMPORTED_MODULE_6__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.Validators.pattern('^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+.[a-zA-Z0-9-.]+$')]))
    });
    this.validation_messages = {
      email: [{
        type: 'required',
        message: 'Email is required.'
      }, {
        type: 'pattern',
        message: 'Please match the requested format.'
      }]
    };
  }
  onSubmit(values) {
    if (values.email) {
      var dataToSend = {
        email: values.email
      };
      this.misc.presentLoading();
      this.api.post(src_environments_environment__WEBPACK_IMPORTED_MODULE_2__.forgetPassword + '?email=' + values.email, dataToSend).then(result => {
        if ((result === null || result === void 0 ? void 0 : result.status) === 200) {
          const navigationExtras = {
            state: {
              otp: result.data.otp,
              email: values.email
            }
          };
          this.router.navigate(['/otp'], navigationExtras);
        } else {
          this.misc.showToast(0, result === null || result === void 0 ? void 0 : result.data);
        }
        this.misc.closePresentLoading();
      });
    }
  }
}, _ForgetPasswordPage.ctorParameters = () => [{
  type: _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormBuilder
}, {
  type: _services_authentication_authentication_service__WEBPACK_IMPORTED_MODULE_4__.AuthenticationService
}, {
  type: _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.LoadingController
}, {
  type: _angular_router__WEBPACK_IMPORTED_MODULE_8__.Router
}, {
  type: _services_api_api_service__WEBPACK_IMPORTED_MODULE_3__.ApiService
}, {
  type: _services_misc_misc_service__WEBPACK_IMPORTED_MODULE_5__.MiscService
}], _ForgetPasswordPage);
ForgetPasswordPage = (0,tslib__WEBPACK_IMPORTED_MODULE_9__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_10__.Component)({
  selector: 'app-forget-password',
  template: _forget_password_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
  styles: [(_forget_password_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default())]
})], ForgetPasswordPage);


/***/ }),

/***/ 95500:
/*!**********************************************************************!*\
  !*** ./src/app/forget-password/forget-password.page.scss?ngResource ***!
  \**********************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 53142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ 35950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.header-section {
  background: transparent;
  position: absolute;
}
.header-section ion-col {
  padding: 45px 0px 0px 20px;
}
.header-section ion-col ion-back-button.backicon {
  font-family: var(--font-IR);
  font-size: 15px;
  line-height: 19px;
  color: var(--ion-color-primary-contrast);
  --icon-padding-end: 10px;
  --icon-padding-start: 0px;
}
.header-section ion-col ion-back-button.button-text.sc-ion-back-button-ios {
  display: none;
}

ion-content ion-row.headerRow {
  background-image: url('background.png');
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;
  height: 387px;
}
ion-content ion-row.headerRow ion-col .sign-header {
  text-align: center;
  margin-top: 40px;
}
ion-content ion-row.headerRow ion-col .sign-header h3 {
  font-family: var(--font-SM);
  font-style: normal;
  font-size: 24px;
  line-height: 32px;
  text-align: center;
  color: var(--ion-color-secondary-contrast);
  padding-top: 20px;
}
ion-content ion-row.headerRow ion-col .sign-header p {
  color: var(--ion-color-secondary-contrast);
  font-size: 14px;
  line-height: 22px;
  padding: 10px 66px;
}
ion-content .form-group {
  text-align: center;
}
ion-content .form-row {
  position: absolute;
  left: 0%;
  right: 0%;
  top: 210px;
}
ion-content .form-row form {
  position: relative;
  padding: 10px 15px;
}
ion-content .form-row form .lable {
  display: flex;
  text-align: start;
  font-size: 14px;
  line-height: 20px;
  color: var(--ion-login-primary);
  font-family: var(--font-SM);
  padding-bottom: 6px;
  padding-top: 20px;
}
ion-content .form-row form ion-item {
  --border-width: 0;
  --border-style: unset;
  --background: transparent;
  --inner-padding-end: 0px;
  --inner-padding-start: 0px;
  --padding-start: 0;
}
ion-content .form-row form ion-item img.envelope {
  position: absolute;
  left: 18px;
  z-index: 999;
}
ion-content .form-row form ion-item ion-input {
  --background: var(--ion-color-primary-contrast);
  --padding-start: 50px;
  --padding-end: 25px;
  --color: var(--ion-color-warning-contrast);
  font-weight: 500;
  font-family: var(--font--PM);
  --placeholder-color: var(--ion-color-warning-contrast);
  --placeholder-opacity: 0.4;
  height: 52px;
  border-radius: 8px;
  border: 1px solid var(--ion-secondary-color);
}

ion-footer {
  padding: 54px 12px 15px;
  background-image: url('Gradient.png');
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;
}

ion-button {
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
  --background-activated: #009CCB;
  --border-radius: 10px;
}

.bottom-btn {
  padding: 0px 16px 8px;
}

p.signup {
  font-family: var(--font-IR);
  font-size: 14px;
  line-height: 17px;
  text-align: center;
  color: #000000;
  margin-top: 0;
  margin-bottom: 18px;
}
p.signup span.highlight {
  color: var(--ion-primary-color-3);
}

.back-login {
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  line-height: 20px;
  font-family: var(--font-SM);
}
.back-login ion-icon {
  padding-right: 5px;
}`, "",{"version":3,"sources":["webpack://./src/app/forget-password/forget-password.page.scss"],"names":[],"mappings":"AAAA;EACI,uBAAA;EACA,kBAAA;AACJ;AACI;EACI,0BAAA;AACR;AAAQ;EACI,2BAAA;EACA,eAAA;EACA,iBAAA;EACA,wCAAA;EACA,wBAAA;EACA,yBAAA;AAEZ;AACQ;EACI,aAAA;AACZ;;AAKI;EACI,uCAAA;EACA,2BAAA;EACA,4BAAA;EACA,sBAAA;EACA,aAAA;AAFR;AAKY;EACI,kBAAA;EACA,gBAAA;AAHhB;AAKgB;EACI,2BAAA;EACA,kBAAA;EACA,eAAA;EACA,iBAAA;EACA,kBAAA;EACA,0CAAA;EACA,iBAAA;AAHpB;AAMgB;EACI,0CAAA;EACA,eAAA;EACA,iBAAA;EACA,kBAAA;AAJpB;AAWI;EACI,kBAAA;AATR;AAYI;EACI,kBAAA;EACA,QAAA;EACA,SAAA;EACA,UAAA;AAVR;AAYQ;EACI,kBAAA;EACA,kBAAA;AAVZ;AAYY;EACI,aAAA;EACA,iBAAA;EACA,eAAA;EACA,iBAAA;EACA,+BAAA;EACA,2BAAA;EACA,mBAAA;EACA,iBAAA;AAVhB;AAcY;EACI,iBAAA;EACA,qBAAA;EACA,yBAAA;EACA,wBAAA;EACA,0BAAA;EACA,kBAAA;AAZhB;AAcgB;EACI,kBAAA;EACA,UAAA;EACA,YAAA;AAZpB;AAegB;EACI,+CAAA;EACA,qBAAA;EACA,mBAAA;EACA,0CAAA;EACA,gBAAA;EACA,4BAAA;EACA,sDAAA;EACA,0BAAA;EACA,YAAA;EACA,kBAAA;EACA,4CAAA;AAbpB;;AAqBA;EACI,uBAAA;EACA,qCAAA;EACA,2BAAA;EACA,4BAAA;EACA,sBAAA;AAlBJ;;AAqBA;EACI,WAAA;EACA,gBAAA;EACA,2BAAA;EACA,kBAAA;EACA,eAAA;EACA,iBAAA;EACA,kBAAA;EACA,wCAAA;EACA,YAAA;EACA,wCAAA;EACA,+BAAA;EACA,qBAAA;AAlBJ;;AAqBA;EACI,qBAAA;AAlBJ;;AAqBA;EACI,2BAAA;EACA,eAAA;EACA,iBAAA;EACA,kBAAA;EACA,cAAA;EACA,aAAA;EACA,mBAAA;AAlBJ;AAoBI;EACI,iCAAA;AAlBR;;AAiCA;EACI,aAAA;EACA,mBAAA;EACA,uBAAA;EACA,eAAA;EACA,iBAAA;EACA,2BAAA;AA9BJ;AAgCI;EACI,kBAAA;AA9BR","sourcesContent":[".header-section {\n    background: transparent;\n    position: absolute;\n\n    ion-col {\n        padding:45px 0px 0px 20px;\n        ion-back-button.backicon {\n            font-family: var(--font-IR);\n            font-size: 15px;\n            line-height: 19px;\n            color: var(--ion-color-primary-contrast);\n            --icon-padding-end: 10px;\n            --icon-padding-start: 0px;\n        }\n\n        ion-back-button.button-text.sc-ion-back-button-ios {\n            display: none;\n          }\n    }\n}\n\nion-content {\n    ion-row.headerRow {\n        background-image: url(../../assets/images/background.png);\n        background-position: center;\n        background-repeat: no-repeat;\n        background-size: cover;\n        height: 387px;\n\n        ion-col {\n            .sign-header {\n                text-align: center;\n                margin-top: 40px;\n\n                h3 {\n                    font-family: var(--font-SM);\n                    font-style: normal;\n                    font-size: 24px;\n                    line-height: 32px;\n                    text-align: center;\n                    color: var(--ion-color-secondary-contrast);\n                    padding-top: 20px;\n                }\n\n                p {\n                    color: var(--ion-color-secondary-contrast);\n                    font-size: 14px;\n                    line-height: 22px;\n                    padding: 10px 66px;\n                }\n            }\n\n        }\n    }\n\n    .form-group {\n        text-align: center;\n    }\n\n    .form-row {\n        position: absolute;\n        left: 0%;\n        right: 0%;\n        top: 210px;\n\n        form {\n            position: relative;\n            padding: 10px 15px;\n\n            .lable {\n                display: flex;\n                text-align: start;\n                font-size: 14px;\n                line-height: 20px;\n                color: var(--ion-login-primary);\n                font-family: var(--font-SM);\n                padding-bottom: 6px;\n                padding-top: 20px;\n\n            }\n\n            ion-item {\n                --border-width: 0;\n                --border-style: unset;\n                --background: transparent;\n                --inner-padding-end: 0px;\n                --inner-padding-start: 0px;\n                --padding-start: 0;\n\n                img.envelope {\n                    position: absolute;\n                    left: 18px;\n                    z-index: 999;\n                }\n\n                ion-input {\n                    --background: var(--ion-color-primary-contrast);\n                    --padding-start: 50px;\n                    --padding-end: 25px;\n                    --color: var(--ion-color-warning-contrast);\n                    font-weight: 500;\n                    font-family: var(--font--PM);\n                    --placeholder-color: var(--ion-color-warning-contrast);\n                    --placeholder-opacity: 0.4;\n                    height: 52px;\n                    border-radius: 8px;\n                    border: 1px solid var(--ion-secondary-color)\n                }\n            }\n\n        }\n    }\n}\n\nion-footer {\n    padding: 54px 12px 15px;\n    background-image: url(../../assets/images/Gradient.png);\n    background-position: center;\n    background-repeat: no-repeat;\n    background-size: cover;\n}\n\nion-button {\n    width: 100%;\n    margin-top: 15px;\n    font-family: var(--font-IB);\n    font-style: normal;\n    font-size: 14px;\n    line-height: 17px;\n    text-align: center;\n    color: var(--ion-color-primary-contrast);\n    height: 41px;\n    --background: var(--ion-primary-color-3);\n    --background-activated: #009CCB;\n    --border-radius: 10px;\n}\n\n.bottom-btn {\n    padding: 0px 16px 8px;\n}\n\np.signup {\n    font-family: var(--font-IR);\n    font-size: 14px;\n    line-height: 17px;\n    text-align: center;\n    color: #000000;\n    margin-top: 0;\n    margin-bottom: 18px;\n\n    span.highlight {\n        color: var(--ion-primary-color-3);\n    }\n}\n\n// .footer-border {\n//     background: var(--ion-input-color);\n//     border-radius: 2.5px;\n//     position: absolute;\n//     bottom: 10px;\n//     width: 134px;\n//     height: 5px;\n//     left: 50%;\n//     transform: translateX(-50%);\n// }\n\n.back-login {\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    font-size: 14px;\n    line-height: 20px;\n    font-family: var(--font-SM);\n\n    ion-icon {\n        padding-right: 5px;\n    }\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 86312:
/*!**********************************************************************!*\
  !*** ./src/app/forget-password/forget-password.page.html?ngResource ***!
  \**********************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<ion-header>\n  <ion-row class=\"header-section\">\n    <ion-col class=\"ion-no-padding\">\n      <ion-back-button mode=\"ios\" class=\"backicon\" text=\" \"></ion-back-button>\n    </ion-col>\n  </ion-row>\n</ion-header>\n\n<ion-content>\n  <ion-row class=\"headerRow\">\n    <ion-col size=\"12\">\n      <div class=\"sign-header\">\n        <img src=\"assets/images/logo.png\" alt=\"\" />\n        <h3 class=\"ion-no-margin\">Forgot password?</h3>\n        <p class=\"ion-no-margin\">No worries, We'll send you reset instructions.</p>\n      </div>\n    </ion-col>\n  </ion-row>\n\n  <ion-row class=\"form-row\">\n    <ion-col size=\"12\">\n      <div class=\"form-group\">\n        <form [formGroup]=\"validations_form\">\n          <label class=\"lable\">Email Id</label>\n          <ion-item>\n            <img src=\"assets/icon/envelope.png\" class=\"envelope\" alt=\"\" />\n            <ion-input type=\"email\" placeholder=\"Email\" formControlName=\"email\"></ion-input>\n          </ion-item>\n          <div class=\"inputHelpText\">\n            <ng-container *ngFor=\"let validation of validation_messages.email\">\n              <div class=\"error-message\"\n                *ngIf=\"validations_form.get('email').hasError(validation.type) && (validations_form.get('email').dirty || validations_form.get('email').touched)\">\n                {{validation.message}}\n              </div>\n            </ng-container>\n          </div>\n        </form>\n      </div>\n    </ion-col>\n\n    <ion-col class=\"bottom-btn\">\n      <ion-button [disabled]=\"!validations_form.valid\" (click)=\"onSubmit(validations_form.value)\">Submit</ion-button>\n    </ion-col>\n\n    <ion-col size=\"12\" class=\"back-login\" routerLink=\"/login\">\n      <ion-icon name=\"arrow-back-outline\"></ion-icon> Back to log in\n    </ion-col>\n\n  </ion-row>\n</ion-content>\n\n\n<ion-footer class=\"ion-no-border\">\n  <div class=\"footer-border\"></div>\n</ion-footer>";

/***/ })

}]);
//# sourceMappingURL=src_app_forget-password_forget-password_module_ts.js.map