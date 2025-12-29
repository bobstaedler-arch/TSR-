(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_profile_profile_module_ts"],{

/***/ 31634:
/*!***************************************************!*\
  !*** ./src/app/profile/profile-routing.module.ts ***!
  \***************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ProfilePageRoutingModule: () => (/* binding */ ProfilePageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var _profile_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./profile.page */ 76980);




const routes = [{
  path: '',
  component: _profile_page__WEBPACK_IMPORTED_MODULE_0__.ProfilePage
}];
let ProfilePageRoutingModule = class ProfilePageRoutingModule {};
ProfilePageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
  imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
  exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule]
})], ProfilePageRoutingModule);


/***/ }),

/***/ 4219:
/*!*******************************************!*\
  !*** ./src/app/profile/profile.module.ts ***!
  \*******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ProfilePageModule: () => (/* binding */ ProfilePageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/common */ 60316);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @ionic/angular */ 37401);
/* harmony import */ var _profile_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./profile-routing.module */ 31634);
/* harmony import */ var _profile_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./profile.page */ 76980);
/* harmony import */ var _components_components_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../components/components.module */ 55553);








let ProfilePageModule = class ProfilePageModule {};
ProfilePageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.NgModule)({
  imports: [_angular_common__WEBPACK_IMPORTED_MODULE_5__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonicModule, _profile_routing_module__WEBPACK_IMPORTED_MODULE_0__.ProfilePageRoutingModule, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.ReactiveFormsModule, _components_components_module__WEBPACK_IMPORTED_MODULE_2__.ComponentsModule],
  declarations: [_profile_page__WEBPACK_IMPORTED_MODULE_1__.ProfilePage]
})], ProfilePageModule);


/***/ }),

/***/ 76980:
/*!*****************************************!*\
  !*** ./src/app/profile/profile.page.ts ***!
  \*****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ProfilePage: () => (/* binding */ ProfilePage)
/* harmony export */ });
/* harmony import */ var _Volumes_MMWork_repo_silicon_valley_synergy_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _profile_page_html_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./profile.page.html?ngResource */ 8904);
/* harmony import */ var _profile_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./profile.page.scss?ngResource */ 42692);
/* harmony import */ var _profile_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_profile_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @ionic/angular */ 37401);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @ionic/angular */ 78205);
/* harmony import */ var src_environments_environment__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/environments/environment */ 45312);
/* harmony import */ var _services_api_api_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../services/api/api.service */ 46929);
/* harmony import */ var _services_authentication_authentication_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../services/authentication/authentication.service */ 42059);
/* harmony import */ var _services_misc_misc_service__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../services/misc/misc.service */ 25399);
/* harmony import */ var _capacitor_camera__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @capacitor/camera */ 54982);

var _ProfilePage;












let ProfilePage = (_ProfilePage = class ProfilePage {
  constructor(formBuilder, misc, api, authenticationService, router, actionSheetController, platform) {
    this.formBuilder = formBuilder;
    this.misc = misc;
    this.api = api;
    this.authenticationService = authenticationService;
    this.router = router;
    this.actionSheetController = actionSheetController;
    this.platform = platform;
    this.isIOS = false;
    this.selectedCountries2 = [];
    this.passwordType = 'password';
    this.profileData = {};
    this.options = 'user';
    this.isLoading = false;
    this.photos = [];
    this.imageUrl = src_environments_environment__WEBPACK_IMPORTED_MODULE_3__.imageUrl;
  }
  ngOnInit() {
    this.isIOS = this.platform.is('ios');
    this.getProfile();
    // this.group();
    this.prepareForm();
  }
  prepareForm() {
    var _this$profileData, _this$profileData2, _this$profileData3, _this$profileData4, _this$profileData5, _this$profileData6, _this$authenticationS, _this$authenticationS2;
    var selectGroups = [];
    ((_this$profileData = this.profileData) === null || _this$profileData === void 0 || (_this$profileData = _this$profileData.groups) === null || _this$profileData === void 0 ? void 0 : _this$profileData.length) > 0 && ((_this$profileData2 = this.profileData) === null || _this$profileData2 === void 0 ? void 0 : _this$profileData2.groups.forEach(element => {
      selectGroups.push({
        id: element.group_id.toString(),
        name: element.group_name
      });
    }));
    this.validations_form = this.formBuilder.group({
      name: new _angular_forms__WEBPACK_IMPORTED_MODULE_8__.FormControl((_this$profileData3 = this.profileData) !== null && _this$profileData3 !== void 0 && _this$profileData3.first_name ? (_this$profileData4 = this.profileData) === null || _this$profileData4 === void 0 ? void 0 : _this$profileData4.first_name : '', _angular_forms__WEBPACK_IMPORTED_MODULE_8__.Validators.compose([_angular_forms__WEBPACK_IMPORTED_MODULE_8__.Validators.minLength(3), _angular_forms__WEBPACK_IMPORTED_MODULE_8__.Validators.maxLength(50), _angular_forms__WEBPACK_IMPORTED_MODULE_8__.Validators.required])),
      lastname: new _angular_forms__WEBPACK_IMPORTED_MODULE_8__.FormControl((_this$profileData5 = this.profileData) !== null && _this$profileData5 !== void 0 && _this$profileData5.last_name ? (_this$profileData6 = this.profileData) === null || _this$profileData6 === void 0 ? void 0 : _this$profileData6.last_name : '', _angular_forms__WEBPACK_IMPORTED_MODULE_8__.Validators.compose([_angular_forms__WEBPACK_IMPORTED_MODULE_8__.Validators.minLength(3), _angular_forms__WEBPACK_IMPORTED_MODULE_8__.Validators.maxLength(50), _angular_forms__WEBPACK_IMPORTED_MODULE_8__.Validators.required])),
      email: new _angular_forms__WEBPACK_IMPORTED_MODULE_8__.FormControl((_this$authenticationS = this.authenticationService) !== null && _this$authenticationS !== void 0 && (_this$authenticationS = _this$authenticationS.userInfo) !== null && _this$authenticationS !== void 0 && _this$authenticationS.email ? (_this$authenticationS2 = this.authenticationService) === null || _this$authenticationS2 === void 0 || (_this$authenticationS2 = _this$authenticationS2.userInfo) === null || _this$authenticationS2 === void 0 ? void 0 : _this$authenticationS2.email : '', _angular_forms__WEBPACK_IMPORTED_MODULE_8__.Validators.compose([]))
    });
    this.validation_messages = {
      name: [{
        type: 'minlength',
        message: 'Name must be at least 3 characters long.'
      }, {
        type: 'maxlength',
        message: 'Name cannot be more than 50 characters long.'
      }, {
        type: 'required',
        message: 'Name is required.'
      }],
      lastname: [{
        type: 'minlength',
        message: 'Name must be at least 3 characters long.'
      }, {
        type: 'maxlength',
        message: 'Name cannot be more than 50 characters long.'
      }, {
        type: 'required',
        message: 'Name is required.'
      }],
      role: [{
        type: 'required',
        message: 'Select Your Role.'
      }]
    };
  }
  // group() {
  //   this.api.get(groups).then((result: any) => {
  //     if (result.status == 200) {
  //       this.options = result.data;
  //     } else {
  //       this.misc.showToast(0, result?.data?.message);
  //     }
  //   });
  // }
  getProfile() {
    this.api.get(src_environments_environment__WEBPACK_IMPORTED_MODULE_3__.myProfile).then(result => {
      if (result.status == 200) {
        this.profileData = result.data;
        if (this.profileData.info === null) {
          this.profileData.info = {};
        } else {
          this.profileData.info.avatar = src_environments_environment__WEBPACK_IMPORTED_MODULE_3__.imageUrl + this.profileData.info.avatar;
        }
        // console.log("here", result.data);
        // this.group();
        this.prepareForm();
      } else {
        this.misc.showToast(0, result === null || result === void 0 ? void 0 : result.message);
      }
    });
  }
  onSubmit(values) {
    // console.log("onSubmit", values);
    if (values.name && values.lastname) {
      // var roleIds = [];
      // values.role.forEach((role) => {
      //   roleIds.push(role.id);
      // });
      var dataToSend = {
        user_id: parseInt(this.authenticationService.userInfo.id),
        email: this.authenticationService.userInfo.email,
        first_name: values.name,
        last_name: values.lastname,
        avatar_upload: this.profileData.info.avatar
      };
      // console.log(JSON.stringify(dataToSend))
      this.misc.presentLoading();
      this.api.post(src_environments_environment__WEBPACK_IMPORTED_MODULE_3__.updateProfile, dataToSend).then(result => {
        // console.log("result",result)
        this.misc.closePresentLoading();
        if (result.status == 200) {
          this.authenticationService.imageState.next(true);
          this.getProfile();
          this.prepareForm();
          this.misc.showToast(1, 'User update successfully');
          this.router.navigate(['/settings']);
        } else {
          this.misc.showToast(0, 'User updata failed, please try again later.');
        }
      });
    }
  }
  addNewToGallery(source) {
    var _this = this;
    return (0,_Volumes_MMWork_repo_silicon_valley_synergy_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // Take a photo
      const capturedPhoto = yield _capacitor_camera__WEBPACK_IMPORTED_MODULE_7__.Camera.getPhoto({
        resultType: _capacitor_camera__WEBPACK_IMPORTED_MODULE_7__.CameraResultType.DataUrl,
        source: source,
        quality: 150
      });
      _this.profileData.info.avatar = capturedPhoto.dataUrl;
      // console.log(this.profileData.info.avatar)
      _this.base64Image = capturedPhoto.dataUrl;
    })();
  }
  addPhotoToGallery() {
    var _this2 = this;
    return (0,_Volumes_MMWork_repo_silicon_valley_synergy_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const actionSheet = yield _this2.actionSheetController.create({
        header: 'Select Camera type',
        buttons: [{
          text: 'Camera',
          icon: 'camera',
          handler: () => {
            _this2.addNewToGallery(_capacitor_camera__WEBPACK_IMPORTED_MODULE_7__.CameraSource.Camera);
            console.log('Share clicked');
          }
        }, {
          text: 'Gallery',
          icon: 'images',
          handler: () => {
            _this2.addNewToGallery(_capacitor_camera__WEBPACK_IMPORTED_MODULE_7__.CameraSource.Photos);
            console.log('Share clicked');
          }
        }, {
          text: 'Cancel',
          icon: 'close',
          role: 'cancel',
          handler: () => {
            console.log('Cancel clicked');
          }
        }]
      });
      yield actionSheet.present();
      const {
        role,
        data
      } = yield actionSheet.onDidDismiss();
      console.log('onDidDismiss resolved with role and data', role, data);
    })();
  }
}, _ProfilePage.ctorParameters = () => [{
  type: _angular_forms__WEBPACK_IMPORTED_MODULE_8__.FormBuilder
}, {
  type: _services_misc_misc_service__WEBPACK_IMPORTED_MODULE_6__.MiscService
}, {
  type: _services_api_api_service__WEBPACK_IMPORTED_MODULE_4__.ApiService
}, {
  type: _services_authentication_authentication_service__WEBPACK_IMPORTED_MODULE_5__.AuthenticationService
}, {
  type: _angular_router__WEBPACK_IMPORTED_MODULE_9__.Router
}, {
  type: _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.ActionSheetController
}, {
  type: _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.Platform
}], _ProfilePage);
ProfilePage = (0,tslib__WEBPACK_IMPORTED_MODULE_12__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_13__.Component)({
  selector: 'app-profile',
  template: _profile_page_html_ngResource__WEBPACK_IMPORTED_MODULE_1__,
  styles: [(_profile_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_2___default())]
})], ProfilePage);


/***/ }),

/***/ 96984:
/*!****************************************************************!*\
  !*** ./node_modules/@capacitor/camera/dist/esm/definitions.js ***!
  \****************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CameraDirection: () => (/* binding */ CameraDirection),
/* harmony export */   CameraResultType: () => (/* binding */ CameraResultType),
/* harmony export */   CameraSource: () => (/* binding */ CameraSource)
/* harmony export */ });
var CameraSource;
(function (CameraSource) {
  /**
   * Prompts the user to select either the photo album or take a photo.
   */
  CameraSource["Prompt"] = "PROMPT";
  /**
   * Take a new photo using the camera.
   */
  CameraSource["Camera"] = "CAMERA";
  /**
   * Pick an existing photo from the gallery or photo album.
   */
  CameraSource["Photos"] = "PHOTOS";
})(CameraSource || (CameraSource = {}));
var CameraDirection;
(function (CameraDirection) {
  CameraDirection["Rear"] = "REAR";
  CameraDirection["Front"] = "FRONT";
})(CameraDirection || (CameraDirection = {}));
var CameraResultType;
(function (CameraResultType) {
  CameraResultType["Uri"] = "uri";
  CameraResultType["Base64"] = "base64";
  CameraResultType["DataUrl"] = "dataUrl";
})(CameraResultType || (CameraResultType = {}));

/***/ }),

/***/ 54982:
/*!**********************************************************!*\
  !*** ./node_modules/@capacitor/camera/dist/esm/index.js ***!
  \**********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Camera: () => (/* binding */ Camera),
/* harmony export */   CameraDirection: () => (/* reexport safe */ _definitions__WEBPACK_IMPORTED_MODULE_1__.CameraDirection),
/* harmony export */   CameraResultType: () => (/* reexport safe */ _definitions__WEBPACK_IMPORTED_MODULE_1__.CameraResultType),
/* harmony export */   CameraSource: () => (/* reexport safe */ _definitions__WEBPACK_IMPORTED_MODULE_1__.CameraSource)
/* harmony export */ });
/* harmony import */ var _capacitor_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @capacitor/core */ 14070);
/* harmony import */ var _definitions__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./definitions */ 96984);

const Camera = (0,_capacitor_core__WEBPACK_IMPORTED_MODULE_0__.registerPlugin)('Camera', {
  web: () => __webpack_require__.e(/*! import() */ "node_modules_capacitor_camera_dist_esm_web_js").then(__webpack_require__.bind(__webpack_require__, /*! ./web */ 8436)).then(m => new m.CameraWeb())
});



/***/ }),

/***/ 42692:
/*!******************************************************!*\
  !*** ./src/app/profile/profile.page.scss?ngResource ***!
  \******************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 53142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ 35950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `ion-header ion-toolbar {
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

.user-img {
  height: 255px;
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
}
.user-img img {
  min-height: 255px;
  max-height: 255px;
  width: -webkit-fill-available;
}

.profile-change {
  --background:#009CCB;
  --background-activated:#009CCB;
  font-size: 16px;
  line-height: 20px;
  font-family: var(--font-SSB);
  position: absolute;
  bottom: 0px;
  left: 30%;
  right: 30%;
  z-index: 99;
}

.form-section {
  background-color: #FFFFFF;
  border-radius: 20px 20px 0px 0px;
  position: relative;
  bottom: 30px;
}
.form-section ion-label {
  color: var(--ion-input-secondary);
}

.img-section ion-col .profile-img {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
}
.img-section ion-col .profile-img .image-back {
  padding-top: 20px;
}
.img-section ion-col .profile-img .image-back img {
  height: 100px;
  width: 100px;
  border-radius: 50%;
  object-fit: cover;
}
.img-section ion-col .profile-img .edit-icon {
  position: absolute;
  bottom: 60px;
  right: 137px;
}
.img-section ion-col .profile-img .user-name {
  font-size: 16px;
  line-height: 24px;
  font-family: var(--font-SM);
  padding-top: 5px;
}
.img-section ion-col .profile-img .user-position {
  font-size: 14px;
  line-height: 20px;
  color: var(--ion-input-secondary);
}

ion-content {
  --background: linear-gradient(82.08deg, #FFFFFF 3.01%, #F4F7FF 150.13%);
}
ion-content ion-row.profileRow {
  padding-top: 33px;
  text-align: center;
}
ion-content ion-row.profileRow ion-col .profile-img .image-back {
  border-radius: 100%;
  height: 172px;
  width: 172px;
  margin: 0 auto;
  background: #D9D9D9;
  position: relative;
}
ion-content ion-row.profileRow ion-col .profile-img .image-back img {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
}
ion-content ion-row.profileRow ion-col .profile-img p {
  margin-top: 6px;
  margin-bottom: 0;
  font-family: var(--font-IB);
  font-style: normal;
  font-size: 17px;
  line-height: 17px;
  color: #0D253C;
}
ion-content ion-row.inputRow ion-col form {
  position: relative;
  padding: 44px 15px 2px 19px;
}
ion-content ion-row.inputRow ion-col form ion-item {
  --border-width: 0;
  --border-style: unset;
  --background: transparent;
  --inner-padding-end: 0px;
  --inner-padding-start: 0px;
  --padding-start: 0;
}
ion-content ion-row.inputRow ion-col form ion-item img.envelope {
  position: absolute;
  left: 18px;
  top: 26px;
}
ion-content ion-row.inputRow ion-col form ion-item img.key {
  position: absolute;
  left: 18px;
  top: 22px;
}
ion-content ion-row.inputRow ion-col form ion-item ion-input {
  --background: transparent;
  --padding-start: 15px;
  --padding-end: 15px;
  margin-top: 6px;
  --color: var(--ion-color-warning-contrast);
  font-weight: 500;
  font-family: var(--font--PM);
  --placeholder-color: var(--ion-color-warning-contrast);
  --placeholder-opacity: 0.4;
  height: 52px;
  border: 1px solid var(--ion-logo-back);
  border-radius: 8px;
}
ion-content ion-row.inputRow ion-col form ion-item ion-textarea {
  --background: transparent;
  --padding-start: 15px;
  --padding-end: 15px;
  margin-top: 6px;
  --color: var(--ion-color-warning-contrast);
  font-weight: 500;
  font-family: var(--font--PM);
  --placeholder-color: var(--ion-color-warning-contrast);
  --placeholder-opacity: 0.4;
  height: 132px;
  border: 1px solid var(--ion-logo-back);
  border-radius: 8px;
}
ion-content ion-row.inputRow ion-col form ion-item h3 {
  font-family: var(--font-IR);
  font-style: normal;
  font-size: 14px;
  line-height: 17px;
  color: #000000;
}
ion-content ion-row.inputRow ion-col form .inputHelpText {
  padding-bottom: 15px;
}
ion-content ion-row.inputRow ion-col form img.select {
  position: relative;
  top: 49px;
  z-index: 999;
  left: 18px;
}

.toggle-section {
  padding-left: 10px;
}

.toggle-label {
  font-size: 16px;
  line-height: 20px;
}

ion-toggle.ios.in-item.interactive.hydrated.toggle-checked {
  --background-checked: var(--ion-primary-color-3);
}

ion-footer {
  text-align: center;
  background-color: var(--ion-color-primary-contrast);
}
ion-footer ion-row ion-col {
  padding: 0px 12px 15px;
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

.select-section {
  border: 1px solid var(--ion-input-border);
  border-radius: 28px;
  padding: 15px;
}`, "",{"version":3,"sources":["webpack://./src/app/profile/profile.page.scss"],"names":[],"mappings":"AACI;EACI,mBAAA;EACA,yBAAA;EACA,kBAAA;AAAR;AAGI;EACI,2BAAA;EACA,eAAA;AADR;AAII;EACI,eAAA;EACA,iBAAA;EACA,4BAAA;AAFR;;AAMI;EACI,aAAA;EACA,2BAAA;EACA,sBAAA;EACA,4BAAA;AAHR;AAIQ;EACI,iBAAA;EACA,iBAAA;EACA,6BAAA;AAFZ;;AAMA;EACI,oBAAA;EACA,8BAAA;EACA,eAAA;EACA,iBAAA;EACA,4BAAA;EACA,kBAAA;EACA,WAAA;EACA,SAAA;EACA,UAAA;EACA,WAAA;AAHJ;;AAKA;EACI,yBAAA;EACA,gCAAA;EACA,kBAAA;EACA,YAAA;AAFJ;AAGI;EACI,iCAAA;AADR;;AAMQ;EACI,aAAA;EACA,mBAAA;EACA,uBAAA;EACA,sBAAA;AAHZ;AAKY;EACI,iBAAA;AAHhB;AAKgB;EACI,aAAA;EACA,YAAA;EACA,kBAAA;EACA,iBAAA;AAHpB;AAOY;EACI,kBAAA;EACA,YAAA;EACA,YAAA;AALhB;AAQY;EACI,eAAA;EACA,iBAAA;EACA,2BAAA;EACA,gBAAA;AANhB;AASY;EACI,eAAA;EACA,iBAAA;EACA,iCAAA;AAPhB;;AAaA;EACI,uEAAA;AAVJ;AAYI;EACI,iBAAA;EACA,kBAAA;AAVR;AAcgB;EACI,mBAAA;EACA,aAAA;EACA,YAAA;EACA,cAAA;EACA,mBAAA;EACA,kBAAA;AAZpB;AAcoB;EACI,kBAAA;EACA,QAAA;EACA,SAAA;EACA,gCAAA;EACA,WAAA;EACA,YAAA;EACA,kBAAA;EACA,iBAAA;AAZxB;AAgBgB;EACI,eAAA;EACA,gBAAA;EACA,2BAAA;EACA,kBAAA;EACA,eAAA;EACA,iBAAA;EACA,cAAA;AAdpB;AAwBY;EACI,kBAAA;EACA,2BAAA;AAtBhB;AAwBgB;EACI,iBAAA;EACA,qBAAA;EACA,yBAAA;EACA,wBAAA;EACA,0BAAA;EACA,kBAAA;AAtBpB;AAwBoB;EACI,kBAAA;EACA,UAAA;EACA,SAAA;AAtBxB;AAyBoB;EACI,kBAAA;EACA,UAAA;EACA,SAAA;AAvBxB;AA0BoB;EACI,yBAAA;EACA,qBAAA;EACA,mBAAA;EACA,eAAA;EACA,0CAAA;EACA,gBAAA;EACA,4BAAA;EACA,sDAAA;EACA,0BAAA;EACA,YAAA;EACA,sCAAA;EACA,kBAAA;AAxBxB;AA0BoB;EACI,yBAAA;EACA,qBAAA;EACA,mBAAA;EACA,eAAA;EACA,0CAAA;EACA,gBAAA;EACA,4BAAA;EACA,sDAAA;EACA,0BAAA;EACA,aAAA;EACA,sCAAA;EACA,kBAAA;AAxBxB;AA2BoB;EACI,2BAAA;EACA,kBAAA;EACA,eAAA;EACA,iBAAA;EACA,cAAA;AAzBxB;AA4BgB;EACI,oBAAA;AA1BpB;AA8BgB;EACI,kBAAA;EACA,SAAA;EACA,YAAA;EACA,UAAA;AA5BpB;;AAoCA;EACI,kBAAA;AAjCJ;;AAmCA;EACC,eAAA;EACA,iBAAA;AAhCD;;AAkCA;EACI,gDAAA;AA/BJ;;AAkCA;EACI,kBAAA;EACA,mDAAA;AA/BJ;AAiCQ;EACI,sBAAA;AA/BZ;AAmCI;EACI,WAAA;EACA,gBAAA;EACA,2BAAA;EACA,kBAAA;EACA,eAAA;EACA,iBAAA;EACA,kBAAA;EACA,wCAAA;EACA,YAAA;EACA,wCAAA;EACA,qBAAA;AAjCR;;AAsCA;EACI,yCAAA;EACA,mBAAA;EACA,aAAA;AAnCJ","sourcesContent":["ion-header {\n    ion-toolbar {\n        --border-width: 0px;\n        --background: transparent;\n        padding: 10px 16px;\n    }\n\n    ion-back-button {\n        color: var(--color-primary);\n        font-size: 12px;\n    }\n\n    ion-title {\n        font-size: 18px;\n        line-height: 22px;\n        font-family: var(--font-SSB);\n    }\n}\n\n    .user-img{\n        height:255px;\n        background-position: center;\n        background-size: cover;\n        background-repeat: no-repeat;\n        img{\n            min-height: 255px;\n            max-height: 255px;\n            width: -webkit-fill-available;\n        }\n    }\n\n.profile-change{\n    --background:#009CCB;\n    --background-activated:#009CCB;\n    font-size: 16px;\n    line-height: 20px;\n    font-family: var(--font-SSB);\n    position: absolute;\n    bottom: 0px;\n    left: 30%;\n    right: 30%;\n    z-index: 99;\n}\n.form-section{\n    background-color: #FFFFFF;\n    border-radius: 20px 20px 0px 0px;\n    position: relative;\n    bottom: 30px;\n    ion-label{\n        color:var(--ion-input-secondary);\n    }\n}\n.img-section {\n    ion-col {\n        .profile-img {\n            display: flex;\n            align-items: center;\n            justify-content: center;\n            flex-direction: column;\n\n            .image-back {\n                padding-top: 20px;\n\n                img {\n                    height: 100px;\n                    width: 100px;\n                    border-radius: 50%;\n                    object-fit: cover;\n                }\n            }\n\n            .edit-icon {\n                position: absolute;\n                bottom: 60px;\n                right: 137px;\n            }\n\n            .user-name {\n                font-size: 16px;\n                line-height: 24px;\n                font-family: var(--font-SM);\n                padding-top: 5px;\n            }\n\n            .user-position {\n                font-size: 14px;\n                line-height: 20px;\n                color:var(--ion-input-secondary);\n            }\n        }\n    }\n}\n\nion-content {\n    --background: linear-gradient(82.08deg, #FFFFFF 3.01%, #F4F7FF 150.13%);\n\n    ion-row.profileRow {\n        padding-top: 33px;\n        text-align: center;\n\n        ion-col {\n            .profile-img {\n                .image-back {\n                    border-radius: 100%;\n                    height: 172px;\n                    width: 172px;\n                    margin: 0 auto;\n                    background: #D9D9D9;\n                    position: relative;\n\n                    img {\n                        position: absolute;\n                        top: 50%;\n                        left: 50%;\n                        transform: translate(-50%, -50%);\n                        width: 100%;\n                        height: 100%;\n                        border-radius: 50%;\n                        object-fit: cover;\n                    }\n                }\n\n                p {\n                    margin-top: 6px;\n                    margin-bottom: 0;\n                    font-family: var(--font-IB);\n                    font-style: normal;\n                    font-size: 17px;\n                    line-height: 17px;\n                    color: #0D253C;\n                }\n            }\n\n        }\n    }\n\n    ion-row.inputRow {\n\n        ion-col {\n            form {\n                position: relative;\n                padding: 44px 15px 2px 19px;\n               \n                ion-item {\n                    --border-width: 0;\n                    --border-style: unset;\n                    --background: transparent;\n                    --inner-padding-end: 0px;\n                    --inner-padding-start: 0px;\n                    --padding-start: 0;\n\n                    img.envelope {\n                        position: absolute;\n                        left: 18px;\n                        top: 26px;\n                    }\n\n                    img.key {\n                        position: absolute;\n                        left: 18px;\n                        top: 22px;\n                    }\n\n                    ion-input {\n                        --background: transparent;\n                        --padding-start: 15px;\n                        --padding-end: 15px;\n                        margin-top: 6px;\n                        --color: var(--ion-color-warning-contrast);\n                        font-weight: 500;\n                        font-family: var(--font--PM);\n                        --placeholder-color: var(--ion-color-warning-contrast);\n                        --placeholder-opacity: 0.4;\n                        height: 52px;\n                        border: 1px solid var(--ion-logo-back);\n                        border-radius: 8px;\n                    }\n                    ion-textarea {\n                        --background: transparent;\n                        --padding-start: 15px;\n                        --padding-end: 15px;\n                        margin-top: 6px;\n                        --color: var(--ion-color-warning-contrast);\n                        font-weight: 500;\n                        font-family: var(--font--PM);\n                        --placeholder-color: var(--ion-color-warning-contrast);\n                        --placeholder-opacity: 0.4;\n                        height: 132px;\n                        border: 1px solid var(--ion-logo-back);\n                        border-radius: 8px;\n                    }\n\n                    h3 {\n                        font-family: var(--font-IR);\n                        font-style: normal;\n                        font-size: 14px;\n                        line-height: 17px;\n                        color: #000000;\n                    }\n                }\n                .inputHelpText{\n                    padding-bottom:15px;\n\n                }\n\n                img.select {\n                    position: relative;\n                    top: 49px;\n                    z-index: 999;\n                    left: 18px;\n                }\n            }\n\n            \n        }\n    }\n}\n.toggle-section{\n    padding-left:10px;\n}\n.toggle-label{\n font-size: 16px;\n line-height: 20px;\n}\nion-toggle.ios.in-item.interactive.hydrated.toggle-checked {\n    --background-checked: var(--ion-primary-color-3);\n}\n\nion-footer {\n    text-align: center;\n    background-color: var(--ion-color-primary-contrast);\n    ion-row{\n        ion-col{\n            padding: 0px 12px 15px;\n        }\n    }\n\n    ion-button {\n        width: 100%;\n        margin-top: 15px;\n        font-family: var(--font-IB);\n        font-style: normal;\n        font-size: 14px;\n        line-height: 17px;\n        text-align: center;\n        color: var(--ion-color-primary-contrast);\n        height: 41px;\n        --background: var(--ion-primary-color-3);\n        --border-radius: 10px;\n    }\n\n}\n\n.select-section {\n    border: 1px solid var(--ion-input-border);\n    border-radius: 28px;\n    padding: 15px;\n}\n\n// .footer-border {\n//     background: var(--ion-input-color);\n//     border-radius: 2.5px;\n//     position: absolute;\n//     bottom: 10px;\n//     width: 134px;\n//     height: 5px;\n//     left: 50%;\n//     transform: translateX(-50%);\n// }"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 8904:
/*!******************************************************!*\
  !*** ./src/app/profile/profile.page.html?ngResource ***!
  \******************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<ion-header mode=\"ios\" [ngClass]=\"{'iosmode': isIOS}\">\n  <ion-toolbar class=\"ion-no-padding\">\n    <ion-buttons slot=\"start\">\n      <ion-back-button text=\"\" icon=\"chevron-back-outline\"></ion-back-button>\n    </ion-buttons>\n    <ion-title>Profile</ion-title>\n  </ion-toolbar>\n</ion-header>\n\n\n<ion-content *ngIf=\"profileData\">\n\n  <ion-row class=\"background-section inputRow\">\n    <ion-col class=\"ion-no-padding user-img\">\n      <img src=\"{{profileData?.info?.avatar}}\" alt=\"\"/>\n      <ion-button class=\"profile-change\" (click)=\"addPhotoToGallery()\">Change photo</ion-button>\n\n      <ion-row class=\"form-section\">\n        <ion-col class=\"ion-no-padding\">\n          <form [formGroup]=\"validations_form\">\n\n            <ion-label>First Name</ion-label>\n            <ion-item>\n              <ion-input type=\"text\" placeholder=\"First Name\" formControlName=\"name\" value></ion-input>\n            </ion-item>\n            <div class=\"inputHelpText\">\n              <ng-container *ngFor=\"let validation of validation_messages.name\">\n                <div class=\"error-message\"\n                  *ngIf=\"validations_form.get('name').hasError(validation.type) && (validations_form.get('name').dirty || validations_form.get('name').touched)\">\n                  {{validation.message}}\n                </div>\n              </ng-container>\n            </div>\n\n\n            <ion-label>Last Name</ion-label>\n            <ion-item>\n              <ion-input type=\"text\" placeholder=\"Last Name\" formControlName=\"lastname\" value></ion-input>\n            </ion-item>\n            <div class=\"inputHelpText\">\n              <ng-container *ngFor=\"let validation of validation_messages.lastname\">\n                <div class=\"error-message\"\n                  *ngIf=\"validations_form.get('lastname').hasError(validation.type) && (validations_form.get('lastname').dirty || validations_form.get('lastname').touched)\">\n                  {{validation.message}}\n                </div>\n              </ng-container>\n            </div>\n\n            <ion-label>Email</ion-label>\n            <ion-item>\n              <ion-input type=\"email\" placeholder=\"Email\" formControlName=\"email\"></ion-input>\n            </ion-item>\n            <div class=\"inputHelpText\"></div>\n\n\n            <ion-label>Birth Date</ion-label>\n            <ion-item>\n              <ion-input type=\"name\" placeholder=\"03 January\"></ion-input>\n            </ion-item>\n            <div class=\"inputHelpText\"></div>\n\n            <ion-label>Location</ion-label>\n            <ion-item>\n              <ion-input type=\"name\" placeholder=\"California\"></ion-input>\n            </ion-item>\n            <div class=\"inputHelpText\"></div>\n            \n            <ion-item>\n              <ion-textarea type=\"name\" placeholder=\"About You (120 Characters)\"></ion-textarea>\n            </ion-item>\n\n          </form>\n        </ion-col>\n\n        <ion-col size=\"12\">\n          <ion-row class=\"toggle-section\">\n            <ion-col size=\"8\" class=\"toggle-label\">\n              Do you want to make your profile visible?\n            </ion-col>\n            <ion-col size=\"4\">\n              <ion-item lines=\"none\">\n                <ion-toggle slot=\"end\" mode=\"ios\"></ion-toggle>\n              </ion-item> \n            </ion-col>\n          </ion-row>\n        </ion-col>\n      </ion-row>\n\n    </ion-col>\n  </ion-row>\n\n  <!-- <ion-row class=\"img-section\">\n    <ion-col size=\"12\">\n      <div class=\"profile-img\">\n        <div class=\"image-back\">\n          <img src=\"{{profileData?.info?.avatar}}\"\n          (click)=\"addPhotoToGallery()\" />\n          </div>\n          <img src=\"assets/icon/edit.svg\" class=\"edit-icon\" (click)=\"addPhotoToGallery()\"/>\n          <p class=\"user-name ion-no-margin\">{{profileData.first_name}} {{profileData.last_name}}</p>\n          <p class=\"user-position ion-no-margin\">Manager</p>\n      </div>\n    </ion-col>\n  </ion-row> -->\n\n\n  <!-- <ion-row class=\"profileRow\">\n    <ion-col size=\"12\">\n      <div class=\"profile-img\">\n        <div class=\"image-back\">\n          <img src=\"{{imageUrl}}{{profileData?.info?.avatar}}\" onerror=\"this.src='assets/images/user-profile.svg';\"\n            (click)=\"addPhotoToGallery()\" />\n        </div>\n        <p (click)=\"addPhotoToGallery()\">Change</p>\n      </div>\n    </ion-col>\n  </ion-row> -->\n  <!-- <ion-row class=\"inputRow\">\n    <ion-col>\n      <form [formGroup]=\"validations_form\">\n\n        <ion-label>First Name</ion-label>\n        <ion-item>\n          <ion-input type=\"text\" placeholder=\"First Name\" formControlName=\"name\" value></ion-input>\n        </ion-item>\n        <div class=\"inputHelpText\">\n          <ng-container *ngFor=\"let validation of validation_messages.name\">\n            <div class=\"error-message\"\n              *ngIf=\"validations_form.get('name').hasError(validation.type) && (validations_form.get('name').dirty || validations_form.get('name').touched)\">\n              {{validation.message}}\n            </div>\n          </ng-container>\n        </div>\n\n\n        <ion-label>Last Name</ion-label>\n        <ion-item>\n          <ion-input type=\"text\" placeholder=\"Last Name\" formControlName=\"lastname\" value></ion-input>\n        </ion-item>\n        <div class=\"inputHelpText\">\n          <ng-container *ngFor=\"let validation of validation_messages.lastname\">\n            <div class=\"error-message\"\n              *ngIf=\"validations_form.get('lastname').hasError(validation.type) && (validations_form.get('lastname').dirty || validations_form.get('lastname').touched)\">\n              {{validation.message}}\n            </div>\n          </ng-container>\n        </div>\n\n        <ion-label>Email</ion-label>\n        <ion-item>\n          <ion-input type=\"email\" placeholder=\"Email\" formControlName=\"email\"></ion-input>\n        </ion-item>\n\n      </form>\n    </ion-col>\n  </ion-row> -->\n</ion-content>\n\n<ion-footer class=\"ion-no-border\">\n  <ion-row>\n    <ion-col>\n      <ion-button [disabled]=\"!validations_form.valid\" (click)=\"onSubmit(validations_form.value)\">\n        SAVE\n      </ion-button>\n      <div class=\"footer-border\"></div>\n    </ion-col>\n  </ion-row>\n</ion-footer>\n";

/***/ })

}]);
//# sourceMappingURL=src_app_profile_profile_module_ts.js.map