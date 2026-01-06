(window["webpackJsonp"] = window["webpackJsonp"] || []).push([[13],{

/***/ "./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/components/WaterWave.vue?vue&type=script&lang=js":
/*!*****************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/babel-loader/lib!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader/lib??vue-loader-options!./src/components/WaterWave.vue?vue&type=script&lang=js ***!
  \*****************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var core_js_modules_es_array_push_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! core-js/modules/es.array.push.js */ "./node_modules/core-js/modules/es.array.push.js");
/* harmony import */ var core_js_modules_es_array_push_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_array_push_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _utils_wave__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/utils/wave */ "./src/utils/wave.js");
/* harmony import */ var _utils_retina__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/utils/retina */ "./src/utils/retina.js");



/* harmony default export */ __webpack_exports__["default"] = ({
  name: 'WaterWave',
  props: ['type', 'rangeValue'],
  data() {
    return {
      isDrawContainer: false,
      wave1: null,
      wave2: null,
      nowRange: 0,
      canvas: null,
      canvasWidth: null,
      canvasHeight: null
    };
  },
  mounted() {
    const canvas = this.$refs.canvas;
    canvas.height = 115;
    canvas.width = 115;
    this.canvas = canvas;
    this.canvasWidth = canvas.width;
    this.canvasHeight = canvas.height;
    this.radius = this.canvasWidth / 2;
    // 高清适配
    _utils_retina__WEBPACK_IMPORTED_MODULE_2__["default"].run(canvas);
    this.nowRange = 0;
    // this.rangeValue = 30
    this.wave1 = new _utils_wave__WEBPACK_IMPORTED_MODULE_1__["default"]({
      canvasWidth: this.canvasWidth,
      // 轴长
      canvasHeight: this.canvasHeight,
      // 轴高
      waveWidth: 0.055,
      // 波浪宽度,数越小越宽
      waveHeight: 4,
      // 波浪高度,数越大越高
      colors: ['rgba(140, 166, 253, 0.99)', 'rgba(77, 114, 236, 0.99)'],
      // 波浪颜色
      xOffset: 0,
      // 初始偏移
      speed: 0.04 // 速度
    });
    this.wave2 = new _utils_wave__WEBPACK_IMPORTED_MODULE_1__["default"]({
      canvasWidth: this.canvasWidth,
      // 轴长
      canvasHeight: this.canvasHeight,
      // 轴高
      waveWidth: 0.04,
      // 波浪宽度,数越小越宽
      waveHeight: 3,
      // 波浪高度,数越大越高
      colors: ['rgba(140, 166, 253, 0.48)', 'rgba(77, 114, 236, 0.48)'],
      // 波浪颜色
      xOffset: 2,
      // 初始偏移
      speed: 0.02 // 速度
    });
    this.draw();
  },
  methods: {
    draw() {
      const ctx = this.canvas.getContext('2d');
      ctx.clearRect(0, 0, this.canvasWidth, this.canvasHeight);
      if (!this.isDrawContainer) {
        this.drawContainer(ctx);
      }
      // this.drawBackground(ctx);
      if (this.nowRange <= this.rangeValue) {
        this.nowRange += 1;
      }
      if (this.nowRange > this.rangeValue) {
        this.nowRange -= 1;
      }
      this.wave2.update({
        nowRange: this.nowRange
      });
      this.wave2.draw(ctx);
      this.wave1.update({
        nowRange: this.nowRange
      });
      this.wave1.draw(ctx);
      window.requestAnimationFrame(this.draw);
    },
    drawContainer(ctx) {
      const type = this.type;
      if (type === 'circle') {
        this.drawCircle(ctx);
      } else if (type === 'star') {
        this.drawStar(ctx);
      } else if (type === 'roundRect') {
        this.drawRoundRect(ctx);
      } else if (type === 'heart') {
        this.drawHeart(ctx);
      }
    },
    drawBackground(ctx) {
      const r = this.radius;
      const cR = r;
      ctx.beginPath();
      ctx.arc(r, r, cR, 0, 2 * Math.PI);
      const grd = ctx.createRadialGradient(r, r, r / 2, r, r, r);
      grd.addColorStop(0, 'rgba(127, 57, 242, 0');
      grd.addColorStop(1, 'rgba(255, 195, 103, 0.11)');
      ctx.fillStyle = grd;
      ctx.fill();
    },
    drawCircle(ctx) {
      const r = this.canvasWidth / 2;
      const lineWidth = 4;
      const cR = r - lineWidth;
      ctx.lineWidth = lineWidth;
      ctx.beginPath();
      ctx.arc(r, r, cR, 0, 2 * Math.PI);
      //   ctx.strokeStyle = 'rgba(186, 165, 130, 0.3)'
      //   ctx.stroke()
      ctx.clip();
      this.isDrawContainer = true;
    },
    drawStar(ctx, r = 70, R = 140, x = 145, y = 160) {
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(186, 165, 130, 0.3)';
      ctx.lineWidth = 2;
      for (let i = 0; i < 5; i += 1) {
        ctx.lineTo(Math.cos((18 + i * 72) / 180 * Math.PI) * R + x, -Math.sin((18 + i * 72) / 180 * Math.PI) * R + y);
        ctx.lineTo(Math.cos((54 + i * 72) / 180 * Math.PI) * r + x, -Math.sin((54 + i * 72) / 180 * Math.PI) * r + y);
      }
      ctx.closePath();
      ctx.stroke();
      ctx.clip();
      this.isDrawContainer = true;
    },
    drawRoundRect(ctx, x = 10, y = 10, width = 100, height = 250) {
      ctx.beginPath();
      ctx.rect(x, y, width, height);
      ctx.strokeStyle = 'rgba(186, 165, 130, 0.3)';
      ctx.lineWidth = 2;
      const value = height - width;
      let radius = width / 2;
      if (value < 0) {
        radius = height / 2;
      }
      ctx.beginPath();
      ctx.arc(x + radius, y + radius, radius, Math.PI, Math.PI * 3 / 2);
      ctx.lineTo(width - radius + x, y);
      ctx.arc(width - radius + x, radius + y, radius, Math.PI * 3 / 2, Math.PI * 2);
      ctx.lineTo(width + x, height + y - radius);
      ctx.arc(width - radius + x, height - radius + y, radius, 0, Math.PI * 1 / 2);
      ctx.lineTo(radius + x, height + y);
      ctx.arc(radius + x, height - radius + y, radius, Math.PI * 1 / 2, Math.PI);
      ctx.closePath();
      ctx.stroke();
      ctx.clip();
      this.isDrawContainer = true;
    },
    drawHeart(ctx, x = 150, y = 130, a = 9) {
      const vertices = [];
      for (let i = 0; i < 50; i += 1) {
        const step = i / 50 * (Math.PI * 2); // 设置心上面两点之间的角度，具体分成多少份，好像需要去试。
        const vector = {
          x: a * (16 * Math.pow(Math.sin(step), 3)),
          y: a * (13 * Math.cos(step) - 5 * Math.cos(2 * step) - 2 * Math.cos(3 * step) - Math.cos(4 * step))
        };
        vertices.push(vector);
      }
      ctx.save();
      ctx.beginPath();
      ctx.translate(x, y);
      ctx.rotate(Math.PI);
      for (let i = 0; i < 50; i += 1) {
        const vector = vertices[i];
        ctx.lineTo(vector.x, vector.y);
      }
      ctx.strokeStyle = 'rgba(186, 165, 130, 0.3)';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
      ctx.clip();
      this.isDrawContainer = true;
    },
    drawSin(ctx, xOffset = 0, nowRange = 0) {
      const points = [];
      const canvasWidth = this.canvasWidth;
      const canvasHeight = this.canvasHeight;
      const startX = 0;
      const waveWidth = 0.05; // 波浪宽度,数越小越宽
      const waveHeight = 4; // 波浪高度,数越大越高
      ctx.beginPath();
      ctx.lineWidth = 1;
      for (let x = startX; x < startX + canvasWidth; x += 20 / canvasWidth) {
        const y = waveHeight * Math.sin((startX + x) * waveWidth + xOffset);
        points.push([x, (1 - nowRange) * canvasHeight + y]);
        ctx.lineTo(x, (1 - nowRange) * canvasHeight + y);
      }
      ctx.lineTo(canvasWidth, canvasHeight);
      ctx.lineTo(startX, canvasHeight);
      ctx.lineTo(points[0][0], points[0][1]);
      const radius = canvasWidth / 2;
      const grd = ctx.createLinearGradient(radius, radius, radius, canvasHeight);
      grd.addColorStop(0, '#F39C6B');
      grd.addColorStop(1, '#A0563B');
      ctx.fillStyle = grd;
      ctx.fill();
    }
  }
});

/***/ }),

/***/ "./node_modules/cache-loader/dist/cjs.js?{\"cacheDirectory\":\"node_modules/.cache/vue-loader\",\"cacheIdentifier\":\"caf44c8e-vue-loader-template\"}!./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/components/WaterWave.vue?vue&type=template&id=b746eea0&scoped=true":
/*!************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/cache-loader/dist/cjs.js?{"cacheDirectory":"node_modules/.cache/vue-loader","cacheIdentifier":"caf44c8e-vue-loader-template"}!./node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/babel-loader/lib!./node_modules/vue-loader/lib/loaders/templateLoader.js??ref--6!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader/lib??vue-loader-options!./src/components/WaterWave.vue?vue&type=template&id=b746eea0&scoped=true ***!
  \************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
var render = function render() {
  var _vm = this,
    _c = _vm._self._c;
  return _c("div", [_c("canvas", {
    ref: "canvas",
    staticClass: "bgs"
  })]);
};
var staticRenderFns = [];
render._withStripped = true;


/***/ }),

/***/ "./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/components/WaterWave.vue?vue&type=style&index=0&id=b746eea0&scoped=true&lang=scss":
/*!*********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src??ref--9-oneOf-1-2!./node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader/lib??vue-loader-options!./src/components/WaterWave.vue?vue&type=style&index=0&id=b746eea0&scoped=true&lang=scss ***!
  \*********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// Imports
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
var ___CSS_LOADER_GET_URL_IMPORT___ = __webpack_require__(/*! ../../node_modules/css-loader/dist/runtime/getUrl.js */ "./node_modules/css-loader/dist/runtime/getUrl.js");
var ___CSS_LOADER_URL_IMPORT_0___ = __webpack_require__(/*! ../assets/img/loading.png */ "./src/assets/img/loading.png");
exports = ___CSS_LOADER_API_IMPORT___(false);
var ___CSS_LOADER_URL_REPLACEMENT_0___ = ___CSS_LOADER_GET_URL_IMPORT___(___CSS_LOADER_URL_IMPORT_0___);
// Module
exports.push([module.i, ".bgs[data-v-b746eea0] {\n  background: url(" + ___CSS_LOADER_URL_REPLACEMENT_0___ + ");\n  background-repeat: no-repeat;\n  background-size: 109px 109px;\n  background-position: center;\n}\n", ""]);
// Exports
module.exports = exports;


/***/ }),

/***/ "./node_modules/vue-style-loader/index.js?!./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/components/WaterWave.vue?vue&type=style&index=0&id=b746eea0&scoped=true&lang=scss":
/*!***********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/vue-style-loader??ref--9-oneOf-1-0!./node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src??ref--9-oneOf-1-2!./node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader/lib??vue-loader-options!./src/components/WaterWave.vue?vue&type=style&index=0&id=b746eea0&scoped=true&lang=scss ***!
  \***********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// style-loader: Adds some css to the DOM by adding a <style> tag

// load the styles
var content = __webpack_require__(/*! !../../node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!../../node_modules/vue-loader/lib/loaders/stylePostLoader.js!../../node_modules/postcss-loader/src??ref--9-oneOf-1-2!../../node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../node_modules/vue-loader/lib??vue-loader-options!./WaterWave.vue?vue&type=style&index=0&id=b746eea0&scoped=true&lang=scss */ "./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/components/WaterWave.vue?vue&type=style&index=0&id=b746eea0&scoped=true&lang=scss");
if(content.__esModule) content = content.default;
if(typeof content === 'string') content = [[module.i, content, '']];
if(content.locals) module.exports = content.locals;
// add the styles to the DOM
var add = __webpack_require__(/*! ../../node_modules/vue-style-loader/lib/addStylesClient.js */ "./node_modules/vue-style-loader/lib/addStylesClient.js").default
var update = add("4eaa1f2f", content, false, {"sourceMap":false,"shadowMode":false});
// Hot Module Replacement
if(false) {}

/***/ }),

/***/ "./src/api/fission.js":
/*!****************************!*\
  !*** ./src/api/fission.js ***!
  \****************************/
/*! exports provided: fissionDetailAndProgress, fissionHelp, fissionHelperPageDetail, fissionHelLotteryAmt, fissionUpgradeLevelInfo */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "fissionDetailAndProgress", function() { return fissionDetailAndProgress; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "fissionHelp", function() { return fissionHelp; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "fissionHelperPageDetail", function() { return fissionHelperPageDetail; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "fissionHelLotteryAmt", function() { return fissionHelLotteryAmt; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "fissionUpgradeLevelInfo", function() { return fissionUpgradeLevelInfo; });
/* harmony import */ var _index__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./index */ "./src/api/index.js");
/* harmony import */ var _utils_request__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/utils/request */ "./src/utils/request.js");

// axios

function fissionDetailAndProgress(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].fissionDetailAndProgress,
    method: 'get',
    data
  });
}
function fissionHelp({
  groupId,
  sharerMemberId
}) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].fissionHelp(groupId, sharerMemberId),
    method: 'post'
  });
}
function fissionHelperPageDetail(params) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].fissionHelperPageDetail,
    method: 'get',
    params
  });
}
function fissionHelLotteryAmt(params) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].fissionHelLotteryAmt,
    method: 'get',
    params
  });
}
function fissionUpgradeLevelInfo(params) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].fissionUpgradeLevelInfo,
    method: 'get',
    params
  });
}

/***/ }),

/***/ "./src/api/login.js":
/*!**************************!*\
  !*** ./src/api/login.js ***!
  \**************************/
/*! exports provided: creatCaptcha, checkCaptcha, userLogin, userRegister, userLogout, sendPhoneAuthCode, forgetPassword, sendAuthCode, getMemberUserInfo, updateMembePwd, setWithdrawPwd, ResetUsername, MemberCaptcha, getUserNameList */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "creatCaptcha", function() { return creatCaptcha; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "checkCaptcha", function() { return checkCaptcha; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "userLogin", function() { return userLogin; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "userRegister", function() { return userRegister; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "userLogout", function() { return userLogout; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "sendPhoneAuthCode", function() { return sendPhoneAuthCode; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "forgetPassword", function() { return forgetPassword; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "sendAuthCode", function() { return sendAuthCode; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getMemberUserInfo", function() { return getMemberUserInfo; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "updateMembePwd", function() { return updateMembePwd; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "setWithdrawPwd", function() { return setWithdrawPwd; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ResetUsername", function() { return ResetUsername; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "MemberCaptcha", function() { return MemberCaptcha; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getUserNameList", function() { return getUserNameList; });
/* harmony import */ var _index__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./index */ "./src/api/index.js");
/* harmony import */ var _utils_request__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/utils/request */ "./src/utils/request.js");

// axios

function creatCaptcha(data, otherHeadersConfig) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].CreatCaptcha,
    method: 'get',
    otherHeadersConfig,
    data
  });
}
function checkCaptcha(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].CheckCaptcha,
    method: 'get',
    hideloading: true,
    data
  });
}
function userLogin(data, otherHeadersConfig) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].LoginMember,
    method: 'post',
    otherHeadersConfig,
    data
  });
}
function userRegister(data, otherHeadersConfig) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].RegisterMember,
    method: 'post',
    otherHeadersConfig,
    data
  });
}
function userLogout(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].LogoutMember,
    method: 'get',
    data
  });
}
function sendPhoneAuthCode(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].sendPhoneAuthCode,
    method: 'get',
    data
  });
}
function forgetPassword(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].MapiMemberRetrieveLoginPassword,
    method: 'post',
    data
  });
}
function sendAuthCode(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].MapiMemberCaptchaSendAuthCode,
    method: 'get',
    data
  });
}
function getMemberUserInfo(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].MemberGetMemberUserInfo,
    method: 'get',
    data
  });
}
function updateMembePwd(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].UpdateMembePwd,
    method: 'post',
    data
  });
}
function setWithdrawPwd(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].SetWithdrawPwd,
    method: 'post',
    data
  });
}
function ResetUsername(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].ResetUsername,
    method: 'post',
    data
  });
}
function MemberCaptcha(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].MemberCaptcha,
    method: 'get',
    data
  });
}
function getUserNameList(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].getUserNameList,
    method: 'get',
    data
  });
}

/***/ }),

/***/ "./src/assets/img/footerball sync recursive ^\\.\\/.*\\.png$":
/*!******************************************************!*\
  !*** ./src/assets/img/footerball sync ^\.\/.*\.png$ ***!
  \******************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var map = {
	"./bigbg.png": "./src/assets/img/footerball/bigbg.png",
	"./canhelpbglog.png": "./src/assets/img/footerball/canhelpbglog.png",
	"./close.png": "./src/assets/img/footerball/close.png",
	"./footballquer.png": "./src/assets/img/footerball/footballquer.png",
	"./footer.png": "./src/assets/img/footerball/footer.png",
	"./footer1.png": "./src/assets/img/footerball/footer1.png",
	"./footer2.png": "./src/assets/img/footerball/footer2.png",
	"./footer3.png": "./src/assets/img/footerball/footer3.png",
	"./footer4.png": "./src/assets/img/footerball/footer4.png",
	"./footer5.png": "./src/assets/img/footerball/footer5.png",
	"./footer6.png": "./src/assets/img/footerball/footer6.png",
	"./footermax.png": "./src/assets/img/footerball/footermax.png",
	"./gold.png": "./src/assets/img/footerball/gold.png",
	"./orange.png": "./src/assets/img/footerball/orange.png",
	"./starts.png": "./src/assets/img/footerball/starts.png",
	"./v1.png": "./src/assets/img/footerball/v1.png",
	"./v2.png": "./src/assets/img/footerball/v2.png",
	"./v3.png": "./src/assets/img/footerball/v3.png",
	"./white.png": "./src/assets/img/footerball/white.png"
};


function webpackContext(req) {
	var id = webpackContextResolve(req);
	return __webpack_require__(id);
}
function webpackContextResolve(req) {
	if(!__webpack_require__.o(map, req)) {
		var e = new Error("Cannot find module '" + req + "'");
		e.code = 'MODULE_NOT_FOUND';
		throw e;
	}
	return map[req];
}
webpackContext.keys = function webpackContextKeys() {
	return Object.keys(map);
};
webpackContext.resolve = webpackContextResolve;
module.exports = webpackContext;
webpackContext.id = "./src/assets/img/footerball sync recursive ^\\.\\/.*\\.png$";

/***/ }),

/***/ "./src/assets/img/footerball/bigbg.png":
/*!*********************************************!*\
  !*** ./src/assets/img/footerball/bigbg.png ***!
  \*********************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/bigbg.47a3cabd.png";

/***/ }),

/***/ "./src/assets/img/footerball/canhelpbglog.png":
/*!****************************************************!*\
  !*** ./src/assets/img/footerball/canhelpbglog.png ***!
  \****************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/canhelpbglog.1010b568.png";

/***/ }),

/***/ "./src/assets/img/footerball/close.png":
/*!*********************************************!*\
  !*** ./src/assets/img/footerball/close.png ***!
  \*********************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGYAAABmCAMAAAAOARRQAAAAAXNSR0IArs4c6QAAAqBQTFRFAAAA////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////34Iw6gAAAN90Uk5TAAECAwQFBgcICQoLDA0ODxIVFhcYGRobHB0eICEiIyQlJicoKSorLC0uLzAxMjM0NTY3ODk6Ozw9Pj9AQUJDRUdISUpMTVBSU1RVVllaW1xfYGFiY2RlZmdoaWprb3BxcnN0dXZ3eHl6e3x9fn+AgYKDhIWGh4iJiouMjY6PkJGSk5SVlpeYmZqbnJ2en6Gio6Smp6iqrK6wsbK2t7i7vL2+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"

/***/ }),

/***/ "./src/assets/img/footerball/footballquer.png":
/*!****************************************************!*\
  !*** ./src/assets/img/footerball/footballquer.png ***!
  \****************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/footballquer.9688bd3d.png";

/***/ }),

/***/ "./src/assets/img/footerball/footer.png":
/*!**********************************************!*\
  !*** ./src/assets/img/footerball/footer.png ***!
  \**********************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/footer.d58e4e9d.png";

/***/ }),

/***/ "./src/assets/img/footerball/footer1.png":
/*!***********************************************!*\
  !*** ./src/assets/img/footerball/footer1.png ***!
  \***********************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = "data:image/png;base64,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"

/***/ }),

/***/ "./src/assets/img/footerball/footer2.png":
/*!***********************************************!*\
  !*** ./src/assets/img/footerball/footer2.png ***!
  \***********************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = "data:image/png;base64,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"

/***/ }),

/***/ "./src/assets/img/footerball/footer3.png":
/*!***********************************************!*\
  !*** ./src/assets/img/footerball/footer3.png ***!
  \***********************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/footer3.c70ecb8e.png";

/***/ }),

/***/ "./src/assets/img/footerball/footer4.png":
/*!***********************************************!*\
  !*** ./src/assets/img/footerball/footer4.png ***!
  \***********************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/footer4.cd3867ce.png";

/***/ }),

/***/ "./src/assets/img/footerball/footer5.png":
/*!***********************************************!*\
  !*** ./src/assets/img/footerball/footer5.png ***!
  \***********************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/footer5.3f4bcdf2.png";

/***/ }),

/***/ "./src/assets/img/footerball/footer6.png":
/*!***********************************************!*\
  !*** ./src/assets/img/footerball/footer6.png ***!
  \***********************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/footer6.8c1f9607.png";

/***/ }),

/***/ "./src/assets/img/footerball/footermax.png":
/*!*************************************************!*\
  !*** ./src/assets/img/footerball/footermax.png ***!
  \*************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/footermax.d5385f3d.png";

/***/ }),

/***/ "./src/assets/img/footerball/gold.png":
/*!********************************************!*\
  !*** ./src/assets/img/footerball/gold.png ***!
  \********************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/gold.aad79612.png";

/***/ }),

/***/ "./src/assets/img/footerball/orange.png":
/*!**********************************************!*\
  !*** ./src/assets/img/footerball/orange.png ***!
  \**********************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/orange.2fad0f31.png";

/***/ }),

/***/ "./src/assets/img/footerball/starts.png":
/*!**********************************************!*\
  !*** ./src/assets/img/footerball/starts.png ***!
  \**********************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/starts.97aa2266.png";

/***/ }),

/***/ "./src/assets/img/footerball/v1.png":
/*!******************************************!*\
  !*** ./src/assets/img/footerball/v1.png ***!
  \******************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/v1.c5959988.png";

/***/ }),

/***/ "./src/assets/img/footerball/v2.png":
/*!******************************************!*\
  !*** ./src/assets/img/footerball/v2.png ***!
  \******************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/v2.7f050011.png";

/***/ }),

/***/ "./src/assets/img/footerball/v3.png":
/*!******************************************!*\
  !*** ./src/assets/img/footerball/v3.png ***!
  \******************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/v3.8c73b611.png";

/***/ }),

/***/ "./src/assets/img/footerball/white.png":
/*!*********************************************!*\
  !*** ./src/assets/img/footerball/white.png ***!
  \*********************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/white.e5d54c39.png";

/***/ }),

/***/ "./src/components/WaterWave.vue":
/*!**************************************!*\
  !*** ./src/components/WaterWave.vue ***!
  \**************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _WaterWave_vue_vue_type_template_id_b746eea0_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./WaterWave.vue?vue&type=template&id=b746eea0&scoped=true */ "./src/components/WaterWave.vue?vue&type=template&id=b746eea0&scoped=true");
/* harmony import */ var _WaterWave_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./WaterWave.vue?vue&type=script&lang=js */ "./src/components/WaterWave.vue?vue&type=script&lang=js");
/* empty/unused harmony star reexport *//* harmony import */ var _WaterWave_vue_vue_type_style_index_0_id_b746eea0_scoped_true_lang_scss__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./WaterWave.vue?vue&type=style&index=0&id=b746eea0&scoped=true&lang=scss */ "./src/components/WaterWave.vue?vue&type=style&index=0&id=b746eea0&scoped=true&lang=scss");
/* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");






/* normalize component */

var component = Object(_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__["default"])(
  _WaterWave_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"],
  _WaterWave_vue_vue_type_template_id_b746eea0_scoped_true__WEBPACK_IMPORTED_MODULE_0__["render"],
  _WaterWave_vue_vue_type_template_id_b746eea0_scoped_true__WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  "b746eea0",
  null
  
)

/* hot reload */
if (false) { var api; }
component.options.__file = "src/components/WaterWave.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ "./src/components/WaterWave.vue?vue&type=script&lang=js":
/*!**************************************************************!*\
  !*** ./src/components/WaterWave.vue?vue&type=script&lang=js ***!
  \**************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_WaterWave_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../node_modules/cache-loader/dist/cjs.js??ref--13-0!../../node_modules/babel-loader/lib!../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../node_modules/vue-loader/lib??vue-loader-options!./WaterWave.vue?vue&type=script&lang=js */ "./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/components/WaterWave.vue?vue&type=script&lang=js");
/* empty/unused harmony star reexport */ /* harmony default export */ __webpack_exports__["default"] = (_node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_WaterWave_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ }),

/***/ "./src/components/WaterWave.vue?vue&type=style&index=0&id=b746eea0&scoped=true&lang=scss":
/*!***********************************************************************************************!*\
  !*** ./src/components/WaterWave.vue?vue&type=style&index=0&id=b746eea0&scoped=true&lang=scss ***!
  \***********************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_WaterWave_vue_vue_type_style_index_0_id_b746eea0_scoped_true_lang_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../node_modules/vue-style-loader??ref--9-oneOf-1-0!../../node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!../../node_modules/vue-loader/lib/loaders/stylePostLoader.js!../../node_modules/postcss-loader/src??ref--9-oneOf-1-2!../../node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../node_modules/vue-loader/lib??vue-loader-options!./WaterWave.vue?vue&type=style&index=0&id=b746eea0&scoped=true&lang=scss */ "./node_modules/vue-style-loader/index.js?!./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/components/WaterWave.vue?vue&type=style&index=0&id=b746eea0&scoped=true&lang=scss");
/* harmony import */ var _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_WaterWave_vue_vue_type_style_index_0_id_b746eea0_scoped_true_lang_scss__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_WaterWave_vue_vue_type_style_index_0_id_b746eea0_scoped_true_lang_scss__WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_WaterWave_vue_vue_type_style_index_0_id_b746eea0_scoped_true_lang_scss__WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_WaterWave_vue_vue_type_style_index_0_id_b746eea0_scoped_true_lang_scss__WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));


/***/ }),

/***/ "./src/components/WaterWave.vue?vue&type=template&id=b746eea0&scoped=true":
/*!********************************************************************************!*\
  !*** ./src/components/WaterWave.vue?vue&type=template&id=b746eea0&scoped=true ***!
  \********************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_cache_loader_dist_cjs_js_cacheDirectory_node_modules_cache_vue_loader_cacheIdentifier_caf44c8e_vue_loader_template_node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_WaterWave_vue_vue_type_template_id_b746eea0_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../node_modules/cache-loader/dist/cjs.js?{"cacheDirectory":"node_modules/.cache/vue-loader","cacheIdentifier":"caf44c8e-vue-loader-template"}!../../node_modules/cache-loader/dist/cjs.js??ref--13-0!../../node_modules/babel-loader/lib!../../node_modules/vue-loader/lib/loaders/templateLoader.js??ref--6!../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../node_modules/vue-loader/lib??vue-loader-options!./WaterWave.vue?vue&type=template&id=b746eea0&scoped=true */ "./node_modules/cache-loader/dist/cjs.js?{\"cacheDirectory\":\"node_modules/.cache/vue-loader\",\"cacheIdentifier\":\"caf44c8e-vue-loader-template\"}!./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/components/WaterWave.vue?vue&type=template&id=b746eea0&scoped=true");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _node_modules_cache_loader_dist_cjs_js_cacheDirectory_node_modules_cache_vue_loader_cacheIdentifier_caf44c8e_vue_loader_template_node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_WaterWave_vue_vue_type_template_id_b746eea0_scoped_true__WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _node_modules_cache_loader_dist_cjs_js_cacheDirectory_node_modules_cache_vue_loader_cacheIdentifier_caf44c8e_vue_loader_template_node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_WaterWave_vue_vue_type_template_id_b746eea0_scoped_true__WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });



/***/ }),

/***/ "./src/utils/retina.js":
/*!*****************************!*\
  !*** ./src/utils/retina.js ***!
  \*****************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ({
  run(canvasEl) {
    const canvas = canvasEl;
    const ctx = canvas.getContext('2d');
    const devicePixelRatio = window.devicePixelRatio || 1;
    const backingStorePixelRatio = ctx.webkitBackingStorePixelRatio || ctx.mozBackingStorePixelRatio || ctx.msBackingStorePixelRatio || ctx.oBackingStorePixelRatio || ctx.backingStorePixelRatio || 1;
    const ratio = devicePixelRatio / backingStorePixelRatio;
    if (devicePixelRatio !== backingStorePixelRatio) {
      const oldWidth = canvas.width;
      const oldHeight = canvas.height;
      canvas.width = oldWidth * ratio;
      canvas.height = oldHeight * ratio;
      canvas.style.width = `${oldWidth}px`;
      canvas.style.height = `${oldHeight}px`;
      ctx.scale(ratio, ratio);
    }
  }
});

/***/ }),

/***/ "./src/utils/wave.js":
/*!***************************!*\
  !*** ./src/utils/wave.js ***!
  \***************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var core_js_modules_es_array_push_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! core-js/modules/es.array.push.js */ "./node_modules/core-js/modules/es.array.push.js");
/* harmony import */ var core_js_modules_es_array_push_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_array_push_js__WEBPACK_IMPORTED_MODULE_0__);

class Wave {
  constructor({
    canvasWidth,
    // 轴长
    canvasHeight,
    // 轴高
    waveWidth = 0.055,
    // 波浪宽度,数越小越宽
    waveHeight = 6,
    // 波浪高度,数越大越高
    xOffset = 0,
    speed = 0.04,
    colors = ['#DBB77A', '#BF8F3B'] // 波浪颜色
  } = {}) {
    this.points = [];
    this.startX = 0;
    this.canvasWidth = canvasWidth;
    this.canvasHeight = canvasHeight;
    this.waveWidth = waveWidth;
    this.waveHeight = waveHeight;
    this.xOffset = xOffset;
    this.speed = speed;
    this.colors = colors;
  }
  getChartColor(ctx) {
    const radius = this.canvasWidth / 2;
    const grd = ctx.createLinearGradient(radius, radius, radius, this.canvasHeight);
    grd.addColorStop(0, this.colors[0]);
    grd.addColorStop(1, this.colors[1]);
    return grd;
  }
  draw(ctx) {
    ctx.save();
    const points = this.points;
    ctx.beginPath();
    for (let i = 0; i < points.length; i += 1) {
      const point = points[i];
      ctx.lineTo(point[0], point[1]);
    }
    ctx.lineTo(this.canvasWidth, this.canvasHeight);
    ctx.lineTo(this.startX, this.canvasHeight);
    ctx.lineTo(points[0][0], points[0][1]);
    ctx.fillStyle = this.getChartColor(ctx);
    ctx.fill();
    ctx.restore();
  }
  update({
    nowRange
  } = {}) {
    this.points = [];
    const {
      startX,
      waveHeight,
      waveWidth,
      canvasWidth,
      canvasHeight,
      xOffset
    } = this;
    for (let x = startX; x < startX + canvasWidth; x += 20 / canvasWidth) {
      const y = Math.sin((startX + x) * waveWidth + xOffset);
      const dY = canvasHeight * (1 - nowRange / 100);
      this.points.push([x, dY + y * waveHeight]);
    }
    this.xOffset += this.speed;
  }
}
/* harmony default export */ __webpack_exports__["default"] = (Wave);

/***/ })

}]);
//# sourceMappingURL=13.undefined.1767527922963.js.map