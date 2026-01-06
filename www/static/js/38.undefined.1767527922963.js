(window["webpackJsonp"] = window["webpackJsonp"] || []).push([[38],{

/***/ "./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/views/setting/download.vue?vue&type=script&lang=js":
/*!*******************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/babel-loader/lib!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader/lib??vue-loader-options!./src/views/setting/download.vue?vue&type=script&lang=js ***!
  \*******************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var core_js_modules_es_array_push_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! core-js/modules/es.array.push.js */ "./node_modules/core-js/modules/es.array.push.js");
/* harmony import */ var core_js_modules_es_array_push_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_array_push_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var vuex__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! vuex */ "./node_modules/vuex/dist/vuex.esm.js");
/* harmony import */ var _components_Header_vue__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/components/Header.vue */ "./src/components/Header.vue");
/* harmony import */ var _api_home__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/api/home */ "./src/api/home.js");




/* harmony default export */ __webpack_exports__["default"] = ({
  name: 'models',
  components: {
    Header: _components_Header_vue__WEBPACK_IMPORTED_MODULE_2__["default"]
  },
  data() {
    return {
      value: '',
      downloadData: {},
      imgs: '',
      logo: '',
      renderPage: false
    };
  },
  computed: {
    ...Object(vuex__WEBPACK_IMPORTED_MODULE_1__["mapGetters"])(['globalTitle', 'globalIcon'])
  },
  created() {
    let title = this.globalTitle.toLowerCase();
    if (title.includes('austin')) {
      this.imgs = __webpack_require__(/*! @/assets/img/dload/austin.png */ "./src/assets/img/dload/austin.png");
    }
    if (title.includes('ffc')) {
      this.imgs = __webpack_require__(/*! @/assets/img/dload/ffc.png */ "./src/assets/img/dload/ffc.png");
    }
    if (title.includes('fmg')) {
      this.imgs = __webpack_require__(/*! @/assets/img/dload/fmg.png */ "./src/assets/img/dload/fmg.png");
    }
  },
  mounted() {
    this.resizeHeight();
    window.addEventListener('resize', this.resizeHeight);
    this.getDownlOADAPPUrl();
  },
  methods: {
    toTorisa() {
      this.$router.push('/downloadTorisa');
    },
    andDownload() {
      if (!this.downloadData.appDownloadUrl) {
        this.$toast(this.$t('language.donslnotice'));
        return;
      }
      this.createSuperLabel(this.downloadData.appDownloadUrl, 9527, '_self');
    },
    apDownload() {
      if (!this.downloadData.agentDownloadUrl) {
        this.$toast(this.$t('language.donslnotice'));
        return;
      }
      this.createSuperLabel(this.downloadData.agentDownloadUrl, 2021, '_self');
    },
    resizeHeight() {
      $S('.download').style.height = document.body.offsetHeight + 'px';
    },
    getDownlOADAPPUrl() {
      this.loadpage = false;
      Object(_api_home__WEBPACK_IMPORTED_MODULE_3__["downlOADAPP"])().then(res => {
        if (res.data.code == 0) {
          this.downloadData = res.data.data || {};
        }
        this.renderPage = true;
      }).catch(err => {
        this.renderPage = true;
      });
    },
    createSuperLabel(url, id, target) {
      let a = document.createElement('a');
      a.setAttribute('href', url);
      a.setAttribute('target', target ? target : '_blank');
      a.setAttribute('id', id);
      a.setAttribute('download', this.globalTitle);
      // 防止反复添加
      if (!document.getElementById(id)) {
        document.body.appendChild(a);
      }
      a.click();
    },
    toWebPageHandle() {
      window.open(window.location.origin, "_self");
    }
  },
  beforeDestroy() {
    window.removeEventListener('resize', this.resizeHeight);
  }
});

/***/ }),

/***/ "./node_modules/cache-loader/dist/cjs.js?{\"cacheDirectory\":\"node_modules/.cache/vue-loader\",\"cacheIdentifier\":\"caf44c8e-vue-loader-template\"}!./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/views/setting/download.vue?vue&type=template&id=78a673fe&scoped=true":
/*!**************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/cache-loader/dist/cjs.js?{"cacheDirectory":"node_modules/.cache/vue-loader","cacheIdentifier":"caf44c8e-vue-loader-template"}!./node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/babel-loader/lib!./node_modules/vue-loader/lib/loaders/templateLoader.js??ref--6!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader/lib??vue-loader-options!./src/views/setting/download.vue?vue&type=template&id=78a673fe&scoped=true ***!
  \**************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
var render = function render() {
  var _vm = this,
    _c = _vm._self._c;
  return _c("div", {
    staticClass: "managerpage"
  }, [_c("div", {
    staticClass: "download"
  }, [_c("div", {
    staticClass: "head"
  }, [_c("div", {
    staticClass: "leftlogo"
  }, [_c("img", {
    attrs: {
      src: _vm.globalIcon,
      alt: ""
    }
  })]), _c("div", {
    staticClass: "pibes"
  }, [_c("img", {
    staticClass: "dlbgs",
    attrs: {
      src: __webpack_require__(/*! @/assets/img/dload/dlbg.png */ "./src/assets/img/dload/dlbg.png"),
      alt: ""
    }
  }), _c("img", {
    staticClass: "logobgs",
    attrs: {
      src: _vm.globalIcon,
      alt: ""
    }
  })]), _c("img", {
    staticClass: "ngs",
    attrs: {
      src: __webpack_require__(/*! @/assets/img/downloadbg.png */ "./src/assets/img/downloadbg.png"),
      alt: ""
    }
  })]), _c("div", {
    staticClass: "contents fontColor"
  }, [_vm._v(_vm._s(_vm.$t("language.shaors")))]), _vm.renderPage ? _c("div", {
    staticClass: "wraps"
  }, [_c("div", {
    staticClass: "btns btncolor",
    on: {
      click: _vm.apDownload
    }
  }, [_vm._m(0), _c("div", {
    staticClass: "downls sps"
  }, [_vm._v("IOS")]), _c("div", {
    staticClass: "downls"
  }, [_vm._v(_vm._s(_vm.$t("language.download")))])]), _c("div", {
    staticClass: "btns btncolor",
    on: {
      click: _vm.andDownload
    }
  }, [_vm._m(1), _c("div", {
    staticClass: "downls sps"
  }, [_vm._v("Android")]), _c("div", {
    staticClass: "downls"
  }, [_vm._v(_vm._s(_vm.$t("language.download")))])]), _c("div", {
    staticClass: "fonts"
  }, [_c("div", {
    staticClass: "fontColor",
    on: {
      click: _vm.toTorisa
    }
  }, [_vm._v(_vm._s(_vm.$t("language.appleTip")))]), _c("div", {
    staticClass: "fontColor",
    on: {
      click: _vm.toWebPageHandle
    }
  }, [_vm._v(_vm._s(_vm.$t("language.andriodTip")))])])]) : _vm._e()])]);
};
var staticRenderFns = [function () {
  var _vm = this,
    _c = _vm._self._c;
  return _c("div", {
    staticClass: "iocns"
  }, [_c("img", {
    attrs: {
      src: __webpack_require__(/*! @/assets/img/ios.png */ "./src/assets/img/ios.png"),
      alt: ""
    }
  })]);
}, function () {
  var _vm = this,
    _c = _vm._self._c;
  return _c("div", {
    staticClass: "iocns"
  }, [_c("img", {
    attrs: {
      src: __webpack_require__(/*! @/assets/img/ad.png */ "./src/assets/img/ad.png"),
      alt: ""
    }
  })]);
}];
render._withStripped = true;


/***/ }),

/***/ "./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/views/setting/download.vue?vue&type=style&index=0&id=78a673fe&scoped=true&lang=scss":
/*!***********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src??ref--9-oneOf-1-2!./node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader/lib??vue-loader-options!./src/views/setting/download.vue?vue&type=style&index=0&id=78a673fe&scoped=true&lang=scss ***!
  \***********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// Imports
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
exports = ___CSS_LOADER_API_IMPORT___(false);
// Module
exports.push([module.i, ".managerpage[data-v-78a673fe] {\n  box-sizing: border-box;\n  background: #fff;\n}\n.managerpage .download .head[data-v-78a673fe] {\n    position: relative;\n}\n.managerpage .download .head .ngs[data-v-78a673fe] {\n      width: 100%;\n      height: 407px;\n}\n.managerpage .download .head .pibes[data-v-78a673fe] {\n      position: absolute;\n      width: 100%;\n}\n.managerpage .download .head .pibes img.dlbgs[data-v-78a673fe] {\n        width: 339px;\n        height: 258px;\n        margin-top: 140px;\n}\n.managerpage .download .head .pibes .logobgs[data-v-78a673fe] {\n        position: absolute;\n        left: 275px;\n        top: 165px;\n        width: auto;\n        max-width: 16px;\n        height: 8px;\n        transform: rotateZ(30deg) rotateX(40deg);\n        transform-origin: center;\n}\n.managerpage .download .head .leftlogo[data-v-78a673fe] {\n      position: absolute;\n      left: 0;\n      top: 0;\n}\n.managerpage .download .head .leftlogo img[data-v-78a673fe] {\n        height: 55px;\n        width: auto;\n        margin-left: 15px;\n        margin-top: 15px;\n}\n.managerpage .download .contents[data-v-78a673fe] {\n    text-align: center;\n    font-size: 24px;\n    color: #4a4d5b;\n    margin-bottom: 25px;\n    padding: 0 10px;\n}\n.managerpage .download .wraps[data-v-78a673fe] {\n    padding: 0 31px;\n}\n.managerpage .download .btns[data-v-78a673fe] {\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    height: 47px;\n    border-radius: 6px;\n    background: #4a4d5b;\n    padding: 9px 0;\n    box-sizing: border-box;\n    margin-bottom: 12px;\n}\n.managerpage .download .btns .iocns[data-v-78a673fe] {\n      flex: 1;\n      display: flex;\n      align-items: center;\n      justify-content: flex-end;\n}\n.managerpage .download .btns img[data-v-78a673fe] {\n      width: 29px;\n      height: 29px;\n      margin-right: 10px;\n}\n.managerpage .download .btns .downls[data-v-78a673fe] {\n      font-size: 14px;\n      color: #fff;\n      font-weight: bold;\n      flex: 0.9;\n}\n.managerpage .download .btns .sps[data-v-78a673fe] {\n      width: 50px;\n}\n.managerpage .download .fonts[data-v-78a673fe] {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n}\n.managerpage .download .fonts div[data-v-78a673fe] {\n      color: #4a4d5b;\n      font-size: 14px;\n}\n", ""]);
// Exports
module.exports = exports;


/***/ }),

/***/ "./node_modules/vue-style-loader/index.js?!./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/views/setting/download.vue?vue&type=style&index=0&id=78a673fe&scoped=true&lang=scss":
/*!*************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/vue-style-loader??ref--9-oneOf-1-0!./node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src??ref--9-oneOf-1-2!./node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader/lib??vue-loader-options!./src/views/setting/download.vue?vue&type=style&index=0&id=78a673fe&scoped=true&lang=scss ***!
  \*************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// style-loader: Adds some css to the DOM by adding a <style> tag

// load the styles
var content = __webpack_require__(/*! !../../../node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!../../../node_modules/vue-loader/lib/loaders/stylePostLoader.js!../../../node_modules/postcss-loader/src??ref--9-oneOf-1-2!../../../node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!../../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../../node_modules/vue-loader/lib??vue-loader-options!./download.vue?vue&type=style&index=0&id=78a673fe&scoped=true&lang=scss */ "./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/views/setting/download.vue?vue&type=style&index=0&id=78a673fe&scoped=true&lang=scss");
if(content.__esModule) content = content.default;
if(typeof content === 'string') content = [[module.i, content, '']];
if(content.locals) module.exports = content.locals;
// add the styles to the DOM
var add = __webpack_require__(/*! ../../../node_modules/vue-style-loader/lib/addStylesClient.js */ "./node_modules/vue-style-loader/lib/addStylesClient.js").default
var update = add("908fbe6a", content, false, {"sourceMap":false,"shadowMode":false});
// Hot Module Replacement
if(false) {}

/***/ }),

/***/ "./src/assets/img/ad.png":
/*!*******************************!*\
  !*** ./src/assets/img/ad.png ***!
  \*******************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = "data:image/png;base64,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"

/***/ }),

/***/ "./src/assets/img/dload/austin.png":
/*!*****************************************!*\
  !*** ./src/assets/img/dload/austin.png ***!
  \*****************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/austin.d7de180d.png";

/***/ }),

/***/ "./src/assets/img/dload/dlbg.png":
/*!***************************************!*\
  !*** ./src/assets/img/dload/dlbg.png ***!
  \***************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/dlbg.eb5037fe.png";

/***/ }),

/***/ "./src/assets/img/dload/ffc.png":
/*!**************************************!*\
  !*** ./src/assets/img/dload/ffc.png ***!
  \**************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/ffc.f9d49052.png";

/***/ }),

/***/ "./src/assets/img/dload/fmg.png":
/*!**************************************!*\
  !*** ./src/assets/img/dload/fmg.png ***!
  \**************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/fmg.42773c61.png";

/***/ }),

/***/ "./src/assets/img/downloadbg.png":
/*!***************************************!*\
  !*** ./src/assets/img/downloadbg.png ***!
  \***************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/downloadbg.8f64585b.png";

/***/ }),

/***/ "./src/assets/img/ios.png":
/*!********************************!*\
  !*** ./src/assets/img/ios.png ***!
  \********************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = "data:image/png;base64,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"

/***/ }),

/***/ "./src/views/setting/download.vue":
/*!****************************************!*\
  !*** ./src/views/setting/download.vue ***!
  \****************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _download_vue_vue_type_template_id_78a673fe_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./download.vue?vue&type=template&id=78a673fe&scoped=true */ "./src/views/setting/download.vue?vue&type=template&id=78a673fe&scoped=true");
/* harmony import */ var _download_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./download.vue?vue&type=script&lang=js */ "./src/views/setting/download.vue?vue&type=script&lang=js");
/* empty/unused harmony star reexport *//* harmony import */ var _download_vue_vue_type_style_index_0_id_78a673fe_scoped_true_lang_scss__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./download.vue?vue&type=style&index=0&id=78a673fe&scoped=true&lang=scss */ "./src/views/setting/download.vue?vue&type=style&index=0&id=78a673fe&scoped=true&lang=scss");
/* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");






/* normalize component */

var component = Object(_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__["default"])(
  _download_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"],
  _download_vue_vue_type_template_id_78a673fe_scoped_true__WEBPACK_IMPORTED_MODULE_0__["render"],
  _download_vue_vue_type_template_id_78a673fe_scoped_true__WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  "78a673fe",
  null
  
)

/* hot reload */
if (false) { var api; }
component.options.__file = "src/views/setting/download.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ "./src/views/setting/download.vue?vue&type=script&lang=js":
/*!****************************************************************!*\
  !*** ./src/views/setting/download.vue?vue&type=script&lang=js ***!
  \****************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_download_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/cache-loader/dist/cjs.js??ref--13-0!../../../node_modules/babel-loader/lib!../../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../../node_modules/vue-loader/lib??vue-loader-options!./download.vue?vue&type=script&lang=js */ "./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/views/setting/download.vue?vue&type=script&lang=js");
/* empty/unused harmony star reexport */ /* harmony default export */ __webpack_exports__["default"] = (_node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_download_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ }),

/***/ "./src/views/setting/download.vue?vue&type=style&index=0&id=78a673fe&scoped=true&lang=scss":
/*!*************************************************************************************************!*\
  !*** ./src/views/setting/download.vue?vue&type=style&index=0&id=78a673fe&scoped=true&lang=scss ***!
  \*************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_download_vue_vue_type_style_index_0_id_78a673fe_scoped_true_lang_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/vue-style-loader??ref--9-oneOf-1-0!../../../node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!../../../node_modules/vue-loader/lib/loaders/stylePostLoader.js!../../../node_modules/postcss-loader/src??ref--9-oneOf-1-2!../../../node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!../../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../../node_modules/vue-loader/lib??vue-loader-options!./download.vue?vue&type=style&index=0&id=78a673fe&scoped=true&lang=scss */ "./node_modules/vue-style-loader/index.js?!./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/views/setting/download.vue?vue&type=style&index=0&id=78a673fe&scoped=true&lang=scss");
/* harmony import */ var _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_download_vue_vue_type_style_index_0_id_78a673fe_scoped_true_lang_scss__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_download_vue_vue_type_style_index_0_id_78a673fe_scoped_true_lang_scss__WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_download_vue_vue_type_style_index_0_id_78a673fe_scoped_true_lang_scss__WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_download_vue_vue_type_style_index_0_id_78a673fe_scoped_true_lang_scss__WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));


/***/ }),

/***/ "./src/views/setting/download.vue?vue&type=template&id=78a673fe&scoped=true":
/*!**********************************************************************************!*\
  !*** ./src/views/setting/download.vue?vue&type=template&id=78a673fe&scoped=true ***!
  \**********************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_cache_loader_dist_cjs_js_cacheDirectory_node_modules_cache_vue_loader_cacheIdentifier_caf44c8e_vue_loader_template_node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_download_vue_vue_type_template_id_78a673fe_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/cache-loader/dist/cjs.js?{"cacheDirectory":"node_modules/.cache/vue-loader","cacheIdentifier":"caf44c8e-vue-loader-template"}!../../../node_modules/cache-loader/dist/cjs.js??ref--13-0!../../../node_modules/babel-loader/lib!../../../node_modules/vue-loader/lib/loaders/templateLoader.js??ref--6!../../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../../node_modules/vue-loader/lib??vue-loader-options!./download.vue?vue&type=template&id=78a673fe&scoped=true */ "./node_modules/cache-loader/dist/cjs.js?{\"cacheDirectory\":\"node_modules/.cache/vue-loader\",\"cacheIdentifier\":\"caf44c8e-vue-loader-template\"}!./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/views/setting/download.vue?vue&type=template&id=78a673fe&scoped=true");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _node_modules_cache_loader_dist_cjs_js_cacheDirectory_node_modules_cache_vue_loader_cacheIdentifier_caf44c8e_vue_loader_template_node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_download_vue_vue_type_template_id_78a673fe_scoped_true__WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _node_modules_cache_loader_dist_cjs_js_cacheDirectory_node_modules_cache_vue_loader_cacheIdentifier_caf44c8e_vue_loader_template_node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_download_vue_vue_type_template_id_78a673fe_scoped_true__WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });



/***/ })

}]);
//# sourceMappingURL=38.undefined.1767527922963.js.map