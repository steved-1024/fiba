(window["webpackJsonp"] = window["webpackJsonp"] || []).push([[86],{

/***/ "./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/views/setting/askedQuestoin.vue?vue&type=script&lang=js":
/*!************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/babel-loader/lib!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader/lib??vue-loader-options!./src/views/setting/askedQuestoin.vue?vue&type=script&lang=js ***!
  \************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _components_Header_vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/components/Header.vue */ "./src/components/Header.vue");
/* harmony import */ var vuex__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! vuex */ "./node_modules/vuex/dist/vuex.esm.js");


/* harmony default export */ __webpack_exports__["default"] = ({
  name: 'models',
  components: {
    Header: _components_Header_vue__WEBPACK_IMPORTED_MODULE_0__["default"]
  },
  data() {
    return {
      homepageUrl: ''
    };
  },
  computed: {
    ...Object(vuex__WEBPACK_IMPORTED_MODULE_1__["mapGetters"])(['globalTitle'])
  },
  created() {
    this.homepageUrl = `${window.location.origin}/#/home`;
  },
  mounted() {},
  methods: {}
});

/***/ }),

/***/ "./node_modules/cache-loader/dist/cjs.js?{\"cacheDirectory\":\"node_modules/.cache/vue-loader\",\"cacheIdentifier\":\"caf44c8e-vue-loader-template\"}!./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/views/setting/askedQuestoin.vue?vue&type=template&id=27c8ce01&scoped=true":
/*!*******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/cache-loader/dist/cjs.js?{"cacheDirectory":"node_modules/.cache/vue-loader","cacheIdentifier":"caf44c8e-vue-loader-template"}!./node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/babel-loader/lib!./node_modules/vue-loader/lib/loaders/templateLoader.js??ref--6!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader/lib??vue-loader-options!./src/views/setting/askedQuestoin.vue?vue&type=template&id=27c8ce01&scoped=true ***!
  \*******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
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
    staticClass: "managerpage page-content"
  }, [_c("Header", {
    attrs: {
      title: "Q&A"
    }
  }), _c("div", {
    staticClass: "questionscontent"
  }, [_c("div", {
    staticClass: "labels"
  }, [_c("div", {
    staticClass: "label-head boldfonts"
  }, [_vm._v("1. " + _vm._s(_vm.$t("language.q1", {
    title: _vm.globalTitle == "Austin" ? "AFC" : _vm.globalTitle
  })))]), _c("div", {
    staticClass: "label-content"
  }, [_vm._v(_vm._s(_vm.$t("language.a1", {
    title: _vm.globalTitle == "Austin" ? "AFC" : _vm.globalTitle,
    plat: _vm.globalTitle
  })))]), _c("div", {
    staticClass: "label-head boldfonts"
  }, [_vm._v("2. " + _vm._s(_vm.$t("language.q2", {
    title: _vm.globalTitle == "Austin" ? "AFC" : _vm.globalTitle
  })))]), _c("div", {
    staticClass: "label-content"
  }, [_vm._v(_vm._s(_vm.$t("language.a2")))]), _c("div", {
    staticClass: "label-head boldfonts"
  }, [_vm._v("3. " + _vm._s(_vm.$t("language.q3")))]), _c("div", {
    staticClass: "label-content"
  }, [_vm._v(" " + _vm._s(_vm.$t("language.a3")) + " ")]), _c("div", {
    staticClass: "label-head boldfonts"
  }, [_vm._v("4. " + _vm._s(_vm.$t("language.q4")))]), _c("div", {
    staticClass: "label-content"
  }, [_vm._v(_vm._s(_vm.$t("language.a4")))]), _c("div", {
    staticClass: "label-head boldfonts"
  }, [_vm._v(" 5. " + _vm._s(_vm.$t("language.q5")) + " ")]), _c("div", {
    staticClass: "label-content"
  }, [_c("div", {
    staticClass: "lists"
  }, [_c("div", {
    staticClass: "head boldfonts"
  }, [_vm._v("5.1 " + _vm._s(_vm.$t("language.a5o")))]), _c("div", {
    staticClass: "title"
  }, [_vm._v(_vm._s(_vm.$t("language.a5oo")))]), _c("div", {
    staticClass: "head boldfonts"
  }, [_vm._v("5.2 " + _vm._s(_vm.$t("language.a5t")))]), _c("div", {
    staticClass: "title"
  }, [_vm._v(_vm._s(_vm.$t("language.a5to")))])])]), _c("div", {
    staticClass: "label-head boldfonts"
  }, [_vm._v("6. " + _vm._s(_vm.$t("language.q6", {
    title: _vm.globalTitle == "Austin" ? "AFC" : _vm.globalTitle
  })))]), _c("div", {
    staticClass: "label-content"
  }, [_vm._v(_vm._s(_vm.$t("language.a6")))]), _c("div", {
    staticClass: "label-head boldfonts"
  }, [_vm._v(_vm._s(_vm.$t("language.q8")))]), _c("div", {
    staticClass: "label-content"
  }, [_c("p", [_vm._v(_vm._s(_vm.$t("language.a8")))]), _c("p", [_vm._v(_vm._s(_vm.$t("language.a8t")))]), _c("p", [_vm._v(_vm._s(_vm.$t("language.a8tt")) + " " + _vm._s(_vm.$t("language.a8tto")))])]), _c("div", {
    staticClass: "label-head boldfonts"
  }, [_vm._v(_vm._s(_vm.$t("language.q9")))]), _c("div", {
    staticClass: "label-content"
  }, [_c("p", [_vm._v(_vm._s(_vm.$t("language.a9", {
    title: _vm.globalTitle == "Austin" ? "AFC" : _vm.globalTitle
  })))]), _c("p", [_vm._v(_vm._s(_vm.$t("language.a9o")))]), _c("p", [_vm._v(_vm._s(_vm.$t("language.a9t")))]), _c("p", [_vm._v(_vm._s(_vm.$t("language.a9th", {
    title: _vm.globalTitle == "Austin" ? "AFC" : _vm.globalTitle
  })))]), _c("p", [_vm._v(_vm._s(_vm.$t("language.a9f")))])]), _c("div", {
    staticClass: "label-head boldfonts"
  }, [_vm._v(_vm._s(_vm.$t("language.q10r")))]), _c("div", {
    staticClass: "label-content"
  }, [_c("div", {
    staticClass: "titles boldfonts"
  }, [_vm._v("(" + _vm._s(_vm.$t("language.a10r")) + ")")]), _c("div", {
    staticClass: "content"
  }, [_c("p", [_vm._v(_vm._s(_vm.$t("language.q10rh")))]), _c("p", [_c("span", [_vm._v(_vm._s(_vm.$t("language.q11t")) + ":")]), _vm._v(_vm._s(_vm.$t("language.q11has")) + " ")])]), _c("div", {
    staticClass: "titles boldfonts"
  }, [_vm._v("(" + _vm._s(_vm.$t("language.q11e")) + ")")]), _c("div", {
    staticClass: "content"
  }, [_c("p", [_vm._v(" " + _vm._s(_vm.$t("language.q11w")) + " ")]), _c("p", [_vm._v(_vm._s(_vm.$t("language.q11d")))]), _c("p", [_vm._v(" " + _vm._s(_vm.$t("language.q11c", {
    title: _vm.globalTitle == "Austin" ? "AFC" : _vm.globalTitle
  })) + " "), _c("span", [_vm._v(_vm._s(_vm.$t("language.q11b")))])])]), _c("div", {
    staticClass: "titles boldfonts"
  }, [_vm._v("(" + _vm._s(_vm.$t("language.q11n")) + ")")]), _c("div", {
    staticClass: "content"
  }, [_c("p", [_vm._v(_vm._s(_vm.$t("language.q11u")))])])])])])], 1);
};
var staticRenderFns = [];
render._withStripped = true;


/***/ }),

/***/ "./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/views/setting/askedQuestoin.vue?vue&type=style&index=0&id=27c8ce01&scoped=true&lang=scss":
/*!****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src??ref--9-oneOf-1-2!./node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader/lib??vue-loader-options!./src/views/setting/askedQuestoin.vue?vue&type=style&index=0&id=27c8ce01&scoped=true&lang=scss ***!
  \****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// Imports
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
exports = ___CSS_LOADER_API_IMPORT___(false);
// Module
exports.push([module.i, ".managerpage[data-v-27c8ce01] {\n  box-sizing: border-box;\n  background: #f8f8f8;\n}\n.managerpage .questionscontent[data-v-27c8ce01] {\n    padding: 10px 20px;\n    background: #fff;\n}\n.managerpage .questionscontent .labels .label-head[data-v-27c8ce01] {\n      color: #333;\n      font-size: 16px;\n      word-break: break-word;\n      text-align: justify;\n      text-justify: inter-ideograph;\n}\n.managerpage .questionscontent .labels .label-content[data-v-27c8ce01] {\n      font-size: 14px;\n      word-break: break-word;\n      text-align: justify;\n      text-justify: inter-ideograph;\n      line-height: 20px;\n      margin-top: 5px;\n      margin-bottom: 18px;\n}\n.managerpage .questionscontent .labels .label-content .pages[data-v-27c8ce01] {\n        padding-left: 20px;\n}\n.managerpage .questionscontent .labels .label-content .lists[data-v-27c8ce01] {\n        padding-left: 20px;\n}\n.managerpage .questionscontent .labels .label-content .lists .head[data-v-27c8ce01] {\n          margin-top: 10px;\n}\n.managerpage .questionscontent .labels .label-content .lists .title[data-v-27c8ce01] {\n          padding-left: 20px;\n}\n.managerpage .questionscontent .labels .label-content .titles[data-v-27c8ce01] {\n        margin-top: 12px;\n        margin-bottom: 5px;\n}\n.managerpage .questionscontent .labels .label-content a[data-v-27c8ce01] {\n        color: #3f8af7;\n}\n.managerpage .boldfonts[data-v-27c8ce01] {\n    font-weight: bold;\n}\n", ""]);
// Exports
module.exports = exports;


/***/ }),

/***/ "./node_modules/vue-style-loader/index.js?!./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/views/setting/askedQuestoin.vue?vue&type=style&index=0&id=27c8ce01&scoped=true&lang=scss":
/*!******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/vue-style-loader??ref--9-oneOf-1-0!./node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src??ref--9-oneOf-1-2!./node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader/lib??vue-loader-options!./src/views/setting/askedQuestoin.vue?vue&type=style&index=0&id=27c8ce01&scoped=true&lang=scss ***!
  \******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// style-loader: Adds some css to the DOM by adding a <style> tag

// load the styles
var content = __webpack_require__(/*! !../../../node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!../../../node_modules/vue-loader/lib/loaders/stylePostLoader.js!../../../node_modules/postcss-loader/src??ref--9-oneOf-1-2!../../../node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!../../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../../node_modules/vue-loader/lib??vue-loader-options!./askedQuestoin.vue?vue&type=style&index=0&id=27c8ce01&scoped=true&lang=scss */ "./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/views/setting/askedQuestoin.vue?vue&type=style&index=0&id=27c8ce01&scoped=true&lang=scss");
if(content.__esModule) content = content.default;
if(typeof content === 'string') content = [[module.i, content, '']];
if(content.locals) module.exports = content.locals;
// add the styles to the DOM
var add = __webpack_require__(/*! ../../../node_modules/vue-style-loader/lib/addStylesClient.js */ "./node_modules/vue-style-loader/lib/addStylesClient.js").default
var update = add("e5b3e02a", content, false, {"sourceMap":false,"shadowMode":false});
// Hot Module Replacement
if(false) {}

/***/ }),

/***/ "./src/views/setting/askedQuestoin.vue":
/*!*********************************************!*\
  !*** ./src/views/setting/askedQuestoin.vue ***!
  \*********************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _askedQuestoin_vue_vue_type_template_id_27c8ce01_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./askedQuestoin.vue?vue&type=template&id=27c8ce01&scoped=true */ "./src/views/setting/askedQuestoin.vue?vue&type=template&id=27c8ce01&scoped=true");
/* harmony import */ var _askedQuestoin_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./askedQuestoin.vue?vue&type=script&lang=js */ "./src/views/setting/askedQuestoin.vue?vue&type=script&lang=js");
/* empty/unused harmony star reexport *//* harmony import */ var _askedQuestoin_vue_vue_type_style_index_0_id_27c8ce01_scoped_true_lang_scss__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./askedQuestoin.vue?vue&type=style&index=0&id=27c8ce01&scoped=true&lang=scss */ "./src/views/setting/askedQuestoin.vue?vue&type=style&index=0&id=27c8ce01&scoped=true&lang=scss");
/* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");






/* normalize component */

var component = Object(_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__["default"])(
  _askedQuestoin_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"],
  _askedQuestoin_vue_vue_type_template_id_27c8ce01_scoped_true__WEBPACK_IMPORTED_MODULE_0__["render"],
  _askedQuestoin_vue_vue_type_template_id_27c8ce01_scoped_true__WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  "27c8ce01",
  null
  
)

/* hot reload */
if (false) { var api; }
component.options.__file = "src/views/setting/askedQuestoin.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ "./src/views/setting/askedQuestoin.vue?vue&type=script&lang=js":
/*!*********************************************************************!*\
  !*** ./src/views/setting/askedQuestoin.vue?vue&type=script&lang=js ***!
  \*********************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_askedQuestoin_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/cache-loader/dist/cjs.js??ref--13-0!../../../node_modules/babel-loader/lib!../../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../../node_modules/vue-loader/lib??vue-loader-options!./askedQuestoin.vue?vue&type=script&lang=js */ "./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/views/setting/askedQuestoin.vue?vue&type=script&lang=js");
/* empty/unused harmony star reexport */ /* harmony default export */ __webpack_exports__["default"] = (_node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_askedQuestoin_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ }),

/***/ "./src/views/setting/askedQuestoin.vue?vue&type=style&index=0&id=27c8ce01&scoped=true&lang=scss":
/*!******************************************************************************************************!*\
  !*** ./src/views/setting/askedQuestoin.vue?vue&type=style&index=0&id=27c8ce01&scoped=true&lang=scss ***!
  \******************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_askedQuestoin_vue_vue_type_style_index_0_id_27c8ce01_scoped_true_lang_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/vue-style-loader??ref--9-oneOf-1-0!../../../node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!../../../node_modules/vue-loader/lib/loaders/stylePostLoader.js!../../../node_modules/postcss-loader/src??ref--9-oneOf-1-2!../../../node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!../../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../../node_modules/vue-loader/lib??vue-loader-options!./askedQuestoin.vue?vue&type=style&index=0&id=27c8ce01&scoped=true&lang=scss */ "./node_modules/vue-style-loader/index.js?!./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/views/setting/askedQuestoin.vue?vue&type=style&index=0&id=27c8ce01&scoped=true&lang=scss");
/* harmony import */ var _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_askedQuestoin_vue_vue_type_style_index_0_id_27c8ce01_scoped_true_lang_scss__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_askedQuestoin_vue_vue_type_style_index_0_id_27c8ce01_scoped_true_lang_scss__WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_askedQuestoin_vue_vue_type_style_index_0_id_27c8ce01_scoped_true_lang_scss__WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_askedQuestoin_vue_vue_type_style_index_0_id_27c8ce01_scoped_true_lang_scss__WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));


/***/ }),

/***/ "./src/views/setting/askedQuestoin.vue?vue&type=template&id=27c8ce01&scoped=true":
/*!***************************************************************************************!*\
  !*** ./src/views/setting/askedQuestoin.vue?vue&type=template&id=27c8ce01&scoped=true ***!
  \***************************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_cache_loader_dist_cjs_js_cacheDirectory_node_modules_cache_vue_loader_cacheIdentifier_caf44c8e_vue_loader_template_node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_askedQuestoin_vue_vue_type_template_id_27c8ce01_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/cache-loader/dist/cjs.js?{"cacheDirectory":"node_modules/.cache/vue-loader","cacheIdentifier":"caf44c8e-vue-loader-template"}!../../../node_modules/cache-loader/dist/cjs.js??ref--13-0!../../../node_modules/babel-loader/lib!../../../node_modules/vue-loader/lib/loaders/templateLoader.js??ref--6!../../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../../node_modules/vue-loader/lib??vue-loader-options!./askedQuestoin.vue?vue&type=template&id=27c8ce01&scoped=true */ "./node_modules/cache-loader/dist/cjs.js?{\"cacheDirectory\":\"node_modules/.cache/vue-loader\",\"cacheIdentifier\":\"caf44c8e-vue-loader-template\"}!./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/views/setting/askedQuestoin.vue?vue&type=template&id=27c8ce01&scoped=true");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _node_modules_cache_loader_dist_cjs_js_cacheDirectory_node_modules_cache_vue_loader_cacheIdentifier_caf44c8e_vue_loader_template_node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_askedQuestoin_vue_vue_type_template_id_27c8ce01_scoped_true__WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _node_modules_cache_loader_dist_cjs_js_cacheDirectory_node_modules_cache_vue_loader_cacheIdentifier_caf44c8e_vue_loader_template_node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_askedQuestoin_vue_vue_type_template_id_27c8ce01_scoped_true__WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });



/***/ })

}]);
//# sourceMappingURL=86.undefined.1767527922963.js.map