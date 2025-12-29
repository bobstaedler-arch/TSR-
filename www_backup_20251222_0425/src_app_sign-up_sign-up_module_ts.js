(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_sign-up_sign-up_module_ts"],{

/***/ 35794:
/*!***************************************************!*\
  !*** ./src/app/sign-up/sign-up-routing.module.ts ***!
  \***************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SignUpPageRoutingModule: () => (/* binding */ SignUpPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var _sign_up_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./sign-up.page */ 96500);




const routes = [{
  path: '',
  component: _sign_up_page__WEBPACK_IMPORTED_MODULE_0__.SignUpPage
}];
let SignUpPageRoutingModule = class SignUpPageRoutingModule {};
SignUpPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
  imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
  exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule]
})], SignUpPageRoutingModule);


/***/ }),

/***/ 32667:
/*!*******************************************!*\
  !*** ./src/app/sign-up/sign-up.module.ts ***!
  \*******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SignUpPageModule: () => (/* binding */ SignUpPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 60316);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 37401);
/* harmony import */ var _sign_up_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./sign-up-routing.module */ 35794);
/* harmony import */ var _sign_up_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./sign-up.page */ 96500);







let SignUpPageModule = class SignUpPageModule {};
SignUpPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.NgModule)({
  imports: [_angular_common__WEBPACK_IMPORTED_MODULE_4__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonicModule, _sign_up_routing_module__WEBPACK_IMPORTED_MODULE_0__.SignUpPageRoutingModule, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.ReactiveFormsModule],
  declarations: [_sign_up_page__WEBPACK_IMPORTED_MODULE_1__.SignUpPage]
})], SignUpPageModule);


/***/ }),

/***/ 96500:
/*!*****************************************!*\
  !*** ./src/app/sign-up/sign-up.page.ts ***!
  \*****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SignUpPage: () => (/* binding */ SignUpPage)
/* harmony export */ });
/* harmony import */ var _Volumes_MMWork_repo_silicon_valley_synergy_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _sign_up_page_html_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./sign-up.page.html?ngResource */ 18712);
/* harmony import */ var _sign_up_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./sign-up.page.scss?ngResource */ 47084);
/* harmony import */ var _sign_up_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_sign_up_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @ionic/angular */ 3920);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @ionic/angular */ 37401);
/* harmony import */ var src_environments_environment__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/environments/environment */ 45312);
/* harmony import */ var _services_api_api_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../services/api/api.service */ 46929);
/* harmony import */ var _services_authentication_authentication_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../services/authentication/authentication.service */ 42059);
/* harmony import */ var _services_misc_misc_service__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../services/misc/misc.service */ 25399);

var _SignUpPage;











let SignUpPage = (_SignUpPage = class SignUpPage {
  constructor(formBuilder, loadingController, authenticationService, router, misc, apiService) {
    this.formBuilder = formBuilder;
    this.loadingController = loadingController;
    this.authenticationService = authenticationService;
    this.router = router;
    this.misc = misc;
    this.apiService = apiService;
    this.selectedCountries2 = [];
    this.passwordType = 'password';
    this.roles = [];
  }
  ngOnInit() {
    var _this = this;
    return (0,_Volumes_MMWork_repo_silicon_valley_synergy_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this.validations_form = _this.formBuilder.group({
        first_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_7__.FormControl('', _angular_forms__WEBPACK_IMPORTED_MODULE_7__.Validators.compose([_angular_forms__WEBPACK_IMPORTED_MODULE_7__.Validators.minLength(3), _angular_forms__WEBPACK_IMPORTED_MODULE_7__.Validators.maxLength(50), _angular_forms__WEBPACK_IMPORTED_MODULE_7__.Validators.required])),
        last_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_7__.FormControl('', _angular_forms__WEBPACK_IMPORTED_MODULE_7__.Validators.compose([_angular_forms__WEBPACK_IMPORTED_MODULE_7__.Validators.required])),
        email: new _angular_forms__WEBPACK_IMPORTED_MODULE_7__.FormControl('', _angular_forms__WEBPACK_IMPORTED_MODULE_7__.Validators.compose([_angular_forms__WEBPACK_IMPORTED_MODULE_7__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_7__.Validators.pattern('^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+.[a-zA-Z0-9-.]+$')])),
        password: new _angular_forms__WEBPACK_IMPORTED_MODULE_7__.FormControl('', _angular_forms__WEBPACK_IMPORTED_MODULE_7__.Validators.compose([_angular_forms__WEBPACK_IMPORTED_MODULE_7__.Validators.minLength(8), _angular_forms__WEBPACK_IMPORTED_MODULE_7__.Validators.maxLength(16), _angular_forms__WEBPACK_IMPORTED_MODULE_7__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_7__.Validators.pattern(/^(?=.*[A-Z])(?=.*[!@#\$%\^&\*])(?=.{8,})/)])),
        role: new _angular_forms__WEBPACK_IMPORTED_MODULE_7__.FormControl('', _angular_forms__WEBPACK_IMPORTED_MODULE_7__.Validators.compose([_angular_forms__WEBPACK_IMPORTED_MODULE_7__.Validators.required]))
      });
      _this.validation_messages = {
        email: [{
          type: 'required',
          message: 'Email is required.'
        }, {
          type: 'pattern',
          message: 'Please match the requested format.'
        }],
        first_name: [{
          type: 'minlength',
          message: 'First Name must be at least 3 characters long.'
        }, {
          type: 'maxlength',
          message: 'First Name cannot be more than 50 characters long.'
        }, {
          type: 'required',
          message: 'First Name is required.'
        }],
        last_name: [{
          type: 'minlength',
          message: 'Last Name must be at least 5 characters long.'
        }, {
          type: 'maxlength',
          message: 'Last Name cannot be more than 50 characters long.'
        }, {
          type: 'required',
          message: 'Last Name is required.'
        }],
        role: [{
          type: 'required',
          message: 'Select Your Group.'
        }],
        password: [{
          type: 'minlength',
          message: 'Password must be at least 8 characters long.'
        }, {
          type: 'maxlength',
          message: 'Password cannot be more than 16 characters long.'
        }, {
          type: 'required',
          message: 'Password is required.'
        }, {
          type: 'pattern',
          message: 'Password must be at least one uppercase letter, one lowercase letter, one number and one special character.'
        }]
      };
      var data = yield _this.apiService.get(src_environments_environment__WEBPACK_IMPORTED_MODULE_3__.group);
      _this.roles = data.data;
    })();
  }
  onSubmit(values) {
    if (values.first_name && values.last_name && values.email && values.password && values.role) {
      var device_token = localStorage.getItem('device_token');
      var dataToSend = {
        first_name: values.first_name,
        last_name: values.last_name,
        email: values.email,
        password: values.password,
        role: "user groups",
        device_type: (0,_ionic_angular__WEBPACK_IMPORTED_MODULE_8__.isPlatform)("android") ? "android" : (0,_ionic_angular__WEBPACK_IMPORTED_MODULE_8__.isPlatform)("ios") ? "ios" : "web",
        device_token: device_token,
        device_id: localStorage.getItem('device_id') || 123,
        groups: values.role
      };
      // console.log(device_token)
      // alert(device_token)
      this.misc.presentLoading();
      this.authenticationService.signupUp(dataToSend).then(resp => {
        const result = resp;
        if (result.status == 200) {
          var _result$data;
          this.misc.closePresentLoading();
          this.misc.showToast(1, 'Login Successfully');
          localStorage.setItem('USERTOKEN', result === null || result === void 0 || (_result$data = result.data) === null || _result$data === void 0 ? void 0 : _result$data.token);
          this.router.navigate(['/dashboard']);
        } else {
          this.misc.closePresentLoading();
          this.misc.showToast(0, result === null || result === void 0 ? void 0 : result.data);
        }
      }).catch(error => {
        this.misc.closePresentLoading();
        this.misc.showToast(0, error);
      });
    }
  }
}, _SignUpPage.ctorParameters = () => [{
  type: _angular_forms__WEBPACK_IMPORTED_MODULE_7__.FormBuilder
}, {
  type: _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.LoadingController
}, {
  type: _services_authentication_authentication_service__WEBPACK_IMPORTED_MODULE_5__.AuthenticationService
}, {
  type: _angular_router__WEBPACK_IMPORTED_MODULE_10__.Router
}, {
  type: _services_misc_misc_service__WEBPACK_IMPORTED_MODULE_6__.MiscService
}, {
  type: _services_api_api_service__WEBPACK_IMPORTED_MODULE_4__.ApiService
}], _SignUpPage);
SignUpPage = (0,tslib__WEBPACK_IMPORTED_MODULE_11__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_12__.Component)({
  selector: 'app-sign-up',
  template: _sign_up_page_html_ngResource__WEBPACK_IMPORTED_MODULE_1__,
  styles: [(_sign_up_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_2___default())]
})], SignUpPage);


/***/ }),

/***/ 47084:
/*!******************************************************!*\
  !*** ./src/app/sign-up/sign-up.page.scss?ngResource ***!
  \******************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 53142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ 35950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `ion-content ion-row.headerRow {
  background-image: url('background.png');
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;
  height: 387px;
}
ion-content ion-row.headerRow ion-col .sign-header {
  text-align: center;
  margin-top: 45px;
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
  padding: 10px 50px;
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
ion-content .form-row .form-group form ion-item img.role-key {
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
ion-content .form-row .form-group form ion-item ion-select {
  width: 100%;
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

.bottom-btn {
  padding: 0px 16px 8px;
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

p.signup {
  font-size: 14px;
  line-height: 17px;
  text-align: center;
  color: #000000;
  margin-top: 0;
  margin-bottom: 18px;
  font-family: var(--font-SM);
}
p.signup span.highlight {
  color: var(--ion-primary-color-3);
  font-family: var(--font-SB);
}`, "",{"version":3,"sources":["webpack://./src/app/sign-up/sign-up.page.scss"],"names":[],"mappings":"AACI;EACI,uCAAA;EACA,2BAAA;EACA,4BAAA;EACA,sBAAA;EACA,aAAA;AAAR;AAIY;EACI,kBAAA;EACA,gBAAA;AAFhB;AAIgB;EACI,2BAAA;EACA,kBAAA;EACA,eAAA;EACA,iBAAA;EACA,kBAAA;EACA,0CAAA;EACA,iBAAA;AAFpB;AAKgB;EACI,0CAAA;EACA,eAAA;EACA,iBAAA;EACA,kBAAA;AAHpB;AAUI;EACI,kBAAA;EACA,QAAA;EACA,SAAA;EACA,UAAA;AARR;AAUQ;EACI,kBAAA;AARZ;AAUY;EACI,kBAAA;EACA,kBAAA;AARhB;AAUgB;EACI,aAAA;EACA,iBAAA;EACA,eAAA;EACA,iBAAA;EACA,+BAAA;EACA,2BAAA;EACA,mBAAA;EACA,iBAAA;AARpB;AAUoB;EACI,iCAAA;AARxB;AAYgB;EACI,iBAAA;EACA,qBAAA;EACA,yBAAA;EACA,wBAAA;EACA,0BAAA;EACA,kBAAA;AAVpB;AAYoB;EACI,kBAAA;EACA,UAAA;EACA,YAAA;AAVxB;AAaoB;EACI,kBAAA;EACA,UAAA;EACA,YAAA;AAXxB;AAcoB;EACI,kBAAA;EACA,UAAA;EACA,YAAA;AAZxB;AAeoB;EACI,+CAAA;EACA,qBAAA;EACA,mBAAA;EACA,0CAAA;EACA,gBAAA;EACA,4BAAA;EACA,sDAAA;EACA,0BAAA;EACA,YAAA;EACA,kBAAA;EACA,4CAAA;AAbxB;AAgBoB;EACI,WAAA;EACA,+CAAA;EACA,qBAAA;EACA,mBAAA;EACA,0CAAA;EACA,gBAAA;EACA,4BAAA;EACA,sDAAA;EACA,0BAAA;EACA,YAAA;EACA,kBAAA;EACA,4CAAA;AAdxB;;AAsBA;EACI,uBAAA;EACA,qCAAA;EACA,2BAAA;EACA,4BAAA;EACA,sBAAA;AAnBJ;;AAsBA;EACI,qBAAA;AAnBJ;;AAsBA;EACI,WAAA;EACA,gBAAA;EACA,kBAAA;EACA,eAAA;EACA,iBAAA;EACA,kBAAA;EACA,wCAAA;EACA,YAAA;EACA,wCAAA;EACA,+BAAA;EACA,qBAAA;AAnBJ;;AAsBA;EACI,eAAA;EACA,iBAAA;EACA,kBAAA;EACA,cAAA;EACA,aAAA;EACA,mBAAA;EACA,2BAAA;AAnBJ;AAqBI;EACI,iCAAA;EACA,2BAAA;AAnBR","sourcesContent":["ion-content {\n    ion-row.headerRow {\n        background-image: url(../../assets/images/background.png);\n        background-position: center;\n        background-repeat: no-repeat;\n        background-size: cover;\n        height: 387px;\n\n        ion-col {\n\n            .sign-header {\n                text-align: center;\n                margin-top: 45px;\n\n                h3 {\n                    font-family: var(--font-SM);\n                    font-style: normal;\n                    font-size: 24px;\n                    line-height: 32px;\n                    text-align: center;\n                    color: var(--ion-color-secondary-contrast);\n                    padding-top: 20px;\n                }\n\n                p {\n                    color: var(--ion-color-secondary-contrast);\n                    font-size: 14px;\n                    line-height: 22px;\n                    padding: 10px 50px;\n                }\n            }\n\n        }\n    }\n\n    .form-row {\n        position: absolute;\n        left: 0%;\n        right: 0%;\n        top: 210px;\n\n        .form-group {\n            text-align: center;\n\n            form {\n                position: relative;\n                padding: 10px 15px;\n\n                .lable {\n                    display: flex;\n                    text-align: start;\n                    font-size: 14px;\n                    line-height: 20px;\n                    color: var(--ion-login-primary);\n                    font-family: var(--font-SM);\n                    padding-bottom: 6px;\n                    padding-top: 20px;\n\n                    span {\n                        color: var(--ion-login-secondary);\n                    }\n                }\n\n                ion-item {\n                    --border-width: 0;\n                    --border-style: unset;\n                    --background: transparent;\n                    --inner-padding-end: 0px;\n                    --inner-padding-start: 0px;\n                    --padding-start: 0;\n\n                    img.envelope {\n                        position: absolute;\n                        left: 18px;\n                        z-index: 999;\n                    }\n\n                    img.key {\n                        position: absolute;\n                        left: 18px;\n                        z-index: 999;\n                    }\n\n                    img.role-key {\n                        position: absolute;\n                        left: 18px;\n                        z-index: 999;\n                    }\n\n                    ion-input {\n                        --background: var(--ion-color-primary-contrast);\n                        --padding-start: 50px;\n                        --padding-end: 25px;\n                        --color: var(--ion-color-warning-contrast);\n                        font-weight: 500;\n                        font-family: var(--font--PM);\n                        --placeholder-color: var(--ion-color-warning-contrast);\n                        --placeholder-opacity: 0.4;\n                        height: 52px;\n                        border-radius: 8px;\n                        border: 1px solid var(--ion-secondary-color)\n                    }\n\n                    ion-select {\n                        width:100%;\n                        --background: var(--ion-color-primary-contrast);\n                        --padding-start: 50px;\n                        --padding-end: 25px;\n                        --color: var(--ion-color-warning-contrast);\n                        font-weight: 500;\n                        font-family: var(--font--PM);\n                        --placeholder-color: var(--ion-color-warning-contrast);\n                        --placeholder-opacity: 0.4;\n                        height: 52px;\n                        border-radius: 8px;\n                        border: 1px solid var(--ion-secondary-color)\n                    }\n                }\n            }\n        }\n    }\n}\n\nion-footer {\n    padding: 54px 12px 15px;\n    background-image: url(../../assets/images/Gradient.png);\n    background-position: center;\n    background-repeat: no-repeat;\n    background-size: cover;\n}\n\n.bottom-btn {\n    padding: 0px 16px 8px;\n}\n\nion-button {\n    width: 100%;\n    margin-top: 15px;\n    font-style: normal;\n    font-size: 14px;\n    line-height: 17px;\n    text-align: center;\n    color: var(--ion-color-primary-contrast);\n    height: 41px;\n    --background: var(--ion-primary-color-3);\n    --background-activated: #009CCB;\n    --border-radius: 10px;\n}\n\np.signup {\n    font-size: 14px;\n    line-height: 17px;\n    text-align: center;\n    color: #000000;\n    margin-top: 0;\n    margin-bottom: 18px;\n    font-family: var(--font-SM);\n\n    span.highlight {\n        color: var(--ion-primary-color-3);\n        font-family: var(--font-SB);\n    }\n}\n\n// .footer-border {\n//     background: var(--ion-input-color);\n//     border-radius: 2.5px;\n//     position: absolute;\n//     bottom: 10px;\n//     width: 134px;\n//     height: 5px;\n//     left: 50%;\n//     transform: translateX(-50%);\n// }"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 18712:
/*!******************************************************!*\
  !*** ./src/app/sign-up/sign-up.page.html?ngResource ***!
  \******************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<ion-content>\n  <ion-row class=\"headerRow\">\n    <ion-col size=\"12\">\n      <div class=\"sign-header\">\n        <img src=\"assets/images/logo.png\" alt=\"\" />\n        <h3 class=\"ion-no-margin\">Create An Account</h3>\n        <p class=\"ion-no-margin\">Please enter the details below to get started preserving your memories!</p>\n      </div>\n    </ion-col>\n  </ion-row>\n  <ion-row class=\"form-row\">\n    <ion-col size=\"12\">\n      <div class=\"form-group\">\n        <form [formGroup]=\"validations_form\">\n          <label class=\"lable\">First Name<span>&nbsp;*</span></label>\n          <ion-item>\n            <img src=\"assets/icon/user.png\" class=\"key\" alt=\"\" />\n            <ion-input type=\"text\" placeholder=\"First name*\" formControlName=\"first_name\" required></ion-input>\n          </ion-item>\n          <div class=\"inputHelpText\">\n            <ng-container *ngFor=\"let validation of validation_messages.first_name\">\n              <div class=\"error-message\"\n                *ngIf=\"validations_form.get('first_name').hasError(validation.type) && (validations_form.get('first_name').dirty || validations_form.get('first_name').touched)\">\n                {{validation.message}}\n              </div>\n            </ng-container>\n          </div>\n\n          <label class=\"lable\">Second Name<span>&nbsp;*</span></label>\n          <ion-item>\n            <img src=\"assets/icon/user.png\" class=\"key\" alt=\"\" />\n            <ion-input type=\"text\" placeholder=\"Last name*\" formControlName=\"last_name\"></ion-input>\n          </ion-item>\n          <div class=\"inputHelpText\">\n            <ng-container *ngFor=\"let validation of validation_messages.last_name\">\n              <div class=\"error-message\"\n                *ngIf=\"validations_form.get('last_name').hasError(validation.type) && (validations_form.get('last_name').dirty || validations_form.get('last_name').touched)\">\n                {{validation.message}}\n              </div>\n            </ng-container>\n          </div>\n\n          <label class=\"lable\">Email Id<span>&nbsp;*</span></label>\n          <ion-item>\n            <img src=\"assets/icon/envelope.png\" class=\"envelope\" alt=\"\" />\n            <ion-input type=\"email\" placeholder=\"Email Address*\" formControlName=\"email\"></ion-input>\n          </ion-item>\n          <div class=\"inputHelpText\">\n            <ng-container *ngFor=\"let validation of validation_messages.email\">\n              <div class=\"error-message\"\n                *ngIf=\"validations_form.get('email').hasError(validation.type) && (validations_form.get('email').dirty || validations_form.get('email').touched)\">\n                {{validation.message}}\n              </div>\n            </ng-container>\n          </div>\n\n          <label class=\"lable\">Password<span>&nbsp;*</span></label>\n          <ion-item>\n            <img src=\"assets/icon/key.png\" class=\"key\" alt=\"\" />\n            <ion-input [type]=\"passwordType\" placeholder=\"Password*\" formControlName=\"password\"></ion-input>\n          </ion-item>\n          <div class=\"inputHelpText\">\n            <ng-container *ngFor=\"let validation of validation_messages.password\">\n              <div class=\"error-message\"\n                *ngIf=\"validations_form.get('password').hasError(validation.type) && (validations_form.get('password').dirty || validations_form.get('password').touched)\">\n                {{validation.message}}\n              </div>\n            </ng-container>\n          </div>\n\n          <label class=\"lable\">Add a Group<span>&nbsp;*</span></label>\n          <ion-item>\n            <img src=\"assets/icon/group-user.png\" class=\"role-key\" alt=\"\" />\n            <ion-select formControlName=\"role\" placeholder=\"Select Your Group\" interface=\"action-sheet\" mode=\"ios\">\n              <ion-select-option *ngFor=\"let role of roles\" [value]=\"role.id\">{{role.name}}</ion-select-option>\n            </ion-select>\n          </ion-item>\n          <div class=\"inputHelpText\">\n            <ng-container *ngFor=\"let validation of validation_messages.role\">\n              <div class=\"error-message\"\n                *ngIf=\"validations_form.get('role').hasError(validation.type) && (validations_form.get('role').dirty || validations_form.get('role').touched)\">\n                {{validation.message}}\n              </div>\n            </ng-container>\n          </div>\n        </form>\n      </div>\n    </ion-col>\n\n    <ion-col class=\"bottom-btn\">\n      <!-- [disabled]=\"!validations_form.valid\" -->\n      <ion-button mode=\"ios\" (click)=\"onSubmit(validations_form.value)\">GET STARTED</ion-button>\n      <p class=\"signup\">\n        Already have an account?\n        <span class=\"highlight\" [routerLink]=\"['/login']\">Log in</span>\n      </p>\n    </ion-col>\n\n\n  </ion-row>\n</ion-content>\n\n<ion-footer class=\"ion-no-border\">\n  <ion-row>\n    <div class=\"footer-border\"></div>\n  </ion-row>\n</ion-footer>";

/***/ })

}]);
//# sourceMappingURL=src_app_sign-up_sign-up_module_ts.js.map