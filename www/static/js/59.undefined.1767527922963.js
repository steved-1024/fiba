(window["webpackJsonp"] = window["webpackJsonp"] || []).push([[59],{

/***/ "./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/views/application/matchresult.vue?vue&type=script&lang=js":
/*!**************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/babel-loader/lib!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader/lib??vue-loader-options!./src/views/application/matchresult.vue?vue&type=script&lang=js ***!
  \**************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var core_js_modules_es_array_push_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! core-js/modules/es.array.push.js */ "./node_modules/core-js/modules/es.array.push.js");
/* harmony import */ var core_js_modules_es_array_push_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_array_push_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var vuex__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! vuex */ "./node_modules/vuex/dist/vuex.esm.js");
/* harmony import */ var _components_Header_vue__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/components/Header.vue */ "./src/components/Header.vue");
/* harmony import */ var _api_betting__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/api/betting */ "./src/api/betting.js");
/* harmony import */ var moment__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! moment */ "./node_modules/moment/moment.js");
/* harmony import */ var moment__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(moment__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _utils_solar__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @/utils/solar */ "./src/utils/solar.js");
/* harmony import */ var _utils__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @/utils */ "./src/utils/index.js");







/* harmony default export */ __webpack_exports__["default"] = ({
  name: 'matchresult',
  components: {
    Header: _components_Header_vue__WEBPACK_IMPORTED_MODULE_2__["default"]
  },
  data() {
    return {
      activedIndex: '9527',
      timeValues: this.$t('language.selectTimePick'),
      expandStatus: false,
      actionSheetShow: false,
      dateList: [],
      matchresultList: [],
      matchCodeStatus: '',
      loading: false
    };
  },
  computed: {
    ...Object(vuex__WEBPACK_IMPORTED_MODULE_1__["mapGetters"])(['globalIcon', 'globalDefultIcon'])
  },
  mounted() {
    for (let i = 0; i < 7; i++) {
      this.dateList.push({
        label: `${this.get_date(-i)} ( ${this.get_week(this.get_date(-i, 'zh-cn'))} ) `,
        value: `${this.get_date(-i, 'zh-cn')}`
      });
    }
    this.timeValues = this.dateList[0].label;
    this.queryTimeValue = this.dateList[0].value;
    this.jinbbResultListHandle();
  },
  methods: {
    recalcTime(value) {
      if (!value) {
        return;
      }
      let dates = value.split(' ')[0];
      let times = value.split(' ')[1];
      let mm = dates.split('-')[1];
      let dd = dates.split('-')[2];
      let hh = times.split(':')[0];
      let ms = times.split(':')[1];
      return `${mm}-${dd} ${hh}:${ms}`;
    },
    addZero(num) {
      //补0
      if (parseInt(num) < 10) {
        num = '0' + num;
      }
      return num;
    },
    /**
     * 获取指定时间的日期
     * @params 正是今天之后的日期、负是今天前的日期
     * @return 2020-08-22
     * */
    get_date(num, type) {
      const lang = window.sessionStorage.getItem('lang');
      var date1 = new Date();
      var date2 = new Date(date1);
      date2.setDate(date1.getDate() + num);
      //num是正数表示之后的时间，num负数表示之前的时间，0表示今天
      if (lang == 'zh-tw' || lang == 'zh-cn' || type == 'zh-cn' || type == 'zh-tw' || lang == 'zh-hk' || type == 'zh-hk') {
        var time2 = this.addZero(date2.getFullYear()) + '-' + this.addZero(date2.getMonth() + 1) + '-' + this.addZero(date2.getDate());
        return time2;
      } else {
        var time2 = this.addZero(date2.getDate()) + '/' + this.addZero(date2.getMonth() + 1) + '/' + this.addZero(date2.getFullYear());
        return time2;
      }
    },
    /**
     * 根据指定时间的日期-获取
     * @params 2020-8-22
     * @return 周六
     * */
    get_week(datestr) {
      const lang = window.sessionStorage.getItem('lang');
      var weekArray = _utils_solar__WEBPACK_IMPORTED_MODULE_5__["langMap"][lang] || ['Sun.', 'Mon.', 'Tue.', 'Wed.', 'Thu.', 'Fri.', 'Sat.'];
      var week = weekArray[new Date(datestr).getDay()];
      return week;
    },
    jinbbResultListHandle() {
      this.loading = true;
      Object(_api_betting__WEBPACK_IMPORTED_MODULE_3__["JinbbResultList"])({
        date: this.queryTimeValue
      }).then(res => {
        if (res.data.code == 0) {
          this.matchresultList = res.data.data || [];
        } else {
          this.matchresultList = [];
        }
      }).catch(error => {
        console.error('获取赛事结果失败:', error);
        this.matchresultList = [];
      }).finally(() => {
        this.loading = false;
      });
    },
    expandHandle(item) {
      if (item.matchCode == this.matchCodeStatus) {
        this.matchCodeStatus = '';
      } else {
        this.matchCodeStatus = item.matchCode;
      }
    },
    onCancel() {
      this.actionSheetShow = false;
    },
    walletSelectHandle(item, index) {
      this.activedIndex = index;
      this.timeValues = item.label;
      this.queryTimeValue = item.value;
      this.onCancel();
      this.jinbbResultListHandle();
    },
    selectDateHandle() {
      this.actionSheetShow = true;
    }
  }
});

/***/ }),

/***/ "./node_modules/cache-loader/dist/cjs.js?{\"cacheDirectory\":\"node_modules/.cache/vue-loader\",\"cacheIdentifier\":\"caf44c8e-vue-loader-template\"}!./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/views/application/matchresult.vue?vue&type=template&id=bb19a58e&scoped=true":
/*!*********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/cache-loader/dist/cjs.js?{"cacheDirectory":"node_modules/.cache/vue-loader","cacheIdentifier":"caf44c8e-vue-loader-template"}!./node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/babel-loader/lib!./node_modules/vue-loader/lib/loaders/templateLoader.js??ref--6!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader/lib??vue-loader-options!./src/views/application/matchresult.vue?vue&type=template&id=bb19a58e&scoped=true ***!
  \*********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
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
      title: _vm.$t("language.macthresuilt"),
      "show-back-button": true
    }
  }), _c("div", {
    staticClass: "matchresultcontent"
  }, [_c("div", {
    staticClass: "tophead"
  }, [_c("div", {
    staticClass: "timeselect",
    on: {
      click: _vm.selectDateHandle
    }
  }, [_c("div", {
    staticClass: "time-icon"
  }, [_c("van-icon", {
    attrs: {
      name: "calendar-o"
    }
  })], 1), _c("div", {
    staticClass: "time-content"
  }, [_c("div", {
    directives: [{
      name: "show",
      rawName: "v-show",
      value: !_vm.timeValues,
      expression: "!timeValues"
    }],
    staticClass: "time-label"
  }, [_vm._v(_vm._s(_vm.$t("language.selectTimePick") || "选择时间"))]), _c("div", {
    staticClass: "time-value"
  }, [_vm._v(_vm._s(_vm.timeValues))])]), _c("div", {
    staticClass: "time-arrow"
  }, [_c("van-icon", {
    attrs: {
      name: "arrow-down"
    }
  })], 1)])]), _c("div", {
    staticClass: "pad"
  }, [_vm.loading ? _c("div", {
    staticClass: "loading-container"
  }, [_c("div", {
    staticClass: "loading-spinner"
  }), _c("div", {
    staticClass: "loading-text"
  }, [_vm._v(_vm._s(_vm.$t("language.loadingfont") || "加载中..."))])]) : _vm.matchresultList && _vm.matchresultList.length > 0 ? _c("div", _vm._l(_vm.matchresultList, function (item, index) {
    return _c("div", {
      key: index,
      staticClass: "vsconnet"
    }, [_c("div", {
      staticClass: "listitem"
    }, [_c("div", {
      staticClass: "toplines"
    }, [_c("div", {
      staticClass: "lefts darkfontscolor"
    }, [_vm._v(_vm._s(_vm.recalcTime(item.matchTime)))]), _c("div", {
      staticClass: "imgs"
    }, [_c("img", {
      staticClass: "imgfilterdark",
      attrs: {
        src: __webpack_require__("./src/assets/img sync recursive ^\\.\\/.*toptixing\\.png$")(`./${_vm.themeOprationIdList.includes(_vm.$store.state.app.oprationId) ? `${_vm.$store.state.app.oprationId}/` : ""}toptixing.png`),
        alt: ""
      }
    }), _c("div", {
      staticClass: "matchname"
    }, [_vm._v(_vm._s(item.leagueName))])]), _c("div", {
      staticClass: "expandselect",
      on: {
        click: function ($event) {
          return _vm.expandHandle(item);
        }
      }
    }, [_c("img", {
      class: [item.matchCode == _vm.matchCodeStatus ? "rarate" : "", "imgfilterdark"],
      attrs: {
        src: __webpack_require__("./src/assets/img sync recursive ^\\.\\/.*bluetobottom\\.png$")(`./${_vm.themeOprationIdList.includes(_vm.$store.state.app.oprationId) ? `${_vm.$store.state.app.oprationId}/` : ""}bluetobottom.png`),
        alt: ""
      }
    })])]), _c("div", {
      staticClass: "constnts"
    }, [_c("div", {
      staticClass: "hh"
    }, [_c("img", {
      directives: [{
        name: "lazy",
        rawName: "v-lazy",
        value: {
          loading: _vm.globalDefultIcon,
          error: _vm.globalDefultIcon,
          src: item.teamhIcon
        },
        expression: "{\n                    loading: globalDefultIcon,\n                    error: globalDefultIcon,\n                    src: item.teamhIcon\n                  }"
      }],
      attrs: {
        alt: ""
      }
    }), _c("div", {
      staticClass: "fonts clamp2 darkfontscolor"
    }, [_vm._v(_vm._s(item.hostName))])]), _c("div", {
      staticClass: "vs darkfontscolor"
    }, [_vm._v(_vm._s(item.hostFullScore) + "-" + _vm._s(item.guestFullScore))]), _c("div", {
      staticClass: "cc"
    }, [_c("div", {
      staticClass: "fonts clamp2 darkfontscolor"
    }, [_vm._v(_vm._s(item.guestName))]), _c("img", {
      directives: [{
        name: "lazy",
        rawName: "v-lazy",
        value: {
          loading: _vm.globalDefultIcon,
          error: _vm.globalDefultIcon,
          src: item.teamcIcon
        },
        expression: "{\n                    loading: globalDefultIcon,\n                    error: globalDefultIcon,\n                    src: item.teamcIcon\n                  }"
      }],
      attrs: {
        alt: ""
      }
    })])])]), _c("div", {
      staticClass: "blokcs"
    }, [_c("div", {
      class: ["trs", item.matchCode == _vm.matchCodeStatus ? "expandheight" : ""]
    }, [_c("div", {
      staticClass: "lines"
    }, [_c("div", {
      staticClass: "acfonts"
    }, [_vm._v(_vm._s(_vm.$t("language.halfScore")))]), _c("div", {
      staticClass: "bcfonts"
    }, [_vm._v(_vm._s(item.hostHalfScore) + "-" + _vm._s(item.guestHalfScore))])]), _c("div", {
      staticClass: "lines"
    }, [_c("div", {
      staticClass: "acfonts"
    }, [_vm._v(_vm._s(_vm.$t("language.fullScore")))]), _c("div", {
      staticClass: "bcfonts"
    }, [_vm._v(_vm._s(item.hostFullScore + item.guestFullScore))])])])])]);
  }), 0) : _c("div", {
    staticClass: "no-data-container"
  }, [_c("div", {
    staticClass: "no-data-icon"
  }, [_c("img", {
    attrs: {
      src: _vm.globalDefultIcon,
      alt: "无数据"
    }
  })]), _c("div", {
    staticClass: "no-data-text"
  }, [_vm._v(_vm._s(_vm.$t("language.noData") || "暂无数据"))]), _c("div", {
    staticClass: "no-data-desc"
  }, [_vm._v(_vm._s(_vm.$t("language.noData") || "该日期暂无赛事结果"))])])]), _c("div", {
    staticClass: "walletchange"
  }, [_c("van-popup", {
    attrs: {
      position: "bottom",
      "lock-scroll": false
    },
    model: {
      value: _vm.actionSheetShow,
      callback: function ($$v) {
        _vm.actionSheetShow = $$v;
      },
      expression: "actionSheetShow"
    }
  }, [_c("div", {
    staticClass: "wallettypecontent"
  }, [_c("div", {
    staticClass: "topbar"
  }, [_c("div", {
    staticClass: "cancel fontColor",
    on: {
      click: _vm.onCancel
    }
  }, [_vm._v(_vm._s(_vm.$t("language.cancelFonts")))]), _c("div", {
    staticClass: "title"
  }), _c("div", {
    staticClass: "block",
    on: {
      click: _vm.onCancel
    }
  }, [_vm._v(_vm._s(_vm.$t("language.confirmssure")))])]), _c("div", {
    staticClass: "contents"
  }, _vm._l(_vm.dateList, function (item, index) {
    return _c("div", {
      key: index,
      staticClass: "listitem",
      on: {
        click: function ($event) {
          return _vm.walletSelectHandle(item, index);
        }
      }
    }, [_c("div", {
      class: ["names", item.value == _vm.queryTimeValue ? "hascolor fontColor" : ""]
    }, [_vm._v(" " + _vm._s(item.label) + " ")])]);
  }), 0)])])], 1)])], 1);
};
var staticRenderFns = [];
render._withStripped = true;


/***/ }),

/***/ "./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/views/application/matchresult.vue?vue&type=style&index=0&id=bb19a58e&scoped=true&lang=scss":
/*!******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src??ref--9-oneOf-1-2!./node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader/lib??vue-loader-options!./src/views/application/matchresult.vue?vue&type=style&index=0&id=bb19a58e&scoped=true&lang=scss ***!
  \******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// Imports
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
var ___CSS_LOADER_GET_URL_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/getUrl.js */ "./node_modules/css-loader/dist/runtime/getUrl.js");
var ___CSS_LOADER_URL_IMPORT_0___ = __webpack_require__(/*! ../../assets/img/listbg.png */ "./src/assets/img/listbg.png");
exports = ___CSS_LOADER_API_IMPORT___(false);
var ___CSS_LOADER_URL_REPLACEMENT_0___ = ___CSS_LOADER_GET_URL_IMPORT___(___CSS_LOADER_URL_IMPORT_0___);
// Module
exports.push([module.i, ".managerpage[data-v-bb19a58e] {\n  box-sizing: border-box;\n  background: #f8f8f8;\n}\n.managerpage .matchresultcontent[data-v-bb19a58e] {\n    margin-top: calc(env(safe-area-inset-top));\n}\n.managerpage .matchresultcontent .tophead[data-v-bb19a58e] {\n      height: 56px;\n      background: linear-gradient(94deg, #f01e28, #c90811 99%);\n      padding: 12px 16px;\n      box-sizing: border-box;\n      position: sticky;\n      top: 46px;\n      z-index: 2;\n}\n.managerpage .matchresultcontent .tophead .timeselect[data-v-bb19a58e] {\n        box-sizing: border-box;\n        width: 100%;\n        height: 100%;\n        background: rgba(255, 255, 255, 0.12);\n        border: 1px solid rgba(255, 255, 255, 0.25);\n        border-radius: 8px;\n        display: flex;\n        align-items: center;\n        padding: 0 16px;\n        cursor: pointer;\n        transition: all 0.2s ease;\n        position: relative;\n        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.1);\n}\n.managerpage .matchresultcontent .tophead .timeselect[data-v-bb19a58e]:hover {\n          background: rgba(255, 255, 255, 0.18);\n          border-color: rgba(255, 255, 255, 0.4);\n          transform: translateY(-1px);\n}\n.managerpage .matchresultcontent .tophead .timeselect[data-v-bb19a58e]:active {\n          transform: translateY(0);\n          background: rgba(255, 255, 255, 0.22);\n}\n.managerpage .matchresultcontent .tophead .timeselect .time-icon[data-v-bb19a58e] {\n          display: flex;\n          align-items: center;\n          justify-content: center;\n          width: 20px;\n          height: 20px;\n          margin-right: 14px;\n}\n.managerpage .matchresultcontent .tophead .timeselect .time-icon .van-icon[data-v-bb19a58e] {\n            font-size: 16px;\n            color: rgba(255, 255, 255, 0.9);\n}\n.managerpage .matchresultcontent .tophead .timeselect .time-content[data-v-bb19a58e] {\n          flex: 1;\n          display: flex;\n          flex-direction: column;\n          justify-content: center;\n}\n.managerpage .matchresultcontent .tophead .timeselect .time-content .time-label[data-v-bb19a58e] {\n            font-size: 10px;\n            color: rgba(255, 255, 255, 0.7);\n            margin-bottom: 1px;\n            font-weight: 400;\n            line-height: 1;\n}\n.managerpage .matchresultcontent .tophead .timeselect .time-content .time-value[data-v-bb19a58e] {\n            font-size: 13px;\n            color: #fff;\n            font-weight: 500;\n            line-height: 1.2;\n}\n.managerpage .matchresultcontent .tophead .timeselect .time-arrow[data-v-bb19a58e] {\n          display: flex;\n          align-items: center;\n          justify-content: center;\n          width: 16px;\n          height: 16px;\n          margin-left: 12px;\n}\n.managerpage .matchresultcontent .tophead .timeselect .time-arrow .van-icon[data-v-bb19a58e] {\n            font-size: 12px;\n            color: rgba(255, 255, 255, 0.7);\n            transition: transform 0.2s ease;\n}\n.managerpage .matchresultcontent .tophead .timeselect:hover .time-arrow .van-icon[data-v-bb19a58e] {\n          transform: translateY(1px);\n          color: rgba(255, 255, 255, 0.9);\n}\n@media (max-width: 375px) {\n.managerpage .matchresultcontent .tophead .timeselect[data-v-bb19a58e] {\n            padding: 0 14px;\n}\n.managerpage .matchresultcontent .tophead .timeselect .time-icon[data-v-bb19a58e] {\n              margin-right: 12px;\n}\n.managerpage .matchresultcontent .tophead .timeselect .time-content .time-label[data-v-bb19a58e] {\n              font-size: 9px;\n}\n.managerpage .matchresultcontent .tophead .timeselect .time-content .time-value[data-v-bb19a58e] {\n              font-size: 12px;\n}\n}\n.managerpage .matchresultcontent .pad[data-v-bb19a58e] {\n      margin-top: 5px;\n      padding: 0 10px;\n      padding-bottom: 55px;\n}\n.managerpage .matchresultcontent .pad .loading-container[data-v-bb19a58e] {\n        display: flex;\n        flex-direction: column;\n        align-items: center;\n        justify-content: center;\n        padding: 60px 20px;\n        text-align: center;\n}\n.managerpage .matchresultcontent .pad .loading-container .loading-spinner[data-v-bb19a58e] {\n          width: 40px;\n          height: 40px;\n          border: 3px solid #f3f3f3;\n          border-top: 3px solid #e74c3c;\n          border-radius: 50%;\n          animation: spin-bb19a58e 1s linear infinite;\n          margin-bottom: 20px;\n}\n.managerpage .matchresultcontent .pad .loading-container .loading-text[data-v-bb19a58e] {\n          font-size: 14px;\n          color: #999;\n}\n.managerpage .matchresultcontent .pad .no-data-container[data-v-bb19a58e] {\n        display: flex;\n        flex-direction: column;\n        align-items: center;\n        justify-content: center;\n        padding: 60px 20px;\n        text-align: center;\n}\n.managerpage .matchresultcontent .pad .no-data-container .no-data-icon[data-v-bb19a58e] {\n          width: 80px;\n          height: 80px;\n          margin-bottom: 20px;\n          opacity: 0.6;\n}\n.managerpage .matchresultcontent .pad .no-data-container .no-data-icon img[data-v-bb19a58e] {\n            width: 100%;\n            height: 100%;\n            -o-object-fit: contain;\n               object-fit: contain;\n}\n.managerpage .matchresultcontent .pad .no-data-container .no-data-text[data-v-bb19a58e] {\n          font-size: 18px;\n          font-weight: 500;\n          color: #666;\n          margin-bottom: 10px;\n}\n.managerpage .matchresultcontent .pad .no-data-container .no-data-desc[data-v-bb19a58e] {\n          font-size: 14px;\n          color: #999;\n          line-height: 1.4;\n}\n.managerpage .matchresultcontent .vsconnet[data-v-bb19a58e] {\n      background: #fff;\n      border-radius: 9px;\n      overflow: hidden;\n      margin-bottom: 5px;\n      box-shadow: 0px 2px 4px 0px rgba(0, 0, 0, 0.06);\n}\n.managerpage .matchresultcontent .vsconnet .listitem[data-v-bb19a58e] {\n        height: 84px;\n        background: url(" + ___CSS_LOADER_URL_REPLACEMENT_0___ + ");\n        background-position: center;\n        background-size: 100% 100%;\n        background-repeat: no-repeat;\n        box-sizing: border-box;\n}\n.managerpage .matchresultcontent .vsconnet .listitem .toplines[data-v-bb19a58e] {\n          display: flex;\n          align-items: center;\n          justify-content: space-between;\n}\n.managerpage .matchresultcontent .vsconnet .listitem .toplines .lefts[data-v-bb19a58e] {\n            color: #929ec1;\n            font-size: 12px;\n            padding-top: 10px;\n            padding-left: 10px;\n            flex: 1;\n}\n.managerpage .matchresultcontent .vsconnet .listitem .toplines .expandselect[data-v-bb19a58e] {\n            display: flex;\n            align-items: center;\n            justify-content: flex-end;\n            padding-right: 20px;\n            padding-top: 10px;\n            flex: 1;\n}\n.managerpage .matchresultcontent .vsconnet .listitem .toplines .expandselect img[data-v-bb19a58e] {\n              width: 10px;\n              height: 6px;\n              transition: all 0.3s;\n              transform: rotate(0deg);\n}\n.managerpage .matchresultcontent .vsconnet .listitem .toplines .expandselect .rarate[data-v-bb19a58e] {\n              transform: rotate(180deg);\n}\n.managerpage .matchresultcontent .vsconnet .listitem .toplines .imgs[data-v-bb19a58e] {\n            width: 161.5px;\n            height: 25.6px;\n            position: relative;\n}\n.managerpage .matchresultcontent .vsconnet .listitem .toplines .imgs img[data-v-bb19a58e] {\n              width: 161.5px;\n              height: 25.6px;\n}\n.managerpage .matchresultcontent .vsconnet .listitem .toplines .imgs .matchname[data-v-bb19a58e] {\n              position: absolute;\n              left: 0;\n              top: 0;\n              bottom: 0;\n              right: 0;\n              color: #fff;\n              font-weight: bold;\n              font-size: 13px;\n              text-align: center;\n              height: 25.6px;\n              line-height: 25.6px;\n}\n.managerpage .matchresultcontent .vsconnet .listitem .constnts[data-v-bb19a58e] {\n          display: flex;\n          align-items: center;\n          justify-content: center;\n          margin-top: 10px;\n}\n.managerpage .matchresultcontent .vsconnet .listitem .constnts .vs[data-v-bb19a58e] {\n            width: 28.5px;\n            height: 20px;\n            margin: 0 5px;\n            color: #4a4d5b;\n            text-align: center;\n            line-height: 20px;\n            letter-spacing: 3px;\n            width: 60px;\n}\n.managerpage .matchresultcontent .vsconnet .listitem .constnts .vs img[data-v-bb19a58e] {\n              width: 100%;\n              height: 100%;\n}\n.managerpage .matchresultcontent .vsconnet .listitem .constnts .hh[data-v-bb19a58e],\n          .managerpage .matchresultcontent .vsconnet .listitem .constnts .cc[data-v-bb19a58e] {\n            display: flex;\n            align-items: center;\n}\n.managerpage .matchresultcontent .vsconnet .listitem .constnts .hh img[data-v-bb19a58e],\n            .managerpage .matchresultcontent .vsconnet .listitem .constnts .cc img[data-v-bb19a58e] {\n              width: 34.5px;\n              height: 34.5px;\n}\n.managerpage .matchresultcontent .vsconnet .listitem .constnts .hh .fonts[data-v-bb19a58e],\n            .managerpage .matchresultcontent .vsconnet .listitem .constnts .cc .fonts[data-v-bb19a58e] {\n              font-size: 12px;\n              color: #929ec1;\n              font-weight: bold;\n              width: 80px;\n}\n.managerpage .matchresultcontent .vsconnet .listitem .constnts .cc .fonts[data-v-bb19a58e] {\n            margin-right: 5px;\n            text-align: left;\n}\n.managerpage .matchresultcontent .vsconnet .listitem .constnts .hh .fonts[data-v-bb19a58e] {\n            margin-left: 5px;\n            text-align: right;\n}\n.managerpage .matchresultcontent .vsconnet .listitem .sx[data-v-bb19a58e] {\n          text-align: center;\n}\n.managerpage .matchresultcontent .vsconnet .listitem .sx span[data-v-bb19a58e]:nth-child(1) {\n            color: #263440;\n            font-size: 16px;\n            font-weight: bold;\n}\n.managerpage .matchresultcontent .vsconnet .listitem .sx span[data-v-bb19a58e]:nth-child(2) {\n            color: #597ef8;\n            font-size: 16px;\n            font-weight: bold;\n            display: inline-block;\n            margin: 0 10px;\n}\n.managerpage .matchresultcontent .vsconnet .listitem .sx span[data-v-bb19a58e]:nth-child(3) {\n            color: #ee1c25;\n            font-size: 16px;\n            font-weight: bold;\n}\n.managerpage .matchresultcontent .vsconnet .blokcs[data-v-bb19a58e] {\n        background: #fff;\n        padding: 0 11px;\n}\n.managerpage .matchresultcontent .vsconnet .blokcs .trs[data-v-bb19a58e] {\n          transition: all 0.3s;\n          height: 0;\n          overflow: hidden;\n}\n.managerpage .matchresultcontent .vsconnet .blokcs .expandheight[data-v-bb19a58e] {\n          height: 75px;\n          overflow: hidden;\n}\n.managerpage .matchresultcontent .vsconnet .lines[data-v-bb19a58e] {\n        position: relative;\n        display: flex;\n        align-items: center;\n        justify-content: space-between;\n        height: 38px;\n        border-bottom: 0.5px solid #e5e5e5;\n}\n.managerpage .matchresultcontent .vsconnet .lines .acfonts[data-v-bb19a58e] {\n          font-size: 13px;\n          color: #333;\n          text-align: left;\n          font-weight: bold;\n          white-space: nowrap;\n}\n.managerpage .matchresultcontent .vsconnet .lines .bcfonts[data-v-bb19a58e] {\n          font-size: 13px;\n          color: #333;\n          text-align: left;\n          font-weight: bold;\n          letter-spacing: 2px;\n}\n.managerpage .matchresultcontent .vsconnet .lines .scoor[data-v-bb19a58e] {\n          color: #4a4d5b;\n}\n.managerpage .matchresultcontent .vsconnet .lines .tcolor[data-v-bb19a58e] {\n          color: #11aa11;\n}\n.managerpage .matchresultcontent .vsconnet .lines .cancelbtn[data-v-bb19a58e] {\n          position: absolute;\n          right: 0;\n          width: 54px;\n          height: 26.5px;\n          border-radius: 6px;\n          background: #fe5635;\n          color: #fff;\n          text-align: center;\n          line-height: 26.5px;\n}\n.managerpage .matchresultcontent .vsconnet .nobottom[data-v-bb19a58e] {\n        border: none;\n}\n.managerpage .matchresultcontent .walletchange[data-v-bb19a58e] .van-popup.van-popup--bottom {\n      border-radius: 10px 10px 0 0;\n}\n.managerpage .matchresultcontent .walletchange[data-v-bb19a58e] .van-overlay {\n      background: rgba(0, 0, 0, 0.3);\n}\n.managerpage .matchresultcontent .walletchange[data-v-bb19a58e] .van-popup {\n      overflow: hidden;\n      overflow-y: unset;\n}\n.managerpage .matchresultcontent .walletchange .wallettypecontent[data-v-bb19a58e] {\n      position: relative;\n}\n.managerpage .matchresultcontent .walletchange .wallettypecontent .topbar[data-v-bb19a58e] {\n        display: flex;\n        align-items: center;\n        justify-content: space-between;\n        height: 42px;\n        padding: 0 16px;\n        box-sizing: border-box;\n        position: absolute;\n        top: 0;\n        right: 0;\n        left: 0;\n        width: 100%;\n        background: #fff;\n        z-index: 1;\n}\n.managerpage .matchresultcontent .walletchange .wallettypecontent .topbar .cancel[data-v-bb19a58e] {\n          color: #333;\n          font-size: 14px;\n          flex: 1;\n}\n.managerpage .matchresultcontent .walletchange .wallettypecontent .topbar .title[data-v-bb19a58e] {\n          font-size: 17px;\n          color: #333;\n          text-align: center;\n          flex: 1;\n}\n.managerpage .matchresultcontent .walletchange .wallettypecontent .topbar .block[data-v-bb19a58e] {\n          flex: 1;\n          text-align: right;\n          font-size: 14px;\n          color: #144356;\n}\n.managerpage .matchresultcontent .walletchange .wallettypecontent .gapdistance[data-v-bb19a58e] {\n        height: 10px;\n        width: 100%;\n        background: #f8f8f8;\n        position: absolute;\n        top: 57px;\n        left: 0;\n        right: 0;\n        width: 100%;\n}\n.managerpage .matchresultcontent .walletchange .wallettypecontent .contents[data-v-bb19a58e] {\n        max-height: 400px;\n        box-sizing: border-box;\n        overflow-y: scroll;\n        padding-top: 45px;\n}\n.managerpage .matchresultcontent .walletchange .wallettypecontent .contents .listitem[data-v-bb19a58e] {\n          display: flex;\n          align-items: center;\n          justify-content: center;\n          padding: 0 20px;\n          height: 42px;\n          border-bottom: 0.5px solid #eee;\n          color: #eee;\n}\n.managerpage .matchresultcontent .walletchange .wallettypecontent .contents .listitem[data-v-bb19a58e]:first-child {\n            border-top: 0.5px solid #eee;\n}\n.managerpage .matchresultcontent .walletchange .wallettypecontent .contents .listitem .names[data-v-bb19a58e] {\n            display: flex;\n            align-items: center;\n            color: #666;\n            font-size: 16px;\n            font-family: DINCondensedBold;\n}\n.managerpage .matchresultcontent .walletchange .wallettypecontent .contents .listitem .hascolor[data-v-bb19a58e] {\n            color: #4a4d5b;\n}\n@keyframes spin-bb19a58e {\n0% {\n    transform: rotate(0deg);\n}\n100% {\n    transform: rotate(360deg);\n}\n}\n", ""]);
// Exports
module.exports = exports;


/***/ }),

/***/ "./node_modules/vue-style-loader/index.js?!./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/views/application/matchresult.vue?vue&type=style&index=0&id=bb19a58e&scoped=true&lang=scss":
/*!********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/vue-style-loader??ref--9-oneOf-1-0!./node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src??ref--9-oneOf-1-2!./node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader/lib??vue-loader-options!./src/views/application/matchresult.vue?vue&type=style&index=0&id=bb19a58e&scoped=true&lang=scss ***!
  \********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// style-loader: Adds some css to the DOM by adding a <style> tag

// load the styles
var content = __webpack_require__(/*! !../../../node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!../../../node_modules/vue-loader/lib/loaders/stylePostLoader.js!../../../node_modules/postcss-loader/src??ref--9-oneOf-1-2!../../../node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!../../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../../node_modules/vue-loader/lib??vue-loader-options!./matchresult.vue?vue&type=style&index=0&id=bb19a58e&scoped=true&lang=scss */ "./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/views/application/matchresult.vue?vue&type=style&index=0&id=bb19a58e&scoped=true&lang=scss");
if(content.__esModule) content = content.default;
if(typeof content === 'string') content = [[module.i, content, '']];
if(content.locals) module.exports = content.locals;
// add the styles to the DOM
var add = __webpack_require__(/*! ../../../node_modules/vue-style-loader/lib/addStylesClient.js */ "./node_modules/vue-style-loader/lib/addStylesClient.js").default
var update = add("253e38d7", content, false, {"sourceMap":false,"shadowMode":false});
// Hot Module Replacement
if(false) {}

/***/ }),

/***/ "./src/utils/index.js":
/*!****************************!*\
  !*** ./src/utils/index.js ***!
  \****************************/
/*! exports provided: parseTime, formatTime, param2Obj, setcookieTimeFun, getCookieFun, delTimeCookie, accAdd, accSub, accDiv, accMul, getQuerys, getCustomTimezoneTime */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "parseTime", function() { return parseTime; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "formatTime", function() { return formatTime; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "param2Obj", function() { return param2Obj; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "setcookieTimeFun", function() { return setcookieTimeFun; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getCookieFun", function() { return getCookieFun; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "delTimeCookie", function() { return delTimeCookie; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "accAdd", function() { return accAdd; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "accSub", function() { return accSub; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "accDiv", function() { return accDiv; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "accMul", function() { return accMul; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getQuerys", function() { return getQuerys; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getCustomTimezoneTime", function() { return getCustomTimezoneTime; });
/**
 * Parse the time to string
 * @param {(Object|string|number)} time
 * @param {string} cFormat
 * @returns {string}
 */
function parseTime(time, cFormat) {
  if (arguments.length === 0) {
    return null;
  }
  const format = cFormat || '{y}-{m}-{d} {h}:{i}:{s}';
  let date;
  if (typeof time === 'object') {
    date = time;
  } else {
    if (typeof time === 'string' && /^[0-9]+$/.test(time)) {
      time = parseInt(time);
    }
    if (typeof time === 'number' && time.toString().length === 10) {
      time = time * 1000;
    }
    date = new Date(time);
  }
  const formatObj = {
    y: date.getFullYear(),
    m: date.getMonth() + 1,
    d: date.getDate(),
    h: date.getHours(),
    i: date.getMinutes(),
    s: date.getSeconds(),
    a: date.getDay()
  };
  const time_str = format.replace(/{(y|m|d|h|i|s|a)+}/g, (result, key) => {
    let value = formatObj[key];
    // Note: getDay() returns 0 on Sunday
    if (key === 'a') {
      return ['日', '一', '二', '三', '四', '五', '六'][value];
    }
    if (result.length > 0 && value < 10) {
      value = '0' + value;
    }
    return value || 0;
  });
  return time_str;
}

/**
 * @param {number} time
 * @param {string} option
 * @returns {string}
 */
function formatTime(time, option) {
  if (('' + time).length === 10) {
    time = parseInt(time) * 1000;
  } else {
    time = +time;
  }
  const d = new Date(time);
  const now = Date.now();
  const diff = (now - d) / 1000;
  if (diff < 30) {
    return '刚刚';
  } else if (diff < 3600) {
    // less 1 hour
    return Math.ceil(diff / 60) + '分钟前';
  } else if (diff < 3600 * 24) {
    return Math.ceil(diff / 3600) + '小时前';
  } else if (diff < 3600 * 24 * 2) {
    return '1天前';
  }
  if (option) {
    return parseTime(time, option);
  } else {
    return d.getMonth() + 1 + '月' + d.getDate() + '日' + d.getHours() + '时' + d.getMinutes() + '分';
  }
}

/**
 * @param {string} url
 * @returns {Object}
 */
function param2Obj(url) {
  const search = url.split('?')[1];
  if (!search) {
    return {};
  }
  return JSON.parse('{"' + decodeURIComponent(search).replace(/"/g, '\\"').replace(/&/g, '","').replace(/=/g, '":"').replace(/\+/g, ' ') + '"}');
}

// 设置cookie时间
function setcookieTimeFun(name, value, Days) {
  value = new Date().getDate();
  var exp = new Date();
  exp.setTime(exp.getTime() + Days * 24 * 60 * 60 * 1000);
  document.cookie = name + '=' + value + ';expires=' + exp.toGMTString();
}
// 取出设置的cookie时间,存在就返回获取到的值,不存在返回''
function getCookieFun(c_name) {
  if (document.cookie.length > 0) {
    let c_start = document.cookie.indexOf(c_name + '=');
    if (c_start != -1) {
      c_start = c_start + c_name.length + 1;
      let c_end = document.cookie.indexOf(';', c_start);
      if (c_end == -1) {
        c_end = document.cookie.length;
      }
      return decodeURIComponent(document.cookie.substring(c_start, c_end));
    }
  }
  return '';
}
//移除某一个cookie
function delTimeCookie(name) {
  var exp = new Date();
  exp.setTime(exp.getTime() - 1);
  var cval = getCookieFun(name);
  if (cval != null) document.cookie = name + '=' + cval + ';expires=' + exp.toGMTString();
}

// 两个浮点数相加
function accAdd(num1, num2) {
  var r1, r2, m;
  try {
    r1 = num1.toString().split('.')[1].length;
  } catch (e) {
    r1 = 0;
  }
  try {
    r2 = num2.toString().split(".")[1].length;
  } catch (e) {
    r2 = 0;
  }
  m = Math.pow(10, Math.max(r1, r2));
  // return (num1*m+num2*m)/m;
  return Number(Math.round(num1 * m + num2 * m) / m);
}

// 两个浮点数相减
function accSub(num1, num2) {
  var r1, r2, m, n;
  try {
    r1 = num1.toString().split('.')[1].length;
  } catch (e) {
    r1 = 0;
  }
  try {
    r2 = num2.toString().split(".")[1].length;
  } catch (e) {
    r2 = 0;
  }
  m = Math.pow(10, Math.max(r1, r2));
  n = r1 >= r2 ? r1 : r2;
  return Number((Math.round(num1 * m - num2 * m) / m).toFixed(n));
}

// 两个浮点数相除
function accDiv(num1, num2) {
  var t1, t2, r1, r2;
  try {
    t1 = num1.toString().split('.')[1].length;
  } catch (e) {
    t1 = 0;
  }
  try {
    t2 = num2.toString().split(".")[1].length;
  } catch (e) {
    t2 = 0;
  }
  r1 = Number(num1.toString().replace(".", ""));
  r2 = Number(num2.toString().replace(".", ""));
  return Number(r1 / r2 * Math.pow(10, t2 - t1));
}

// 两个浮点数相乘
function accMul(num1, num2) {
  var m = 0,
    s1 = num1.toString(),
    s2 = num2.toString();
  try {
    m += s1.split(".")[1].length;
  } catch (e) {}
  ;
  try {
    m += s2.split(".")[1].length;
  } catch (e) {}
  ;
  return Number(Number(s1.replace(".", "")) * Number(s2.replace(".", "")) / Math.pow(10, m));
}
function getQuerys(e) {
  if (!e) return "";
  var t = {},
    r = [],
    n = "",
    a = "";
  try {
    var i = [];
    if (e.indexOf("?") >= 0 && (i = e.substring(e.indexOf("?") + 1, e.length).split("&")), i.length > 0) for (var o in i) n = (r = i[o].split("="))[0], a = r[1], t[n] = a;
  } catch (s) {
    t = {};
  }
  return t;
}
function caloparseTime(time, cFormat) {
  if (arguments.length === 0) {
    return null;
  }
  if (time === null || time === undefined) {
    return null;
  }
  if (typeof new Date(time).getTime() !== 'number') {
    return null;
  }
  const format = cFormat || '{y}-{m}-{d} {h}:{i}:{s}';
  let date;
  if (typeof time === 'object') {
    date = time;
  } else {
    if (typeof time === 'string' && /^[0-9]+$/.test(time)) {
      time = parseInt(time);
    }
    if (typeof time === 'number' && time.toString().length === 10) {
      time = time * 1000;
    }
    date = new Date(time);
  }
  const formatObj = {
    y: date.getFullYear(),
    m: date.getMonth() + 1,
    d: date.getDate(),
    h: date.getHours(),
    i: date.getMinutes(),
    s: date.getSeconds(),
    a: date.getDay()
  };
  if (format === 'timestamp') {
    //可以返回 时间戳
    return date.getTime();
  } else {
    // 返回指定格式的 时间
    const time_str = format.replace(/{(y|m|d|h|i|s|a)+}/g, (result, key) => {
      let value = formatObj[key];
      if (key === 'a') {
        return value;
      }
      if (result.length > 0 && value < 10) {
        value = '0' + value;
      }
      return value || 0;
    });
    return time_str;
  }
}
function getCustomTimezoneTime(time, timezone, cFormat = '') {
  //将时间戳或'{y}-{m}-{d} {h}:{i}:{s}'格式的时间转换为 指定时区的时间
  time = new Date(time).getTime();
  if (typeof time !== 'number' || isNaN(time)) return null;
  timezone = timezone + '';
  let reg = /[+-]?\d+/,
    zone = timezone.match(reg),
    //客服时区,如 -6
    customTime = parseInt(zone, 10) * 60 * 60 * 1000; // 客服时区时间差
  let localTimezone = new Date().getTimezoneOffset(),
    //协调世界时（UTC）相对于当前时区的时间差值  单位（分钟）  注意：本地时间+这个差值=世界时间
    localTime = localTimezone * 60 * 1000; //本体时间差
  customTime = time + localTime + customTime; //这相当于指定时间的世界时间
  return caloparseTime(customTime, cFormat);
}

/***/ }),

/***/ "./src/views/application/matchresult.vue":
/*!***********************************************!*\
  !*** ./src/views/application/matchresult.vue ***!
  \***********************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _matchresult_vue_vue_type_template_id_bb19a58e_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./matchresult.vue?vue&type=template&id=bb19a58e&scoped=true */ "./src/views/application/matchresult.vue?vue&type=template&id=bb19a58e&scoped=true");
/* harmony import */ var _matchresult_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./matchresult.vue?vue&type=script&lang=js */ "./src/views/application/matchresult.vue?vue&type=script&lang=js");
/* empty/unused harmony star reexport *//* harmony import */ var _matchresult_vue_vue_type_style_index_0_id_bb19a58e_scoped_true_lang_scss__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./matchresult.vue?vue&type=style&index=0&id=bb19a58e&scoped=true&lang=scss */ "./src/views/application/matchresult.vue?vue&type=style&index=0&id=bb19a58e&scoped=true&lang=scss");
/* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");






/* normalize component */

var component = Object(_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__["default"])(
  _matchresult_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"],
  _matchresult_vue_vue_type_template_id_bb19a58e_scoped_true__WEBPACK_IMPORTED_MODULE_0__["render"],
  _matchresult_vue_vue_type_template_id_bb19a58e_scoped_true__WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  "bb19a58e",
  null
  
)

/* hot reload */
if (false) { var api; }
component.options.__file = "src/views/application/matchresult.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ "./src/views/application/matchresult.vue?vue&type=script&lang=js":
/*!***********************************************************************!*\
  !*** ./src/views/application/matchresult.vue?vue&type=script&lang=js ***!
  \***********************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_matchresult_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/cache-loader/dist/cjs.js??ref--13-0!../../../node_modules/babel-loader/lib!../../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../../node_modules/vue-loader/lib??vue-loader-options!./matchresult.vue?vue&type=script&lang=js */ "./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/views/application/matchresult.vue?vue&type=script&lang=js");
/* empty/unused harmony star reexport */ /* harmony default export */ __webpack_exports__["default"] = (_node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_matchresult_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ }),

/***/ "./src/views/application/matchresult.vue?vue&type=style&index=0&id=bb19a58e&scoped=true&lang=scss":
/*!********************************************************************************************************!*\
  !*** ./src/views/application/matchresult.vue?vue&type=style&index=0&id=bb19a58e&scoped=true&lang=scss ***!
  \********************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_matchresult_vue_vue_type_style_index_0_id_bb19a58e_scoped_true_lang_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/vue-style-loader??ref--9-oneOf-1-0!../../../node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!../../../node_modules/vue-loader/lib/loaders/stylePostLoader.js!../../../node_modules/postcss-loader/src??ref--9-oneOf-1-2!../../../node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!../../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../../node_modules/vue-loader/lib??vue-loader-options!./matchresult.vue?vue&type=style&index=0&id=bb19a58e&scoped=true&lang=scss */ "./node_modules/vue-style-loader/index.js?!./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/views/application/matchresult.vue?vue&type=style&index=0&id=bb19a58e&scoped=true&lang=scss");
/* harmony import */ var _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_matchresult_vue_vue_type_style_index_0_id_bb19a58e_scoped_true_lang_scss__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_matchresult_vue_vue_type_style_index_0_id_bb19a58e_scoped_true_lang_scss__WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_matchresult_vue_vue_type_style_index_0_id_bb19a58e_scoped_true_lang_scss__WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_matchresult_vue_vue_type_style_index_0_id_bb19a58e_scoped_true_lang_scss__WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));


/***/ }),

/***/ "./src/views/application/matchresult.vue?vue&type=template&id=bb19a58e&scoped=true":
/*!*****************************************************************************************!*\
  !*** ./src/views/application/matchresult.vue?vue&type=template&id=bb19a58e&scoped=true ***!
  \*****************************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_cache_loader_dist_cjs_js_cacheDirectory_node_modules_cache_vue_loader_cacheIdentifier_caf44c8e_vue_loader_template_node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_matchresult_vue_vue_type_template_id_bb19a58e_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/cache-loader/dist/cjs.js?{"cacheDirectory":"node_modules/.cache/vue-loader","cacheIdentifier":"caf44c8e-vue-loader-template"}!../../../node_modules/cache-loader/dist/cjs.js??ref--13-0!../../../node_modules/babel-loader/lib!../../../node_modules/vue-loader/lib/loaders/templateLoader.js??ref--6!../../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../../node_modules/vue-loader/lib??vue-loader-options!./matchresult.vue?vue&type=template&id=bb19a58e&scoped=true */ "./node_modules/cache-loader/dist/cjs.js?{\"cacheDirectory\":\"node_modules/.cache/vue-loader\",\"cacheIdentifier\":\"caf44c8e-vue-loader-template\"}!./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/views/application/matchresult.vue?vue&type=template&id=bb19a58e&scoped=true");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _node_modules_cache_loader_dist_cjs_js_cacheDirectory_node_modules_cache_vue_loader_cacheIdentifier_caf44c8e_vue_loader_template_node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_matchresult_vue_vue_type_template_id_bb19a58e_scoped_true__WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _node_modules_cache_loader_dist_cjs_js_cacheDirectory_node_modules_cache_vue_loader_cacheIdentifier_caf44c8e_vue_loader_template_node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_matchresult_vue_vue_type_template_id_bb19a58e_scoped_true__WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });



/***/ })

}]);
//# sourceMappingURL=59.undefined.1767527922963.js.map