(window["webpackJsonp"] = window["webpackJsonp"] || []).push([[43],{

/***/ "./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/views/home/hotmatchdetail.vue?vue&type=script&lang=js":
/*!**********************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/babel-loader/lib!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader/lib??vue-loader-options!./src/views/home/hotmatchdetail.vue?vue&type=script&lang=js ***!
  \**********************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var core_js_modules_es_array_push_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! core-js/modules/es.array.push.js */ "./node_modules/core-js/modules/es.array.push.js");
/* harmony import */ var core_js_modules_es_array_push_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_array_push_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var core_js_modules_es_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! core-js/modules/es.iterator.constructor.js */ "./node_modules/core-js/modules/es.iterator.constructor.js");
/* harmony import */ var core_js_modules_es_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var core_js_modules_es_iterator_find_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! core-js/modules/es.iterator.find.js */ "./node_modules/core-js/modules/es.iterator.find.js");
/* harmony import */ var core_js_modules_es_iterator_find_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_iterator_find_js__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _components_Header_vue__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/components/Header.vue */ "./src/components/Header.vue");
/* harmony import */ var _api_betting__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @/api/betting */ "./src/api/betting.js");





/* harmony default export */ __webpack_exports__["default"] = ({
  name: 'hotmatchdetail',
  components: {
    Header: _components_Header_vue__WEBPACK_IMPORTED_MODULE_3__["default"]
  },
  data() {
    return {
      betType: '',
      dymictitle: '',
      issettingStatus: false,
      errfails: false,
      successexchange: false,
      bettingDetail: {},
      amounts: '',
      presetList: [],
      betContent: '',
      orderData: {},
      beforeLoading: false,
      beterrfailsFonts: '',
      showKeyboard: false,
      betAmounts: [],
      loadingBetAmount: false
    };
  },
  computed: {
    filesRateNumbers: function () {
      return function (drawmoney, rate) {
        if (drawmoney == 0 || drawmoney == '') {
          return '0.00';
        }
        return drawmoney - drawmoney * (rate / 100);
      };
    }
  },
  mounted() {
    this.betType = this.$route.query.betType;
    this.JinbbMatchBetHandle();
    this.loadBetAmount();
  },
  methods: {
    getCurrentTime() {
      const now = new Date();
      const year = now.getFullYear();
      const month = String(now.getMonth() + 1).padStart(2, '0');
      const day = String(now.getDate()).padStart(2, '0');
      const hours = String(now.getHours()).padStart(2, '0');
      const minutes = String(now.getMinutes()).padStart(2, '0');
      const seconds = String(now.getSeconds()).padStart(2, '0');
      return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
    },
    loadBetAmount() {
      this.loadingBetAmount = true;
      Object(_api_betting__WEBPACK_IMPORTED_MODULE_4__["GetBetAmount"])({}).then(res => {
        if (res.data.code == 0) {
          this.betAmounts = res.data.data && res.data.data.betAmount && res.data.data.betAmount.split("|");
        } else {
          this.$toast(res.data.msg);
        }
      }).finally(() => {
        this.loadingBetAmount = false;
      });
    },
    dealwithBodan(value) {
      if (!value) {
        return;
      }
      if (value == 'AOS') {
        return 'other';
      }
      let bdList = value.split('');
      return `${bdList[1]} - ${bdList[3]}`;
    },
    sightMoreLists() {
      this.$router.push({
        path: `/marketlistdetail?matchCode=${this.bettingDetail.matchCode}`
      });
    },
    inputHandle(e) {
      this.amounts = e.target.value.slice(0, 13);
    },
    goback() {
      if (!this.isNewPage) {
        this.$router.replace({
          path: '/home'
        });
      } else {
        this.$router.replace({
          path: '/page'
        });
      }
    },
    togoTrade() {
      this.$router.replace('/trade');
      this.hideDialogs();
    },
    hideDialogs() {
      this.successexchange = false;
      setTimeout(() => {
        this.orderData = {};
      }, 500);
    },
    sportsOrderHandle() {
      if (!this.amounts) {
        this.$toast(this.$t('language.inputAmountPlaceholder'));
        return;
      }
      this.$store.commit('SET_FETCH_LOADING', true);
      Object(_api_betting__WEBPACK_IMPORTED_MODULE_4__["JinbbForm"])().then(response => {
        if (response.data.code == 0) {
          let params = {
            orderNo: response.data.data.orderNo,
            amount: this.amounts,
            pkCode: this.bettingDetail.pkCode,
            odds: this.bettingDetail.odds,
            gid: this.bettingDetail.matchCode,
            betContent: this.betContent,
            oddsBetType: this.betType
          };
          Object(_api_betting__WEBPACK_IMPORTED_MODULE_4__["JinbbSingleCreate"])({
            params: params
          }).then(res => {
            if (res.data.code == 0) {
              if (res.data.data.status == 0) {
                this.successexchange = true;
                this.orderData = {
                  orderNo: response.data.data.orderNo,
                  amount: this.amounts,
                  pkCode: this.bettingDetail.pkCode,
                  odds: this.bettingDetail.odds,
                  gid: this.bettingDetail.matchCode,
                  betContent: this.betContent,
                  status: res.data.data.status,
                  orderTime: this.getCurrentTime()
                };
                this.JinbbMatchBetHandle();
              } else if (res.data.data.status == 2) {
                this.$toast(this.$t('language.nomoneys'));
              }
            } else {
              this.$toast(res.data.msg);
            }
          }).finally(() => {
            this.$store.commit('SET_FETCH_LOADING', false);
          });
        } else {
          this.$store.commit('SET_FETCH_LOADING', false);
        }
      }).catch(e => {
        this.$store.commit('SET_FETCH_LOADING', false);
      });
    },
    selectMountHandle(item) {
      let amounts = Number(this.amounts) + Number(item.preset);
      if (amounts < Number(this.bettingDetail.amount.toFixed(0)) || amounts == Number(this.bettingDetail.amount.toFixed(0))) {
        this.amounts = amounts;
      } else {
        this.$toast(this.$t('language.noEnoughMoney'));
      }
    },
    selectMountAllHandle() {
      this.amounts = String(this.bettingDetail.amount);
    },
    selectMountItemHandle(item) {
      if (item == 'ALL') this.amounts = String(this.bettingDetail.amount);else this.amounts = String(item);
    },
    JinbbMatchBetHandle() {
      this.beforeLoading = false;
      Object(_api_betting__WEBPACK_IMPORTED_MODULE_4__["JinbbMatchBet"])({
        matchCode: this.$route.query.matchCode,
        bet: this.$route.query.bet,
        betType: this.betType
      }).then(res => {
        if (res.data.code == 0) {
          this.bettingDetail = res.data.data || {};
          if (this.bettingDetail.bet && this.bettingDetail.bet == 'AOS') {
            this.dymictitle = `${this.$t('language.event')} other`;
            this.betContent = 'AOS';
          } else {
            const betList = this.bettingDetail.bet && this.bettingDetail.bet.split('');
            this.dymictitle = betList.length && `${this.$t('language.event')} ${betList[1]} - ${betList[3]}`;
            this.betContent = betList.length && `${betList[1]}-${betList[3]}`;
          }
          this.presetList = this.bettingDetail.presetList;
          this.beforeLoading = true;
        } else {
          this.beterrfailsFonts = res.data.msg;
          this.beforeLoading = true;
        }
        if (this.bettingDetail.betType == 1) {
          this.dymictitle = this.$t('language.full') + ' ' + this.dymictitle;
        } else {
          this.dymictitle = this.$t('language.half') + ' ' + this.dymictitle;
        }
      }).catch(err => {
        this.beforeLoading = true;
      });
    },
    setShow() {
      this.issettingStatus = !this.issettingStatus;
    },
    cancelSetingHandle() {
      this.issettingStatus = false;
    },
    confirmSettingHandel() {
      const presetList = this.presetList;
      if (presetList.find(item => !item.preset)) {
        this.$toast(this.$t('language.setquickamount'));
        return;
      }
      Object(_api_betting__WEBPACK_IMPORTED_MODULE_4__["JinbbMoneyPreset"])(presetList).then(res => {
        if (res.data.code == 0) {
          this.$toast(res.data.msg);
          this.issettingStatus = false;
        }
      });
    }
  }
});

/***/ }),

/***/ "./node_modules/cache-loader/dist/cjs.js?{\"cacheDirectory\":\"node_modules/.cache/vue-loader\",\"cacheIdentifier\":\"caf44c8e-vue-loader-template\"}!./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/views/home/hotmatchdetail.vue?vue&type=template&id=48cad46f&scoped=true":
/*!*****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/cache-loader/dist/cjs.js?{"cacheDirectory":"node_modules/.cache/vue-loader","cacheIdentifier":"caf44c8e-vue-loader-template"}!./node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/babel-loader/lib!./node_modules/vue-loader/lib/loaders/templateLoader.js??ref--6!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader/lib??vue-loader-options!./src/views/home/hotmatchdetail.vue?vue&type=template&id=48cad46f&scoped=true ***!
  \*****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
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
      title: _vm.dymictitle,
      "show-back-button": true
    },
    on: {
      "go-back": _vm.goback
    },
    scopedSlots: _vm._u([{
      key: "left",
      fn: function () {
        return [_c("div", {
          staticClass: "lefticon fanhuis",
          on: {
            click: _vm.goback
          }
        }, [_c("img", {
          attrs: {
            src: __webpack_require__(/*! @/assets/img/lefticon.png */ "./src/assets/img/lefticon.png")
          }
        })])];
      },
      proxy: true
    }])
  }), _vm.beforeLoading ? [_c("div", {
    staticClass: "toplineblock wrapclamps"
  }, [_c("div", {
    staticClass: "leftfonts clampstwice"
  }, [_c("div", [_vm._v("【" + _vm._s(_vm.bettingDetail.leagueName) + "】")]), _c("div", [_vm._v(_vm._s(_vm.bettingDetail.hostName) + " VS " + _vm._s(_vm.bettingDetail.guestName))])]), _c("div", {
    staticClass: "rightmore",
    on: {
      click: _vm.sightMoreLists
    }
  }, [_vm._v(_vm._s(_vm.$t("language.moreFonts")) + ">")])]), !_vm.issettingStatus ? _c("div", {
    staticClass: "details"
  }, [_c("div", {
    staticClass: "topblocks"
  }, [_c("div", {
    staticClass: "toplines"
  }, [_vm._v(_vm._s(_vm.bettingDetail.matchTime))]), _c("div", {
    staticClass: "rightmore"
  }, [_vm._v("(" + _vm._s(_vm.$t("language.handlingFee")) + ":" + _vm._s(_vm.bettingDetail.fee) + "%)")])]), _c("div", {
    staticClass: "middleslines"
  }, [_c("div", {
    staticClass: "amounts talago"
  }, [_c("div", {
    staticClass: "titles"
  }, [_vm._v(_vm._s(_vm.$t("language.transactionamount")))]), _c("div", {
    staticClass: "numbers hasinput"
  }, [_c("div", {
    staticClass: "label"
  }, [_vm._v(_vm._s(_vm.$store.state.app.currencyTypemark))]), _c("input", {
    directives: [{
      name: "model",
      rawName: "v-model",
      value: _vm.amounts,
      expression: "amounts"
    }],
    staticClass: "van-field__control",
    attrs: {
      type: "number",
      placeholder: _vm.$t("language.inputAmountPlaceholder"),
      maxlength: "13"
    },
    domProps: {
      value: _vm.amounts
    },
    on: {
      input: [function ($event) {
        if ($event.target.composing) return;
        _vm.amounts = $event.target.value;
      }, _vm.inputHandle]
    }
  })])]), _c("van-number-keyboard", {
    attrs: {
      show: _vm.showKeyboard,
      maxlength: 13
    },
    on: {
      blur: function ($event) {
        _vm.showKeyboard = false;
      }
    },
    model: {
      value: _vm.amounts,
      callback: function ($$v) {
        _vm.amounts = $$v;
      },
      expression: "amounts"
    }
  }), _c("div", {
    staticClass: "amounts torights"
  }, [_c("div", {
    staticClass: "titles"
  }, [_vm._v(_vm._s(_vm.$t("language.profitFonts")))]), _c("div", {
    staticClass: "numbers special"
  }, [_vm._v("x" + _vm._s(_vm.bettingDetail.odds) + "%=")])]), _c("div", {
    staticClass: "amounts"
  }, [_c("div", {
    staticClass: "titles"
  }, [_vm._v(_vm._s(_vm.$t("language.estimatedprofitFonts")))]), _c("div", {
    staticClass: "numbers afilas"
  }, [_c("span", {
    staticClass: "profix"
  }, [_vm._v(_vm._s(_vm.$store.state.app.currencyTypemark))]), _vm._v(_vm._s(_vm._f("toDecimal2")(_vm.filesRateNumbers(_vm.bettingDetail.odds / 100 * _vm.amounts, _vm.bettingDetail.fee))) + " ")])])], 1), _c("div", {
    staticClass: "bottomlines"
  }, [_c("div", {
    staticClass: "quicklychoice"
  }, [_vm._l(_vm.bettingDetail.presetList, function (item, index) {
    return _c("div", {
      key: index,
      staticClass: "btns borderColor fontColor",
      on: {
        click: function ($event) {
          return _vm.selectMountHandle(item);
        }
      }
    }, [_vm._v(" +" + _vm._s(item.preset) + " ")]);
  }), _vm._l(_vm.betAmounts, function (betitem) {
    return _c("div", {
      key: betitem,
      staticClass: "btns borderColor fontColor",
      on: {
        click: function ($event) {
          return _vm.selectMountItemHandle(betitem);
        }
      }
    }, [_vm._v(_vm._s(betitem == "ALL" ? _vm.$t("language.allbtns") : betitem))]);
  })], 2)])]) : _vm._e(), !_vm.issettingStatus ? _c("div", {
    staticClass: "toplineblock"
  }, [_c("div", {
    staticClass: "leftfonts"
  }, [_c("span", [_vm._v(_vm._s(_vm.$t("language.canusemoneys")) + ":")]), _c("span", {
    staticClass: "splce"
  }, [_vm._v(" " + _vm._s(_vm._f("toDecimal2")(_vm.bettingDetail.amount))), _c("span", {
    staticClass: "profixed"
  }, [_vm._v("(" + _vm._s(_vm.$store.state.app.currencyTypemark) + ")")])])])]) : _vm._e(), _vm.issettingStatus ? _c("div", {
    staticClass: "setmount"
  }, _vm._l(_vm.presetList, function (item, index) {
    return _c("div", {
      key: index,
      staticClass: "lines"
    }, [index == 0 ? _c("div", {
      staticClass: "label"
    }, [_vm._v(_vm._s(_vm.$t("language.firstamount")))]) : _vm._e(), index == 1 ? _c("div", {
      staticClass: "label"
    }, [_vm._v(_vm._s(_vm.$t("language.secondamount")))]) : _vm._e(), index == 2 ? _c("div", {
      staticClass: "label"
    }, [_vm._v(_vm._s(_vm.$t("language.threeamount")))]) : _vm._e(), _c("div", {
      staticClass: "values"
    }, [_c("input", {
      directives: [{
        name: "model",
        rawName: "v-model",
        value: item.preset,
        expression: "item.preset"
      }],
      staticClass: "van-field__control",
      attrs: {
        type: "number",
        maxlength: "9"
      },
      domProps: {
        value: item.preset
      },
      on: {
        input: function ($event) {
          if ($event.target.composing) return;
          _vm.$set(item, "preset", $event.target.value);
        }
      }
    })])]);
  }), 0) : _vm._e(), _vm.issettingStatus ? _c("div", {
    staticClass: "oprationbtns"
  }, [_c("div", {
    staticClass: "cancel",
    on: {
      click: _vm.cancelSetingHandle
    }
  }, [_vm._v(_vm._s(_vm.$t("language.cancelFonts")))]), _c("div", {
    staticClass: "confirms",
    on: {
      click: _vm.confirmSettingHandel
    }
  }, [_vm._v(_vm._s(_vm.$t("language.confirmssure")))])]) : _vm._e(), !_vm.issettingStatus ? _c("div", {
    staticClass: "oprationbtns"
  }, [_c("div", {
    staticClass: "cancel borderColor fontColor",
    on: {
      click: _vm.goback
    }
  }, [_vm._v(_vm._s(_vm.$t("language.cancelFonts")))]), _c("div", {
    class: ["confirms", "btncolor", _vm.amounts ? "" : "disabled"],
    on: {
      click: _vm.sportsOrderHandle
    }
  }, [_vm._v(" " + _vm._s(_vm.$t("language.confirmExchange")) + " ")])]) : _vm._e()] : _vm._e(), _c("van-dialog", {
    attrs: {
      "show-cancel-button": "",
      showCancelButton: false,
      showConfirmButton: false
    },
    model: {
      value: _vm.errfails,
      callback: function ($$v) {
        _vm.errfails = $$v;
      },
      expression: "errfails"
    }
  }, [_c("div", {
    staticClass: "modalcontent"
  }, [_c("div", {
    staticClass: "titles"
  }, [_c("img", {
    attrs: {
      src: __webpack_require__(/*! @/assets/img/errorclose.png */ "./src/assets/img/errorclose.png"),
      alt: ""
    }
  }), _c("div", {
    staticClass: "titl"
  }, [_vm._v(_vm._s(_vm.$t("language.exchangeError")))])]), _c("div", {
    staticClass: "contents"
  }, [_vm._v(_vm._s(_vm.beterrfailsFonts))]), _c("div", {
    staticClass: "btns"
  }, [_vm._v(_vm._s(_vm.$t("language.confirms")))])])]), _c("van-dialog", {
    attrs: {
      "show-cancel-button": "",
      showCancelButton: false,
      showConfirmButton: false
    },
    model: {
      value: _vm.successexchange,
      callback: function ($$v) {
        _vm.successexchange = $$v;
      },
      expression: "successexchange"
    }
  }, [_c("div", {
    staticClass: "modalcontent moreheight"
  }, [_c("div", {
    staticClass: "titles"
  }, [_c("img", {
    attrs: {
      src: __webpack_require__(/*! @/assets/img/success.png */ "./src/assets/img/success.png"),
      alt: ""
    }
  }), _c("div", {
    staticClass: "success"
  }, [_vm._v(_vm._s(_vm.$t("language.exchangeSuccess")))])]), _c("div", {
    staticClass: "contents nomae"
  }, [_c("div", {
    staticClass: "topheads"
  }, [_c("span", {
    staticClass: "clamp2"
  }, [_vm._v(_vm._s(_vm.bettingDetail.hostName))]), _c("span", {
    staticClass: "vs"
  }, [_vm._v("VS")]), _c("span", {
    staticClass: "clamp2"
  }, [_vm._v(_vm._s(_vm.bettingDetail.guestName))])]), _c("div", {
    staticClass: "conts"
  }, [_c("span", [_vm._v(_vm._s(_vm.bettingDetail.betType == 1 ? _vm.$t("language.full") : _vm.$t("language.half")))]), _c("span", [_vm._v(_vm._s(_vm.$t("language.event")))]), _c("span", {
    staticClass: "fonts"
  }, [_vm._v(_vm._s(_vm.orderData.betContent))]), _c("span", {
    staticClass: "scx"
  }, [_vm._v("@" + _vm._s(_vm.orderData.odds) + "%")])]), _c("div", {
    staticClass: "lines"
  }, [_c("div", {
    staticClass: "acfonts"
  }, [_vm._v("【" + _vm._s(_vm.bettingDetail.leagueName) + "】")]), _c("div", {
    staticClass: "bcfonts"
  }, [_vm._v(_vm._s(_vm.bettingDetail.matchTime))])]), _c("div", {
    staticClass: "lines"
  }, [_c("div", {
    staticClass: "acfonts scoor"
  }, [_vm._v(_vm._s(_vm.$t("language.transactionamount")))]), _c("div", {
    staticClass: "bcfonts scoor"
  }, [_vm._v(" " + _vm._s(_vm.$store.state.app.currencyTypemark) + "  " + _vm._s(_vm._f("toDecimal2")(_vm.orderData.amount)) + " ")])]), _c("div", {
    staticClass: "lines"
  }, [_c("div", {
    staticClass: "acfonts tcolor"
  }, [_vm._v(_vm._s(_vm.$t("language.estimatedprofitFonts")))]), _c("div", {
    staticClass: "bcfonts tcolor"
  }, [_vm._v(" " + _vm._s(_vm.$store.state.app.currencyTypemark) + "  " + _vm._s(_vm._f("toDecimal2")(_vm.filesRateNumbers(_vm.orderData.odds / 100 * _vm.orderData.amount, _vm.bettingDetail.fee))) + " ")])]), _c("div", {
    staticClass: "lines"
  }, [_c("div", {
    staticClass: "acfonts"
  }, [_vm._v(_vm._s(_vm.$t("language.orderNumberonum")))]), _c("div", {
    staticClass: "bcfonts"
  }, [_vm._v("No." + _vm._s(_vm.orderData.orderNo))])]), _c("div", {
    staticClass: "lines"
  }, [_c("div", {
    staticClass: "acfonts"
  }, [_vm._v(_vm._s(_vm.$t("language.handlingFee")))]), _c("div", {
    staticClass: "bcfonts"
  }, [_vm._v(_vm._s(_vm.bettingDetail.fee) + "%")])]), _c("div", {
    staticClass: "lines"
  }, [_c("div", {
    staticClass: "acfonts"
  }, [_vm._v(_vm._s(_vm.$t("language.orderTime")))]), _c("div", {
    staticClass: "bcfonts"
  }, [_vm._v(_vm._s(_vm.getCurrentTime()))])])]), _c("div", {
    staticClass: "btnsreas"
  }, [_c("div", {
    staticClass: "cacnels borderColor fontColor",
    on: {
      click: _vm.hideDialogs
    }
  }, [_vm._v(_vm._s(_vm.$t("language.closes")))]), _c("div", {
    staticClass: "confirmsbtns btncolor",
    on: {
      click: _vm.togoTrade
    }
  }, [_vm._v(_vm._s(_vm.$t("language.himontaiks")))])])])])], 2);
};
var staticRenderFns = [];
render._withStripped = true;


/***/ }),

/***/ "./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/views/home/hotmatchdetail.vue?vue&type=style&index=0&id=48cad46f&scoped=true&lang=scss":
/*!**************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src??ref--9-oneOf-1-2!./node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader/lib??vue-loader-options!./src/views/home/hotmatchdetail.vue?vue&type=style&index=0&id=48cad46f&scoped=true&lang=scss ***!
  \**************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// Imports
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
exports = ___CSS_LOADER_API_IMPORT___(false);
// Module
exports.push([module.i, ".managerpage[data-v-48cad46f] {\n  box-sizing: border-box;\n  background: #f8f8f8;\n}\n.managerpage .fanhuis[data-v-48cad46f] {\n    display: flex;\n    align-items: center !important;\n    justify-content: flex-start !important;\n    flex-direction: row !important;\n    width: 30px !important;\n}\n.managerpage .fanhuis .fonts[data-v-48cad46f] {\n      color: #333;\n      font-size: 14px;\n      margin-left: 10px;\n}\n.managerpage .toplineblock[data-v-48cad46f] {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    padding: 0 10px;\n    height: 40px;\n    box-sizing: border-box;\n    background: #fff;\n    margin-top: calc(env(safe-area-inset-top));\n    margin-bottom: 5px;\n}\n.managerpage .toplineblock .leftfonts[data-v-48cad46f] {\n      font-size: 13px;\n      color: #333;\n      font-weight: bold;\n}\n.managerpage .toplineblock .leftfonts .splce[data-v-48cad46f] {\n        color: #414655;\n        font-size: 16px;\n}\n.managerpage .toplineblock .leftfonts .splce .profixed[data-v-48cad46f] {\n          font-size: 12px;\n          display: inline-block;\n          margin-right: 4px;\n}\n.managerpage .toplineblock .rightmore[data-v-48cad46f] {\n      color: #666;\n      font-size: 12px;\n      text-align: right;\n      white-space: nowrap;\n}\n.managerpage .wrapclamps[data-v-48cad46f] {\n    height: 60px;\n}\n.managerpage .clampstwice[data-v-48cad46f] {\n    display: flex;\n    align-items: flex-start;\n    justify-content: space-around;\n    flex-direction: column;\n    height: 100%;\n}\n.managerpage .details[data-v-48cad46f] {\n    background: #fff;\n    padding: 10px;\n    box-sizing: border-box;\n}\n.managerpage .details .topblocks[data-v-48cad46f] {\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n}\n.managerpage .details .topblocks .rightmore[data-v-48cad46f] {\n        color: #666;\n        font-size: 12px;\n        text-align: right;\n        white-space: nowrap;\n}\n.managerpage .details .toplines[data-v-48cad46f] {\n      text-align: left;\n      font-size: 12px;\n      color: #666;\n}\n.managerpage .details .middleslines[data-v-48cad46f] {\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      margin-top: 10px;\n      margin-bottom: 28px;\n}\n.managerpage .details .middleslines .amounts[data-v-48cad46f] {\n        flex: 1;\n        display: flex;\n        align-items: center;\n        justify-content: space-between;\n        flex-direction: column;\n        height: 60px;\n}\n.managerpage .details .middleslines .amounts .titles[data-v-48cad46f] {\n          color: #333;\n          font-size: 13px;\n}\n.managerpage .details .middleslines .amounts .numbers[data-v-48cad46f] {\n          color: #333;\n          font-size: 30px;\n          font-weight: bold;\n          vertical-align: bottom;\n}\n.managerpage .details .middleslines .amounts .hasinput[data-v-48cad46f] {\n          display: flex;\n          align-items: center;\n          justify-content: flex-start;\n}\n.managerpage .details .middleslines .amounts .hasinput .label[data-v-48cad46f] {\n            font-size: 12px;\n            font-weight: bold;\n            margin-right: 4px;\n            height: 100%;\n            display: flex;\n            align-items: flex-end;\n            justify-content: flex-end;\n            flex-direction: column;\n            box-sizing: border-box;\n            padding-bottom: 4px;\n}\n.managerpage .details .middleslines .amounts .hasinput .van-field__control[data-v-48cad46f] {\n            font-size: 22px;\n}\n.managerpage .details .middleslines .amounts .hasinput .van-field__control[data-v-48cad46f]::-moz-placeholder {\n              font-size: 12px;\n              font-weight: normal;\n}\n.managerpage .details .middleslines .amounts .hasinput .van-field__control[data-v-48cad46f]::placeholder {\n              font-size: 12px;\n              font-weight: normal;\n}\n.managerpage .details .middleslines .amounts .special[data-v-48cad46f] {\n          color: #333;\n          font-size: 13px;\n}\n.managerpage .details .middleslines .amounts .afilas[data-v-48cad46f] {\n          color: #11aa11;\n          font-size: 16px;\n}\n.managerpage .details .middleslines .amounts .afilas .profix[data-v-48cad46f] {\n            display: inline-block;\n            margin-right: 4px;\n            font-size: 12px;\n}\n.managerpage .details .middleslines .talago[data-v-48cad46f] {\n        align-items: flex-start;\n        flex: 1.6;\n}\n.managerpage .details .middleslines .torights[data-v-48cad46f] {\n        width: 52px;\n        margin-right: 10px;\n        flex: unset;\n}\n.managerpage .details .bottomlines[data-v-48cad46f] {\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n}\n.managerpage .details .bottomlines .quicklychoice[data-v-48cad46f] {\n        display: flex;\n        align-items: center;\n        justify-content: flex-start;\n}\n.managerpage .details .bottomlines .quicklychoice .btns[data-v-48cad46f] {\n          width: 73px;\n          height: 26px;\n          border-radius: 4px 4px;\n          border: 1px solid #4a4d5b;\n          text-align: center;\n          line-height: 26px;\n          color: #4a4d5b;\n          font-size: 14px;\n          margin-right: 6px;\n          box-sizing: border-box;\n}\n.managerpage .details .bottomlines .setttingchoice .setingimg[data-v-48cad46f] {\n        width: 20.5px;\n        height: 20.5px;\n}\n.managerpage .oprationbtns[data-v-48cad46f] {\n    width: 100%;\n    height: auto;\n    position: fixed;\n    bottom: 48px;\n    left: 0;\n    right: 0;\n    padding: 0 10px;\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    box-sizing: border-box;\n}\n.managerpage .oprationbtns .cancel[data-v-48cad46f] {\n      flex: 1;\n      margin-right: 8px;\n      height: 40px;\n      line-height: 40px;\n      text-align: center;\n      border-radius: 8px;\n      background: #fff;\n      color: #4a4d5b;\n      box-sizing: border-box;\n      font-weight: bold;\n      border: 1px solid #4a4d5b;\n      font-size: 14px;\n      letter-spacing: 1px;\n      transition: all 0.3s ease;\n}\n.managerpage .oprationbtns .cancel[data-v-48cad46f]:hover {\n        background: rgba(74, 77, 91, 0.05);\n        transform: translateY(-1px);\n        box-shadow: 0 4px 12px rgba(74, 77, 91, 0.1);\n}\n.managerpage .oprationbtns .confirms[data-v-48cad46f] {\n      flex: 1;\n      height: 40px;\n      line-height: 40px;\n      text-align: center;\n      border-radius: 8px;\n      color: #fff;\n      background: linear-gradient(180deg, #4a4d5b, #262834 50%, #4a4d5b);\n      font-weight: bold;\n      font-size: 14px;\n      letter-spacing: 1px;\n      transition: all 0.3s ease;\n      box-shadow: 0 4px 12px rgba(74, 77, 91, 0.3);\n}\n.managerpage .oprationbtns .confirms[data-v-48cad46f]:hover {\n        background: linear-gradient(180deg, #5a5d6b, #363844 50%, #5a5d6b);\n        transform: translateY(-1px);\n        box-shadow: 0 6px 16px rgba(74, 77, 91, 0.4);\n}\n.managerpage .oprationbtns .disabled[data-v-48cad46f] {\n      opacity: 0.6;\n}\n.managerpage .setmount[data-v-48cad46f] {\n    background: #fff;\n    padding: 10px 0;\n}\n.managerpage .setmount .lines[data-v-48cad46f] {\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      padding: 0 10px;\n      height: 50px;\n}\n.managerpage .setmount .lines .label[data-v-48cad46f] {\n        color: #333;\n        font-size: 14px;\n}\n.managerpage .setmount .lines .values[data-v-48cad46f] {\n        width: 218px;\n        height: 33px;\n        border-radius: 4px 4px;\n        border: 1px solid #4a4d5b;\n        color: #4a4d5b;\n        line-height: 33px;\n        text-align: center;\n        box-sizing: border-box;\n        padding: 0 10px;\n}\n.managerpage .setmount .lines .values .van-field__control[data-v-48cad46f] {\n          font-size: 14px;\n          color: #4a4d5b;\n          text-align: center;\n}\n.managerpage .modalcontent[data-v-48cad46f] {\n    background: #fff;\n    border-radius: 12px;\n    overflow: hidden;\n    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);\n    position: relative;\n}\n.managerpage .modalcontent[data-v-48cad46f]::before {\n      content: '';\n      position: absolute;\n      top: 0;\n      left: 0;\n      right: 0;\n      height: 50px;\n      background: #fe0101;\n      z-index: 0;\n}\n.managerpage .modalcontent .titles[data-v-48cad46f] {\n      display: flex;\n      align-items: center;\n      justify-content: center;\n      height: 50px;\n      background: #fe0101;\n      position: relative;\n      z-index: 1;\n}\n.managerpage .modalcontent .titles img[data-v-48cad46f] {\n        width: 24px;\n        height: 24px;\n        margin-right: 8px;\n        filter: brightness(0) invert(1);\n}\n.managerpage .modalcontent .titles .titl[data-v-48cad46f] {\n        color: #fff;\n        font-size: 16px;\n        font-weight: 600;\n        letter-spacing: 0.5px;\n}\n.managerpage .modalcontent .titles .success[data-v-48cad46f] {\n        color: #fff;\n        font-size: 16px;\n        font-weight: 600;\n        letter-spacing: 0.5px;\n}\n.managerpage .modalcontent .contents[data-v-48cad46f] {\n      color: #333;\n      font-size: 14px;\n      letter-spacing: 0.5px;\n      text-align: left;\n      margin: 0;\n      padding: 20px;\n}\n.managerpage .modalcontent .contents .topheads[data-v-48cad46f] {\n        font-size: 16px;\n        color: #333;\n        font-weight: 600;\n        text-align: center;\n        display: flex;\n        align-items: center;\n        justify-content: center;\n        margin-bottom: 16px;\n}\n.managerpage .modalcontent .contents .topheads span[data-v-48cad46f] {\n          display: block;\n          flex: 1;\n}\n.managerpage .modalcontent .contents .topheads .vs[data-v-48cad46f] {\n          display: inline-block;\n          margin: 0 12px;\n          color: #666;\n}\n.managerpage .modalcontent .contents .conts[data-v-48cad46f] {\n        font-size: 14px;\n        color: #333;\n        font-weight: 600;\n        margin-bottom: 16px;\n        margin-top: 0;\n        text-align: center;\n}\n.managerpage .modalcontent .contents .conts .fonts[data-v-48cad46f] {\n          color: #1272c4;\n          font-size: 14px;\n          display: inline-block;\n          margin-right: 8px;\n}\n.managerpage .modalcontent .contents .conts .scx[data-v-48cad46f] {\n          color: #ee1c25;\n          font-size: 14px;\n}\n.managerpage .modalcontent .contents .lines[data-v-48cad46f] {\n        display: flex;\n        align-items: center;\n        justify-content: space-between;\n        padding: 12px 0;\n        border-bottom: 1px solid #f0f0f0;\n}\n.managerpage .modalcontent .contents .lines[data-v-48cad46f]:last-child {\n          border-bottom: none;\n}\n.managerpage .modalcontent .contents .lines .acfonts[data-v-48cad46f] {\n          font-size: 14px;\n          color: #666;\n          text-align: left;\n          white-space: nowrap;\n          font-weight: 400;\n}\n.managerpage .modalcontent .contents .lines .bcfonts[data-v-48cad46f] {\n          font-size: 14px;\n          color: #333;\n          text-align: right;\n          font-weight: 500;\n}\n.managerpage .modalcontent .contents .lines .scoor[data-v-48cad46f] {\n          color: #4a4d5b;\n          font-weight: 600;\n}\n.managerpage .modalcontent .contents .lines .tcolor[data-v-48cad46f] {\n          color: #ee1c25;\n          font-weight: 600;\n}\n.managerpage .modalcontent .nomae[data-v-48cad46f] {\n      margin-top: 8px;\n}\n.managerpage .modalcontent .btns[data-v-48cad46f] {\n      width: 100%;\n      height: 44px;\n      text-align: center;\n      line-height: 44px;\n      background: #3498db;\n      color: #fff;\n      font-size: 16px;\n      font-weight: 600;\n      letter-spacing: 0.5px;\n      margin: 0;\n      border-radius: 8px;\n      border: none;\n      transition: all 0.3s ease;\n}\n.managerpage .modalcontent .btns[data-v-48cad46f]:hover {\n        background: #2980b9;\n        transform: translateY(-1px);\n        box-shadow: 0 4px 12px rgba(52, 152, 219, 0.3);\n}\n.managerpage .modalcontent .btns[data-v-48cad46f]:active {\n        transform: translateY(0);\n        background: #21618c;\n        box-shadow: 0 2px 6px rgba(52, 152, 219, 0.3);\n}\n.managerpage .modalcontent .btnsreas[data-v-48cad46f] {\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      padding: 20px;\n      gap: 12px;\n}\n.managerpage .modalcontent .btnsreas .cacnels[data-v-48cad46f] {\n        flex: 1;\n        background: #fff;\n        box-sizing: border-box;\n        color: #666;\n        border: 1px solid #ddd;\n        border-radius: 8px;\n        line-height: 44px;\n        height: 44px;\n        text-align: center;\n        letter-spacing: 0.5px;\n        font-size: 14px;\n        font-weight: 500;\n        transition: all 0.3s ease;\n}\n.managerpage .modalcontent .btnsreas .cacnels[data-v-48cad46f]:hover {\n          background: #f8f9fa;\n          border-color: #4a4d5b;\n          color: #4a4d5b;\n}\n.managerpage .modalcontent .btnsreas .cacnels[data-v-48cad46f]:active {\n          transform: translateY(1px);\n}\n.managerpage .modalcontent .btnsreas .confirmsbtns[data-v-48cad46f] {\n        flex: 1;\n        box-sizing: border-box;\n        border-radius: 8px;\n        line-height: 44px;\n        height: 44px;\n        text-align: center;\n        color: #fff;\n        background: #3498db;\n        letter-spacing: 0.5px;\n        font-size: 14px;\n        font-weight: 600;\n        border: none;\n        transition: all 0.3s ease;\n}\n.managerpage .modalcontent .btnsreas .confirmsbtns[data-v-48cad46f]:hover {\n          background: #2980b9;\n          transform: translateY(-1px);\n          box-shadow: 0 4px 12px rgba(52, 152, 219, 0.3);\n}\n.managerpage .modalcontent .btnsreas .confirmsbtns[data-v-48cad46f]:active {\n          transform: translateY(0);\n          background: #21618c;\n          box-shadow: 0 2px 6px rgba(52, 152, 219, 0.3);\n}\n.managerpage[data-v-48cad46f] .van-dialog {\n    min-width: 320px;\n    max-width: 90vw;\n    background: transparent;\n    box-shadow: none;\n}\n.managerpage[data-v-48cad46f] .van-overlay {\n    background: rgba(0, 0, 0, 0.5);\n}\n.managerpage .moreheight[data-v-48cad46f] {\n    min-width: 320px;\n}\n.managerpage .moreheight .titles img[data-v-48cad46f] {\n      width: 24px;\n      height: 24px;\n}\n", ""]);
// Exports
module.exports = exports;


/***/ }),

/***/ "./node_modules/vue-style-loader/index.js?!./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/views/home/hotmatchdetail.vue?vue&type=style&index=0&id=48cad46f&scoped=true&lang=scss":
/*!****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/vue-style-loader??ref--9-oneOf-1-0!./node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src??ref--9-oneOf-1-2!./node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader/lib??vue-loader-options!./src/views/home/hotmatchdetail.vue?vue&type=style&index=0&id=48cad46f&scoped=true&lang=scss ***!
  \****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// style-loader: Adds some css to the DOM by adding a <style> tag

// load the styles
var content = __webpack_require__(/*! !../../../node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!../../../node_modules/vue-loader/lib/loaders/stylePostLoader.js!../../../node_modules/postcss-loader/src??ref--9-oneOf-1-2!../../../node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!../../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../../node_modules/vue-loader/lib??vue-loader-options!./hotmatchdetail.vue?vue&type=style&index=0&id=48cad46f&scoped=true&lang=scss */ "./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/views/home/hotmatchdetail.vue?vue&type=style&index=0&id=48cad46f&scoped=true&lang=scss");
if(content.__esModule) content = content.default;
if(typeof content === 'string') content = [[module.i, content, '']];
if(content.locals) module.exports = content.locals;
// add the styles to the DOM
var add = __webpack_require__(/*! ../../../node_modules/vue-style-loader/lib/addStylesClient.js */ "./node_modules/vue-style-loader/lib/addStylesClient.js").default
var update = add("69523a95", content, false, {"sourceMap":false,"shadowMode":false});
// Hot Module Replacement
if(false) {}

/***/ }),

/***/ "./src/api/betting.js":
/*!****************************!*\
  !*** ./src/api/betting.js ***!
  \****************************/
/*! exports provided: JinbbHotMatch, JinbbMatchBet, JinbbMoneyPreset, GetJinbbMoneyPreset, JinbbMatchDetail, JinbbMatchList, JinbbLeagueList, JinbbResultList, JinbbDataOrderList, JinbbOrderCancel, JinbbOrderHistory, JinbbSportOrderList, JinbbSingleCreate, JinbbForm, JinbbMatchNum, GetBetAmount */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "JinbbHotMatch", function() { return JinbbHotMatch; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "JinbbMatchBet", function() { return JinbbMatchBet; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "JinbbMoneyPreset", function() { return JinbbMoneyPreset; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "GetJinbbMoneyPreset", function() { return GetJinbbMoneyPreset; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "JinbbMatchDetail", function() { return JinbbMatchDetail; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "JinbbMatchList", function() { return JinbbMatchList; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "JinbbLeagueList", function() { return JinbbLeagueList; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "JinbbResultList", function() { return JinbbResultList; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "JinbbDataOrderList", function() { return JinbbDataOrderList; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "JinbbOrderCancel", function() { return JinbbOrderCancel; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "JinbbOrderHistory", function() { return JinbbOrderHistory; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "JinbbSportOrderList", function() { return JinbbSportOrderList; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "JinbbSingleCreate", function() { return JinbbSingleCreate; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "JinbbForm", function() { return JinbbForm; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "JinbbMatchNum", function() { return JinbbMatchNum; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "GetBetAmount", function() { return GetBetAmount; });
/* harmony import */ var _index__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./index */ "./src/api/index.js");
/* harmony import */ var _utils_request__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/utils/request */ "./src/utils/request.js");

// axios

function JinbbHotMatch(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].JinbbHotMatch,
    method: 'get',
    data
  });
}
function JinbbMatchBet(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].JinbbMatchBet,
    method: 'get',
    data
  });
}
function JinbbMoneyPreset(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].JinbbMoneyPreset,
    method: 'post',
    data
  });
}
function GetJinbbMoneyPreset() {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].JinbbMoneyPreset,
    method: 'get'
  });
}
function JinbbMatchDetail(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].JinbbMatchDetail,
    method: 'get',
    data
  });
}
function JinbbMatchList(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].JinbbMatchList,
    method: 'get',
    data
  });
}
function JinbbLeagueList(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].JinbbLeagueList,
    method: 'get',
    data
  });
}
function JinbbResultList(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].JinbbResultList,
    method: 'get',
    data
  });
}
function JinbbDataOrderList(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].JinbbDataOrderList,
    method: 'get',
    data
  });
}
function JinbbOrderCancel(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].JinbbOrderCancel,
    method: 'get',
    data
  });
}
function JinbbOrderHistory(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].JinbbOrderHistory,
    method: 'get',
    data
  });
}
function JinbbSportOrderList(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].JinbbSportOrderList,
    method: 'get',
    data
  });
}
function JinbbSingleCreate(data, config) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].JinbbOrderSingleCreate,
    method: 'post',
    config,
    data
  });
}
function JinbbForm(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].JinbbForm,
    method: 'get',
    data,
    hideloading: true
  });
}
function JinbbMatchNum(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].JinbbMatchNum,
    method: 'get',
    data,
    hideloading: true
  });
}
function GetBetAmount(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].getBetAmount,
    method: 'get',
    data,
    hideloading: false
  });
}

/***/ }),

/***/ "./src/assets/img/errorclose.png":
/*!***************************************!*\
  !*** ./src/assets/img/errorclose.png ***!
  \***************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/errorclose.5ebc15c6.png";

/***/ }),

/***/ "./src/assets/img/lefticon.png":
/*!*************************************!*\
  !*** ./src/assets/img/lefticon.png ***!
  \*************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAB0AAAAyCAYAAACgadDsAAAAAXNSR0IArs4c6QAABAVJREFUWEe1mFvoVlUQxX+rsgtd6CZYiS/dKYsgsXpIDEQIJCgouwilRaWQhjc0wvKh7MUiLUqLrCSigkhIfaiMoBLMBxEMIcooiqggKy27OLH+7S9On2ef7zsX5/WcM+vMnpk1a7Y4DBYRAs4BTgR2SPq7COOHnVtETAReAOx/IbCpCNw5aERcDKwFrgAC+AaYLWlDL7pOQSPidGA9MLXv+A4CM4FXJR3oDDQixgFPAtdl8vUVMF3SR52ARsQZwCrghooCeQp4QNLe1qARcQLwqPMGHFEC6sp9E7hJko95pLoaWwJcCiwARpU4+gN4A7hX0s+tCykijgOWA/cBR2f+fFMC/LJ1n0aEo5qXQI8tAXSrfA5MlPRj//PaxxsRzpvL/zHg1BJA5+1j4GZJrthDrAnoncAK4LTMkW4H7pH0Sa5YaoFGxI3Ac4lTy3z+CkyuAqxVvRExBXCvnZuJ4AtglqQtg9phqEgTga8DLqgAnFfk1yrggaARcQnwDjA642hfIob1veZvFWlEjAeeBa7MONoLPAw8IcltMpRlI42IMcDLwDUZevsJeMicO2yElYwUEaekI70sQ5UHUtuskPT7UOEVXjok0jQxVgPXZ5z9BTwPzJfkfNa2/4EmAn8cmAEcU+LNgM7x0iKB10X9DzSJKTu8PTMxXCjWPY7Q+WxsI6ApwmVpROWcbQTulvR1Y7T0odKImgssAU7KOHw38elnbQFHaDAiPCncGtdWOFwmybOzE+sd74RUkSaDMnM+Pc5ekWQ10MqKhXQ1sAY4P+PxWxcR8LokV3Fj62+Zy61NgbMzHi2cb5X0fmPEfrZJbePcunXOyjj+BfCY21aX/nr+yhjpSOCWJJxPzgDvdjUDHzQBLiX8iDgKmAZ4hpa1kXXQDuA2SbvqHnXVlPGzWcDKCnnyKTBJ0vd1gCuHeEQcD5g4zFY5bfshcJck/8BQNoxy8NpgYJNDbm2wqPY6WCo5+/9kIGjvg4jwvuIF14VWZq+ldhrYw3VArXMfAe7ITCH/yEvAIknfVZ3z0KB2kga8C2t6xqk3NLPag2XrRLZPB1VCRPh43y7Ztnufup2c/+U5sVYr0kJ+x6aIzEzu6X770+oCeFrS/saFVPww0eWFacXIyVNPI6tFy9Pfit83irQQsdf+rYDvG8rMPH2/ZU6RLluBpuK6KN2oXJqRq95Pvelt6GT9T6AmjEnAM8B5mYh/SATjK52DrSMtAF8FvFfRw57FpsuNnYAWcuxqfhFwrsvME2lm16A+as9iXw2cmQFe1SloOmpfgrhwvJoUB4TF3b+DYRADNX0eEYt9Q5ZmsVlqMzBH0p7DCWrfFvC++nnLM1mSi6ndjdmgU0jrivt3Z3Hh+geIH0IhxAanBAAAAABJRU5ErkJggg=="

/***/ }),

/***/ "./src/assets/img/success.png":
/*!************************************!*\
  !*** ./src/assets/img/success.png ***!
  \************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = "data:image/png;base64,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"

/***/ }),

/***/ "./src/views/home/hotmatchdetail.vue":
/*!*******************************************!*\
  !*** ./src/views/home/hotmatchdetail.vue ***!
  \*******************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _hotmatchdetail_vue_vue_type_template_id_48cad46f_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./hotmatchdetail.vue?vue&type=template&id=48cad46f&scoped=true */ "./src/views/home/hotmatchdetail.vue?vue&type=template&id=48cad46f&scoped=true");
/* harmony import */ var _hotmatchdetail_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./hotmatchdetail.vue?vue&type=script&lang=js */ "./src/views/home/hotmatchdetail.vue?vue&type=script&lang=js");
/* empty/unused harmony star reexport *//* harmony import */ var _hotmatchdetail_vue_vue_type_style_index_0_id_48cad46f_scoped_true_lang_scss__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./hotmatchdetail.vue?vue&type=style&index=0&id=48cad46f&scoped=true&lang=scss */ "./src/views/home/hotmatchdetail.vue?vue&type=style&index=0&id=48cad46f&scoped=true&lang=scss");
/* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");






/* normalize component */

var component = Object(_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__["default"])(
  _hotmatchdetail_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"],
  _hotmatchdetail_vue_vue_type_template_id_48cad46f_scoped_true__WEBPACK_IMPORTED_MODULE_0__["render"],
  _hotmatchdetail_vue_vue_type_template_id_48cad46f_scoped_true__WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  "48cad46f",
  null
  
)

/* hot reload */
if (false) { var api; }
component.options.__file = "src/views/home/hotmatchdetail.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ "./src/views/home/hotmatchdetail.vue?vue&type=script&lang=js":
/*!*******************************************************************!*\
  !*** ./src/views/home/hotmatchdetail.vue?vue&type=script&lang=js ***!
  \*******************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_hotmatchdetail_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/cache-loader/dist/cjs.js??ref--13-0!../../../node_modules/babel-loader/lib!../../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../../node_modules/vue-loader/lib??vue-loader-options!./hotmatchdetail.vue?vue&type=script&lang=js */ "./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/views/home/hotmatchdetail.vue?vue&type=script&lang=js");
/* empty/unused harmony star reexport */ /* harmony default export */ __webpack_exports__["default"] = (_node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_hotmatchdetail_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ }),

/***/ "./src/views/home/hotmatchdetail.vue?vue&type=style&index=0&id=48cad46f&scoped=true&lang=scss":
/*!****************************************************************************************************!*\
  !*** ./src/views/home/hotmatchdetail.vue?vue&type=style&index=0&id=48cad46f&scoped=true&lang=scss ***!
  \****************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_hotmatchdetail_vue_vue_type_style_index_0_id_48cad46f_scoped_true_lang_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/vue-style-loader??ref--9-oneOf-1-0!../../../node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!../../../node_modules/vue-loader/lib/loaders/stylePostLoader.js!../../../node_modules/postcss-loader/src??ref--9-oneOf-1-2!../../../node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!../../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../../node_modules/vue-loader/lib??vue-loader-options!./hotmatchdetail.vue?vue&type=style&index=0&id=48cad46f&scoped=true&lang=scss */ "./node_modules/vue-style-loader/index.js?!./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/views/home/hotmatchdetail.vue?vue&type=style&index=0&id=48cad46f&scoped=true&lang=scss");
/* harmony import */ var _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_hotmatchdetail_vue_vue_type_style_index_0_id_48cad46f_scoped_true_lang_scss__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_hotmatchdetail_vue_vue_type_style_index_0_id_48cad46f_scoped_true_lang_scss__WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_hotmatchdetail_vue_vue_type_style_index_0_id_48cad46f_scoped_true_lang_scss__WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_hotmatchdetail_vue_vue_type_style_index_0_id_48cad46f_scoped_true_lang_scss__WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));


/***/ }),

/***/ "./src/views/home/hotmatchdetail.vue?vue&type=template&id=48cad46f&scoped=true":
/*!*************************************************************************************!*\
  !*** ./src/views/home/hotmatchdetail.vue?vue&type=template&id=48cad46f&scoped=true ***!
  \*************************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_cache_loader_dist_cjs_js_cacheDirectory_node_modules_cache_vue_loader_cacheIdentifier_caf44c8e_vue_loader_template_node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_hotmatchdetail_vue_vue_type_template_id_48cad46f_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/cache-loader/dist/cjs.js?{"cacheDirectory":"node_modules/.cache/vue-loader","cacheIdentifier":"caf44c8e-vue-loader-template"}!../../../node_modules/cache-loader/dist/cjs.js??ref--13-0!../../../node_modules/babel-loader/lib!../../../node_modules/vue-loader/lib/loaders/templateLoader.js??ref--6!../../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../../node_modules/vue-loader/lib??vue-loader-options!./hotmatchdetail.vue?vue&type=template&id=48cad46f&scoped=true */ "./node_modules/cache-loader/dist/cjs.js?{\"cacheDirectory\":\"node_modules/.cache/vue-loader\",\"cacheIdentifier\":\"caf44c8e-vue-loader-template\"}!./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/views/home/hotmatchdetail.vue?vue&type=template&id=48cad46f&scoped=true");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _node_modules_cache_loader_dist_cjs_js_cacheDirectory_node_modules_cache_vue_loader_cacheIdentifier_caf44c8e_vue_loader_template_node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_hotmatchdetail_vue_vue_type_template_id_48cad46f_scoped_true__WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _node_modules_cache_loader_dist_cjs_js_cacheDirectory_node_modules_cache_vue_loader_cacheIdentifier_caf44c8e_vue_loader_template_node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_hotmatchdetail_vue_vue_type_template_id_48cad46f_scoped_true__WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });



/***/ })

}]);
//# sourceMappingURL=43.undefined.1767527922963.js.map