(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_login_login_module_ts"],{

/***/ 41122:
/*!***********************************************!*\
  !*** ./src/app/login/login-routing.module.ts ***!
  \***********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   LoginPageRoutingModule: () => (/* binding */ LoginPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var _login_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./login.page */ 49444);




const routes = [{
  path: '',
  component: _login_page__WEBPACK_IMPORTED_MODULE_0__.LoginPage
}];
let LoginPageRoutingModule = class LoginPageRoutingModule {};
LoginPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
  imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
  exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule]
})], LoginPageRoutingModule);


/***/ }),

/***/ 91307:
/*!***************************************!*\
  !*** ./src/app/login/login.module.ts ***!
  \***************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   LoginPageModule: () => (/* binding */ LoginPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/common */ 60316);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @ionic/angular */ 37401);
/* harmony import */ var _login_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./login-routing.module */ 41122);
/* harmony import */ var _login_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./login.page */ 49444);
/* harmony import */ var _components_components_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../components/components.module */ 55553);








let LoginPageModule = class LoginPageModule {};
LoginPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.NgModule)({
  imports: [_angular_common__WEBPACK_IMPORTED_MODULE_5__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonicModule, _login_routing_module__WEBPACK_IMPORTED_MODULE_0__.LoginPageRoutingModule, _components_components_module__WEBPACK_IMPORTED_MODULE_2__.ComponentsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.ReactiveFormsModule],
  declarations: [_login_page__WEBPACK_IMPORTED_MODULE_1__.LoginPage]
})], LoginPageModule);


/***/ }),

/***/ 49444:
/*!*************************************!*\
  !*** ./src/app/login/login.page.ts ***!
  \*************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   LoginPage: () => (/* binding */ LoginPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _login_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./login.page.html?ngResource */ 50856);
/* harmony import */ var _login_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./login.page.scss?ngResource */ 32372);
/* harmony import */ var _login_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_login_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ionic/angular */ 3920);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 37401);
/* harmony import */ var _services_authentication_authentication_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../services/authentication/authentication.service */ 42059);
/* harmony import */ var _services_misc_misc_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../services/misc/misc.service */ 25399);
var _LoginPage;









let LoginPage = (_LoginPage = class LoginPage {
  constructor(formBuilder, loadingController, authenticationService, router, misc) {
    this.formBuilder = formBuilder;
    this.loadingController = loadingController;
    this.authenticationService = authenticationService;
    this.router = router;
    this.misc = misc;
    this.passwordType = 'password';
  }
  ngOnInit() {
    this.validations_form = this.formBuilder.group({
      email: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl('', _angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.compose([_angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.pattern('^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+.[a-zA-Z0-9-.]+$')])),
      password: new _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControl('', _angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.compose([_angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.required]))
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
      }]
    };
  }
  onSubmit(values) {
    var device_token = localStorage.getItem('device_token');
    if (values.email && values.password) {
      var dataToSend = {
        username: values.email,
        password: values.password,
        device_type: (0,_ionic_angular__WEBPACK_IMPORTED_MODULE_5__.isPlatform)("android") ? "android" : (0,_ionic_angular__WEBPACK_IMPORTED_MODULE_5__.isPlatform)("ios") ? "ios" : "web",
        device_token: device_token,
        device_id: localStorage.getItem('device_id') || "123"
      };
      // console.log("here",dataToSend)
      this.misc.presentLoading();
      this.authenticationService.login(dataToSend).then(result => {
        if (result.status == 200) {
          this.misc.closePresentLoading();
          this.misc.showToast(1, 'Login Successfully');
          this.router.navigate(['/dashboard']);
        } else {
          this.misc.closePresentLoading();
          this.misc.showToast(0, result.data);
        }
      }).catch(error => {
        this.misc.closePresentLoading();
        this.misc.showToast(0, error);
      });
    } else {
      this.misc.showToast(0, 'Please fill the required fields');
    }
  }
}, _LoginPage.ctorParameters = () => [{
  type: _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormBuilder
}, {
  type: _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.LoadingController
}, {
  type: _services_authentication_authentication_service__WEBPACK_IMPORTED_MODULE_2__.AuthenticationService
}, {
  type: _angular_router__WEBPACK_IMPORTED_MODULE_7__.Router
}, {
  type: _services_misc_misc_service__WEBPACK_IMPORTED_MODULE_3__.MiscService
}], _LoginPage);
LoginPage = (0,tslib__WEBPACK_IMPORTED_MODULE_8__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_9__.Component)({
  selector: 'app-login',
  template: _login_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
  styles: [(_login_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default())]
})], LoginPage);


/***/ }),

/***/ 32372:
/*!**************************************************!*\
  !*** ./src/app/login/login.page.scss?ngResource ***!
  \**************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 53142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ 35950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `ion-content {
  --padding-bottom:0px;
}
ion-content ion-row.headerRow {
  background-image: url('about-banner.png');
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;
  height: 100vh;
}
ion-content ion-row.headerRow .sign-header {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  text-align: center;
}
ion-content ion-row.headerRow .sign-header div h3 {
  font-family: var(--font-SM);
  font-style: normal;
  font-size: 24px;
  line-height: 32px;
  text-align: center;
  color: var(--ion-color-secondary-contrast);
  padding-top: 20px;
}
ion-content ion-row.headerRow .sign-header div p {
  color: var(--ion-color-secondary-contrast);
  font-size: 14px;
  line-height: 22px;
  padding: 10px 66px;
}
ion-content .form-row {
  position: absolute;
  left: 0%;
  right: 0%;
  top: 210px;
}
ion-content .form-row .form-group {
  text-align: center;
}
ion-content .form-row .form-group form {
  position: relative;
  padding: 10px 15px;
}
ion-content .form-row .form-group form .lable {
  display: flex;
  text-align: start;
  font-size: 14px;
  line-height: 20px;
  color: var(--ion-login-primary);
  font-family: var(--font-SM);
  padding-bottom: 6px;
  padding-top: 20px;
}
ion-content .form-row .form-group form .lable span {
  color: var(--ion-login-secondary);
}
ion-content .form-row .form-group form ion-item {
  --border-width: 0;
  --border-style: unset;
  --background: transparent;
  --inner-padding-end: 0px;
  --inner-padding-start: 0px;
  --padding-start: 0;
}
ion-content .form-row .form-group form ion-item img.envelope {
  position: absolute;
  left: 18px;
  z-index: 999;
}
ion-content .form-row .form-group form ion-item img.key {
  position: absolute;
  left: 18px;
  z-index: 999;
}
ion-content .form-row .form-group form ion-item ion-input {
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
ion-content .form-row .form-group form p.forget {
  text-align: right;
  font-family: var(--font-SM);
  font-size: 14px;
  line-height: 20px;
  text-align: right;
  color: var(--ion-forget-color);
}

ion-checkbox {
  --size: 22px;
  --background-checked: #009CCB;
  margin-inline: 0px 10px;
}

.check-box ion-label {
  font-size: 14px;
  line-height: 20px;
  font-family: var(--font-SM);
}

ion-checkbox::part(container) {
  border-radius: 6px;
  border: 2px solid #009CCB;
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
  font-size: 14px;
  line-height: 17px;
  text-align: center;
  color: #000000;
  margin-top: 0;
  margin-bottom: 18px;
  padding-top: 2px;
  font-family: var(--font-SM);
}
p.signup span.highlight {
  color: var(--ion-primary-color-3);
  font-family: var(--font-SB);
}

.forgot-password {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.loginLogo {
  height: 75px;
  border-radius: 10px;
}`, "",{"version":3,"sources":["webpack://./src/app/login/login.page.scss"],"names":[],"mappings":"AAAA;EACI,oBAAA;AACJ;AAAI;EACI,yCAAA;EACA,2BAAA;EACA,4BAAA;EACA,sBAAA;EACA,aAAA;AAER;AACY;EACI,aAAA;EACA,mBAAA;EACA,uBAAA;EACA,sBAAA;EACA,kBAAA;AAChB;AAGoB;EACI,2BAAA;EACA,kBAAA;EACA,eAAA;EACA,iBAAA;EACA,kBAAA;EACA,0CAAA;EACA,iBAAA;AADxB;AAIoB;EACI,0CAAA;EACA,eAAA;EACA,iBAAA;EACA,kBAAA;AAFxB;AAWI;EACI,kBAAA;EACA,QAAA;EACA,SAAA;EACA,UAAA;AATR;AAWQ;EACI,kBAAA;AATZ;AAWY;EACI,kBAAA;EACA,kBAAA;AAThB;AAWgB;EACI,aAAA;EACA,iBAAA;EACA,eAAA;EACA,iBAAA;EACA,+BAAA;EACA,2BAAA;EACA,mBAAA;EACA,iBAAA;AATpB;AAWoB;EACI,iCAAA;AATxB;AAagB;EACI,iBAAA;EACA,qBAAA;EACA,yBAAA;EACA,wBAAA;EACA,0BAAA;EACA,kBAAA;AAXpB;AAaoB;EACI,kBAAA;EACA,UAAA;EACA,YAAA;AAXxB;AAcoB;EACI,kBAAA;EACA,UAAA;EACA,YAAA;AAZxB;AAeoB;EACI,+CAAA;EACA,qBAAA;EACA,mBAAA;EACA,0CAAA;EACA,gBAAA;EACA,4BAAA;EACA,sDAAA;EACA,0BAAA;EACA,YAAA;EACA,kBAAA;EACA,4CAAA;AAbxB;AAiBgB;EACI,iBAAA;EACA,2BAAA;EACA,eAAA;EACA,iBAAA;EACA,iBAAA;EACA,8BAAA;AAfpB;;AAsBA;EACI,YAAA;EACA,6BAAA;EACA,uBAAA;AAnBJ;;AAwBI;EACI,eAAA;EACA,iBAAA;EACA,2BAAA;AArBR;;AAyBA;EACI,kBAAA;EACA,yBAAA;AAtBJ;;AA2BA;EACI,uBAAA;EACA,qCAAA;EACA,2BAAA;EACA,4BAAA;EACA,sBAAA;AAxBJ;;AA2BA;EACI,WAAA;EACA,gBAAA;EACA,kBAAA;EACA,eAAA;EACA,iBAAA;EACA,kBAAA;EACA,wCAAA;EACA,YAAA;EACA,wCAAA;EACA,+BAAA;EACA,qBAAA;AAxBJ;;AA2BA;EACI,qBAAA;AAxBJ;;AA2BA;EACI,eAAA;EACA,iBAAA;EACA,kBAAA;EACA,cAAA;EACA,aAAA;EACA,mBAAA;EACA,gBAAA;EACA,2BAAA;AAxBJ;AA0BI;EACI,iCAAA;EACA,2BAAA;AAxBR;;AA4BA;EACI,aAAA;EACA,mBAAA;EACA,8BAAA;AAzBJ;;AAsCA;EACI,YAAA;EACA,mBAAA;AAnCJ","sourcesContent":["ion-content {\n    --padding-bottom:0px;\n    ion-row.headerRow {\n        background-image: url(../../assets/images/about-banner.png);\n        background-position: center;\n        background-repeat: no-repeat;\n        background-size: cover;\n        height: 100vh;\n\n\n            .sign-header {\n                display: flex;\n                align-items: center;\n                justify-content: center;\n                flex-direction: column;\n                text-align: center;\n\n                div {\n\n                    h3 {\n                        font-family: var(--font-SM);\n                        font-style: normal;\n                        font-size: 24px;\n                        line-height: 32px;\n                        text-align: center;\n                        color: var(--ion-color-secondary-contrast);\n                        padding-top: 20px;\n                    }\n\n                    p {\n                        color: var(--ion-color-secondary-contrast);\n                        font-size: 14px;\n                        line-height: 22px;\n                        padding: 10px 66px;\n                    }\n                }\n    \n\n\n        }\n    }\n\n    .form-row {\n        position: absolute;\n        left: 0%;\n        right: 0%;\n        top: 210px;\n\n        .form-group {\n            text-align: center;\n\n            form {\n                position: relative;\n                padding: 10px 15px;\n\n                .lable {\n                    display: flex;\n                    text-align: start;\n                    font-size: 14px;\n                    line-height: 20px;\n                    color: var(--ion-login-primary);\n                    font-family: var(--font-SM);\n                    padding-bottom: 6px;\n                    padding-top: 20px;\n\n                    span {\n                        color: var(--ion-login-secondary);\n                    }\n                }\n\n                ion-item {\n                    --border-width: 0;\n                    --border-style: unset;\n                    --background: transparent;\n                    --inner-padding-end: 0px;\n                    --inner-padding-start: 0px;\n                    --padding-start: 0;\n\n                    img.envelope {\n                        position: absolute;\n                        left: 18px;\n                        z-index: 999;\n                    }\n\n                    img.key {\n                        position: absolute;\n                        left: 18px;\n                        z-index: 999;\n                    }\n\n                    ion-input {\n                        --background: var(--ion-color-primary-contrast);\n                        --padding-start: 50px;\n                        --padding-end: 25px;\n                        --color: var(--ion-color-warning-contrast);\n                        font-weight: 500;\n                        font-family: var(--font--PM);\n                        --placeholder-color: var(--ion-color-warning-contrast);\n                        --placeholder-opacity: 0.4;\n                        height: 52px;\n                        border-radius: 8px;\n                        border: 1px solid var(--ion-secondary-color)\n                    }\n                }\n\n                p.forget {\n                    text-align: right;\n                    font-family: var(--font-SM);\n                    font-size: 14px;\n                    line-height: 20px;\n                    text-align: right;\n                    color: var(--ion-forget-color);\n                }\n            }\n        }\n    }\n}\n\nion-checkbox {\n    --size: 22px;\n    --background-checked: #009CCB;\n    margin-inline: 0px 10px;\n\n}\n\n.check-box {\n    ion-label {\n        font-size: 14px;\n        line-height: 20px;\n        font-family: var(--font-SM);\n    }\n}\n\nion-checkbox::part(container) {\n    border-radius: 6px;\n    border: 2px solid #009CCB;\n}\n\n\n\nion-footer {\n    padding: 54px 12px 15px;\n    background-image: url(../../assets/images/Gradient.png);\n    background-position: center;\n    background-repeat: no-repeat;\n    background-size: cover;\n}\n\nion-button {\n    width: 100%;\n    margin-top: 15px;\n    font-style: normal;\n    font-size: 14px;\n    line-height: 17px;\n    text-align: center;\n    color: var(--ion-color-primary-contrast);\n    height: 41px;\n    --background: var(--ion-primary-color-3);\n    --background-activated: #009CCB;\n    --border-radius: 10px;\n}\n\n.bottom-btn {\n    padding: 0px 16px 8px;\n}\n\np.signup {\n    font-size: 14px;\n    line-height: 17px;\n    text-align: center;\n    color: #000000;\n    margin-top: 0;\n    margin-bottom: 18px;\n    padding-top: 2px;\n    font-family: var(--font-SM);\n\n    span.highlight {\n        color: var(--ion-primary-color-3);\n        font-family: var(--font-SB);\n    }\n}\n\n.forgot-password {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n}\n\n// .footer-border {\n//     background: var(--ion-input-color);\n//     border-radius: 2.5px;\n//     position: absolute;\n//     bottom: 10px;\n//     width: 134px;\n//     height: 5px;\n//     left: 50%;\n//     transform: translateX(-50%);\n// }\n.loginLogo{\n    height: 75px;\n    border-radius: 10px;\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 50856:
/*!**************************************************!*\
  !*** ./src/app/login/login.page.html?ngResource ***!
  \**************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<ion-content>\n  <ion-row class=\"headerRow\">\n    <ion-col size=\"12\" class=\"sign-header\">\n      <div>\n        <img src=\"assets/images/siliconvalley.jpeg\" alt=\"\" class=\"loginLogo\"/>\n        <h3 class=\"ion-no-margin\">The Synergy Report</h3>\n        <p class=\"ion-no-margin\">Welcome back! </p>\n      </div>\n    </ion-col>\n  </ion-row>\n</ion-content>\n\n  <!-- <ion-row class=\"form-row\">\n    <ion-col size=\"12\">\n      <div class=\"form-group\">\n        <form [formGroup]=\"validations_form\">\n          <label class=\"lable\">Email Id<span>&nbsp;*</span></label>\n          <ion-item>\n            <img src=\"assets/icon/envelope.png\" class=\"envelope\" alt=\"\" />\n            <ion-input type=\"email\" placeholder=\"Email Address*\" formControlName=\"email\"></ion-input>\n          </ion-item>\n          <div class=\"inputHelpText\">\n            <ng-container *ngFor=\"let validation of validation_messages.email\">\n              <div class=\"error-message\"\n                *ngIf=\"validations_form.get('email').hasError(validation.type) && (validations_form.get('email').dirty || validations_form.get('email').touched)\">\n                {{validation.message}}\n              </div>\n            </ng-container>\n          </div>\n          <label class=\"lable\">Password<span>&nbsp;*</span></label>\n          <ion-item>\n            <img src=\"assets/icon/key.png\" class=\"key\" alt=\"\" />\n            <ion-input [type]=\"passwordType\" placeholder=\"Password*\" formControlName=\"password\"></ion-input>\n          </ion-item>\n          <div class=\"inputHelpText\">\n            <ng-container *ngFor=\"let validation of validation_messages.password\">\n              <div class=\"error-message\"\n                *ngIf=\"validations_form.get('password').hasError(validation.type) && (validations_form.get('password').dirty || validations_form.get('password').touched)\">\n                {{validation.message}}\n              </div>\n            </ng-container>\n          </div>\n          <div class=\"forgot-password\">\n            <ion-item class=\"check-box\">\n              <ion-checkbox slot=\"start\"></ion-checkbox>\n              <ion-label>Remember</ion-label>\n            </ion-item>\n            <p class=\"forget\" [routerLink]=\"['/forget-password']\">\n              Forgot password?\n            </p>\n          </div>\n        </form>\n      </div>\n    </ion-col>\n    \n    <ion-col class=\"bottom-btn\">\n      <ion-button mode=\"ios\" (click)=\"onSubmit(validations_form.value)\">Log In</ion-button>\n      <p class=\"signup\">\n        Don't have an account?\n        <span class=\"highlight\" [routerLink]=\"['/sign-up']\">Sign Up</span>\n      </p>\n    </ion-col>\n  </ion-row> -->\n\n\n<!-- </ion-content>\n<ion-footer class=\"ion-no-border\">\n  <div class=\"footer-border\"></div>\n</ion-footer> -->";

/***/ })

}]);
//# sourceMappingURL=src_app_login_login_module_ts.js.map