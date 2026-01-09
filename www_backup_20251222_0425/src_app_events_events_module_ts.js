(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_events_events_module_ts"],{

/***/ 49982:
/*!*************************************************!*\
  !*** ./src/app/events/events-routing.module.ts ***!
  \*************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   EventsPageRoutingModule: () => (/* binding */ EventsPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var _events_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./events.page */ 30464);




const routes = [{
  path: '',
  component: _events_page__WEBPACK_IMPORTED_MODULE_0__.EventsPage
}];
let EventsPageRoutingModule = class EventsPageRoutingModule {};
EventsPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
  imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
  exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule]
})], EventsPageRoutingModule);


/***/ }),

/***/ 4647:
/*!*****************************************!*\
  !*** ./src/app/events/events.module.ts ***!
  \*****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   EventsPageModule: () => (/* binding */ EventsPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/common */ 60316);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @ionic/angular */ 37401);
/* harmony import */ var _events_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./events-routing.module */ 49982);
/* harmony import */ var _events_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./events.page */ 30464);
/* harmony import */ var _components_components_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../components/components.module */ 55553);
/* harmony import */ var _awesome_cordova_plugins_calendar_ngx__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @awesome-cordova-plugins/calendar/ngx */ 42663);









let EventsPageModule = class EventsPageModule {};
EventsPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_4__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_5__.NgModule)({
  imports: [_angular_common__WEBPACK_IMPORTED_MODULE_6__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_7__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_8__.IonicModule, _events_routing_module__WEBPACK_IMPORTED_MODULE_0__.EventsPageRoutingModule, _components_components_module__WEBPACK_IMPORTED_MODULE_2__.ComponentsModule],
  declarations: [_events_page__WEBPACK_IMPORTED_MODULE_1__.EventsPage],
  providers: [_awesome_cordova_plugins_calendar_ngx__WEBPACK_IMPORTED_MODULE_3__.Calendar]
})], EventsPageModule);


/***/ }),

/***/ 30464:
/*!***************************************!*\
  !*** ./src/app/events/events.page.ts ***!
  \***************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   EventsPage: () => (/* binding */ EventsPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _events_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./events.page.html?ngResource */ 94220);
/* harmony import */ var _events_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./events.page.scss?ngResource */ 75096);
/* harmony import */ var _events_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_events_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _services_api_api_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../services/api/api.service */ 46929);
/* harmony import */ var _services_misc_misc_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../services/misc/misc.service */ 25399);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var src_environments_environment__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/environments/environment */ 45312);
/* harmony import */ var _awesome_cordova_plugins_calendar_ngx__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @awesome-cordova-plugins/calendar/ngx */ 42663);
var _EventsPage;









let EventsPage = (_EventsPage = class EventsPage {
  constructor(api, misc, activatedRoute, router, calendar) {
    this.api = api;
    this.misc = misc;
    this.activatedRoute = activatedRoute;
    this.router = router;
    this.calendar = calendar;
    this.events = null;
    this.eventsId = null;
    this.imageUrl = src_environments_environment__WEBPACK_IMPORTED_MODULE_4__.imageUrl;
    this.availableCalendar = null;
  }
  ngOnInit() {
    if (this.activatedRoute.snapshot.paramMap.get('id')) this.eventsId = parseInt(this.activatedRoute.snapshot.paramMap.get('id'));
    if (this.eventsId) this.eventDetail();else this.router.navigate(['/calender-events']);
  }
  eventDetail() {
    const url = `${src_environments_environment__WEBPACK_IMPORTED_MODULE_4__.events}/${this.eventsId}`;
    this.api.get(url).then(result => {
      if (result.status == "200") {
        this.events = result.data;
      } else {
        var _result$data;
        this.misc.showToast(0, result === null || result === void 0 || (_result$data = result.data) === null || _result$data === void 0 ? void 0 : _result$data.message);
      }
    });
  }
  eventsave() {
    console.log("this.events", this.events);
    if (this.events) {
      this.calendar.createEventInteractively(this.events.event_name,
      // title
      this.events.event_details,
      // Details
      this.events.event_address,
      // Address
      new Date(this.events.event_start_date),
      // start date
      this.events.event_end_date // end date
      );

      this.availableCalendar = this.calendar.listCalendars();
      console.log("save-event", this.availableCalendar);
    } else {
      console.log("Could not able to set the calendar");
    }
  }
}, _EventsPage.ctorParameters = () => [{
  type: _services_api_api_service__WEBPACK_IMPORTED_MODULE_2__.ApiService
}, {
  type: _services_misc_misc_service__WEBPACK_IMPORTED_MODULE_3__.MiscService
}, {
  type: _angular_router__WEBPACK_IMPORTED_MODULE_6__.ActivatedRoute
}, {
  type: _angular_router__WEBPACK_IMPORTED_MODULE_6__.Router
}, {
  type: _awesome_cordova_plugins_calendar_ngx__WEBPACK_IMPORTED_MODULE_5__.Calendar
}], _EventsPage);
EventsPage = (0,tslib__WEBPACK_IMPORTED_MODULE_7__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_8__.Component)({
  selector: 'app-events',
  template: _events_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
  styles: [(_events_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default())]
})], EventsPage);


/***/ }),

/***/ 42663:
/*!*********************************************************************!*\
  !*** ./node_modules/@awesome-cordova-plugins/calendar/ngx/index.js ***!
  \*********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Calendar: () => (/* binding */ Calendar)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _awesome_cordova_plugins_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @awesome-cordova-plugins/core */ 92456);




var Calendar = /** @class */function (_super) {
  (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__extends)(Calendar, _super);
  function Calendar() {
    return _super !== null && _super.apply(this, arguments) || this;
  }
  Calendar.prototype.hasReadWritePermission = function () {
    return (0,_awesome_cordova_plugins_core__WEBPACK_IMPORTED_MODULE_0__.cordova)(this, "hasReadWritePermission", {}, arguments);
  };
  Calendar.prototype.hasReadPermission = function () {
    return (0,_awesome_cordova_plugins_core__WEBPACK_IMPORTED_MODULE_0__.cordova)(this, "hasReadPermission", {}, arguments);
  };
  Calendar.prototype.hasWritePermission = function () {
    return (0,_awesome_cordova_plugins_core__WEBPACK_IMPORTED_MODULE_0__.cordova)(this, "hasWritePermission", {}, arguments);
  };
  Calendar.prototype.requestWritePermission = function () {
    return (0,_awesome_cordova_plugins_core__WEBPACK_IMPORTED_MODULE_0__.cordova)(this, "requestWritePermission", {}, arguments);
  };
  Calendar.prototype.requestReadPermission = function () {
    return (0,_awesome_cordova_plugins_core__WEBPACK_IMPORTED_MODULE_0__.cordova)(this, "requestReadPermission", {}, arguments);
  };
  Calendar.prototype.requestReadWritePermission = function () {
    return (0,_awesome_cordova_plugins_core__WEBPACK_IMPORTED_MODULE_0__.cordova)(this, "requestReadWritePermission", {}, arguments);
  };
  Calendar.prototype.createCalendar = function (nameOrOptions) {
    return (0,_awesome_cordova_plugins_core__WEBPACK_IMPORTED_MODULE_0__.cordova)(this, "createCalendar", {}, arguments);
  };
  Calendar.prototype.deleteCalendar = function (name) {
    return (0,_awesome_cordova_plugins_core__WEBPACK_IMPORTED_MODULE_0__.cordova)(this, "deleteCalendar", {}, arguments);
  };
  Calendar.prototype.getCalendarOptions = function () {
    return (0,_awesome_cordova_plugins_core__WEBPACK_IMPORTED_MODULE_0__.cordova)(this, "getCalendarOptions", {
      "sync": true
    }, arguments);
  };
  Calendar.prototype.getCreateCalendarOptions = function () {
    return (0,_awesome_cordova_plugins_core__WEBPACK_IMPORTED_MODULE_0__.cordova)(this, "getCreateCalendarOptions", {
      "sync": true
    }, arguments);
  };
  Calendar.prototype.createEvent = function (title, location, notes, startDate, endDate) {
    return (0,_awesome_cordova_plugins_core__WEBPACK_IMPORTED_MODULE_0__.cordova)(this, "createEvent", {}, arguments);
  };
  Calendar.prototype.createEventWithOptions = function (title, location, notes, startDate, endDate, options) {
    return (0,_awesome_cordova_plugins_core__WEBPACK_IMPORTED_MODULE_0__.cordova)(this, "createEventWithOptions", {}, arguments);
  };
  Calendar.prototype.createEventInteractively = function (title, location, notes, startDate, endDate) {
    return (0,_awesome_cordova_plugins_core__WEBPACK_IMPORTED_MODULE_0__.cordova)(this, "createEventInteractively", {}, arguments);
  };
  Calendar.prototype.createEventInteractivelyWithOptions = function (title, location, notes, startDate, endDate, options) {
    return (0,_awesome_cordova_plugins_core__WEBPACK_IMPORTED_MODULE_0__.cordova)(this, "createEventInteractivelyWithOptions", {}, arguments);
  };
  Calendar.prototype.findEvent = function (title, location, notes, startDate, endDate) {
    return (0,_awesome_cordova_plugins_core__WEBPACK_IMPORTED_MODULE_0__.cordova)(this, "findEvent", {}, arguments);
  };
  Calendar.prototype.findEventWithOptions = function (title, location, notes, startDate, endDate, options) {
    return (0,_awesome_cordova_plugins_core__WEBPACK_IMPORTED_MODULE_0__.cordova)(this, "findEventWithOptions", {}, arguments);
  };
  Calendar.prototype.listEventsInRange = function (startDate, endDate) {
    return (0,_awesome_cordova_plugins_core__WEBPACK_IMPORTED_MODULE_0__.cordova)(this, "listEventsInRange", {
      "platforms": ["Android"]
    }, arguments);
  };
  Calendar.prototype.listCalendars = function () {
    return (0,_awesome_cordova_plugins_core__WEBPACK_IMPORTED_MODULE_0__.cordova)(this, "listCalendars", {}, arguments);
  };
  Calendar.prototype.findAllEventsInNamedCalendar = function (calendarName) {
    return (0,_awesome_cordova_plugins_core__WEBPACK_IMPORTED_MODULE_0__.cordova)(this, "findAllEventsInNamedCalendar", {
      "platforms": ["iOS"]
    }, arguments);
  };
  Calendar.prototype.modifyEvent = function (title, location, notes, startDate, endDate, newTitle, newLocation, newNotes, newStartDate, newEndDate) {
    return (0,_awesome_cordova_plugins_core__WEBPACK_IMPORTED_MODULE_0__.cordova)(this, "modifyEvent", {
      "platforms": ["iOS"]
    }, arguments);
  };
  Calendar.prototype.modifyEventWithOptions = function (title, location, notes, startDate, endDate, newTitle, newLocation, newNotes, newStartDate, newEndDate, filterOptions, newOptions) {
    return (0,_awesome_cordova_plugins_core__WEBPACK_IMPORTED_MODULE_0__.cordova)(this, "modifyEventWithOptions", {
      "platforms": ["iOS"]
    }, arguments);
  };
  Calendar.prototype.deleteEvent = function (title, location, notes, startDate, endDate) {
    return (0,_awesome_cordova_plugins_core__WEBPACK_IMPORTED_MODULE_0__.cordova)(this, "deleteEvent", {}, arguments);
  };
  Calendar.prototype.deleteEventFromNamedCalendar = function (title, location, notes, startDate, endDate, calendarName) {
    return (0,_awesome_cordova_plugins_core__WEBPACK_IMPORTED_MODULE_0__.cordova)(this, "deleteEventFromNamedCalendar", {
      "platforms": ["iOS"]
    }, arguments);
  };
  Calendar.prototype.deleteEventById = function (id, fromDate) {
    return (0,_awesome_cordova_plugins_core__WEBPACK_IMPORTED_MODULE_0__.cordova)(this, "deleteEventById", {}, arguments);
  };
  Calendar.prototype.openCalendar = function (date) {
    return (0,_awesome_cordova_plugins_core__WEBPACK_IMPORTED_MODULE_0__.cordova)(this, "openCalendar", {}, arguments);
  };
  Calendar.ɵfac = /* @__PURE__ */function () {
    let ɵCalendar_BaseFactory;
    return function Calendar_Factory(t) {
      return (ɵCalendar_BaseFactory || (ɵCalendar_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetInheritedFactory"](Calendar)))(t || Calendar);
    };
  }();
  Calendar.ɵprov = /* @__PURE__ */_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjectable"]({
    token: Calendar,
    factory: Calendar.ɵfac
  });
  Calendar.pluginName = "Calendar";
  Calendar.plugin = "cordova-plugin-calendar";
  Calendar.pluginRef = "plugins.calendar";
  Calendar.repo = "https://github.com/EddyVerbruggen/Calendar-PhoneGap-Plugin";
  Calendar.platforms = ["Android", "iOS"];
  Calendar = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([], Calendar);
  return Calendar;
}(_awesome_cordova_plugins_core__WEBPACK_IMPORTED_MODULE_0__.AwesomeCordovaNativePlugin);

(function () {
  (typeof ngDevMode === "undefined" || ngDevMode) && _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵsetClassMetadata"](Calendar, [{
    type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Injectable
  }], null, {
    hasReadWritePermission: [],
    hasReadPermission: [],
    hasWritePermission: [],
    requestWritePermission: [],
    requestReadPermission: [],
    requestReadWritePermission: [],
    createCalendar: [],
    deleteCalendar: [],
    getCalendarOptions: [],
    getCreateCalendarOptions: [],
    createEvent: [],
    createEventWithOptions: [],
    createEventInteractively: [],
    createEventInteractivelyWithOptions: [],
    findEvent: [],
    findEventWithOptions: [],
    listEventsInRange: [],
    listCalendars: [],
    findAllEventsInNamedCalendar: [],
    modifyEvent: [],
    modifyEventWithOptions: [],
    deleteEvent: [],
    deleteEventFromNamedCalendar: [],
    deleteEventById: [],
    openCalendar: []
  });
})();

/***/ }),

/***/ 26952:
/*!******************************************************************************!*\
  !*** ./node_modules/@awesome-cordova-plugins/core/awesome-cordova-plugin.js ***!
  \******************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AwesomeCordovaNativePlugin: () => (/* binding */ AwesomeCordovaNativePlugin)
/* harmony export */ });
/* harmony import */ var _decorators_common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./decorators/common */ 12114);
/* harmony import */ var _util__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./util */ 21458);


var AwesomeCordovaNativePlugin = /** @class */function () {
  function AwesomeCordovaNativePlugin() {}
  /**
   * Returns a boolean that indicates whether the plugin is installed
   *
   * @returns {boolean}
   */
  AwesomeCordovaNativePlugin.installed = function () {
    var isAvailable = (0,_decorators_common__WEBPACK_IMPORTED_MODULE_0__.checkAvailability)(this.pluginRef) === true;
    return isAvailable;
  };
  /**
   * Returns the original plugin object
   */
  AwesomeCordovaNativePlugin.getPlugin = function () {
    if (typeof window !== 'undefined') {
      return (0,_util__WEBPACK_IMPORTED_MODULE_1__.get)(window, this.pluginRef);
    }
    return null;
  };
  /**
   * Returns the plugin's name
   */
  AwesomeCordovaNativePlugin.getPluginName = function () {
    var pluginName = this.pluginName;
    return pluginName;
  };
  /**
   * Returns the plugin's reference
   */
  AwesomeCordovaNativePlugin.getPluginRef = function () {
    var pluginRef = this.pluginRef;
    return pluginRef;
  };
  /**
   * Returns the plugin's install name
   */
  AwesomeCordovaNativePlugin.getPluginInstallName = function () {
    var plugin = this.plugin;
    return plugin;
  };
  /**
   * Returns the plugin's supported platforms
   */
  AwesomeCordovaNativePlugin.getSupportedPlatforms = function () {
    var platform = this.platforms;
    return platform;
  };
  AwesomeCordovaNativePlugin.pluginName = '';
  AwesomeCordovaNativePlugin.pluginRef = '';
  AwesomeCordovaNativePlugin.plugin = '';
  AwesomeCordovaNativePlugin.repo = '';
  AwesomeCordovaNativePlugin.platforms = [];
  AwesomeCordovaNativePlugin.install = '';
  return AwesomeCordovaNativePlugin;
}();


/***/ }),

/***/ 24962:
/*!*****************************************************************!*\
  !*** ./node_modules/@awesome-cordova-plugins/core/bootstrap.js ***!
  \*****************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   checkReady: () => (/* binding */ checkReady)
/* harmony export */ });
/**
 *
 */
function checkReady() {
  if (typeof process === 'undefined') {
    var win_1 = typeof window !== 'undefined' ? window : {};
    var DEVICE_READY_TIMEOUT_1 = 5000;
    // To help developers using cordova, we listen for the device ready event and
    // log an error if it didn't fire in a reasonable amount of time. Generally,
    // when this happens, developers should remove and reinstall plugins, since
    // an inconsistent plugin is often the culprit.
    var before_1 = Date.now();
    var didFireReady_1 = false;
    win_1.document.addEventListener('deviceready', function () {
      console.log("Ionic Native: deviceready event fired after " + (Date.now() - before_1) + " ms");
      didFireReady_1 = true;
    });
    setTimeout(function () {
      if (!didFireReady_1 && win_1.cordova) {
        console.warn("Ionic Native: deviceready did not fire within " + DEVICE_READY_TIMEOUT_1 + "ms. This can happen when plugins are in an inconsistent state. Try removing plugins from plugins/ and reinstalling them.");
      }
    }, DEVICE_READY_TIMEOUT_1);
  }
}

/***/ }),

/***/ 12114:
/*!*************************************************************************!*\
  !*** ./node_modules/@awesome-cordova-plugins/core/decorators/common.js ***!
  \*************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ERR_CORDOVA_NOT_AVAILABLE: () => (/* binding */ ERR_CORDOVA_NOT_AVAILABLE),
/* harmony export */   ERR_PLUGIN_NOT_INSTALLED: () => (/* binding */ ERR_PLUGIN_NOT_INSTALLED),
/* harmony export */   callCordovaPlugin: () => (/* binding */ callCordovaPlugin),
/* harmony export */   callInstance: () => (/* binding */ callInstance),
/* harmony export */   checkAvailability: () => (/* binding */ checkAvailability),
/* harmony export */   cordovaWarn: () => (/* binding */ cordovaWarn),
/* harmony export */   get: () => (/* binding */ get),
/* harmony export */   getPlugin: () => (/* binding */ getPlugin),
/* harmony export */   getPromise: () => (/* binding */ getPromise),
/* harmony export */   instanceAvailability: () => (/* binding */ instanceAvailability),
/* harmony export */   pluginWarn: () => (/* binding */ pluginWarn),
/* harmony export */   setIndex: () => (/* binding */ setIndex),
/* harmony export */   wrap: () => (/* binding */ wrap),
/* harmony export */   wrapInstance: () => (/* binding */ wrapInstance),
/* harmony export */   wrapPromise: () => (/* binding */ wrapPromise)
/* harmony export */ });
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! rxjs */ 43942);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ 18537);

var ERR_CORDOVA_NOT_AVAILABLE = {
  error: 'cordova_not_available'
};
var ERR_PLUGIN_NOT_INSTALLED = {
  error: 'plugin_not_installed'
};
/**
 * @param callback
 */
function getPromise(callback) {
  var tryNativePromise = function () {
    if (Promise) {
      return new Promise(function (resolve, reject) {
        callback(resolve, reject);
      });
    } else {
      console.error('No Promise support or polyfill found. To enable Ionic Native support, please add the es6-promise polyfill before this script, or run with a library like Angular or on a recent browser.');
    }
  };
  if (typeof window !== 'undefined' && window.angular) {
    var doc = window.document;
    var injector = window.angular.element(doc.querySelector('[ng-app]') || doc.body).injector();
    if (injector) {
      var $q = injector.get('$q');
      return $q(function (resolve, reject) {
        callback(resolve, reject);
      });
    }
    console.warn("Angular 1 was detected but $q couldn't be retrieved. This is usually when the app is not bootstrapped on the html or body tag. Falling back to native promises which won't trigger an automatic digest when promises resolve.");
  }
  return tryNativePromise();
}
/**
 * @param pluginObj
 * @param methodName
 * @param args
 * @param opts
 */
function wrapPromise(pluginObj, methodName, args, opts) {
  if (opts === void 0) {
    opts = {};
  }
  var pluginResult, rej;
  var p = getPromise(function (resolve, reject) {
    if (opts.destruct) {
      pluginResult = callCordovaPlugin(pluginObj, methodName, args, opts, function () {
        var args = [];
        for (var _i = 0; _i < arguments.length; _i++) {
          args[_i] = arguments[_i];
        }
        return resolve(args);
      }, function () {
        var args = [];
        for (var _i = 0; _i < arguments.length; _i++) {
          args[_i] = arguments[_i];
        }
        return reject(args);
      });
    } else {
      pluginResult = callCordovaPlugin(pluginObj, methodName, args, opts, resolve, reject);
    }
    rej = reject;
  });
  // Angular throws an error on unhandled rejection, but in this case we have already printed
  // a warning that Cordova is undefined or the plugin is uninstalled, so there is no reason
  // to error
  if (pluginResult && pluginResult.error) {
    p.catch(function () {});
    typeof rej === 'function' && rej(pluginResult.error);
  }
  return p;
}
/**
 * @param pluginObj
 * @param methodName
 * @param args
 * @param opts
 */
function wrapOtherPromise(pluginObj, methodName, args, opts) {
  if (opts === void 0) {
    opts = {};
  }
  return getPromise(function (resolve, reject) {
    var pluginResult = callCordovaPlugin(pluginObj, methodName, args, opts);
    if (pluginResult) {
      if (pluginResult.error) {
        reject(pluginResult.error);
      } else if (pluginResult.then) {
        pluginResult.then(resolve).catch(reject);
      }
    } else {
      reject({
        error: 'unexpected_error'
      });
    }
  });
}
/**
 * @param pluginObj
 * @param methodName
 * @param args
 * @param opts
 */
function wrapObservable(pluginObj, methodName, args, opts) {
  if (opts === void 0) {
    opts = {};
  }
  return new rxjs__WEBPACK_IMPORTED_MODULE_0__.Observable(function (observer) {
    var pluginResult;
    if (opts.destruct) {
      pluginResult = callCordovaPlugin(pluginObj, methodName, args, opts, function () {
        var args = [];
        for (var _i = 0; _i < arguments.length; _i++) {
          args[_i] = arguments[_i];
        }
        return observer.next(args);
      }, function () {
        var args = [];
        for (var _i = 0; _i < arguments.length; _i++) {
          args[_i] = arguments[_i];
        }
        return observer.error(args);
      });
    } else {
      pluginResult = callCordovaPlugin(pluginObj, methodName, args, opts, observer.next.bind(observer), observer.error.bind(observer));
    }
    if (pluginResult && pluginResult.error) {
      observer.error(pluginResult.error);
      observer.complete();
    }
    return function () {
      try {
        if (opts.clearFunction) {
          if (opts.clearWithArgs) {
            return callCordovaPlugin(pluginObj, opts.clearFunction, args, opts, observer.next.bind(observer), observer.error.bind(observer));
          }
          return callCordovaPlugin(pluginObj, opts.clearFunction, []);
        }
      } catch (e) {
        console.warn('Unable to clear the previous observable watch for', pluginObj.constructor.getPluginName(), methodName);
        console.warn(e);
      }
    };
  });
}
/**
 * Wrap the event with an observable
 *
 * @private
 * @param event event name
 * @param element The element to attach the event listener to
 * @returns {Observable}
 */
function wrapEventObservable(event, element) {
  element = typeof window !== 'undefined' && element ? get(window, element) : element || (typeof window !== 'undefined' ? window : {});
  return (0,rxjs__WEBPACK_IMPORTED_MODULE_1__.fromEvent)(element, event);
}
/**
 * @param plugin
 * @param methodName
 * @param pluginName
 */
function checkAvailability(plugin, methodName, pluginName) {
  var pluginRef, pluginPackage;
  if (typeof plugin === 'string') {
    pluginRef = plugin;
  } else {
    pluginRef = plugin.constructor.getPluginRef();
    pluginName = plugin.constructor.getPluginName();
    pluginPackage = plugin.constructor.getPluginInstallName();
  }
  var pluginInstance = getPlugin(pluginRef);
  if (!pluginInstance || !!methodName && typeof pluginInstance[methodName] === 'undefined') {
    if (typeof window === 'undefined' || !window.cordova) {
      cordovaWarn(pluginName, methodName);
      return ERR_CORDOVA_NOT_AVAILABLE;
    }
    pluginWarn(pluginName, pluginPackage, methodName);
    return ERR_PLUGIN_NOT_INSTALLED;
  }
  return true;
}
/**
 * Checks if _objectInstance exists and has the method/property
 *
 * @param pluginObj
 * @param methodName
 * @private
 */
function instanceAvailability(pluginObj, methodName) {
  return pluginObj._objectInstance && (!methodName || typeof pluginObj._objectInstance[methodName] !== 'undefined');
}
/**
 * @param args
 * @param opts
 * @param resolve
 * @param reject
 */
function setIndex(args, opts, resolve, reject) {
  if (opts === void 0) {
    opts = {};
  }
  // ignore resolve and reject in case sync
  if (opts.sync) {
    return args;
  }
  // If the plugin method expects myMethod(success, err, options)
  if (opts.callbackOrder === 'reverse') {
    // Get those arguments in the order [resolve, reject, ...restOfArgs]
    args.unshift(reject);
    args.unshift(resolve);
  } else if (opts.callbackStyle === 'node') {
    args.push(function (err, result) {
      if (err) {
        reject(err);
      } else {
        resolve(result);
      }
    });
  } else if (opts.callbackStyle === 'object' && opts.successName && opts.errorName) {
    var obj = {};
    obj[opts.successName] = resolve;
    obj[opts.errorName] = reject;
    args.push(obj);
  } else if (typeof opts.successIndex !== 'undefined' || typeof opts.errorIndex !== 'undefined') {
    var setSuccessIndex = function () {
      // If we've specified a success/error index
      if (opts.successIndex > args.length) {
        args[opts.successIndex] = resolve;
      } else {
        args.splice(opts.successIndex, 0, resolve);
      }
    };
    var setErrorIndex = function () {
      // We don't want that the reject cb gets spliced into the position of an optional argument that has not been
      // defined and thus causing non expected behavior.
      if (opts.errorIndex > args.length) {
        args[opts.errorIndex] = reject; // insert the reject fn at the correct specific index
      } else {
        args.splice(opts.errorIndex, 0, reject); // otherwise just splice it into the array
      }
    };

    if (opts.successIndex > opts.errorIndex) {
      setErrorIndex();
      setSuccessIndex();
    } else {
      setSuccessIndex();
      setErrorIndex();
    }
  } else {
    // Otherwise, let's tack them on to the end of the argument list
    // which is 90% of cases
    args.push(resolve);
    args.push(reject);
  }
  return args;
}
/**
 * @param pluginObj
 * @param methodName
 * @param args
 * @param opts
 * @param resolve
 * @param reject
 */
function callCordovaPlugin(pluginObj, methodName, args, opts, resolve, reject) {
  if (opts === void 0) {
    opts = {};
  }
  // Try to figure out where the success/error callbacks need to be bound
  // to our promise resolve/reject handlers.
  args = setIndex(args, opts, resolve, reject);
  var availabilityCheck = checkAvailability(pluginObj, methodName);
  if (availabilityCheck === true) {
    var pluginInstance = getPlugin(pluginObj.constructor.getPluginRef());
    // eslint-disable-next-line prefer-spread
    return pluginInstance[methodName].apply(pluginInstance, args);
  } else {
    return availabilityCheck;
  }
}
/**
 * @param pluginObj
 * @param methodName
 * @param args
 * @param opts
 * @param resolve
 * @param reject
 */
function callInstance(pluginObj, methodName, args, opts, resolve, reject) {
  if (opts === void 0) {
    opts = {};
  }
  args = setIndex(args, opts, resolve, reject);
  if (instanceAvailability(pluginObj, methodName)) {
    // eslint-disable-next-line prefer-spread
    return pluginObj._objectInstance[methodName].apply(pluginObj._objectInstance, args);
  }
}
/**
 * @param pluginRef
 */
function getPlugin(pluginRef) {
  if (typeof window !== 'undefined') {
    return get(window, pluginRef);
  }
  return null;
}
/**
 * @param element
 * @param path
 */
function get(element, path) {
  var paths = path.split('.');
  var obj = element;
  for (var i = 0; i < paths.length; i++) {
    if (!obj) {
      return null;
    }
    obj = obj[paths[i]];
  }
  return obj;
}
/**
 * @param pluginName
 * @param plugin
 * @param method
 */
function pluginWarn(pluginName, plugin, method) {
  if (method) {
    console.warn('Native: tried calling ' + pluginName + '.' + method + ', but the ' + pluginName + ' plugin is not installed.');
  } else {
    console.warn("Native: tried accessing the " + pluginName + " plugin but it's not installed.");
  }
  if (plugin) {
    console.warn("Install the " + pluginName + " plugin: 'ionic cordova plugin add " + plugin + "'");
  }
}
/**
 * @private
 * @param pluginName
 * @param method
 */
function cordovaWarn(pluginName, method) {
  if (typeof process === 'undefined') {
    if (method) {
      console.warn('Native: tried calling ' + pluginName + '.' + method + ', but Cordova is not available. Make sure to include cordova.js or run in a device/simulator');
    } else {
      console.warn('Native: tried accessing the ' + pluginName + ' plugin but Cordova is not available. Make sure to include cordova.js or run in a device/simulator');
    }
  }
}
/**
 * @param pluginObj
 * @param methodName
 * @param opts
 * @private
 */
var wrap = function (pluginObj, methodName, opts) {
  if (opts === void 0) {
    opts = {};
  }
  return function () {
    var args = [];
    for (var _i = 0; _i < arguments.length; _i++) {
      args[_i] = arguments[_i];
    }
    if (opts.sync) {
      // Sync doesn't wrap the plugin with a promise or observable, it returns the result as-is
      return callCordovaPlugin(pluginObj, methodName, args, opts);
    } else if (opts.observable) {
      return wrapObservable(pluginObj, methodName, args, opts);
    } else if (opts.eventObservable && opts.event) {
      return wrapEventObservable(opts.event, opts.element);
    } else if (opts.otherPromise) {
      return wrapOtherPromise(pluginObj, methodName, args, opts);
    } else {
      return wrapPromise(pluginObj, methodName, args, opts);
    }
  };
};
/**
 * @param pluginObj
 * @param methodName
 * @param opts
 * @private
 */
function wrapInstance(pluginObj, methodName, opts) {
  if (opts === void 0) {
    opts = {};
  }
  return function () {
    var args = [];
    for (var _i = 0; _i < arguments.length; _i++) {
      args[_i] = arguments[_i];
    }
    if (opts.sync) {
      return callInstance(pluginObj, methodName, args, opts);
    } else if (opts.observable) {
      return new rxjs__WEBPACK_IMPORTED_MODULE_0__.Observable(function (observer) {
        var pluginResult;
        if (opts.destruct) {
          pluginResult = callInstance(pluginObj, methodName, args, opts, function () {
            var args = [];
            for (var _i = 0; _i < arguments.length; _i++) {
              args[_i] = arguments[_i];
            }
            return observer.next(args);
          }, function () {
            var args = [];
            for (var _i = 0; _i < arguments.length; _i++) {
              args[_i] = arguments[_i];
            }
            return observer.error(args);
          });
        } else {
          pluginResult = callInstance(pluginObj, methodName, args, opts, observer.next.bind(observer), observer.error.bind(observer));
        }
        if (pluginResult && pluginResult.error) {
          observer.error(pluginResult.error);
        }
        return function () {
          try {
            if (opts.clearWithArgs) {
              return callInstance(pluginObj, opts.clearFunction, args, opts, observer.next.bind(observer), observer.error.bind(observer));
            }
            return callInstance(pluginObj, opts.clearFunction, []);
          } catch (e) {
            console.warn('Unable to clear the previous observable watch for', pluginObj.constructor.getPluginName(), methodName);
            console.warn(e);
          }
        };
      });
    } else if (opts.otherPromise) {
      return getPromise(function (resolve, reject) {
        var result;
        if (opts.destruct) {
          result = callInstance(pluginObj, methodName, args, opts, function () {
            var args = [];
            for (var _i = 0; _i < arguments.length; _i++) {
              args[_i] = arguments[_i];
            }
            return resolve(args);
          }, function () {
            var args = [];
            for (var _i = 0; _i < arguments.length; _i++) {
              args[_i] = arguments[_i];
            }
            return reject(args);
          });
        } else {
          result = callInstance(pluginObj, methodName, args, opts, resolve, reject);
        }
        if (result && result.then) {
          result.then(resolve, reject);
        } else {
          reject();
        }
      });
    } else {
      var pluginResult_1, rej_1;
      var p = getPromise(function (resolve, reject) {
        if (opts.destruct) {
          pluginResult_1 = callInstance(pluginObj, methodName, args, opts, function () {
            var args = [];
            for (var _i = 0; _i < arguments.length; _i++) {
              args[_i] = arguments[_i];
            }
            return resolve(args);
          }, function () {
            var args = [];
            for (var _i = 0; _i < arguments.length; _i++) {
              args[_i] = arguments[_i];
            }
            return reject(args);
          });
        } else {
          pluginResult_1 = callInstance(pluginObj, methodName, args, opts, resolve, reject);
        }
        rej_1 = reject;
      });
      // Angular throws an error on unhandled rejection, but in this case we have already printed
      // a warning that Cordova is undefined or the plugin is uninstalled, so there is no reason
      // to error
      if (pluginResult_1 && pluginResult_1.error) {
        p.catch(function () {});
        typeof rej_1 === 'function' && rej_1(pluginResult_1.error);
      }
      return p;
    }
  };
}

/***/ }),

/***/ 56165:
/*!********************************************************************************************!*\
  !*** ./node_modules/@awesome-cordova-plugins/core/decorators/cordova-function-override.js ***!
  \********************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   cordovaFunctionOverride: () => (/* binding */ cordovaFunctionOverride)
/* harmony export */ });
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ 43942);
/* harmony import */ var _common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./common */ 12114);


/**
 * @param pluginObj
 * @param methodName
 */
function overrideFunction(pluginObj, methodName) {
  return new rxjs__WEBPACK_IMPORTED_MODULE_1__.Observable(function (observer) {
    var availabilityCheck = (0,_common__WEBPACK_IMPORTED_MODULE_0__.checkAvailability)(pluginObj, methodName);
    if (availabilityCheck === true) {
      var pluginInstance_1 = (0,_common__WEBPACK_IMPORTED_MODULE_0__.getPlugin)(pluginObj.constructor.getPluginRef());
      pluginInstance_1[methodName] = observer.next.bind(observer);
      return function () {
        return pluginInstance_1[methodName] = function () {};
      };
    } else {
      observer.error(availabilityCheck);
      observer.complete();
    }
  });
}
/**
 * @param pluginObj
 * @param methodName
 * @param args
 */
function cordovaFunctionOverride(pluginObj, methodName, args) {
  if (args === void 0) {
    args = [];
  }
  return overrideFunction(pluginObj, methodName);
}

/***/ }),

/***/ 2167:
/*!***********************************************************************************!*\
  !*** ./node_modules/@awesome-cordova-plugins/core/decorators/cordova-instance.js ***!
  \***********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   cordovaInstance: () => (/* binding */ cordovaInstance)
/* harmony export */ });
/* harmony import */ var _common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./common */ 12114);

/**
 * @param pluginObj
 * @param methodName
 * @param config
 * @param args
 */
function cordovaInstance(pluginObj, methodName, config, args) {
  args = Array.from(args);
  return (0,_common__WEBPACK_IMPORTED_MODULE_0__.wrapInstance)(pluginObj, methodName, config).apply(this, args);
}

/***/ }),

/***/ 62429:
/*!***********************************************************************************!*\
  !*** ./node_modules/@awesome-cordova-plugins/core/decorators/cordova-property.js ***!
  \***********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   cordovaPropertyGet: () => (/* binding */ cordovaPropertyGet),
/* harmony export */   cordovaPropertySet: () => (/* binding */ cordovaPropertySet)
/* harmony export */ });
/* harmony import */ var _common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./common */ 12114);

/**
 * @param pluginObj
 * @param key
 */
function cordovaPropertyGet(pluginObj, key) {
  if ((0,_common__WEBPACK_IMPORTED_MODULE_0__.checkAvailability)(pluginObj, key) === true) {
    return (0,_common__WEBPACK_IMPORTED_MODULE_0__.getPlugin)(pluginObj.constructor.getPluginRef())[key];
  }
  return null;
}
/**
 * @param pluginObj
 * @param key
 * @param value
 */
function cordovaPropertySet(pluginObj, key, value) {
  if ((0,_common__WEBPACK_IMPORTED_MODULE_0__.checkAvailability)(pluginObj, key) === true) {
    (0,_common__WEBPACK_IMPORTED_MODULE_0__.getPlugin)(pluginObj.constructor.getPluginRef())[key] = value;
  }
}

/***/ }),

/***/ 89563:
/*!**************************************************************************!*\
  !*** ./node_modules/@awesome-cordova-plugins/core/decorators/cordova.js ***!
  \**************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   cordova: () => (/* binding */ cordova)
/* harmony export */ });
/* harmony import */ var _common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./common */ 12114);

/**
 * @param pluginObj
 * @param methodName
 * @param config
 * @param args
 */
function cordova(pluginObj, methodName, config, args) {
  return (0,_common__WEBPACK_IMPORTED_MODULE_0__.wrap)(pluginObj, methodName, config).apply(this, args);
}

/***/ }),

/***/ 41364:
/*!************************************************************************************!*\
  !*** ./node_modules/@awesome-cordova-plugins/core/decorators/instance-property.js ***!
  \************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   instancePropertyGet: () => (/* binding */ instancePropertyGet),
/* harmony export */   instancePropertySet: () => (/* binding */ instancePropertySet)
/* harmony export */ });
/**
 * @param pluginObj
 * @param key
 */
function instancePropertyGet(pluginObj, key) {
  if (pluginObj._objectInstance && pluginObj._objectInstance[key]) {
    return pluginObj._objectInstance[key];
  }
  return null;
}
/**
 * @param pluginObj
 * @param key
 * @param value
 */
function instancePropertySet(pluginObj, key, value) {
  if (pluginObj._objectInstance) {
    pluginObj._objectInstance[key] = value;
  }
}

/***/ }),

/***/ 80111:
/*!*****************************************************************************!*\
  !*** ./node_modules/@awesome-cordova-plugins/core/decorators/interfaces.js ***!
  \*****************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);


/***/ }),

/***/ 92456:
/*!*************************************************************!*\
  !*** ./node_modules/@awesome-cordova-plugins/core/index.js ***!
  \*************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AwesomeCordovaNativePlugin: () => (/* reexport safe */ _awesome_cordova_plugin__WEBPACK_IMPORTED_MODULE_1__.AwesomeCordovaNativePlugin),
/* harmony export */   checkAvailability: () => (/* reexport safe */ _decorators_common__WEBPACK_IMPORTED_MODULE_2__.checkAvailability),
/* harmony export */   cordova: () => (/* reexport safe */ _decorators_cordova__WEBPACK_IMPORTED_MODULE_3__.cordova),
/* harmony export */   cordovaFunctionOverride: () => (/* reexport safe */ _decorators_cordova_function_override__WEBPACK_IMPORTED_MODULE_4__.cordovaFunctionOverride),
/* harmony export */   cordovaInstance: () => (/* reexport safe */ _decorators_cordova_instance__WEBPACK_IMPORTED_MODULE_5__.cordovaInstance),
/* harmony export */   cordovaPropertyGet: () => (/* reexport safe */ _decorators_cordova_property__WEBPACK_IMPORTED_MODULE_6__.cordovaPropertyGet),
/* harmony export */   cordovaPropertySet: () => (/* reexport safe */ _decorators_cordova_property__WEBPACK_IMPORTED_MODULE_6__.cordovaPropertySet),
/* harmony export */   getPromise: () => (/* reexport safe */ _decorators_common__WEBPACK_IMPORTED_MODULE_2__.getPromise),
/* harmony export */   instanceAvailability: () => (/* reexport safe */ _decorators_common__WEBPACK_IMPORTED_MODULE_2__.instanceAvailability),
/* harmony export */   instancePropertyGet: () => (/* reexport safe */ _decorators_instance_property__WEBPACK_IMPORTED_MODULE_7__.instancePropertyGet),
/* harmony export */   instancePropertySet: () => (/* reexport safe */ _decorators_instance_property__WEBPACK_IMPORTED_MODULE_7__.instancePropertySet),
/* harmony export */   wrap: () => (/* reexport safe */ _decorators_common__WEBPACK_IMPORTED_MODULE_2__.wrap)
/* harmony export */ });
/* harmony import */ var _bootstrap__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./bootstrap */ 24962);
/* harmony import */ var _awesome_cordova_plugin__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./awesome-cordova-plugin */ 26952);
/* harmony import */ var _decorators_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./decorators/common */ 12114);
/* harmony import */ var _decorators_cordova__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./decorators/cordova */ 89563);
/* harmony import */ var _decorators_cordova_function_override__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./decorators/cordova-function-override */ 56165);
/* harmony import */ var _decorators_cordova_instance__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./decorators/cordova-instance */ 2167);
/* harmony import */ var _decorators_cordova_property__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./decorators/cordova-property */ 62429);
/* harmony import */ var _decorators_instance_property__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./decorators/instance-property */ 41364);
/* harmony import */ var _decorators_interfaces__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./decorators/interfaces */ 80111);


// Decorators







(0,_bootstrap__WEBPACK_IMPORTED_MODULE_0__.checkReady)();

/***/ }),

/***/ 21458:
/*!************************************************************!*\
  !*** ./node_modules/@awesome-cordova-plugins/core/util.js ***!
  \************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   get: () => (/* binding */ get),
/* harmony export */   getPromise: () => (/* binding */ getPromise)
/* harmony export */ });
/**
 * @param element
 * @param path
 * @private
 */
function get(element, path) {
  var paths = path.split('.');
  var obj = element;
  for (var i = 0; i < paths.length; i++) {
    if (!obj) {
      return null;
    }
    obj = obj[paths[i]];
  }
  return obj;
}
/**
 * @param callback
 * @private
 */
function getPromise(callback) {
  if (callback === void 0) {
    callback = function () {};
  }
  var tryNativePromise = function () {
    if (typeof Promise === 'function' || typeof window !== 'undefined' && window.Promise) {
      return new Promise(function (resolve, reject) {
        callback(resolve, reject);
      });
    } else {
      console.error('No Promise support or polyfill found. To enable Ionic Native support, please add the es6-promise polyfill before this script, or run with a library like Angular or on a recent browser.');
    }
  };
  return tryNativePromise();
}

/***/ }),

/***/ 75096:
/*!****************************************************!*\
  !*** ./src/app/events/events.page.scss?ngResource ***!
  \****************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 53142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ 35950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.header-section {
  background: transparent;
  position: absolute;
  top: 0px;
}
.header-section ion-col {
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: fixed;
  padding: 50px 14px;
}
.header-section ion-back-button.back-btn {
  font-family: var(--font-IR);
  font-style: normal;
  font-size: 16px;
  line-height: 19px;
  color: var(--ion-color-primary-contrast);
  --icon-padding-end: 10px;
  --icon-font-size: 19px;
  --icon-padding-start: 0px;
}
.header-section ion-back-button.text-btn {
  line-height: 29px;
  color: var(--ion-color-primary-contrast);
  --icon-padding-end: 15px;
  --icon-font-size: 19px;
  --icon-padding-start: 11px;
}

ion-content .event-img {
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;
}
ion-content .shade-section {
  padding-top: 250px;
  background: rgba(0, 0, 0, 0.4);
}
ion-content .event-details {
  background-color: var(--ion-color-primary-contrast);
  position: relative;
  bottom: 20px;
  border-radius: 20px 20px 0px 0px;
  padding: 20px 16px;
}

#skeleton.itemList {
  float: left;
  overflow: hidden;
  width: 100%;
  padding: 0;
}
#skeleton.itemList .itemInner {
  width: 100%;
  padding: 16px 12px;
}
#skeleton.itemList .itemInner .skeltonText_1 {
  width: 100%;
  height: 205px;
  margin: 10px 0 20px;
}
#skeleton.itemList .itemInner .skeltonText_2 {
  width: 35%;
  height: 30px;
  margin: 10px 0 15px;
}
#skeleton.itemList .itemInner .skeltonText_3 {
  width: 50%;
  margin: 10px 0 0;
  height: 25px;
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

.img-skeleton {
  height: 180px;
}

.title-skeleton {
  height: 30px;
  margin-bottom: 10px;
}

.description-skeleton {
  height: 300px;
}

.event-title {
  font-size: 24px;
  line-height: 34px;
  font-weight: 600;
  padding-bottom: 35px;
}

.title-icon {
  display: flex;
  align-items: start;
  justify-content: center;
}

.main-section {
  border-bottom: 1px solid #e2dfdf;
  margin-bottom: 15px;
  padding-bottom: 15px;
}

.content-section {
  font-size: 16px;
  line-height: 24px;
}
.content-section h6 {
  font-weight: 600;
  padding-bottom: 5px;
}
.content-section p {
  font-weight: 400;
}

.arrowicon {
  display: flex;
  align-items: center;
  justify-content: center;
}

.link {
  color: #009CCB;
  font-weight: 600 !important;
}
.link a {
  color: #009CCB;
  font-weight: 600 !important;
}

.add-calander-shade {
  box-shadow: 0px 1.86589px 10px rgba(80, 80, 80, 0.16);
  border-radius: 10px;
  padding: 10px;
}

.add-calender {
  display: flex;
  align-items: center;
  font-size: 18px;
  line-height: 24px;
  color: var(--ion-input-secondary);
}

.sync-calender {
  text-align: center;
  padding: 10px;
}
.sync-calender p {
  color: var(--ion-primary-color-3);
  font-size: 16px;
  line-height: 24px;
  font-family: var(--font-SM);
}`, "",{"version":3,"sources":["webpack://./src/app/events/events.page.scss"],"names":[],"mappings":"AAAA;EACI,uBAAA;EACA,kBAAA;EACA,QAAA;AACJ;AACI;EACI,aAAA;EACA,mBAAA;EACA,8BAAA;EACA,eAAA;EACA,kBAAA;AACR;AAEI;EACI,2BAAA;EACA,kBAAA;EACA,eAAA;EACA,iBAAA;EACA,wCAAA;EACA,wBAAA;EACA,sBAAA;EACA,yBAAA;AAAR;AAGI;EACI,iBAAA;EACA,wCAAA;EACA,wBAAA;EACA,sBAAA;EACA,0BAAA;AADR;;AAMI;EACI,4BAAA;EACA,sBAAA;EACA,2BAAA;AAHR;AAMI;EACI,kBAAA;EACA,8BAAA;AAJR;AAOI;EACI,mDAAA;EACA,kBAAA;EACA,YAAA;EACA,gCAAA;EACA,kBAAA;AALR;;AAUA;EACI,WAAA;EACA,gBAAA;EACA,WAAA;EACA,UAAA;AAPJ;AASI;EACI,WAAA;EACA,kBAAA;AAPR;AASQ;EACI,WAAA;EACA,aAAA;EACA,mBAAA;AAPZ;AAUQ;EACI,UAAA;EACA,YAAA;EACA,mBAAA;AARZ;AAWQ;EACI,UAAA;EACA,gBAAA;EACA,YAAA;AATZ;;AAgBA;EACI,uBAAA;AAbJ;;AAgBA;EACI,kBAAA;EACA,WAAA;EACA,YAAA;EACA,SAAA;EACA,WAAA;EACA,4EAAA;AAbJ;;AA2BA;EACI,aAAA;AAxBJ;;AA2BA;EACI,YAAA;EACA,mBAAA;AAxBJ;;AA2BA;EACI,aAAA;AAxBJ;;AA4BA;EACI,eAAA;EACA,iBAAA;EACA,gBAAA;EACA,oBAAA;AAzBJ;;AA4BA;EACI,aAAA;EACA,kBAAA;EACA,uBAAA;AAzBJ;;AA4BA;EACI,gCAAA;EACA,mBAAA;EACA,oBAAA;AAzBJ;;AA4BA;EACI,eAAA;EACA,iBAAA;AAzBJ;AA2BI;EACI,gBAAA;EACA,mBAAA;AAzBR;AA4BI;EACI,gBAAA;AA1BR;;AA8BA;EACI,aAAA;EACA,mBAAA;EACA,uBAAA;AA3BJ;;AA8BA;EACI,cAAA;EACA,2BAAA;AA3BJ;AA6BI;EACI,cAAA;EACA,2BAAA;AA3BR;;AA+BA;EACI,qDAAA;EACA,mBAAA;EACA,aAAA;AA5BJ;;AA+BA;EACI,aAAA;EACA,mBAAA;EACA,eAAA;EACA,iBAAA;EACA,iCAAA;AA5BJ;;AA8BA;EACI,kBAAA;EACA,aAAA;AA3BJ;AA4BI;EACI,iCAAA;EACA,eAAA;EACA,iBAAA;EACA,2BAAA;AA1BR","sourcesContent":[".header-section {\n    background: transparent;\n    position: absolute;\n    top: 0px;\n\n    ion-col {\n        display: flex;\n        align-items: center;\n        justify-content: space-between;\n        position: fixed;\n        padding: 50px 14px\n    }\n\n    ion-back-button.back-btn {\n        font-family: var(--font-IR);\n        font-style: normal;\n        font-size: 16px;\n        line-height: 19px;\n        color: var(--ion-color-primary-contrast);\n        --icon-padding-end: 10px;\n        --icon-font-size: 19px;\n        --icon-padding-start: 0px;\n    }\n\n    ion-back-button.text-btn {\n        line-height: 29px;\n        color: var(--ion-color-primary-contrast);\n        --icon-padding-end: 15px;\n        --icon-font-size: 19px;\n        --icon-padding-start: 11px;\n    }\n}\n\nion-content {\n    .event-img {\n        background-repeat: no-repeat;\n        background-size: cover;\n        background-position: center;\n    }\n\n    .shade-section {\n        padding-top: 250px;\n        background: rgba(0, 0, 0, 0.4);\n    }\n\n    .event-details {\n        background-color: var(--ion-color-primary-contrast);\n        position: relative;\n        bottom: 20px;\n        border-radius: 20px 20px 0px 0px;\n        padding: 20px 16px;\n    \n    }\n}\n\n#skeleton.itemList {\n    float: left;\n    overflow: hidden;\n    width: 100%;\n    padding: 0;\n\n    .itemInner {\n        width: 100%;\n        padding: 16px 12px;\n\n        .skeltonText_1 {\n            width: 100%;\n            height: 205px;\n            margin: 10px 0 20px;\n        }\n\n        .skeltonText_2 {\n            width: 35%;\n            height: 30px;\n            margin: 10px 0 15px;\n        }\n\n        .skeltonText_3 {\n            width: 50%;\n            margin: 10px 0 0;\n            height: 25px;\n        }\n    }\n}\n\n\n\nion-footer {\n    background: transparent;\n}\n\n.footer-section {\n    position: absolute;\n    width: 100%;\n    height: 98px;\n    left: 0px;\n    bottom: 0px;\n    background: linear-gradient(180deg, rgba(255, 255, 255, 0) 0%, #FFFFFF 100%);\n}\n\n// .footer-border {\n//     background: var(--ion-input-color);\n//     border-radius: 2.5px;\n//     position: absolute;\n//     bottom: 10px;\n//     width: 134px;\n//     height: 5px;\n//     left: 50%;\n//     transform: translateX(-50%);\n// }\n\n.img-skeleton {\n    height: 180px;\n}\n\n.title-skeleton {\n    height: 30px;\n    margin-bottom: 10px;\n}\n\n.description-skeleton {\n    height: 300px;\n}\n\n\n.event-title {\n    font-size: 24px;\n    line-height: 34px;\n    font-weight: 600;\n    padding-bottom: 35px;\n}\n\n.title-icon {\n    display: flex;\n    align-items: start;\n    justify-content: center;\n}\n\n.main-section {\n    border-bottom: 1px solid #e2dfdf;\n    margin-bottom: 15px;\n    padding-bottom: 15px;\n}\n\n.content-section {\n    font-size: 16px;\n    line-height: 24px;\n\n    h6 {\n        font-weight: 600;\n        padding-bottom: 5px;\n    }\n\n    p {\n        font-weight: 400;\n    }\n}\n\n.arrowicon {\n    display: flex;\n    align-items: center;\n    justify-content: center;\n}\n\n.link {\n    color: #009CCB;\n    font-weight: 600 !important;\n\n    a {\n        color: #009CCB;\n        font-weight: 600 !important;\n    }\n}\n\n.add-calander-shade {\n    box-shadow: 0px 1.86589px 10px rgba(80, 80, 80, 0.16);\n    border-radius: 10px;\n    padding: 10px;\n}\n\n.add-calender {\n    display: flex;\n    align-items: center;\n    font-size: 18px;\n    line-height: 24px;\n    color: var(--ion-input-secondary);\n}\n.sync-calender {\n    text-align: center;\n    padding:10px;\n    p {\n        color: var(--ion-primary-color-3);\n        font-size: 16px;\n        line-height: 24px;\n        font-family: var(--font-SM);\n    }\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 94220:
/*!****************************************************!*\
  !*** ./src/app/events/events.page.html?ngResource ***!
  \****************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<ion-header>\n  <ion-row class=\"header-section\">\n    <ion-col size=\"12\">\n      <ion-back-button mode=\"ios\" class=\"back-btn\"></ion-back-button>\n    </ion-col>\n  </ion-row>\n</ion-header>\n\n<ion-content>\n\n  <ion-row>\n    <ion-col class=\"ion-no-padding\" *ngIf=\"events\">\n\n      <ion-row>\n        <ion-col class=\"event-img ion-no-padding\"\n          style=\"background-image: url({{imageUrl}}{{events.feature_img}}), url('assets/images/feature-image.jpg')\">\n          <div class=\"shade-section\"></div>\n        </ion-col>\n      </ion-row>\n\n      <ion-row class=\"event-details\">\n        <ion-col size=\"12\" *ngIf=\"events\" class=\"ion-no-padding\">\n          <div class=\"event-title\">\n            {{events.event_name}}\n          </div>\n    \n          <ion-row class=\"main-section\">\n            <ion-col size=\"1.5\" class=\"title-icon ion-no-padding\">\n              <img src=\"assets/icon/event-color.svg\" alt=\"\" />\n            </ion-col>\n            <ion-col class=\"content-section ion-no-padding\">\n              <h6 class=\"ion-no-margin\">{{events.event_start_date | date: \"EEEE\"}}, {{events.event_start_date | date: \"MMM\n                dd, YYYY\"}}</h6>\n              <p class=\"ion-no-margin\">{{events.event_start_date | date: \"HH:mm\"}}</p>\n            </ion-col>\n            <ion-col size=\"1\" class=\"arrowicon ion-no-padding\">\n              <ion-icon name=\"chevron-forward-outline\"></ion-icon>\n            </ion-col>\n          </ion-row>\n    \n          <ion-row class=\"main-section\">\n            <ion-col size=\"1.5\" class=\"title-icon ion-no-padding\">\n              <img src=\"assets/icon/color-location.svg\" alt=\"\" />\n            </ion-col>\n            <ion-col class=\"content-section ion-no-padding\">\n              <h6 class=\"ion-no-margin\">Event Address</h6>\n              <p class=\"ion-no-margin\">{{events.event_address}}</p>\n            </ion-col>\n            <ion-col size=\"1\" class=\"arrowicon ion-no-padding\">\n              <ion-icon name=\"chevron-forward-outline\"></ion-icon>\n            </ion-col>\n          </ion-row>\n\n          <ion-row class=\"main-section\">\n            <ion-col size=\"1.5\" class=\"title-icon ion-no-padding\">\n              <img src=\"assets/icon/policy.svg\" alt=\"\" />\n            </ion-col>\n            <ion-col class=\"content-section ion-no-padding\">\n              <h6 class=\"ion-no-margin\">Event Details</h6>\n              <p class=\"ion-no-margin\">{{events.event_details}}</p>\n            </ion-col>\n            <ion-col size=\"1\" class=\"arrowicon ion-no-padding\">\n              <ion-icon name=\"chevron-forward-outline\"></ion-icon>\n            </ion-col>\n          </ion-row>\n    \n          <!-- <ion-row class=\"main-section\">\n            <ion-col size=\"1.5\" class=\"title-icon ion-no-padding\">\n              <img src=\"assets/icon/color-chat.svg\" alt=\"\" />\n            </ion-col>\n            <ion-col class=\"content-section ion-no-padding\">\n              <h6 class=\"ion-no-margin\">Event Chat</h6>\n              <p class=\"ion-no-margin\">Chat available for group members</p>\n            </ion-col>\n            <ion-col size=\"1\" class=\"arrowicon ion-no-padding\">\n              <ion-icon name=\"chevron-forward-outline\"></ion-icon>\n            </ion-col>\n          </ion-row> -->\n    \n          <ion-row class=\"main-section\">\n            <ion-col size=\"12\" class=\"content-section\">\n              <h6 class=\"ion-no-margin\">Live Link</h6>\n              <p class=\"ion-no-margin link\">\n                <a href=\"{{events.event_live_link}}\" target=\"_blank\">{{events.event_live_link}}</a>\n              </p>\n            </ion-col>\n          </ion-row>\n    \n          <!-- <ion-row class=\"main-section\">\n            <ion-col size=\"12\" class=\"content-section\">\n              <h6 class=\"ion-no-margin\">Website Link</h6>\n              <p class=\"ion-no-margin link\">http://www.treequote.com</p>\n            </ion-col>\n          </ion-row> -->\n    \n          <ion-row class=\"add-calander-shade\" (click)=\"eventsave()\">\n            <ion-col size=\"1.5\" class=\"title-icon ion-no-padding\">\n              <img src=\"assets/icon/event-color.svg\" alt=\"\" />\n            </ion-col>\n            <ion-col class=\"add-calender ion-no-padding\">\n              <h6 class=\"ion-no-margin\">Add to calender</h6>\n            </ion-col>\n            <ion-col size=\"1\" class=\"arrowicon ion-no-padding\">\n              <ion-icon name=\"chevron-forward-outline\"></ion-icon>\n            </ion-col>\n          </ion-row>\n    \n          <!-- <ion-row>\n            <ion-col class=\"sync-calender\">\n              <p class=\"ion-no-margin\">Sync event to my personal Calendar</p>\n            </ion-col>\n          </ion-row> -->\n        </ion-col>\n\n\n      </ion-row>\n    </ion-col>\n\n  \n\n    <ion-col size=\"12\" class=\"ion-no-padding\" *ngIf=\"events === null\">\n      <ion-row>\n        <ion-col size=\"12\" class=\"ion-no-padding\">\n          <ion-skeleton-text [animated]=\"true\" class=\"img-skeleton\"></ion-skeleton-text>\n        </ion-col>\n        <ion-col size=\"12\">\n          <ion-skeleton-text [animated]=\"true\" class=\"title-skeleton\"></ion-skeleton-text>\n          <ion-skeleton-text [animated]=\"true\" class=\"title-skeleton\"></ion-skeleton-text>\n          <ion-skeleton-text [animated]=\"true\" class=\"description-skeleton\"></ion-skeleton-text>\n        </ion-col>\n      </ion-row>\n    </ion-col>\n\n  </ion-row>\n</ion-content>\n\n<ion-footer class=\"ion-no-border\">\n  <ion-row class=\"footer-section\">\n    <ion-col>\n      <div class=\"footer-border\"></div>\n    </ion-col>\n  </ion-row>\n</ion-footer>";

/***/ })

}]);
//# sourceMappingURL=src_app_events_events_module_ts.js.map