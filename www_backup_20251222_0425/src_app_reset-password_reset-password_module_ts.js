(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_reset-password_reset-password_module_ts"],{

/***/ 22966:
/*!*****************************************************************!*\
  !*** ./src/app/reset-password/reset-password-routing.module.ts ***!
  \*****************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ResetPasswordPageRoutingModule: () => (/* binding */ ResetPasswordPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var _reset_password_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./reset-password.page */ 70600);




const routes = [{
  path: '',
  component: _reset_password_page__WEBPACK_IMPORTED_MODULE_0__.ResetPasswordPage
}];
let ResetPasswordPageRoutingModule = class ResetPasswordPageRoutingModule {};
ResetPasswordPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
  imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
  exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule]
})], ResetPasswordPageRoutingModule);


/***/ }),

/***/ 60127:
/*!*********************************************************!*\
  !*** ./src/app/reset-password/reset-password.module.ts ***!
  \*********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ResetPasswordPageModule: () => (/* binding */ ResetPasswordPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/common */ 60316);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @ionic/angular */ 37401);
/* harmony import */ var _reset_password_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./reset-password-routing.module */ 22966);
/* harmony import */ var _reset_password_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./reset-password.page */ 70600);
/* harmony import */ var _components_components_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../components/components.module */ 55553);








let ResetPasswordPageModule = class ResetPasswordPageModule {};
ResetPasswordPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.NgModule)({
  imports: [_angular_common__WEBPACK_IMPORTED_MODULE_5__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonicModule, _reset_password_routing_module__WEBPACK_IMPORTED_MODULE_0__.ResetPasswordPageRoutingModule, _components_components_module__WEBPACK_IMPORTED_MODULE_2__.ComponentsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.ReactiveFormsModule],
  declarations: [_reset_password_page__WEBPACK_IMPORTED_MODULE_1__.ResetPasswordPage]
})], ResetPasswordPageModule);


/***/ }),

/***/ 70600:
/*!*******************************************************!*\
  !*** ./src/app/reset-password/reset-password.page.ts ***!
  \*******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ResetPasswordPage: () => (/* binding */ ResetPasswordPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _reset_password_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./reset-password.page.html?ngResource */ 40020);
/* harmony import */ var _reset_password_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./reset-password.page.scss?ngResource */ 3480);
/* harmony import */ var _reset_password_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_reset_password_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var src_environments_environment__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/environments/environment */ 45312);
/* harmony import */ var _services_api_api_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../services/api/api.service */ 46929);
/* harmony import */ var _services_authentication_authentication_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../services/authentication/authentication.service */ 42059);
/* harmony import */ var _services_misc_misc_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../services/misc/misc.service */ 25399);
var _ResetPasswordPage;










let ResetPasswordPage = (_ResetPasswordPage = class ResetPasswordPage {
  constructor(formBuilder, misc, router, authenticationService, api) {
    this.formBuilder = formBuilder;
    this.misc = misc;
    this.router = router;
    this.authenticationService = authenticationService;
    this.api = api;
    this.passwordType = 'password';
    this.passwordTypeConfirm = 'password';
    this.matchPasswordError = false;
  }
  ngOnInit() {
    this.prepareForm();
  }
  prepareForm() {
    this.validations_form = this.formBuilder.group({
      password: new _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormControl('', _angular_forms__WEBPACK_IMPORTED_MODULE_6__.Validators.compose([_angular_forms__WEBPACK_IMPORTED_MODULE_6__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.Validators.minLength(8), _angular_forms__WEBPACK_IMPORTED_MODULE_6__.Validators.maxLength(16), _angular_forms__WEBPACK_IMPORTED_MODULE_6__.Validators.pattern(/^(?=.*[A-Z])(?=.*[!@#\$%\^&\*])(?=.{8,})/)])),
      confirmPassword: new _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormControl('', _angular_forms__WEBPACK_IMPORTED_MODULE_6__.Validators.compose([_angular_forms__WEBPACK_IMPORTED_MODULE_6__.Validators.required]))
    });
    this.validation_messages = {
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
      }],
      confirmPassword: [{
        type: 'required',
        message: 'Confirm password is required'
      }]
    };
  }
  checkPassword(event) {
    if (event.detail.value != this.validations_form.controls.password.value) {
      this.matchPasswordError = true;
    } else {
      this.matchPasswordError = false;
    }
  }
  onSubmit(values) {
    // console.log(values);
    if (values.password && values.confirmPassword) {
      var dataToSend = {
        new_password: values.password,
        confirm_password: values.confirmPassword,
        user_id: this.authenticationService.userInfo.id
      };
      this.misc.presentLoading();
      this.api.post(src_environments_environment__WEBPACK_IMPORTED_MODULE_2__.resetPassword, dataToSend).then(result => {
        this.misc.closePresentLoading();
        if (result.status == 200) {
          this.prepareForm();
          this.misc.showToast(1, 'Change password successfully');
          this.router.navigate(['/settings']);
        } else {
          this.misc.showToast(0, 'Change password failed, please try again later.');
        }
      });
    }
  }
}, _ResetPasswordPage.ctorParameters = () => [{
  type: _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormBuilder
}, {
  type: _services_misc_misc_service__WEBPACK_IMPORTED_MODULE_5__.MiscService
}, {
  type: _angular_router__WEBPACK_IMPORTED_MODULE_7__.Router
}, {
  type: _services_authentication_authentication_service__WEBPACK_IMPORTED_MODULE_4__.AuthenticationService
}, {
  type: _services_api_api_service__WEBPACK_IMPORTED_MODULE_3__.ApiService
}], _ResetPasswordPage);
ResetPasswordPage = (0,tslib__WEBPACK_IMPORTED_MODULE_8__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_9__.Component)({
  selector: 'app-reset-password',
  template: _reset_password_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
  styles: [(_reset_password_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default())]
})], ResetPasswordPage);


/***/ }),

/***/ 3480:
/*!********************************************************************!*\
  !*** ./src/app/reset-password/reset-password.page.scss?ngResource ***!
  \********************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 53142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ 35950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `ion-content {
  --background: linear-gradient(82.08deg, #FFFFFF 3.01%, #F4F7FF 150.13%) !important;
}
ion-content form {
  padding: 30px 20px 0;
}
ion-content form ion-item {
  --border-width: 0;
  --border-style: unset;
  --background: transparent;
  --inner-padding-end: 0px;
  --inner-padding-start: 0px;
  --padding-start: 0;
}
ion-content form ion-item img.key {
  position: absolute;
  left: 18px;
  top: 22px;
}
ion-content form ion-item ion-input {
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
}`, "",{"version":3,"sources":["webpack://./src/app/reset-password/reset-password.page.scss"],"names":[],"mappings":"AAAA;EACI,kFAAA;AACJ;AAAI;EACI,oBAAA;AAER;AAAQ;EACI,iBAAA;EACA,qBAAA;EACA,yBAAA;EACA,wBAAA;EACA,0BAAA;EACA,kBAAA;AAEZ;AAAY;EACI,kBAAA;EACA,UAAA;EACA,SAAA;AAEhB;AACY;EACI,yBAAA;EACA,qBAAA;EACA,mBAAA;EACA,gBAAA;EACA,0CAAA;EACA,gBAAA;EACA,4BAAA;EACA,sDAAA;EACA,0BAAA;EACA,YAAA;EACA,yCAAA;EACA,mBAAA;AAChB;;AAMA;EACI,sBAAA;EACA,kBAAA;EACA,mDAAA;AAHJ;AAKI;EACI,WAAA;EACA,gBAAA;EACA,2BAAA;EACA,kBAAA;EACA,eAAA;EACA,iBAAA;EACA,kBAAA;EACA,wCAAA;EACA,YAAA;EACA,wCAAA;EACA,qBAAA;AAHR","sourcesContent":["ion-content {\n    --background: linear-gradient(82.08deg, #FFFFFF 3.01%, #F4F7FF 150.13%) !important;\n    form {\n        padding: 30px 20px 0;\n\n        ion-item {\n            --border-width: 0;\n            --border-style: unset;\n            --background: transparent;\n            --inner-padding-end: 0px;\n            --inner-padding-start: 0px;\n            --padding-start: 0;\n\n            img.key {\n                position: absolute;\n                left: 18px;\n                top: 22px;\n            }\n\n            ion-input {\n                --background: transparent;\n                --padding-start: 50px;\n                --padding-end: 25px;\n                margin-top: 10px;\n                --color: var(--ion-color-warning-contrast);\n                font-weight: 500;\n                font-family: var(--font--PM);\n                --placeholder-color: var(--ion-color-warning-contrast);\n                --placeholder-opacity: 0.4;\n                height: 52px;\n                border: 1px solid var(--ion-input-border);\n                border-radius: 50px;\n            }\n        }\n    }\n}\n\n\nion-footer {\n    padding: 0px 12px 15px;\n    text-align: center;\n    background-color:  var(--ion-color-primary-contrast);\n\n    ion-button {\n        width: 100%;\n        margin-top: 15px;\n        font-family: var(--font-IB);\n        font-style: normal;\n        font-size: 14px;\n        line-height: 17px;\n        text-align: center;\n        color: var(--ion-color-primary-contrast);\n        height: 41px;\n        --background: var(--ion-primary-color-3);\n        --border-radius: 10px;\n    }\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 40020:
/*!********************************************************************!*\
  !*** ./src/app/reset-password/reset-password.page.html?ngResource ***!
  \********************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<ion-header>\n  <app-header [headerName]=\"['Change Password']\"></app-header>\n</ion-header>\n\n<ion-content>\n  <form action=\"\" [formGroup]=\"validations_form\">\n    <ion-item>\n      <img src=\"assets/images/key.svg\" class=\"key\" alt=\"\" />\n      <ion-input\n        [type]=\"passwordType\"\n        placeholder=\"New Password\"\n        formControlName=\"password\"\n      ></ion-input>\n    </ion-item>\n    <div class=\"inputHelpText\">\n      <ng-container *ngFor=\"let validation of validation_messages.password\">\n        <div\n          class=\"error-message\"\n          *ngIf=\"validations_form.get('password').hasError(validation.type) && (validations_form.get('password').dirty || validations_form.get('password').touched)\"\n        >\n          {{validation.message}}\n        </div>\n      </ng-container>\n    </div>\n    <ion-item>\n      <img src=\"assets/images/key.svg\" class=\"key\" alt=\"\" />\n      <ion-input\n        [type]=\"passwordTypeConfirm \"\n        placeholder=\"Confirm Password\"\n        formControlName=\"confirmPassword\"\n        (ionChange)=\"checkPassword($event)\"\n      ></ion-input>\n    </ion-item>\n    <div class=\"inputHelpText\">\n      <ng-container\n        *ngFor=\"let validation of validation_messages.confirmPassword\"\n      >\n        <div\n          class=\"error-message\"\n          *ngIf=\"validations_form.get('confirmPassword').hasError(validation.type) && (validations_form.get('confirmPassword').dirty || validations_form.get('confirmPassword').touched)\"\n        >\n          {{ validation.message }}\n        </div>\n      </ng-container>\n      <ng-container\n        *ngIf='matchPasswordError && validations_form.controls.confirmPassword.value != \"\"'\n      >\n        <div class=\"error-message\">Password not matched</div>\n      </ng-container>\n    </div>\n  </form>\n</ion-content>\n<ion-footer class=\"ion-no-border\">\n  <ion-row>\n    <ion-col>\n      <ion-button\n        [disabled]=\"!validations_form.valid || matchPasswordError\"\n        (click)=\"onSubmit(validations_form.value)\"\n        >CHANGE PASSWORD</ion-button\n      >\n    </ion-col>\n  </ion-row>\n</ion-footer>\n";

/***/ })

}]);
//# sourceMappingURL=src_app_reset-password_reset-password_module_ts.js.map