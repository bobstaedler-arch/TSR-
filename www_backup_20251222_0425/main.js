(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["main"],{

/***/ 94114:
/*!***************************************!*\
  !*** ./src/app/app-routing.module.ts ***!
  \***************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AppRoutingModule: () => (/* binding */ AppRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 95072);



const routes = [{
  path: '',
  redirectTo: 'login',
  pathMatch: 'full'
}, {
  path: 'login',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_components_components_module_ts"), __webpack_require__.e("src_app_login_login_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./login/login.module */ 91307)).then(m => m.LoginPageModule)
}, {
  path: 'dashboard',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_components_components_module_ts"), __webpack_require__.e("common"), __webpack_require__.e("src_app_dashboard_dashboard_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./dashboard/dashboard.module */ 65631)).then(m => m.DashboardPageModule)
}, {
  path: 'content/:id',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_components_components_module_ts"), __webpack_require__.e("common"), __webpack_require__.e("src_app_content_content_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./content/content.module */ 94431)).then(m => m.ContentPageModule)
},
// {
//   path: 'content-detail/:id/:channelsId',
//   loadChildren: () => import('./content-detail/content-detail.module').then( m => m.ContentDetailPageModule)
// },
{
  path: 'content-detail/:id',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_components_components_module_ts"), __webpack_require__.e("src_app_content-detail_content-detail_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./content-detail/content-detail.module */ 46487)).then(m => m.ContentDetailPageModule)
}, {
  path: 'news',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_components_components_module_ts"), __webpack_require__.e("src_app_news_news_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./news/news.module */ 55799)).then(m => m.NewsPageModule)
}, {
  path: 'settings',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_components_components_module_ts"), __webpack_require__.e("src_app_settings_settings_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./settings/settings.module */ 58951)).then(m => m.SettingsPageModule)
}, {
  path: 'profile',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_components_components_module_ts"), __webpack_require__.e("src_app_profile_profile_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./profile/profile.module */ 4219)).then(m => m.ProfilePageModule)
}, {
  path: 'reset-password',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_components_components_module_ts"), __webpack_require__.e("src_app_reset-password_reset-password_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./reset-password/reset-password.module */ 60127)).then(m => m.ResetPasswordPageModule)
}, {
  path: 'notification',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_components_components_module_ts"), __webpack_require__.e("src_app_notification_notification_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./notification/notification.module */ 30323)).then(m => m.NotificationPageModule)
}, {
  path: 'news-detail/:id',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_components_components_module_ts"), __webpack_require__.e("src_app_news-detail_news-detail_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./news-detail/news-detail.module */ 91751)).then(m => m.NewsDetailPageModule)
}, {
  path: 'network',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_components_components_module_ts"), __webpack_require__.e("src_app_network_network_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./network/network.module */ 12347)).then(m => m.NetworkPageModule)
}, {
  path: 'forget-password',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_components_components_module_ts"), __webpack_require__.e("src_app_forget-password_forget-password_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./forget-password/forget-password.module */ 46851)).then(m => m.ForgetPasswordPageModule)
}, {
  path: 'sign-up',
  loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_sign-up_sign-up_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./sign-up/sign-up.module */ 32667)).then(m => m.SignUpPageModule)
}, {
  path: 'explore',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_components_components_module_ts"), __webpack_require__.e("common"), __webpack_require__.e("src_app_explore_explore_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./explore/explore.module */ 90983)).then(m => m.ExplorePageModule)
}, {
  path: 'events/:id',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_components_components_module_ts"), __webpack_require__.e("src_app_events_events_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./events/events.module */ 4647)).then(m => m.EventsPageModule)
}, {
  path: 'calender-events',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_components_components_module_ts"), __webpack_require__.e("src_app_calender-events_calender-events_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./calender-events/calender-events.module */ 38091)).then(m => m.CalenderEventsPageModule)
}, {
  path: 'otp',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_components_components_module_ts"), __webpack_require__.e("src_app_otp_otp_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./otp/otp.module */ 94867)).then(m => m.OtpPageModule)
}, {
  path: 'thank-you',
  loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_thank-you_thank-you_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./thank-you/thank-you.module */ 84011)).then(m => m.ThankYouPageModule)
}, {
  path: 'notification-center',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_components_components_module_ts"), __webpack_require__.e("src_app_notification-center_notification-center_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./notification-center/notification-center.module */ 34743)).then(m => m.NotificationCenterPageModule)
}, {
  path: 'all-content',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_components_components_module_ts"), __webpack_require__.e("src_app_all-content_all-content_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./all-content/all-content.module */ 671)).then(m => m.AllContentPageModule)
}, {
  path: 'community-network/:id',
  loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_community-network_community-network_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./community-network/community-network.module */ 27835)).then(m => m.CommunityNetworkPageModule)
}];
let AppRoutingModule = class AppRoutingModule {};
AppRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_0__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.NgModule)({
  imports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__.RouterModule.forRoot(routes, {
    preloadingStrategy: _angular_router__WEBPACK_IMPORTED_MODULE_2__.PreloadAllModules
  })],
  exports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__.RouterModule]
})], AppRoutingModule);


/***/ }),

/***/ 20092:
/*!**********************************!*\
  !*** ./src/app/app.component.ts ***!
  \**********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AppComponent: () => (/* binding */ AppComponent)
/* harmony export */ });
/* harmony import */ var _Volumes_MMWork_repo_silicon_valley_synergy_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _app_component_html_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./app.component.html?ngResource */ 61584);
/* harmony import */ var _app_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./app.component.scss?ngResource */ 37282);
/* harmony import */ var _app_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_app_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var _services_authentication_authentication_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./services/authentication/authentication.service */ 42059);
/* harmony import */ var _capacitor_device__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @capacitor/device */ 67801);
/* harmony import */ var _capacitor_browser__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @capacitor/browser */ 26515);
/* harmony import */ var _capacitor_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @capacitor/core */ 14070);
/* harmony import */ var _capacitor_push_notifications__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @capacitor/push-notifications */ 92132);
/* harmony import */ var _services_misc_misc_service__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./services/misc/misc.service */ 25399);
/* harmony import */ var src_environments_environment__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! src/environments/environment */ 45312);
/* harmony import */ var _services_api_api_service__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./services/api/api.service */ 46929);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @ionic/angular */ 3920);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @ionic/angular */ 37401);

var _AppComponent;









const {
  NativeMarket
} = _capacitor_core__WEBPACK_IMPORTED_MODULE_6__.Plugins;





let AppComponent = (_AppComponent = class AppComponent {
  constructor(authenticationService, router, misc, api, alertController) {
    this.authenticationService = authenticationService;
    this.router = router;
    this.misc = misc;
    this.api = api;
    this.alertController = alertController;
  }
  ngOnInit() {
    // this.normalPush();
    this.pushConfigure();
    // this.appUpdates();
    this.authenticationService.authenticationState.subscribe(state => {
      if (state) {
        this.router.navigate(['/dashboard'], {
          replaceUrl: true
        });
      } else if (state === false) {
        this.router.navigate(['/login'], {
          replaceUrl: true
        });
      }
    });
  }
  appUpdates() {
    var versionString = ((0,_ionic_angular__WEBPACK_IMPORTED_MODULE_11__.isPlatform)("android") ? "android_version=" : "ios_version=") + src_environments_environment__WEBPACK_IMPORTED_MODULE_9__.version;
    this.api.get(src_environments_environment__WEBPACK_IMPORTED_MODULE_9__.config + "?" + versionString).then(result => {
      if (result.type == "success" && result.data.forceUpdate) {
        this.showUpdateDilaogue();
      }
    });
  }
  showUpdateDilaogue() {
    var _this = this;
    return (0,_Volumes_MMWork_repo_silicon_valley_synergy_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const alert = yield _this.alertController.create({
        header: 'App update available',
        subHeader: "There's a new version available, please download in order to continue.",
        buttons: [{
          text: 'Download',
          role: 'confirm',
          handler: () => {
            if ((0,_ionic_angular__WEBPACK_IMPORTED_MODULE_11__.isPlatform)("android")) {
              NativeMarket.openStoreListing({
                appId: "com.splusni.app"
              });
            } else {
              window.open("itms-apps://itunes.apple.com/app/id1600234719");
            }
          }
        }]
      });
      yield alert.present();
    })();
  }
  pushConfigure() {
    var _this2 = this;
    _capacitor_push_notifications__WEBPACK_IMPORTED_MODULE_7__.PushNotifications.requestPermissions().then(result => {
      if (result.receive === 'granted') {
        // Register with Apple / Google to receive push via APNS/FCM
        _capacitor_push_notifications__WEBPACK_IMPORTED_MODULE_7__.PushNotifications.register();
      } else {
        // Show some error
      }
    });
    // On success, we should be able to receive notifications
    _capacitor_push_notifications__WEBPACK_IMPORTED_MODULE_7__.PushNotifications.addListener('registration', token => {
      localStorage.setItem('device_token', token.value.toString());
      this.logDeviceInfo();
      this.authenticationService.validateToken();
      console.log('Push registration success, token: ' + JSON.stringify(token));
    });
    // Some issue with our setup and push will not work
    _capacitor_push_notifications__WEBPACK_IMPORTED_MODULE_7__.PushNotifications.addListener('registrationError', error => {
      alert('Error on registration: ' + JSON.stringify(error));
      this.authenticationService.validateToken();
    });
    // Show us the notification payload if the app is open on our device
    _capacitor_push_notifications__WEBPACK_IMPORTED_MODULE_7__.PushNotifications.addListener('pushNotificationReceived', notification => {
      this.misc.showToast(1, notification.data.aps.alert.title);
    });
    // Method called when tapping on a notification
    _capacitor_push_notifications__WEBPACK_IMPORTED_MODULE_7__.PushNotifications.addListener('pushNotificationActionPerformed', /*#__PURE__*/function () {
      var _ref = (0,_Volumes_MMWork_repo_silicon_valley_synergy_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (notification) {
        if (notification.notification.data.link) {
          // alert(notification.notification.data.link )
          yield _capacitor_browser__WEBPACK_IMPORTED_MODULE_5__.Browser.open({
            url: notification.notification.data.link
          });
        } else if (notification.notification.data.contentId) {
          _this2.router.navigate(['/content-detail/' + notification.notification.data.contentId]);
        }
      });
      return function (_x) {
        return _ref.apply(this, arguments);
      };
    }());
  }
  logDeviceInfo() {
    return (0,_Volumes_MMWork_repo_silicon_valley_synergy_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const info = yield _capacitor_device__WEBPACK_IMPORTED_MODULE_4__.Device.getId();
      console.log(info);
      localStorage.setItem('device_id', info.identifier);
    })();
  }
}, _AppComponent.ctorParameters = () => [{
  type: _services_authentication_authentication_service__WEBPACK_IMPORTED_MODULE_3__.AuthenticationService
}, {
  type: _angular_router__WEBPACK_IMPORTED_MODULE_12__.Router
}, {
  type: _services_misc_misc_service__WEBPACK_IMPORTED_MODULE_8__.MiscService
}, {
  type: _services_api_api_service__WEBPACK_IMPORTED_MODULE_10__.ApiService
}, {
  type: _ionic_angular__WEBPACK_IMPORTED_MODULE_13__.AlertController
}], _AppComponent);
AppComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_14__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_15__.Component)({
  selector: 'app-root',
  template: _app_component_html_ngResource__WEBPACK_IMPORTED_MODULE_1__,
  styles: [(_app_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_2___default())]
})], AppComponent);


/***/ }),

/***/ 50635:
/*!*******************************!*\
  !*** ./src/app/app.module.ts ***!
  \*******************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AppModule: () => (/* binding */ AppModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_platform_browser__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/platform-browser */ 80436);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 37401);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @ionic/angular */ 78205);
/* harmony import */ var _app_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./app.component */ 20092);
/* harmony import */ var _app_routing_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./app-routing.module */ 94114);
/* harmony import */ var _angular_platform_browser_animations__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/platform-browser/animations */ 43835);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/common/http */ 46443);









let AppModule = class AppModule {};
AppModule = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.NgModule)({
  declarations: [_app_component__WEBPACK_IMPORTED_MODULE_0__.AppComponent],
  imports: [_angular_platform_browser__WEBPACK_IMPORTED_MODULE_4__.BrowserModule, _angular_platform_browser_animations__WEBPACK_IMPORTED_MODULE_5__.BrowserAnimationsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonicModule.forRoot(), _app_routing_module__WEBPACK_IMPORTED_MODULE_1__.AppRoutingModule, _angular_common_http__WEBPACK_IMPORTED_MODULE_7__.HttpClientModule],
  providers: [{
    provide: _angular_router__WEBPACK_IMPORTED_MODULE_8__.RouteReuseStrategy,
    useClass: _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonicRouteStrategy
  }],
  bootstrap: [_app_component__WEBPACK_IMPORTED_MODULE_0__.AppComponent]
})], AppModule);


/***/ }),

/***/ 46929:
/*!*********************************************!*\
  !*** ./src/app/services/api/api.service.ts ***!
  \*********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ApiService: () => (/* binding */ ApiService)
/* harmony export */ });
/* harmony import */ var _Volumes_MMWork_repo_silicon_valley_synergy_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common/http */ 46443);

var _ApiService;



let ApiService = (_ApiService = class ApiService {
  constructor(http) {
    this.http = http;
  }
  get(url) {
    var _this = this;
    return (0,_Volumes_MMWork_repo_silicon_valley_synergy_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return new Promise(resolve => {
        const userToken = localStorage.getItem('USERTOKEN');
        var headers = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        if (userToken && userToken !== '') {
          headers = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders({
            'Authorization': `Bearer ${userToken}`
          });
        }
        // WEB version
        _this.http.get(url, {
          headers
        }).subscribe(result => {
          resolve(result);
        }, error => {
          resolve(JSON.parse(error._body));
        });
      });
    })();
  }
  post(url, data) {
    var _this2 = this;
    return (0,_Volumes_MMWork_repo_silicon_valley_synergy_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return new Promise(resolve => {
        const userToken = localStorage.getItem('USERTOKEN');
        var headers = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        if (userToken && userToken !== '') {
          headers = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders({
            'Authorization': `Bearer ${userToken}`
          });
        }
        _this2.http.post(url, data, {
          headers: headers
        }).subscribe(result => {
          resolve(result);
        }, error => {
          // resolve(JSON.parse(error._body));
          resolve(error.error);
        });
      });
    })();
  }
}, _ApiService.ctorParameters = () => [{
  type: _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpClient
}], _ApiService);
ApiService = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.Injectable)({
  providedIn: 'root'
})], ApiService);


/***/ }),

/***/ 42059:
/*!*******************************************************************!*\
  !*** ./src/app/services/authentication/authentication.service.ts ***!
  \*******************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AuthenticationService: () => (/* binding */ AuthenticationService)
/* harmony export */ });
/* harmony import */ var _Volumes_MMWork_repo_silicon_valley_synergy_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 3920);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! rxjs */ 75797);
/* harmony import */ var src_environments_environment__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! src/environments/environment */ 45312);
/* harmony import */ var _api_api_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../api/api.service */ 46929);
/* harmony import */ var _misc_misc_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../misc/misc.service */ 25399);
/* harmony import */ var _capacitor_device__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @capacitor/device */ 67801);

var _AuthenticationService;









let AuthenticationService = (_AuthenticationService = class AuthenticationService {
  constructor(api, misc, router) {
    this.api = api;
    this.misc = misc;
    this.router = router;
    this.authenticationState = new rxjs__WEBPACK_IMPORTED_MODULE_5__.BehaviorSubject(null);
    this.imageState = new rxjs__WEBPACK_IMPORTED_MODULE_5__.BehaviorSubject(false);
    this.userInfo = localStorage.getItem('USERDATA') ? JSON.parse(localStorage.getItem('USERDATA')) : null;
    this.token = localStorage.getItem('USERTOKEN') ? localStorage.getItem('USERTOKEN') : null;
    this.profileData = {};
    this.validateToken();
  }
  validateToken() {
    var _this = this;
    return new Promise( /*#__PURE__*/function () {
      var _ref = (0,_Volumes_MMWork_repo_silicon_valley_synergy_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (resolve) {
        const info = yield _capacitor_device__WEBPACK_IMPORTED_MODULE_4__.Device.getId();
        localStorage.setItem('device_id', info.identifier);
        var device_token = localStorage.getItem('device_token');
        var device_type = (0,_ionic_angular__WEBPACK_IMPORTED_MODULE_6__.isPlatform)("android") ? "android" : (0,_ionic_angular__WEBPACK_IMPORTED_MODULE_6__.isPlatform)("ios") ? "ios" : "web";
        // console.log("this.token = ", this.token)
        // if (this.token) {
        localStorage.setItem('USERTOKEN', "");
        console.log(src_environments_environment__WEBPACK_IMPORTED_MODULE_1__.validatetoken);
        console.log(JSON.stringify({
          device_id: info.identifier,
          device_token: device_token,
          device_type: device_type
        }));
        _this.api.post(src_environments_environment__WEBPACK_IMPORTED_MODULE_1__.validatetoken, {
          device_id: info.identifier,
          device_token: device_token,
          device_type: device_type
        }).then(result => {
          if ((result === null || result === void 0 ? void 0 : result.status) == 200) {
            var _result$data, _result$data2;
            // console.log("true")
            (result === null || result === void 0 || (_result$data = result.data) === null || _result$data === void 0 ? void 0 : _result$data.token) && localStorage.setItem("USERTOKEN", result === null || result === void 0 || (_result$data2 = result.data) === null || _result$data2 === void 0 ? void 0 : _result$data2.token);
            _this.authenticationState.next(true);
          } else {
            // console.log("false")
            _this.logout();
            _this.authenticationState.next(false);
          }
          resolve(result);
        });
        // } else {
        //   console.log("false else")
        //   this.authenticationState.next(false);
        // }
      });
      return function (_x) {
        return _ref.apply(this, arguments);
      };
    }());
  }
  signupUp(payload) {
    return new Promise(resolve => {
      this.api.post(src_environments_environment__WEBPACK_IMPORTED_MODULE_1__.register, payload).then(result => {
        if (result.status == 200) {
          this.userInfo = result.data;
          this.token = result.data.token;
          localStorage.setItem('USERTOKEN', result.data.token);
          localStorage.setItem('USERDATA', JSON.stringify(result.data));
          this.authenticationState.next(true);
        }
        resolve(result);
      });
    });
  }
  login(data) {
    return new Promise(resolve => {
      this.api.post(src_environments_environment__WEBPACK_IMPORTED_MODULE_1__.login, data).then(result => {
        // console.log(result);
        if (result.status === 200) {
          this.userInfo = result.data;
          this.token = result.data.token;
          localStorage.setItem('USERTOKEN', result.data.token);
          localStorage.setItem('USERDATA', JSON.stringify(result.data));
          this.authenticationState.next(true);
        }
        resolve(result);
      });
    });
  }
  logout() {
    return new Promise(resolve => {
      this.userInfo = null;
      this.token = null;
      localStorage.removeItem('USERTOKEN');
      localStorage.removeItem('USERDATA');
      this.authenticationState.next(false);
    });
  }
  getProfile() {
    return new Promise(resolve => {
      this.api.get(src_environments_environment__WEBPACK_IMPORTED_MODULE_1__.myProfile).then(result => {
        resolve(result);
      });
    });
  }
  setNotification(data) {
    this.userInfo.news_notification_setting = data.news_notification_setting;
    this.userInfo.campaign_notification_setting = data.campaign_notification_setting;
    this.userInfo.groupchat_notification_setting = data.groupchat_notification_setting;
    localStorage.setItem('USERDATA', JSON.stringify(this.userInfo));
  }
  getItems(id) {
    return new Promise(resolve => {
      const url = `${src_environments_environment__WEBPACK_IMPORTED_MODULE_1__.allChannels}?channel_id=${id}`;
      this.api.get(url).then(result => {
        resolve(result);
      });
    });
  }
}, _AuthenticationService.ctorParameters = () => [{
  type: _api_api_service__WEBPACK_IMPORTED_MODULE_2__.ApiService
}, {
  type: _misc_misc_service__WEBPACK_IMPORTED_MODULE_3__.MiscService
}, {
  type: _angular_router__WEBPACK_IMPORTED_MODULE_7__.Router
}], _AuthenticationService);
AuthenticationService = (0,tslib__WEBPACK_IMPORTED_MODULE_8__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_9__.Injectable)({
  providedIn: 'root'
})], AuthenticationService);


/***/ }),

/***/ 25399:
/*!***********************************************!*\
  !*** ./src/app/services/misc/misc.service.ts ***!
  \***********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   MiscService: () => (/* binding */ MiscService)
/* harmony export */ });
/* harmony import */ var _Volumes_MMWork_repo_silicon_valley_synergy_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @ionic/angular */ 37401);

var _MiscService;



let MiscService = (_MiscService = class MiscService {
  constructor(loadingController, toastController) {
    var _this = this;
    this.loadingController = loadingController;
    this.toastController = toastController;
    this.presentLoading = /*#__PURE__*/(0,_Volumes_MMWork_repo_silicon_valley_synergy_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this.presenLoading = yield _this.loadingController.create({
        message: 'Please wait...'
      });
      _this.presenLoading.present();
    });
    this.closePresentLoading = () => {
      if (this.presenLoading) {
        this.presenLoading.dismiss();
      }
    };
    this.filterList = [{
      name: 'Article',
      value: 'article',
      color: '#2D9CDB'
    }, {
      name: 'About us',
      value: 'challenges',
      color: '#2D9CDB'
    }, {
      name: 'Campaign',
      value: 'announcements',
      color: '#EB5757'
    }, {
      name: 'Events',
      value: 'events',
      color: '#9B51E0'
    }, {
      name: 'Letters',
      value: 'letters',
      color: '#262262'
    }, {
      name: 'News',
      value: 'learning_module_pdf',
      color: '#2D9CDB'
    }, {
      name: 'Presentations',
      value: 'presentations',
      color: '#18C1F3'
    }, {
      name: 'Schedule',
      value: 'schedule',
      color: '#18C1F3'
    }];
  }
  showToast(type, message) {
    var _this2 = this;
    return (0,_Volumes_MMWork_repo_silicon_valley_synergy_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const toast = yield _this2.toastController.create({
        message: message,
        duration: 3000,
        cssClass: type == 0 ? 'errorToaster' : 'successToaster'
      });
      toast.present();
    })();
  }
}, _MiscService.ctorParameters = () => [{
  type: _ionic_angular__WEBPACK_IMPORTED_MODULE_1__.LoadingController
}, {
  type: _ionic_angular__WEBPACK_IMPORTED_MODULE_1__.ToastController
}], _MiscService);
MiscService = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.Injectable)({
  providedIn: 'root'
})], MiscService);


/***/ }),

/***/ 45312:
/*!*****************************************!*\
  !*** ./src/environments/environment.ts ***!
  \*****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   allChannel: () => (/* binding */ allChannel),
/* harmony export */   allChannels: () => (/* binding */ allChannels),
/* harmony export */   category: () => (/* binding */ category),
/* harmony export */   changePasswordByEmail: () => (/* binding */ changePasswordByEmail),
/* harmony export */   community: () => (/* binding */ community),
/* harmony export */   config: () => (/* binding */ config),
/* harmony export */   content: () => (/* binding */ content),
/* harmony export */   contenttype: () => (/* binding */ contenttype),
/* harmony export */   dashboard: () => (/* binding */ dashboard),
/* harmony export */   environment: () => (/* binding */ environment),
/* harmony export */   events: () => (/* binding */ events),
/* harmony export */   forgetPassword: () => (/* binding */ forgetPassword),
/* harmony export */   getQuestionslist: () => (/* binding */ getQuestionslist),
/* harmony export */   group: () => (/* binding */ group),
/* harmony export */   groups: () => (/* binding */ groups),
/* harmony export */   imageUrl: () => (/* binding */ imageUrl),
/* harmony export */   login: () => (/* binding */ login),
/* harmony export */   myProfile: () => (/* binding */ myProfile),
/* harmony export */   news: () => (/* binding */ news),
/* harmony export */   newsMedia: () => (/* binding */ newsMedia),
/* harmony export */   notification: () => (/* binding */ notification),
/* harmony export */   notifications: () => (/* binding */ notifications),
/* harmony export */   podcast: () => (/* binding */ podcast),
/* harmony export */   register: () => (/* binding */ register),
/* harmony export */   resetPassword: () => (/* binding */ resetPassword),
/* harmony export */   updateProfile: () => (/* binding */ updateProfile),
/* harmony export */   validatetoken: () => (/* binding */ validatetoken),
/* harmony export */   version: () => (/* binding */ version)
/* harmony export */ });
// This file can be replaced during build by using the `fileReplacements` array.
// `ng build --prod` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.
const environment = {
  production: false
};
const version = 2.7;
const serverUrl = 'https://thesynergyreport.com/api';
const imageUrl = 'https://thesynergyreport.com/public/upload/item/';
const register = `${serverUrl}/register`;
const login = `${serverUrl}/login`;
const validatetoken = `${serverUrl}/login/validate`;
const forgetPassword = `${serverUrl}/password/email`;
const changePasswordByEmail = `${serverUrl}/set-password-email`;
const myProfile = `${serverUrl}/my-profile`;
const dashboard = `${serverUrl}/dashboard`;
const news = `${serverUrl}/news`;
const newsMedia = `${serverUrl}/news?category_name=media`;
const allChannels = `${serverUrl}/ocean_contents`;
const allChannel = `${serverUrl}/ocean-channels`;
const groups = `${serverUrl}/groups`;
const resetPassword = `${serverUrl}/change-password`;
const notification = `${serverUrl}/update-notification`;
const updateProfile = `${serverUrl}/my-profile`;
const events = `${serverUrl}/event`;
const content = `${serverUrl}/ocean_contents`;
const contenttype = `${serverUrl}/content-type`;
const getQuestionslist = `${serverUrl}/ocean_quiz_survey`;
const config = `${serverUrl}/config`;
const group = `${serverUrl}/group`;
const notifications = `${serverUrl}/notification`;
const category = `${serverUrl}/category`;
const community = `${serverUrl}/community`;
const podcast = `${serverUrl}/podcast`;
// export const firebaseConfig = {
//   apiKey: "AIzaSyBJY7tH4FsoikqF6rQkQvKKxVbcJYhEx60",
//   authDomain: "splusni.firebaseapp.com",
//   databaseURL: "https://splusni-default-rtdb.firebaseio.com",
//   projectId: "splusni",
//   storageBucket: "splusni.appspot.com",
//   messagingSenderId: "1006362968996",
//   appId: "1:1006362968996:web:9b7ed0c3fb341cc0b27731",
//   measurementId: "G-BFJNGNKXP9"
// };
/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/dist/zone-error';  // Included with Angular CLI.

/***/ }),

/***/ 84429:
/*!*********************!*\
  !*** ./src/main.ts ***!
  \*********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_platform_browser_dynamic__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/platform-browser-dynamic */ 52476);
/* harmony import */ var _app_app_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./app/app.module */ 50635);
/* harmony import */ var _environments_environment__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./environments/environment */ 45312);




if (_environments_environment__WEBPACK_IMPORTED_MODULE_1__.environment.production) {
  (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.enableProdMode)();
}
(0,_angular_platform_browser_dynamic__WEBPACK_IMPORTED_MODULE_3__.platformBrowserDynamic)().bootstrapModule(_app_app_module__WEBPACK_IMPORTED_MODULE_0__.AppModule).catch(err => console.log(err));

/***/ }),

/***/ 88996:
/*!******************************************************************************************************************************************!*\
  !*** ./node_modules/@ionic/core/dist/esm/ lazy ^\.\/.*\.entry\.js$ include: \.entry\.js$ exclude: \.system\.entry\.js$ namespace object ***!
  \******************************************************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

var map = {
	"./ion-accordion_2.entry.js": [
		37518,
		"common",
		"node_modules_ionic_core_dist_esm_ion-accordion_2_entry_js"
	],
	"./ion-action-sheet.entry.js": [
		41981,
		"common",
		"node_modules_ionic_core_dist_esm_ion-action-sheet_entry_js"
	],
	"./ion-alert.entry.js": [
		71603,
		"common",
		"node_modules_ionic_core_dist_esm_ion-alert_entry_js"
	],
	"./ion-app_8.entry.js": [
		82273,
		"common",
		"node_modules_ionic_core_dist_esm_ion-app_8_entry_js"
	],
	"./ion-avatar_3.entry.js": [
		19642,
		"node_modules_ionic_core_dist_esm_ion-avatar_3_entry_js"
	],
	"./ion-back-button.entry.js": [
		32095,
		"common",
		"node_modules_ionic_core_dist_esm_ion-back-button_entry_js"
	],
	"./ion-backdrop.entry.js": [
		72335,
		"node_modules_ionic_core_dist_esm_ion-backdrop_entry_js"
	],
	"./ion-breadcrumb_2.entry.js": [
		78221,
		"common",
		"node_modules_ionic_core_dist_esm_ion-breadcrumb_2_entry_js"
	],
	"./ion-button_2.entry.js": [
		47184,
		"node_modules_ionic_core_dist_esm_ion-button_2_entry_js"
	],
	"./ion-card_5.entry.js": [
		38759,
		"node_modules_ionic_core_dist_esm_ion-card_5_entry_js"
	],
	"./ion-checkbox.entry.js": [
		24248,
		"node_modules_ionic_core_dist_esm_ion-checkbox_entry_js"
	],
	"./ion-chip.entry.js": [
		69863,
		"node_modules_ionic_core_dist_esm_ion-chip_entry_js"
	],
	"./ion-col_3.entry.js": [
		51769,
		"node_modules_ionic_core_dist_esm_ion-col_3_entry_js"
	],
	"./ion-datetime-button.entry.js": [
		2569,
		"default-node_modules_ionic_core_dist_esm_data-bb424ba8_js",
		"node_modules_ionic_core_dist_esm_ion-datetime-button_entry_js"
	],
	"./ion-datetime_3.entry.js": [
		76534,
		"default-node_modules_ionic_core_dist_esm_data-bb424ba8_js",
		"common",
		"node_modules_ionic_core_dist_esm_ion-datetime_3_entry_js"
	],
	"./ion-fab_3.entry.js": [
		25458,
		"common",
		"node_modules_ionic_core_dist_esm_ion-fab_3_entry_js"
	],
	"./ion-img.entry.js": [
		70654,
		"node_modules_ionic_core_dist_esm_ion-img_entry_js"
	],
	"./ion-infinite-scroll_2.entry.js": [
		36034,
		"common",
		"node_modules_ionic_core_dist_esm_ion-infinite-scroll_2_entry_js"
	],
	"./ion-input.entry.js": [
		20761,
		"default-node_modules_ionic_core_dist_esm_form-controller-21dd62b1_js-node_modules_ionic_core_-a176d1",
		"common",
		"node_modules_ionic_core_dist_esm_ion-input_entry_js"
	],
	"./ion-item-option_3.entry.js": [
		6492,
		"common",
		"node_modules_ionic_core_dist_esm_ion-item-option_3_entry_js"
	],
	"./ion-item_8.entry.js": [
		29557,
		"common",
		"node_modules_ionic_core_dist_esm_ion-item_8_entry_js"
	],
	"./ion-loading.entry.js": [
		68353,
		"common",
		"node_modules_ionic_core_dist_esm_ion-loading_entry_js"
	],
	"./ion-menu_3.entry.js": [
		51024,
		"common",
		"node_modules_ionic_core_dist_esm_ion-menu_3_entry_js"
	],
	"./ion-modal.entry.js": [
		29160,
		"common",
		"node_modules_ionic_core_dist_esm_ion-modal_entry_js"
	],
	"./ion-nav_2.entry.js": [
		60393,
		"node_modules_ionic_core_dist_esm_ion-nav_2_entry_js"
	],
	"./ion-picker-column-internal.entry.js": [
		23970,
		"common",
		"node_modules_ionic_core_dist_esm_ion-picker-column-internal_entry_js"
	],
	"./ion-picker-internal.entry.js": [
		20437,
		"node_modules_ionic_core_dist_esm_ion-picker-internal_entry_js"
	],
	"./ion-popover.entry.js": [
		16772,
		"common",
		"node_modules_ionic_core_dist_esm_ion-popover_entry_js"
	],
	"./ion-progress-bar.entry.js": [
		34810,
		"node_modules_ionic_core_dist_esm_ion-progress-bar_entry_js"
	],
	"./ion-radio_2.entry.js": [
		14639,
		"common",
		"node_modules_ionic_core_dist_esm_ion-radio_2_entry_js"
	],
	"./ion-range.entry.js": [
		90628,
		"common",
		"node_modules_ionic_core_dist_esm_ion-range_entry_js"
	],
	"./ion-refresher_2.entry.js": [
		10852,
		"common",
		"node_modules_ionic_core_dist_esm_ion-refresher_2_entry_js"
	],
	"./ion-reorder_2.entry.js": [
		61479,
		"common",
		"node_modules_ionic_core_dist_esm_ion-reorder_2_entry_js"
	],
	"./ion-ripple-effect.entry.js": [
		24065,
		"node_modules_ionic_core_dist_esm_ion-ripple-effect_entry_js"
	],
	"./ion-route_4.entry.js": [
		57971,
		"node_modules_ionic_core_dist_esm_ion-route_4_entry_js"
	],
	"./ion-searchbar.entry.js": [
		93184,
		"common",
		"node_modules_ionic_core_dist_esm_ion-searchbar_entry_js"
	],
	"./ion-segment_2.entry.js": [
		469,
		"common",
		"node_modules_ionic_core_dist_esm_ion-segment_2_entry_js"
	],
	"./ion-select_3.entry.js": [
		78471,
		"common",
		"node_modules_ionic_core_dist_esm_ion-select_3_entry_js"
	],
	"./ion-spinner.entry.js": [
		40388,
		"common",
		"node_modules_ionic_core_dist_esm_ion-spinner_entry_js"
	],
	"./ion-split-pane.entry.js": [
		42392,
		"node_modules_ionic_core_dist_esm_ion-split-pane_entry_js"
	],
	"./ion-tab-bar_2.entry.js": [
		36059,
		"common",
		"node_modules_ionic_core_dist_esm_ion-tab-bar_2_entry_js"
	],
	"./ion-tab_2.entry.js": [
		5427,
		"node_modules_ionic_core_dist_esm_ion-tab_2_entry_js"
	],
	"./ion-text.entry.js": [
		50198,
		"node_modules_ionic_core_dist_esm_ion-text_entry_js"
	],
	"./ion-textarea.entry.js": [
		1735,
		"default-node_modules_ionic_core_dist_esm_form-controller-21dd62b1_js-node_modules_ionic_core_-a176d1",
		"node_modules_ionic_core_dist_esm_ion-textarea_entry_js"
	],
	"./ion-toast.entry.js": [
		7510,
		"common",
		"node_modules_ionic_core_dist_esm_ion-toast_entry_js"
	],
	"./ion-toggle.entry.js": [
		45297,
		"common",
		"node_modules_ionic_core_dist_esm_ion-toggle_entry_js"
	]
};
function webpackAsyncContext(req) {
	if(!__webpack_require__.o(map, req)) {
		return Promise.resolve().then(() => {
			var e = new Error("Cannot find module '" + req + "'");
			e.code = 'MODULE_NOT_FOUND';
			throw e;
		});
	}

	var ids = map[req], id = ids[0];
	return Promise.all(ids.slice(1).map(__webpack_require__.e)).then(() => {
		return __webpack_require__(id);
	});
}
webpackAsyncContext.keys = () => (Object.keys(map));
webpackAsyncContext.id = 88996;
module.exports = webpackAsyncContext;

/***/ }),

/***/ 54140:
/*!************************************************************************************************************************************************************!*\
  !*** ./node_modules/@stencil/core/internal/client/ lazy ^\.\/.*\.entry\.js.*$ include: \.entry\.js$ exclude: \.system\.entry\.js$ strict namespace object ***!
  \************************************************************************************************************************************************************/
/***/ ((module) => {

function webpackEmptyAsyncContext(req) {
	// Here Promise.resolve().then() is used instead of new Promise() to prevent
	// uncaught exception popping up in devtools
	return Promise.resolve().then(() => {
		var e = new Error("Cannot find module '" + req + "'");
		e.code = 'MODULE_NOT_FOUND';
		throw e;
	});
}
webpackEmptyAsyncContext.keys = () => ([]);
webpackEmptyAsyncContext.resolve = webpackEmptyAsyncContext;
webpackEmptyAsyncContext.id = 54140;
module.exports = webpackEmptyAsyncContext;

/***/ }),

/***/ 37282:
/*!***********************************************!*\
  !*** ./src/app/app.component.scss?ngResource ***!
  \***********************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 53142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../node_modules/css-loader/dist/runtime/api.js */ 35950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `ion-app {
  margin: 0 auto;
  box-shadow: 0px 17px 13px 5px var(--boulder2);
  max-width: 415px;
}`, "",{"version":3,"sources":["webpack://./src/app/app.component.scss"],"names":[],"mappings":"AAAA;EACI,cAAA;EACA,6CAAA;EACA,gBAAA;AACJ","sourcesContent":["ion-app {\n    margin: 0 auto;\n    box-shadow: 0px 17px 13px 5px var(--boulder2);\n    max-width: 415px;\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 61584:
/*!***********************************************!*\
  !*** ./src/app/app.component.html?ngResource ***!
  \***********************************************/
/***/ ((module) => {

"use strict";
module.exports = "<ion-app>\n  <ion-router-outlet></ion-router-outlet>\n</ion-app>\n";

/***/ })

},
/******/ __webpack_require__ => { // webpackRuntimeModules
/******/ var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
/******/ __webpack_require__.O(0, ["vendor"], () => (__webpack_exec__(84429)));
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ }
]);
//# sourceMappingURL=main.js.map