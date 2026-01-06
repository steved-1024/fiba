(window["webpackJsonp"] = window["webpackJsonp"] || []).push([[2],{

/***/ "./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/components/Header.vue?vue&type=script&lang=js":
/*!**************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/babel-loader/lib!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader/lib??vue-loader-options!./src/components/Header.vue?vue&type=script&lang=js ***!
  \**************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var core_js_modules_es_array_push_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! core-js/modules/es.array.push.js */ "./node_modules/core-js/modules/es.array.push.js");
/* harmony import */ var core_js_modules_es_array_push_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_array_push_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _components_SideMenu_vue__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/components/SideMenu.vue */ "./src/components/SideMenu.vue");


/* harmony default export */ __webpack_exports__["default"] = ({
  name: 'Header',
  components: {
    SideMenu: _components_SideMenu_vue__WEBPACK_IMPORTED_MODULE_1__["default"]
  },
  props: {
    // 是否显示返回按钮（true显示返回按钮，false显示汉堡菜单）
    showBackButton: {
      type: Boolean,
      default: false
    },
    // 标题文本，如果传入则显示标题而不是默认的VIP和资产信息
    title: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      isSideMenuOpen: false
    };
  },
  computed: {
    // 从本地存储获取用户VIP等级
    userVipLevel() {
      try {
        // 从本地存储获取用户信息
        const loginInfo = localStorage.getItem('loginInfo');
        if (loginInfo) {
          const userData = JSON.parse(loginInfo);

          // 尝试获取VIP等级信息
          if (userData.vipLevel) {
            return `VIP${userData.vipLevel}`;
          } else if (userData.vip) {
            return `VIP${userData.vip}`;
          } else if (userData.level) {
            return `VIP${userData.level}`;
          } else if (userData.agentLevel) {
            return `VIP${userData.agentLevel}`;
          }
        }
      } catch (error) {
        console.log('获取VIP等级信息失败:', error);
      }
      return 'VIP';
    },
    // 从本地存储获取用户名
    userName() {
      try {
        const loginInfo = localStorage.getItem('loginInfo');
        if (loginInfo) {
          const userData = JSON.parse(loginInfo);
          return userData.username || userData.nickname || userData.name || 'AEK788';
        }
      } catch (error) {
        console.log('获取用户名失败:', error);
      }
      return 'AEK788';
    },
    // 从本地存储获取用户资产
    userBalance() {
      try {
        const loginInfo = localStorage.getItem('loginInfo');
        if (loginInfo) {
          const userData = JSON.parse(loginInfo);
          let amount = 0;

          // 优先使用与个人中心一致的amount字段
          if (userData.amount !== undefined && userData.amount !== null) {
            amount = parseFloat(userData.amount);
          } else if (userData.balance !== undefined && userData.balance !== null) {
            amount = parseFloat(userData.balance);
          } else if (userData.totalAssets !== undefined && userData.totalAssets !== null) {
            amount = parseFloat(userData.totalAssets);
          } else if (userData.assets !== undefined && userData.assets !== null) {
            amount = parseFloat(userData.assets);
          } else if (userData.money !== undefined && userData.money !== null) {
            amount = parseFloat(userData.money);
          }

          // 格式化大数字显示
          if (isNaN(amount) || amount === 0) {
            return '0.00';
          }
          const absNum = Math.abs(amount);

          // 万亿级别 (12位数字)
          if (absNum >= 1e12) {
            return (amount / 1e12).toFixed(2) + 'T';
          }
          // 千亿级别 (11位数字)
          else if (absNum >= 1e11) {
            return (amount / 1e11).toFixed(2) + 'B';
          }
          // 百亿级别 (10位数字)
          else if (absNum >= 1e10) {
            return (amount / 1e10).toFixed(2) + 'B';
          }
          // 十亿级别 (9位数字)
          else if (absNum >= 1e9) {
            return (amount / 1e9).toFixed(2) + 'B';
          }
          // 千万级别 (8位数字)
          else if (absNum >= 1e8) {
            return (amount / 1e8).toFixed(2) + 'M';
          }
          // 百万级别 (7位数字)
          else if (absNum >= 1e6) {
            return (amount / 1e6).toFixed(2) + 'M';
          }
          // 十万级别 (6位数字)
          else if (absNum >= 1e5) {
            return (amount / 1e4).toFixed(1) + 'W';
          }
          // 万级别 (5位数字)
          else if (absNum >= 1e4) {
            return (amount / 1e4).toFixed(1) + 'W';
          }
          // 小于万的数字，保留2位小数
          else {
            return amount.toFixed(2);
          }
        }
      } catch (error) {
        console.log('获取用户资产失败:', error);
      }
      return '0.00';
    }
  },
  methods: {
    // 格式化大数字显示
    formatLargeNumber(num) {
      if (isNaN(num) || num === 0) {
        return '0.00';
      }
      const absNum = Math.abs(num);

      // 万亿级别 (12位数字)
      if (absNum >= 1e12) {
        return (num / 1e12).toFixed(2) + 'T';
      }
      // 千亿级别 (11位数字)
      else if (absNum >= 1e11) {
        return (num / 1e11).toFixed(2) + 'B';
      }
      // 百亿级别 (10位数字)
      else if (absNum >= 1e10) {
        return (num / 1e10).toFixed(2) + 'B';
      }
      // 十亿级别 (9位数字)
      else if (absNum >= 1e9) {
        return (num / 1e9).toFixed(2) + 'B';
      }
      // 千万级别 (8位数字)
      else if (absNum >= 1e8) {
        return (num / 1e8).toFixed(2) + 'M';
      }
      // 百万级别 (7位数字)
      else if (absNum >= 1e6) {
        return (num / 1e6).toFixed(2) + 'M';
      }
      // 十万级别 (6位数字)
      else if (absNum >= 1e5) {
        return (num / 1e4).toFixed(1) + 'W';
      }
      // 万级别 (5位数字)
      else if (absNum >= 1e4) {
        return (num / 1e4).toFixed(1) + 'W';
      }
      // 小于万的数字，保留2位小数
      else {
        return num.toFixed(2);
      }
    },
    // 切换侧边菜单
    toggleMenu() {
      this.isSideMenuOpen = true;
    },
    // 关闭侧边菜单
    closeSideMenu() {
      this.isSideMenuOpen = false;
    },
    // 处理导航
    handleNavigate(path) {
      // 如果父组件没有传入navigate事件处理器，则使用默认的路由跳转
      if (this.$listeners.navigate) {
        this.$emit('navigate', path);
      } else {
        // 默认路由跳转
        this.$router.push(path);
      }
      // 导航后自动关闭菜单
      this.closeSideMenu();
    },
    // 显示信息
    showInfo() {
      this.$emit('show-info');
    },
    // 返回上一页
    goBack() {
      if (this.$listeners['go-back']) {
        this.$emit('go-back');
      } else {
        this.$router.go(-1);
      }
    }
  }
});

/***/ }),

/***/ "./node_modules/cache-loader/dist/cjs.js?{\"cacheDirectory\":\"node_modules/.cache/vue-loader\",\"cacheIdentifier\":\"caf44c8e-vue-loader-template\"}!./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/components/Header.vue?vue&type=template&id=61dd7a3d&scoped=true":
/*!*********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/cache-loader/dist/cjs.js?{"cacheDirectory":"node_modules/.cache/vue-loader","cacheIdentifier":"caf44c8e-vue-loader-template"}!./node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/babel-loader/lib!./node_modules/vue-loader/lib/loaders/templateLoader.js??ref--6!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader/lib??vue-loader-options!./src/components/Header.vue?vue&type=template&id=61dd7a3d&scoped=true ***!
  \*********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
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
    staticClass: "header-container"
  }, [_c("div", {
    staticClass: "tophead",
    class: {
      "transparent-bg": _vm.showBackButton
    }
  }, [_c("div", {
    staticClass: "left-section"
  }, [_vm._t("left", function () {
    return [!_vm.showBackButton ? _c("div", {
      staticClass: "hamburger-menu",
      on: {
        click: _vm.toggleMenu
      }
    }, [_c("div", {
      staticClass: "hamburger-line"
    }), _c("div", {
      staticClass: "hamburger-line"
    }), _c("div", {
      staticClass: "hamburger-line"
    })]) : _c("div", {
      staticClass: "back-button",
      on: {
        click: _vm.goBack
      }
    }, [_c("van-icon", {
      attrs: {
        name: "arrow-left"
      }
    })], 1)];
  })], 2), _c("div", {
    staticClass: "central-container"
  }, [_vm.title ? _c("div", {
    staticClass: "title-section"
  }, [_vm._v(" " + _vm._s(_vm.title) + " ")]) : _c("div", {
    staticClass: "default-content"
  }, [_c("div", {
    staticClass: "vip-section"
  }, [_c("div", {
    staticClass: "vip-level"
  }, [_vm._v(_vm._s(_vm.userVipLevel || "VIP"))]), _c("div", {
    staticClass: "vip-text"
  }, [_vm._v(_vm._s(_vm.userName || "AEK788"))])]), _c("div", {
    staticClass: "asset-section"
  }, [_c("span", {
    staticClass: "asset-label"
  }, [_vm._v("总资产")]), _c("span", {
    staticClass: "asset-arrow"
  }, [_vm._v("▶")]), _c("span", {
    staticClass: "asset-value"
  }, [_vm._v(_vm._s(_vm.userBalance || "0.00"))])]), _c("div", {
    staticClass: "info-icon",
    on: {
      click: _vm.showInfo
    }
  }, [_c("span", {
    staticClass: "info-text"
  }, [_vm._v("i")])])])]), _c("div", {
    staticClass: "right-section"
  }, [_vm._t("right")], 2)]), _c("SideMenu", {
    attrs: {
      visible: _vm.isSideMenuOpen,
      "brand-name": _vm.userName || "FIFA"
    },
    on: {
      close: _vm.closeSideMenu,
      navigate: _vm.handleNavigate
    }
  })], 1);
};
var staticRenderFns = [];
render._withStripped = true;


/***/ }),

/***/ "./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/components/Header.vue?vue&type=style&index=0&id=61dd7a3d&lang=scss&scoped=true":
/*!******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src??ref--9-oneOf-1-2!./node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader/lib??vue-loader-options!./src/components/Header.vue?vue&type=style&index=0&id=61dd7a3d&lang=scss&scoped=true ***!
  \******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// Imports
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
exports = ___CSS_LOADER_API_IMPORT___(false);
// Module
exports.push([module.i, ".header-container[data-v-61dd7a3d] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100%;\n  z-index: 999;\n}\n.tophead[data-v-61dd7a3d] {\n  background: #e74c3c;\n  height: 60px;\n  display: flex;\n  align-items: center;\n  padding: 0 15px;\n  position: relative;\n  transition: background-color 0.3s ease;\n}\n.tophead.transparent-bg[data-v-61dd7a3d] {\n    background: #333;\n}\n.tophead .left-section[data-v-61dd7a3d] {\n    display: flex;\n    align-items: center;\n    min-width: 20px;\n}\n.tophead .left-section .hamburger-menu[data-v-61dd7a3d] {\n      display: flex;\n      flex-direction: column;\n      justify-content: space-between;\n      width: 20px;\n      height: 16px;\n      cursor: pointer;\n}\n.tophead .left-section .hamburger-menu .hamburger-line[data-v-61dd7a3d] {\n        width: 100%;\n        height: 2px;\n        background: #fff;\n        border-radius: 1px;\n}\n.tophead .left-section .back-button[data-v-61dd7a3d] {\n      display: flex;\n      align-items: center;\n      justify-content: center;\n      width: 32px;\n      height: 32px;\n      cursor: pointer;\n      border-radius: 50%;\n      transition: background-color 0.3s ease;\n}\n.tophead .left-section .back-button[data-v-61dd7a3d]:active {\n        background: rgba(255, 255, 255, 0.3);\n}\n.tophead .left-section .back-button .van-icon[data-v-61dd7a3d] {\n        font-size: 18px;\n        color: #fff;\n}\n.tophead .central-container[data-v-61dd7a3d] {\n    flex: 1;\n    background: #fff;\n    border-radius: 25px;\n    padding: 5px 3px;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    border: 1px solid #333;\n    margin: 0 10px;\n}\n.tophead .central-container .title-section[data-v-61dd7a3d] {\n      font-size: 18px;\n      font-weight: bold;\n      color: #333;\n      text-align: center;\n}\n.tophead .central-container .default-content[data-v-61dd7a3d] {\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      width: 100%;\n}\n.tophead .central-container .default-content .vip-section[data-v-61dd7a3d] {\n        display: flex;\n        align-items: center;\n}\n.tophead .central-container .default-content .vip-section .vip-level[data-v-61dd7a3d] {\n          background: linear-gradient(45deg, #f39c12, #e67e22);\n          color: #fff;\n          font-weight: bold;\n          font-size: 14px;\n          padding: 4px 8px;\n          border-radius: 12px;\n          margin-right: 10px;\n          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);\n}\n.tophead .central-container .default-content .vip-section .vip-text[data-v-61dd7a3d] {\n          font-weight: bold;\n          font-size: 12px;\n          color: #333;\n}\n.tophead .central-container .default-content .asset-section[data-v-61dd7a3d] {\n        display: flex;\n        align-items: center;\n        margin: 0 15px;\n        flex: 1;\n        min-width: 0;\n}\n.tophead .central-container .default-content .asset-section .asset-label[data-v-61dd7a3d] {\n          font-size: 14px;\n          color: #333;\n          margin-right: 5px;\n          white-space: nowrap;\n}\n.tophead .central-container .default-content .asset-section .asset-arrow[data-v-61dd7a3d] {\n          font-size: 10px;\n          color: #333;\n          margin-right: 5px;\n          transform: rotate(90deg);\n          flex-shrink: 0;\n}\n.tophead .central-container .default-content .asset-section .asset-value[data-v-61dd7a3d] {\n          font-weight: bold;\n          font-size: 16px;\n          color: #333;\n          white-space: nowrap;\n          overflow: hidden;\n          text-overflow: ellipsis;\n          max-width: 100px;\n}\n@media (max-width: 375px) {\n.tophead .central-container .default-content .asset-section[data-v-61dd7a3d] {\n            margin: 0 10px;\n}\n.tophead .central-container .default-content .asset-section .asset-label[data-v-61dd7a3d] {\n              font-size: 12px;\n}\n.tophead .central-container .default-content .asset-section .asset-value[data-v-61dd7a3d] {\n              font-size: 14px;\n              max-width: 80px;\n}\n}\n@media (max-width: 320px) {\n.tophead .central-container .default-content .asset-section[data-v-61dd7a3d] {\n            margin: 0 8px;\n}\n.tophead .central-container .default-content .asset-section .asset-label[data-v-61dd7a3d] {\n              font-size: 11px;\n}\n.tophead .central-container .default-content .asset-section .asset-value[data-v-61dd7a3d] {\n              font-size: 13px;\n              max-width: 70px;\n}\n}\n.tophead .central-container .default-content .info-icon[data-v-61dd7a3d] {\n        width: 20px;\n        height: 20px;\n        background: #666;\n        border-radius: 50%;\n        display: flex;\n        align-items: center;\n        justify-content: center;\n        cursor: pointer;\n}\n.tophead .central-container .default-content .info-icon .info-text[data-v-61dd7a3d] {\n          color: #fff;\n          font-size: 12px;\n          font-weight: bold;\n}\n.tophead .right-section[data-v-61dd7a3d] {\n    display: flex;\n    align-items: center;\n    min-width: 20px;\n    justify-content: flex-end;\n}\n", ""]);
// Exports
module.exports = exports;


/***/ }),

/***/ "./node_modules/vue-style-loader/index.js?!./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/components/Header.vue?vue&type=style&index=0&id=61dd7a3d&lang=scss&scoped=true":
/*!********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/vue-style-loader??ref--9-oneOf-1-0!./node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src??ref--9-oneOf-1-2!./node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader/lib??vue-loader-options!./src/components/Header.vue?vue&type=style&index=0&id=61dd7a3d&lang=scss&scoped=true ***!
  \********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// style-loader: Adds some css to the DOM by adding a <style> tag

// load the styles
var content = __webpack_require__(/*! !../../node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!../../node_modules/vue-loader/lib/loaders/stylePostLoader.js!../../node_modules/postcss-loader/src??ref--9-oneOf-1-2!../../node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../node_modules/vue-loader/lib??vue-loader-options!./Header.vue?vue&type=style&index=0&id=61dd7a3d&lang=scss&scoped=true */ "./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/components/Header.vue?vue&type=style&index=0&id=61dd7a3d&lang=scss&scoped=true");
if(content.__esModule) content = content.default;
if(typeof content === 'string') content = [[module.i, content, '']];
if(content.locals) module.exports = content.locals;
// add the styles to the DOM
var add = __webpack_require__(/*! ../../node_modules/vue-style-loader/lib/addStylesClient.js */ "./node_modules/vue-style-loader/lib/addStylesClient.js").default
var update = add("f8888882", content, false, {"sourceMap":false,"shadowMode":false});
// Hot Module Replacement
if(false) {}

/***/ }),

/***/ "./src/components/Header.vue":
/*!***********************************!*\
  !*** ./src/components/Header.vue ***!
  \***********************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Header_vue_vue_type_template_id_61dd7a3d_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Header.vue?vue&type=template&id=61dd7a3d&scoped=true */ "./src/components/Header.vue?vue&type=template&id=61dd7a3d&scoped=true");
/* harmony import */ var _Header_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Header.vue?vue&type=script&lang=js */ "./src/components/Header.vue?vue&type=script&lang=js");
/* empty/unused harmony star reexport *//* harmony import */ var _Header_vue_vue_type_style_index_0_id_61dd7a3d_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Header.vue?vue&type=style&index=0&id=61dd7a3d&lang=scss&scoped=true */ "./src/components/Header.vue?vue&type=style&index=0&id=61dd7a3d&lang=scss&scoped=true");
/* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");






/* normalize component */

var component = Object(_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__["default"])(
  _Header_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"],
  _Header_vue_vue_type_template_id_61dd7a3d_scoped_true__WEBPACK_IMPORTED_MODULE_0__["render"],
  _Header_vue_vue_type_template_id_61dd7a3d_scoped_true__WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  "61dd7a3d",
  null
  
)

/* hot reload */
if (false) { var api; }
component.options.__file = "src/components/Header.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ "./src/components/Header.vue?vue&type=script&lang=js":
/*!***********************************************************!*\
  !*** ./src/components/Header.vue?vue&type=script&lang=js ***!
  \***********************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Header_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../node_modules/cache-loader/dist/cjs.js??ref--13-0!../../node_modules/babel-loader/lib!../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../node_modules/vue-loader/lib??vue-loader-options!./Header.vue?vue&type=script&lang=js */ "./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/components/Header.vue?vue&type=script&lang=js");
/* empty/unused harmony star reexport */ /* harmony default export */ __webpack_exports__["default"] = (_node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Header_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ }),

/***/ "./src/components/Header.vue?vue&type=style&index=0&id=61dd7a3d&lang=scss&scoped=true":
/*!********************************************************************************************!*\
  !*** ./src/components/Header.vue?vue&type=style&index=0&id=61dd7a3d&lang=scss&scoped=true ***!
  \********************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Header_vue_vue_type_style_index_0_id_61dd7a3d_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../node_modules/vue-style-loader??ref--9-oneOf-1-0!../../node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!../../node_modules/vue-loader/lib/loaders/stylePostLoader.js!../../node_modules/postcss-loader/src??ref--9-oneOf-1-2!../../node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../node_modules/vue-loader/lib??vue-loader-options!./Header.vue?vue&type=style&index=0&id=61dd7a3d&lang=scss&scoped=true */ "./node_modules/vue-style-loader/index.js?!./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/components/Header.vue?vue&type=style&index=0&id=61dd7a3d&lang=scss&scoped=true");
/* harmony import */ var _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Header_vue_vue_type_style_index_0_id_61dd7a3d_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Header_vue_vue_type_style_index_0_id_61dd7a3d_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Header_vue_vue_type_style_index_0_id_61dd7a3d_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Header_vue_vue_type_style_index_0_id_61dd7a3d_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));


/***/ }),

/***/ "./src/components/Header.vue?vue&type=template&id=61dd7a3d&scoped=true":
/*!*****************************************************************************!*\
  !*** ./src/components/Header.vue?vue&type=template&id=61dd7a3d&scoped=true ***!
  \*****************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_cache_loader_dist_cjs_js_cacheDirectory_node_modules_cache_vue_loader_cacheIdentifier_caf44c8e_vue_loader_template_node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Header_vue_vue_type_template_id_61dd7a3d_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../node_modules/cache-loader/dist/cjs.js?{"cacheDirectory":"node_modules/.cache/vue-loader","cacheIdentifier":"caf44c8e-vue-loader-template"}!../../node_modules/cache-loader/dist/cjs.js??ref--13-0!../../node_modules/babel-loader/lib!../../node_modules/vue-loader/lib/loaders/templateLoader.js??ref--6!../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../node_modules/vue-loader/lib??vue-loader-options!./Header.vue?vue&type=template&id=61dd7a3d&scoped=true */ "./node_modules/cache-loader/dist/cjs.js?{\"cacheDirectory\":\"node_modules/.cache/vue-loader\",\"cacheIdentifier\":\"caf44c8e-vue-loader-template\"}!./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/components/Header.vue?vue&type=template&id=61dd7a3d&scoped=true");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _node_modules_cache_loader_dist_cjs_js_cacheDirectory_node_modules_cache_vue_loader_cacheIdentifier_caf44c8e_vue_loader_template_node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Header_vue_vue_type_template_id_61dd7a3d_scoped_true__WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _node_modules_cache_loader_dist_cjs_js_cacheDirectory_node_modules_cache_vue_loader_cacheIdentifier_caf44c8e_vue_loader_template_node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Header_vue_vue_type_template_id_61dd7a3d_scoped_true__WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });



/***/ })

}]);
//# sourceMappingURL=2.undefined.1767527922963.js.map