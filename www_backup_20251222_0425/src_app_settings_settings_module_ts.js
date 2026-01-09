(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_settings_settings_module_ts"],{

/***/ 64670:
/*!*****************************************************!*\
  !*** ./src/app/settings/settings-routing.module.ts ***!
  \*****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SettingsPageRoutingModule: () => (/* binding */ SettingsPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var _settings_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./settings.page */ 97984);




const routes = [{
  path: '',
  component: _settings_page__WEBPACK_IMPORTED_MODULE_0__.SettingsPage
}];
let SettingsPageRoutingModule = class SettingsPageRoutingModule {};
SettingsPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
  imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
  exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule]
})], SettingsPageRoutingModule);


/***/ }),

/***/ 58951:
/*!*********************************************!*\
  !*** ./src/app/settings/settings.module.ts ***!
  \*********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SettingsPageModule: () => (/* binding */ SettingsPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/common */ 60316);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @ionic/angular */ 37401);
/* harmony import */ var _settings_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./settings-routing.module */ 64670);
/* harmony import */ var _settings_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./settings.page */ 97984);
/* harmony import */ var _components_components_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../components/components.module */ 55553);








let SettingsPageModule = class SettingsPageModule {};
SettingsPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.NgModule)({
  imports: [_angular_common__WEBPACK_IMPORTED_MODULE_5__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonicModule, _settings_routing_module__WEBPACK_IMPORTED_MODULE_0__.SettingsPageRoutingModule, _components_components_module__WEBPACK_IMPORTED_MODULE_2__.ComponentsModule],
  declarations: [_settings_page__WEBPACK_IMPORTED_MODULE_1__.SettingsPage]
})], SettingsPageModule);


/***/ }),

/***/ 97984:
/*!*******************************************!*\
  !*** ./src/app/settings/settings.page.ts ***!
  \*******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SettingsPage: () => (/* binding */ SettingsPage)
/* harmony export */ });
/* harmony import */ var _Volumes_MMWork_repo_silicon_valley_synergy_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _settings_page_html_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./settings.page.html?ngResource */ 26620);
/* harmony import */ var _settings_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./settings.page.scss?ngResource */ 64452);
/* harmony import */ var _settings_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_settings_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 37401);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @ionic/angular */ 78205);
/* harmony import */ var _services_authentication_authentication_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../services/authentication/authentication.service */ 42059);
/* harmony import */ var _services_misc_misc_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../services/misc/misc.service */ 25399);
/* harmony import */ var _capacitor_browser__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @capacitor/browser */ 26515);

var _SettingsPage;








let SettingsPage = (_SettingsPage = class SettingsPage {
  constructor(alertController, popoverController, menuCtrl, authenticationService, misc, platform) {
    this.alertController = alertController;
    this.popoverController = popoverController;
    this.menuCtrl = menuCtrl;
    this.authenticationService = authenticationService;
    this.misc = misc;
    this.platform = platform;
    this.isIOS = false;
  }
  ngOnInit() {
    this.isIOS = this.platform.is('ios');
  }
  logout() {
    var _this = this;
    return (0,_Volumes_MMWork_repo_silicon_valley_synergy_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const alert = yield _this.alertController.create({
        cssClass: 'my-custom-class',
        header: 'Confirm!',
        mode: 'ios',
        message: 'Are you sure you want to logout?',
        buttons: [{
          text: 'Cancel',
          role: 'cancel',
          cssClass: 'secondary',
          handler: blah => {}
        }, {
          text: 'Yes',
          handler: () => {
            _this.authenticationService.logout();
            _this.misc.showToast(1, 'Log Out Successfully');
          }
        }]
      });
      yield alert.present();
    })();
  }
  privacy() {
    return (0,_Volumes_MMWork_repo_silicon_valley_synergy_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _capacitor_browser__WEBPACK_IMPORTED_MODULE_5__.Browser.open({
        url: 'https://svsynergy.com/PrivacyPolicy'
      });
    })();
  }
  terms() {
    return (0,_Volumes_MMWork_repo_silicon_valley_synergy_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _capacitor_browser__WEBPACK_IMPORTED_MODULE_5__.Browser.open({
        url: 'https://svsynergy.com/termsandconditions'
      });
    })();
  }
}, _SettingsPage.ctorParameters = () => [{
  type: _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.AlertController
}, {
  type: _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.PopoverController
}, {
  type: _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.MenuController
}, {
  type: _services_authentication_authentication_service__WEBPACK_IMPORTED_MODULE_3__.AuthenticationService
}, {
  type: _services_misc_misc_service__WEBPACK_IMPORTED_MODULE_4__.MiscService
}, {
  type: _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.Platform
}], _SettingsPage);
SettingsPage = (0,tslib__WEBPACK_IMPORTED_MODULE_8__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_9__.Component)({
  selector: 'app-settings',
  template: _settings_page_html_ngResource__WEBPACK_IMPORTED_MODULE_1__,
  styles: [(_settings_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_2___default())]
})], SettingsPage);


/***/ }),

/***/ 64452:
/*!********************************************************!*\
  !*** ./src/app/settings/settings.page.scss?ngResource ***!
  \********************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 53142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ 35950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `ion-header {
  box-shadow: 0px 4px 16px rgba(0, 0, 0, 0.12);
}
ion-header ion-toolbar {
  --border-width: 0px;
  --background: transparent;
  padding: 10px 16px;
}
ion-header ion-back-button {
  color: var(--color-primary);
  font-size: 12px;
}
ion-header ion-title {
  font-size: 18px;
  line-height: 22px;
  font-family: var(--font-SSB);
}

ion-content {
  --background: linear-gradient(82.08deg, #FFFFFF 3.01%, #F4F7FF 150.13%);
}
ion-content ion-row ion-col {
  padding: 16px 16px 0px;
}
ion-content ion-row ion-col ion-list {
  background: transparent;
}
ion-content ion-row ion-col ion-list ion-item {
  --background: transparent;
  --padding-top: 5px;
  --padding-bottom: 5px;
  --padding-end: 5px;
  --padding-start: 10px;
  border: 1px solid #D0D5DD;
  border-radius: 5px;
  margin-bottom: 10px;
}
ion-content ion-row ion-col ion-list ion-item ion-label {
  font-family: var(--font-IB);
  font-style: normal;
  font-size: 17px;
  line-height: 22px;
  color: #343A40;
  padding-left: 10px;
}
ion-content ion-row ion-col ion-list ion-item ion-icon {
  font-size: 15px;
  color: #343A40;
}
ion-content ion-row ion-col ion-list ion-item ion-toggle {
  padding: 0px;
}

.header-section p {
  font-size: 18px;
  line-height: 22px;
  font-family: var(--font-SSB);
}

ion-toggle.ios.in-item.interactive.hydrated.toggle-checked {
  --background-checked: var(--ion-primary-color-3);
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

.iconSize {
  height: 24px;
  width: 24px;
}`, "",{"version":3,"sources":["webpack://./src/app/settings/settings.page.scss"],"names":[],"mappings":"AAAA;EACI,4CAAA;AACJ;AACI;EACI,mBAAA;EACA,yBAAA;EACA,kBAAA;AACR;AAEI;EACI,2BAAA;EACA,eAAA;AAAR;AAGI;EACI,eAAA;EACA,iBAAA;EACA,4BAAA;AADR;;AAKA;EACI,uEAAA;AAFJ;AAKQ;EACI,sBAAA;AAHZ;AAKY;EACI,uBAAA;AAHhB;AAKgB;EACI,yBAAA;EACA,kBAAA;EACA,qBAAA;EACA,kBAAA;EACA,qBAAA;EACA,yBAAA;EACA,kBAAA;EACA,mBAAA;AAHpB;AAKoB;EACI,2BAAA;EACA,kBAAA;EACA,eAAA;EACA,iBAAA;EACA,cAAA;EACA,kBAAA;AAHxB;AAMoB;EACI,eAAA;EACA,cAAA;AAJxB;AAOoB;EACI,YAAA;AALxB;;AAcI;EACI,eAAA;EACA,iBAAA;EACA,4BAAA;AAXR;;AAeA;EACI,gDAAA;AAZJ;;AAgBA;EACI,uBAAA;AAbJ;;AAgBA;EACI,kBAAA;EACA,WAAA;EACA,YAAA;EACA,SAAA;EACA,WAAA;EACA,4EAAA;AAbJ;;AA0BA;EACI,YAAA;EACA,WAAA;AAvBJ","sourcesContent":["ion-header {\n    box-shadow: 0px 4px 16px rgba(0, 0, 0, 0.12);\n\n    ion-toolbar {\n        --border-width: 0px;\n        --background: transparent;\n        padding: 10px 16px;\n    }\n\n    ion-back-button {\n        color: var(--color-primary);\n        font-size: 12px;\n    }\n\n    ion-title {\n        font-size: 18px;\n        line-height: 22px;\n        font-family: var(--font-SSB);\n    }\n}\n\nion-content {\n    --background: linear-gradient(82.08deg, #FFFFFF 3.01%, #F4F7FF 150.13%);\n\n    ion-row {\n        ion-col {\n            padding: 16px 16px 0px;\n\n            ion-list {\n                background: transparent;\n\n                ion-item {\n                    --background: transparent;\n                    --padding-top: 5px;\n                    --padding-bottom: 5px;\n                    --padding-end: 5px;\n                    --padding-start: 10px;\n                    border: 1px solid #D0D5DD;\n                    border-radius: 5px;\n                    margin-bottom: 10px;\n\n                    ion-label {\n                        font-family: var(--font-IB);\n                        font-style: normal;\n                        font-size: 17px;\n                        line-height: 22px;\n                        color: #343A40;\n                        padding-left: 10px;\n                    }\n\n                    ion-icon {\n                        font-size: 15px;\n                        color: #343A40;\n                    }\n\n                    ion-toggle {\n                        padding: 0px;\n                    }\n                }\n            }\n        }\n    }\n}\n\n.header-section {\n    p {\n        font-size: 18px;\n        line-height: 22px;\n        font-family: var(--font-SSB);\n    }\n}\n\nion-toggle.ios.in-item.interactive.hydrated.toggle-checked {\n    --background-checked: var(--ion-primary-color-3);\n}\n\n\nion-footer {\n    background: transparent;\n}\n\n.footer-section {\n    position: absolute;\n    width: 100%;\n    height: 98px;\n    left: 0px;\n    bottom: 0px;\n    background: linear-gradient(180deg, rgba(255, 255, 255, 0) 0%, #FFFFFF 100%);\n}\n\n// .footer-border {\n//     background: var(--ion-input-color);\n//     border-radius: 2.5px;\n//     position: absolute;\n//     bottom: 10px;\n//     width: 134px;\n//     height: 5px;\n//     left: 50%;\n//     transform: translateX(-50%);\n// }\n.iconSize{\n    height: 24px;\n    width: 24px;\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 26620:
/*!********************************************************!*\
  !*** ./src/app/settings/settings.page.html?ngResource ***!
  \********************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<ion-header mode=\"ios\" [ngClass]=\"{'iosmode': isIOS}\">\n  <ion-toolbar class=\"ion-no-padding\">\n    <ion-buttons slot=\"start\">\n      <ion-back-button text=\"\" icon=\"chevron-back-outline\"></ion-back-button>\n    </ion-buttons>\n    <ion-title>Setting</ion-title>\n  </ion-toolbar>\n</ion-header>\n\n<ion-content>\n  <ion-row>\n    <ion-col size=\"12\" class=\"header-section\">\n      <p class=\"ion-no-margin\">Account</p>\n    </ion-col>\n    <ion-col size=\"12\">\n      <ion-list>\n        <!-- <ion-item [routerLink]=\"['/profile']\" detail=\"false\" lines=\"none\">\n          <img src=\"assets/icon/user1.svg\" alt=\"\"/>\n          <ion-label>Profile</ion-label>\n          <ion-icon name=\"chevron-forward-outline\"></ion-icon>\n        </ion-item> -->\n        <!-- <ion-item [routerLink]=\"['/reset-password']\" detail=\"false\" lines=\"none\">\n          <img src=\"assets/icon/password.svg\" alt=\"\"/>\n          <ion-label>Change Password</ion-label>\n          <ion-icon name=\"chevron-forward-outline\"></ion-icon>\n        </ion-item> -->\n        <ion-item detail=\"false\" lines=\"none\">\n          <img src=\"assets/icon/notification-color.png\" alt=\"\"/>\n          <ion-label>Notifications</ion-label>\n          <!-- <ion-icon name=\"chevron-forward-outline\"></ion-icon> -->\n          <ion-toggle slot=\"end\" mode=\"ios\"></ion-toggle>\n          <!-- [routerLink]=\"['/notification']\"  -->\n        </ion-item>\n\n        <ion-item (click)=\"privacy();\" lines=\"none\">\n          <img src=\"assets/icon/policy.png\" alt=\"\" class=\"iconSize\"/>\n          <ion-label>Privacy Policy</ion-label>\n          <ion-icon name=\"chevron-forward-outline\"></ion-icon>\n        </ion-item>\n        <!-- <ion-item (click)=\"terms();\">\n          <ion-label>Terms Of Use</ion-label>\n          <ion-icon name=\"chevron-forward-outline\"></ion-icon>\n        </ion-item> -->\n        <!-- <ion-item lines=\"none\">\n          <img src=\"assets/icon/signout.svg\" alt=\"\"/>\n          <ion-label (click)=\"logout()\">Logout</ion-label>\n        </ion-item> -->\n      </ion-list>\n    </ion-col>\n  </ion-row>\n</ion-content>\n\n<ion-footer class=\"ion-no-border\">\n  <ion-row class=\"footer-section\">\n    <ion-col>\n      <div class=\"footer-border\"></div>\n    </ion-col>\n  </ion-row>\n</ion-footer>";

/***/ })

}]);
//# sourceMappingURL=src_app_settings_settings_module_ts.js.map