(window["webpackJsonp"] = window["webpackJsonp"] || []).push([[26],{

/***/ "./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/components/TabBar.vue?vue&type=script&lang=js":
/*!**************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/babel-loader/lib!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader/lib??vue-loader-options!./src/components/TabBar.vue?vue&type=script&lang=js ***!
  \**************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ({
  name: 'TabBar',
  props: {
    defaultActive: {
      type: Number,
      default: 0
    },
    data: {
      type: Array,
      default: () => {
        return [];
      }
    }
  },
  data() {
    let newjson = this.isNewPage ? {
      10000: 'pinksthemestyles',
      30003: 'pinksthemestyles',
      30004: 'pinksthemestyles',
      11000: 'pinksthemestyles',
      30000: 'pinksthemestyles',
      30001: 'orangecolor',
      30005: 'orangecolor',
      11001: 'anunethemestyle',
      30002: 'greenthemecolor',
      10043: 'pinksthemestyles',
      10046: 'pinksthemestyles'
    } : {};
    return {
      active: this.defaultActive,
      themestylesMap: {
        10009: 'redthemestyles',
        10050: 'redthemestyles',
        10035: 'redrdcsthemestyles',
        10002: 'redthemestyles',
        10013: 'redthemestyles',
        10025: 'redthemestyles',
        10030: 'redthemestyles',
        10032: 'redthemestyles',
        10033: 'cfcthemestyles',
        10011: 'goldthemestyles',
        10014: 'goldthemestyles',
        10017: 'greenthemestyles',
        10039: 'greenthemestyles',
        10040: 'greenthemestyles',
        10018: 'goldthemestyles',
        10019: 'greenthemestyles',
        10045: 'redthemestyles',
        10038: 'redthemestyles',
        10047: 'darkthemestyles',
        ...newjson
      }
    };
  },
  methods: {
    handleChange(value) {
      this.$emit('change', value);
    },
    reflush() {
      this.$forceUpdate();
    }
  }
});

/***/ }),

/***/ "./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/views/layouts/index.vue?vue&type=script&lang=js":
/*!****************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/babel-loader/lib!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader/lib??vue-loader-options!./src/views/layouts/index.vue?vue&type=script&lang=js ***!
  \****************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var core_js_modules_es_array_push_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! core-js/modules/es.array.push.js */ "./node_modules/core-js/modules/es.array.push.js");
/* harmony import */ var core_js_modules_es_array_push_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_array_push_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var core_js_modules_es_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! core-js/modules/es.iterator.constructor.js */ "./node_modules/core-js/modules/es.iterator.constructor.js");
/* harmony import */ var core_js_modules_es_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var core_js_modules_es_iterator_filter_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! core-js/modules/es.iterator.filter.js */ "./node_modules/core-js/modules/es.iterator.filter.js");
/* harmony import */ var core_js_modules_es_iterator_filter_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_iterator_filter_js__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var core_js_modules_es_iterator_for_each_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! core-js/modules/es.iterator.for-each.js */ "./node_modules/core-js/modules/es.iterator.for-each.js");
/* harmony import */ var core_js_modules_es_iterator_for_each_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_iterator_for_each_js__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var core_js_modules_es_set_difference_v2_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! core-js/modules/es.set.difference.v2.js */ "./node_modules/core-js/modules/es.set.difference.v2.js");
/* harmony import */ var core_js_modules_es_set_difference_v2_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_set_difference_v2_js__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var core_js_modules_es_set_intersection_v2_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! core-js/modules/es.set.intersection.v2.js */ "./node_modules/core-js/modules/es.set.intersection.v2.js");
/* harmony import */ var core_js_modules_es_set_intersection_v2_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_set_intersection_v2_js__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var core_js_modules_es_set_is_disjoint_from_v2_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! core-js/modules/es.set.is-disjoint-from.v2.js */ "./node_modules/core-js/modules/es.set.is-disjoint-from.v2.js");
/* harmony import */ var core_js_modules_es_set_is_disjoint_from_v2_js__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_set_is_disjoint_from_v2_js__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var core_js_modules_es_set_is_subset_of_v2_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! core-js/modules/es.set.is-subset-of.v2.js */ "./node_modules/core-js/modules/es.set.is-subset-of.v2.js");
/* harmony import */ var core_js_modules_es_set_is_subset_of_v2_js__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_set_is_subset_of_v2_js__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var core_js_modules_es_set_is_superset_of_v2_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! core-js/modules/es.set.is-superset-of.v2.js */ "./node_modules/core-js/modules/es.set.is-superset-of.v2.js");
/* harmony import */ var core_js_modules_es_set_is_superset_of_v2_js__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_set_is_superset_of_v2_js__WEBPACK_IMPORTED_MODULE_8__);
/* harmony import */ var core_js_modules_es_set_symmetric_difference_v2_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! core-js/modules/es.set.symmetric-difference.v2.js */ "./node_modules/core-js/modules/es.set.symmetric-difference.v2.js");
/* harmony import */ var core_js_modules_es_set_symmetric_difference_v2_js__WEBPACK_IMPORTED_MODULE_9___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_set_symmetric_difference_v2_js__WEBPACK_IMPORTED_MODULE_9__);
/* harmony import */ var core_js_modules_es_set_union_v2_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! core-js/modules/es.set.union.v2.js */ "./node_modules/core-js/modules/es.set.union.v2.js");
/* harmony import */ var core_js_modules_es_set_union_v2_js__WEBPACK_IMPORTED_MODULE_10___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_set_union_v2_js__WEBPACK_IMPORTED_MODULE_10__);
/* harmony import */ var vuex__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! vuex */ "./node_modules/vuex/dist/vuex.esm.js");
/* harmony import */ var _api_home__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @/api/home */ "./src/api/home.js");
/* harmony import */ var _components_TabBar__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @/components/TabBar */ "./src/components/TabBar.vue");
/* harmony import */ var _assets_img_network_error_png__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @/assets/img/network_error.png */ "./src/assets/img/network_error.png");
/* harmony import */ var _assets_img_network_error_png__WEBPACK_IMPORTED_MODULE_14___default = /*#__PURE__*/__webpack_require__.n(_assets_img_network_error_png__WEBPACK_IMPORTED_MODULE_14__);
/* harmony import */ var _api_wallet__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @/api/wallet */ "./src/api/wallet.js");
















/* harmony default export */ __webpack_exports__["default"] = ({
  name: 'AppLayout',
  data() {
    return {
      network_error: (_assets_img_network_error_png__WEBPACK_IMPORTED_MODULE_14___default()),
      showUpdatesStatus: false,
      spbgColor: false,
      // transitionName: '',
      cachedViews: [],
      downloadData: {},
      ishowFooter: false,
      isHasUnreadNums: false,
      tabbars: [{
        title: this.$t('language.home'),
        to: {
          name: 'Page'
        },
        icon: 'home-o',
        active: this.isNewPage ? __webpack_require__(/*! @/assets/img/newPage/home.svg */ "./src/assets/img/newPage/home.svg") : __webpack_require__(/*! @/assets/img/tabbar/tab1.png */ "./src/assets/img/tabbar/tab1.png"),
        inactive: this.isNewPage ? __webpack_require__(/*! @/assets/img/newPage/home.svg */ "./src/assets/img/newPage/home.svg") : __webpack_require__(/*! @/assets/img/tabbar/tab1.png */ "./src/assets/img/tabbar/tab1.png"),
        // inactive: this.isNewPage
        //   ? require(`@/assets/img/newPage/${this.themeOprationIdList.includes(Number(this.$store.state.app.oprationId))? this.$store.state.app.oprationId+'/': '30000/'}home_active.png`)
        //   : require(`@/assets/img/${
        //       this.themeOprationIdList.includes(Number(this.$store.state.app.oprationId))
        //         ? `${this.$store.state.app.oprationId}`
        //         : 'tabbar'
        //     }/tab1_actived.png`),
        redDots: false,
        key: 0
      }, {
        title: this.$t('language.marketName'),
        to: {
          name: 'marketList'
        },
        icon: 'home-o',
        active: this.isNewPage ? __webpack_require__(/*! @/assets/img/newPage/zuqiu.svg */ "./src/assets/img/newPage/zuqiu.svg") : __webpack_require__(/*! @/assets/img/tabbar/tab2.png */ "./src/assets/img/tabbar/tab2.png"),
        inactive: this.isNewPage ? __webpack_require__(/*! @/assets/img/newPage/zuqiu.svg */ "./src/assets/img/newPage/zuqiu.svg") : __webpack_require__(/*! @/assets/img/tabbar/tab2.png */ "./src/assets/img/tabbar/tab2.png"),
        // inactive: this.isNewPage
        //   ? require(`@/assets/img/newPage/${this.themeOprationIdList.includes(Number(this.$store.state.app.oprationId))? this.$store.state.app.oprationId+'/': '30000/'}zuqiu_active.png`)
        //   : require(`@/assets/img/${
        //       this.themeOprationIdList.includes(Number(this.$store.state.app.oprationId))
        //         ? `${this.$store.state.app.oprationId}`
        //         : 'tabbar'
        //     }/tab1_actived.png`),
        redDots: false,
        key: 1
      }, {
        title: this.$t('language.onlineservice'),
        to: {
          name: 'service'
        },
        icon: 'service-o',
        active: this.isNewPage ? __webpack_require__(/*! @/assets/img/newPage/services.svg */ "./src/assets/img/newPage/services.svg") : __webpack_require__(/*! @/assets/img/tabbar/tab2.png */ "./src/assets/img/tabbar/tab2.png"),
        inactive: this.isNewPage ? __webpack_require__(/*! @/assets/img/newPage/services.svg */ "./src/assets/img/newPage/services.svg") : __webpack_require__(/*! @/assets/img/tabbar/tab2.png */ "./src/assets/img/tabbar/tab2.png"),
        // inactive: this.isNewPage
        //   ? require(`@/assets/img/newPage/${this.themeOprationIdList.includes(Number(this.$store.state.app.oprationId))? this.$store.state.app.oprationId+'/': '30000/'}home_active.png`)
        //   : require(`@/assets/img/${
        //       this.themeOprationIdList.includes(Number(this.$store.state.app.oprationId))
        //         ? `${this.$store.state.app.oprationId}`
        //         : 'tabbar'
        //     }/tab2_actived.png`),
        redDots: false,
        key: 2
      },
      // {
      //   title: this.$t('language.exchangepros'),
      //   to: {
      //     name: 'trade'
      //   },
      //   icon: 'fire-o',
      //   active: this.isNewPage ? require(`@/assets/img/newPage/home.png`) : require(`@/assets/img/tabbar/tab2.png`),
      //   inactive: this.isNewPage
      //     ? require(`@/assets/img/newPage/${this.themeOprationIdList.includes(Number(this.$store.state.app.oprationId))? this.$store.state.app.oprationId+'/': '30000/'}home_active.png`)
      //     : require(`@/assets/img/${
      //         this.themeOprationIdList.includes(Number(this.$store.state.app.oprationId))
      //           ? `${this.$store.state.app.oprationId}`
      //           : 'tabbar'
      //       }/tab2_actived.png`),
      //   redDots: false,
      //   key: 2
      // },
      // {
      //   title: this.$t('language.applists'),
      //   to: {
      //     name: 'application'
      //   },
      //   icon: 'chat-o',
      //   active: this.isNewPage
      //     ? require(`@/assets/img/newPage/applist.png`)
      //     : require(`@/assets/img/tabbar/tab3.png`),
      //   inactive: this.isNewPage
      //     ? require(`@/assets/img/newPage/${this.themeOprationIdList.includes(Number(this.$store.state.app.oprationId))? this.$store.state.app.oprationId+'/': '30000/'}applist_active.png`)
      //     : require(`@/assets/img/${
      //         this.themeOprationIdList.includes(Number(this.$store.state.app.oprationId))
      //           ? `${this.$store.state.app.oprationId}`
      //           : 'tabbar'
      //       }/tab3_actived.png`),
      //   redDots: false,
      //   key: 3
      // },
      {
        title: this.$t('language.historyeconic'),
        to: {
          name: 'historylists'
        },
        icon: 'user-o',
        active: this.isNewPage ? __webpack_require__(/*! @/assets/img/newPage/zhangdan.svg */ "./src/assets/img/newPage/zhangdan.svg") : __webpack_require__(/*! @/assets/img/tabbar/tab4.png */ "./src/assets/img/tabbar/tab4.png"),
        inactive: this.isNewPage ? __webpack_require__(/*! @/assets/img/newPage/zhangdan.svg */ "./src/assets/img/newPage/zhangdan.svg") : __webpack_require__(/*! @/assets/img/tabbar/tab4.png */ "./src/assets/img/tabbar/tab4.png"),
        // inactive: this.isNewPage
        //   ? require(`@/assets/img/newPage/${this.themeOprationIdList.includes(Number(this.$store.state.app.oprationId))? this.$store.state.app.oprationId+'/': '30000/'}zhangdan_active.png`)
        //   : require(`@/assets/img/${
        //       this.themeOprationIdList.includes(Number(this.$store.state.app.oprationId))
        //         ? `${this.$store.state.app.oprationId}`
        //         : 'tabbar'
        //     }/tab4_actived.png`),
        redDots: false,
        key: 4
      }, {
        title: this.$t('language.minesName'),
        to: {
          name: this.isNewPage ? 'minePage' : 'mine'
        },
        icon: 'mine-o',
        active: this.isNewPage ? __webpack_require__(/*! @/assets/img/newPage/mine.svg */ "./src/assets/img/newPage/mine.svg") : __webpack_require__(/*! @/assets/img/tabbar/tab5.png */ "./src/assets/img/tabbar/tab5.png"),
        inactive: this.isNewPage ? __webpack_require__(/*! @/assets/img/newPage/mine.svg */ "./src/assets/img/newPage/mine.svg") : __webpack_require__(/*! @/assets/img/tabbar/tab5.png */ "./src/assets/img/tabbar/tab5.png"),
        // inactive: this.isNewPage
        //   ? require(`@/assets/img/newPage/${this.themeOprationIdList.includes(Number(this.$store.state.app.oprationId))? this.$store.state.app.oprationId+'/': '30000/'}mine_active.png`)
        //   : require(`@/assets/img/${
        //       this.themeOprationIdList.includes(Number(this.$store.state.app.oprationId))
        //         ? `${this.$store.state.app.oprationId}`
        //         : 'tabbar'
        //     }/tab5_actived.png`),
        redDots: false,
        key: 5
      }],
      authList: [],
      platformProjectStatusData: {},
      showFooter: false,
      unFinishOrderList: []
    };
  },
  components: {
    Footer: _components_TabBar__WEBPACK_IMPORTED_MODULE_13__["default"]
  },
  watch: {
    $route(to, from) {
      const keepaliveList = ['MineCustomer', 'tutorisalswithdrawl', 'tutorisalsoutwithdrawal', 'tutorisalsouttrans', 'tutorisalsprotocol', 'tutorisalsviraturl', 'mineopinion', 'feedbacklist', 'feedbackdetail', 'recorddetail', 'bettingSunmmary', 'addbankcard', 'addsizicard', 'agentList', 'depositdetail', 'vituraldetail', 'matchResult', 'SportDetails', 'League', 'Champion', 'newSports', 'Tranfer', 'StringBets', 'gameslist'];
      const token = $getItem('token');
      const defaultKeepAliveList = [];
      if (to.meta.keepAlive) {
        if (!this.cachedViews.includes(to.name)) {
          this.cachedViews.push(to.name);
        }
      } else {
        if (!this.cachedViews.includes(from.name) && from.meta.keepAlive) {
          this.cachedViews.push(from.name);
        }
      }
      const cachedViews = this.cachedViews.filter(x => {
        return !defaultKeepAliveList.includes(x);
      });
      this.cachedViews = [...defaultKeepAliveList, ...cachedViews];
      this.updateTransition({
        to,
        from
      });
      $setItem('cachedViews', JSON.stringify(this.cachedViews));
      this.ishowFooter = to.meta.footer;
      if (this.$route.path.includes('home') || this.$route.path.includes('mine') || this.$route.path.includes('trade') || this.$route.path.includes('application') || this.$route.path.includes('historylists') || this.$route.path.includes('marketList') || this.$route.path.includes('vips')) {
        if (token) {
          this.getUnFinishOrder();
        }
      }
    }
  },
  computed: {
    ...Object(vuex__WEBPACK_IMPORTED_MODULE_11__["mapGetters"])(['oprationId']),
    ...Object(vuex__WEBPACK_IMPORTED_MODULE_11__["mapState"])('slide', ['transition', 'pageStack']),
    transitionName() {
      return this.transition; // 动态返回 slide-left/slide-right
    },
    cachedViewsConcatedTransionViews() {
      return [...new Set([...(this.cachedViews || []), ...(this.pageStack || [])])];
    }
  },
  beforeRouteEnter(to, from, next) {
    next(vm => {
      let LoadingChunkPath = window.sessionStorage.getItem('LoadingChunkPath');
      if (LoadingChunkPath) {
        vm.$router.push(LoadingChunkPath);
        setTimeout(() => {
          let LoadingChunkPath = window.sessionStorage.getItem('LoadingChunkPath');
          let LoadingChunk = window.sessionStorage.getItem('LoadingChunk');
          if (LoadingChunkPath || LoadingChunk) {
            window.sessionStorage.removeItem('LoadingChunkPath');
            window.sessionStorage.removeItem('LoadingChunk');
          }
        }, 100);
      }
      vm.ishowFooter = to.meta.footer;
    });
  },
  created() {
    this.ishowFooter = this.$route.meta.footer;
  },
  mounted() {
    const that = this;
    const token = $getItem('token');
    const defaultKeepAliveList = [];
    window.addEventListener('offline', () => {
      // 网络由正常常到异常时触发
      sessionStorage.locationUrl = window.location.href;
      this.$router.replace('/noNetWork');
      this.$toast(this.$t('language.netUseError'));
    });
    window.addEventListener('online', () => {
      window.location.href = sessionStorage.locationUrl;
      this.$toast(this.$t('language.netWorkRestore'));
    });
    if (token) {
      const cachedViews = $getItem('cachedViews') && JSON.parse($getItem('cachedViews')) || [];
      this.cachedViews = [...cachedViews, ...defaultKeepAliveList];
      if (this.isFetchOrderTernal) {
        const timerMapData = $getItem('timerMapData') && JSON.parse($getItem('timerMapData')) || {};
        Object.keys(timerMapData).length && Object.keys(timerMapData).forEach(item => {
          timerMapData[`${item}`] = setInterval(() => {
            that.depositeOrderStatusHandle(item);
          }, 10000);
        });
        $setItem('timerMapData', JSON.stringify(timerMapData));
        this.$store.commit('SET_TIMER_MAP_DATA', timerMapData);
      }
      if (this.$route.path.includes('home') || this.$route.path.includes('mine') || this.$route.path.includes('trade') || this.$route.path.includes('application') || this.$route.path.includes('historylists') || this.$route.path.includes('marketList') || this.$route.path.includes('vips')) {
        this.getUnFinishOrder();
      }
    }
    const needUpdatesPlateform = [10033, 10017];
    const userAgent = window.navigator.userAgent;
    if (userAgent.includes('ua_Android') && !userAgent.includes('needforceupdate') && needUpdatesPlateform.includes(this.oprationId)) {
      this.getAppUrl();
    }
  },
  methods: {
    ...Object(vuex__WEBPACK_IMPORTED_MODULE_11__["mapActions"])("slide", ["updateTransition"]),
    getAppUrl() {
      Object(_api_home__WEBPACK_IMPORTED_MODULE_12__["downlOADAPP"])().then(res => {
        if (res.data.code == 0) {
          this.downloadData = res.data.data || {};
          this.showUpdatesStatus = true;
        }
      });
    },
    needUpdates() {
      const userAgent = window.navigator.userAgent;
      if (userAgent.includes('ua_Android') && !userAgent.includes('needforceupdate')) {
        window.yyJavaScript.browserWeb(this.downloadData.appDownloadUrl);
      }
    },
    cancelhandle() {
      this.showUpdatesStatus = false;
    },
    getUnFinishOrder() {
      Object(_api_wallet__WEBPACK_IMPORTED_MODULE_15__["unFinishOrder"])().then(res => {
        if (res.data.code == 0) {
          this.unFinishOrderList = res.data.data;
          if (this.unFinishOrderList.length) {
            this.tabbars[4].redDots = true;
          } else {
            this.tabbars[4].redDots = false;
          }
        }
      });
    },
    getConfigsHandle() {
      Object(_api_wallet__WEBPACK_IMPORTED_MODULE_15__["getConfigs"])().then(res => {
        if (res.data.code == 0) {
          document.title = res.data.data && res.data.data.systemName || 'Reflex';
        }
      });
    },
    refreshPageHandle() {
      window.location.reload();
    },
    saveBetSucessToStorage() {
      let orderStatusTimer = $getItem('orderStatusTimer') || null;
      if (orderStatusTimer) {
        clearInterval(orderStatusTimer);
        $setItem('orderStatusTimer', null);
      }
      orderStatusTimer = setInterval(() => {
        this.intervalJinbbOrderStatus();
      }, 60000);
      $setItem('orderStatusTimer', orderStatusTimer);
    },
    random(max, min = 0) {
      return parseInt(Math.random() * (max - min + 1) + min);
    },
    depositeOrderStatusHandle(orderNo) {
      const token = $getItem('token');
      if (!token) {
        this.getClearInter(orderNo);
        return;
      }
      Object(_api_wallet__WEBPACK_IMPORTED_MODULE_15__["depositeOrderStatus"])({
        orderNo
      }).then(res => {
        if (res.data.code == 0) {
          if (res.data.data.status == 1) {
            if (this.$route.name !== 'gamePage') {
              this.$toast(this.$t('language.depositOrderGet', {
                profixs: this.currencyType,
                depositeMoney: this.toDecimal2(res.data.data.amount)
              }));
            }
            this.getClearInter(orderNo);
          }
          if (res.data.data.status == 2 || res.data.data.status == 3) {
            if (this.$route.name !== 'gamePage') {
              this.$toast(this.$t('language.depositOrderFail'));
            }
            this.getClearInter(orderNo);
          }
        } else {
          this.getClearInter(orderNo);
        }
      });
    },
    toDecimal2(x) {
      if (!x) {
        return '0.00';
      }
      var f = Math.round(x * 100) / 100;
      var s = f.toString();
      var rs = s.indexOf('.');
      if (rs < 0) {
        rs = s.length;
        s += '.';
      }
      while (s.length <= rs + 2) {
        s += '0';
      }
      return s;
    },
    getClearInter(orderNo) {
      const timerMapData = $getItem('timerMapData') && JSON.parse($getItem('timerMapData')) || {};
      clearInterval(timerMapData[`${orderNo}`]);
      delete timerMapData[`${orderNo}`];
      $setItem('timerMapData', JSON.stringify(timerMapData));
      this.$store.commit('SET_TIMER_MAP_DATA', timerMapData);
    }
  }
});

/***/ }),

/***/ "./node_modules/cache-loader/dist/cjs.js?{\"cacheDirectory\":\"node_modules/.cache/vue-loader\",\"cacheIdentifier\":\"caf44c8e-vue-loader-template\"}!./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/components/TabBar.vue?vue&type=template&id=42921124&scoped=true":
/*!*********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/cache-loader/dist/cjs.js?{"cacheDirectory":"node_modules/.cache/vue-loader","cacheIdentifier":"caf44c8e-vue-loader-template"}!./node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/babel-loader/lib!./node_modules/vue-loader/lib/loaders/templateLoader.js??ref--6!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader/lib??vue-loader-options!./src/components/TabBar.vue?vue&type=template&id=42921124&scoped=true ***!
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
    class: ["tabbar-customer", !_vm.isNewPage ? "hasradius" : "", _vm.themestylesMap[_vm.$store.state.app.oprationId] && _vm.themestylesMap[_vm.$store.state.app.oprationId] || ""]
  }, [_c("van-tabbar", {
    attrs: {
      route: ""
    },
    on: {
      change: _vm.handleChange
    },
    model: {
      value: _vm.active,
      callback: function ($$v) {
        _vm.active = $$v;
      },
      expression: "active"
    }
  }, _vm._l(_vm.data, function (item) {
    return _c("van-tabbar-item", {
      key: item.key,
      attrs: {
        to: item.to,
        icon: item.icon,
        dot: item.redDots
      },
      scopedSlots: _vm._u([{
        key: "icon",
        fn: function (props) {
          return [_c("img", {
            staticClass: "imgfilterdark",
            attrs: {
              src: props.active ? item.inactive : item.active
            }
          })];
        }
      }], null, true)
    }, [_c("span", [_vm._v(_vm._s(item.title))])]);
  }), 1)], 1);
};
var staticRenderFns = [];
render._withStripped = true;


/***/ }),

/***/ "./node_modules/cache-loader/dist/cjs.js?{\"cacheDirectory\":\"node_modules/.cache/vue-loader\",\"cacheIdentifier\":\"caf44c8e-vue-loader-template\"}!./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/views/layouts/index.vue?vue&type=template&id=7a70d022&scoped=true":
/*!***********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/cache-loader/dist/cjs.js?{"cacheDirectory":"node_modules/.cache/vue-loader","cacheIdentifier":"caf44c8e-vue-loader-template"}!./node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/babel-loader/lib!./node_modules/vue-loader/lib/loaders/templateLoader.js??ref--6!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader/lib??vue-loader-options!./src/views/layouts/index.vue?vue&type=template&id=7a70d022&scoped=true ***!
  \***********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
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
    class: ["app-container", _vm.$route.path.includes("downloadApp") ? "hasblacks" : ""]
  }, [_c("div", {
    staticClass: "layout-content",
    style: {
      height: ["service", "aboutus", "rules"].includes(_vm.$route.name) ? "var(--window-height)  !important" : "calc(var(--window-height) - 50px) !important",
      bottom: ["service", "aboutus", "rules"].includes(_vm.$route.name) ? "0 !important" : "50px !important"
    }
  }, [_c("keep-alive", {
    attrs: {
      include: _vm.cachedViewsConcatedTransionViews
    }
  }, [_c("router-view")], 1)], 1), _vm.ishowFooter ? _c("div", {
    staticClass: "layout-footer"
  }, [_c("Footer", {
    attrs: {
      data: _vm.tabbars
    }
  })], 1) : _vm._e(), _c("van-popup", {
    staticClass: "transbag",
    attrs: {
      "close-on-click-overlay": false
    },
    model: {
      value: _vm.showUpdatesStatus,
      callback: function ($$v) {
        _vm.showUpdatesStatus = $$v;
      },
      expression: "showUpdatesStatus"
    }
  }, [_c("div", {
    staticClass: "updatecontent"
  }, [_c("div", {
    staticClass: "headimg"
  }, [_c("img", {
    staticClass: "imgstyles",
    attrs: {
      src: __webpack_require__(/*! @/assets/img/updatehead.png */ "./src/assets/img/updatehead.png"),
      alt: ""
    }
  }), _c("div", {
    staticClass: "rightfonts"
  }, [_vm._v(_vm._s(_vm.$t("language.iukhbjksa")))])]), _c("div", {
    staticClass: "contents"
  }, [_c("div", {
    staticClass: "somefonts"
  }, [_c("p", [_vm._v("1." + _vm._s(_vm.$t("language.yhtrgefs")))]), _c("p", [_vm._v("2." + _vm._s(_vm.$t("language.qwefghjhgngbfvc")))])]), _c("div", {
    staticClass: "btns",
    on: {
      click: _vm.needUpdates
    }
  }, [_vm._v(_vm._s(_vm.$t("language.kyitmjrynetbrfd")))]), _c("div", {
    staticClass: "btnscancel",
    on: {
      click: _vm.cancelhandle
    }
  }, [_vm._v(_vm._s(_vm.$t("language.scdemeyhn")))])])])])], 1);
};
var staticRenderFns = [];
render._withStripped = true;


/***/ }),

/***/ "./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/components/TabBar.vue?vue&type=style&index=0&id=42921124&lang=scss&scoped=true":
/*!******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src??ref--9-oneOf-1-2!./node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader/lib??vue-loader-options!./src/components/TabBar.vue?vue&type=style&index=0&id=42921124&lang=scss&scoped=true ***!
  \******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// Imports
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
exports = ___CSS_LOADER_API_IMPORT___(false);
// Module
exports.push([module.i, ".tabbar-customer .van-tabbar[data-v-42921124] {\n  height: 55px;\n  background: #262834;\n  border: unset;\n  box-shadow: 0 0 6px rgba(0, 0, 0, 0.2);\n}\n.tabbar-customer .van-tabbar--fixed[data-v-42921124] {\n  z-index: 10;\n}\n.tabbar-customer[data-v-42921124] .van-tabbar-item__text {\n  color: rgba(255, 255, 255, 0.8);\n  text-overflow: ellipsis;\n  overflow: hidden;\n  white-space: nowrap;\n  max-width: 70px;\n  font-size: 12px;\n  font-weight: 500;\n  margin-top: 4px;\n  transition: all 0.2s ease;\n}\n.tabbar-customer[data-v-42921124] .van-tabbar-item {\n  text-align: center;\n  background: transparent;\n  transition: all 0.2s ease;\n}\n.tabbar-customer[data-v-42921124] .van-tabbar-item--active .van-tabbar-item__text {\n  color: #ffffff;\n  font-weight: 600;\n}\n.tabbar-customer[data-v-42921124] .van-tabbar-item__icon {\n  width: 24px;\n  height: 24px;\n  filter: brightness(0) invert(1);\n  opacity: 0.8;\n  transition: all 0.2s ease;\n}\n.tabbar-customer[data-v-42921124] .van-tabbar-item--active .van-tabbar-item__icon {\n  opacity: 1;\n  transform: scale(1.1);\n}\n.tabbar-customer[data-v-42921124] .van-info--dot {\n  margin-top: 0 !important;\n}\n.hasradius .van-tabbar[data-v-42921124] {\n  border-radius: 25px 25px 0 0;\n  box-shadow: 0px -4px 20px rgba(240, 30, 40, 0.3), 0px -1px 0px rgba(255, 255, 255, 0.1);\n}\nh3[data-v-42921124] {\n  margin: 40px 0 0;\n}\nul[data-v-42921124] {\n  list-style-type: none;\n  padding: 0;\n}\nli[data-v-42921124] {\n  display: inline-block;\n  margin: 0 10px;\n}\na[data-v-42921124] {\n  color: #42b983;\n}\n.redrdcsthemestyles[data-v-42921124] .van-tabbar-item--active .van-tabbar-item__text {\n  color: #ffffff !important;\n  font-weight: 600 !important;\n}\n.redthemestyles[data-v-42921124] .van-tabbar-item--active .van-tabbar-item__text {\n  color: #ffffff !important;\n  font-weight: 600 !important;\n}\n.goldthemestyles[data-v-42921124] .van-tabbar-item--active .van-tabbar-item__text {\n  color: #ffffff !important;\n  font-weight: 600 !important;\n}\n.goldthemestyles[data-v-42921124] .van-tabbar {\n  box-shadow: 0px -4px 20px rgba(240, 145, 28, 0.3) !important;\n}\n.greenthemestyles[data-v-42921124] .van-tabbar-item--active .van-tabbar-item__text {\n  color: #ffffff !important;\n  font-weight: 600 !important;\n}\n.greenthemestyles[data-v-42921124] .van-tabbar {\n  box-shadow: 0px -4px 20px rgba(99, 170, 85, 0.3) !important;\n}\n.cfcthemestyles[data-v-42921124] .van-tabbar-item--active .van-tabbar-item__text {\n  color: #ffffff !important;\n  font-weight: 600 !important;\n}\n.cfcthemestyles[data-v-42921124] .van-tabbar {\n  box-shadow: 0px -4px 20px rgba(24, 42, 125, 0.3) !important;\n}\n.pinksthemestyles[data-v-42921124] .van-tabbar-item--active .van-tabbar-item__text {\n  color: #ffffff !important;\n  font-weight: 600 !important;\n}\n.pinksthemestyles[data-v-42921124] .van-tabbar {\n  box-shadow: 0px -4px 20px rgba(93, 62, 225, 0.3) !important;\n}\n.darkthemestyles[data-v-42921124] .van-tabbar-item--active .van-tabbar-item__text {\n  color: #ffffff !important;\n  font-weight: 600 !important;\n}\n.darkthemestyles[data-v-42921124] .van-tabbar {\n  box-shadow: 0px -4px 20px rgba(153, 153, 153, 0.3) !important;\n}\n.orangecolor[data-v-42921124] .van-tabbar-item--active .van-tabbar-item__text {\n  color: #ffffff !important;\n  font-weight: 600 !important;\n}\n.orangecolor[data-v-42921124] .van-tabbar {\n  box-shadow: 0px -4px 20px rgba(239, 200, 68, 0.3) !important;\n}\n.anunethemestyle[data-v-42921124] .van-tabbar-item--active .van-tabbar-item__text {\n  color: #ffffff !important;\n  font-weight: 600 !important;\n}\n.anunethemestyle[data-v-42921124] .van-tabbar {\n  box-shadow: 0px -4px 20px rgba(19, 49, 147, 0.3) !important;\n}\n.greenthemecolor[data-v-42921124] .van-tabbar-item--active .van-tabbar-item__text {\n  color: #ffffff !important;\n  font-weight: 600 !important;\n}\n.greenthemecolor[data-v-42921124] .van-tabbar {\n  box-shadow: 0px -4px 20px rgba(188, 224, 209, 0.3) !important;\n}\n[class*=van-hairline][data-v-42921124]::after {\n  border: unset;\n}\n.redthemestyles[data-v-42921124] {\n  box-shadow: none !important;\n}\n", ""]);
// Exports
module.exports = exports;


/***/ }),

/***/ "./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/views/layouts/index.vue?vue&type=style&index=0&id=7a70d022&lang=scss&scoped=true":
/*!********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src??ref--9-oneOf-1-2!./node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader/lib??vue-loader-options!./src/views/layouts/index.vue?vue&type=style&index=0&id=7a70d022&lang=scss&scoped=true ***!
  \********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// Imports
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
var ___CSS_LOADER_GET_URL_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/getUrl.js */ "./node_modules/css-loader/dist/runtime/getUrl.js");
var ___CSS_LOADER_URL_IMPORT_0___ = __webpack_require__(/*! ../../assets/img/download/dmodals.png */ "./src/assets/img/download/dmodals.png");
exports = ___CSS_LOADER_API_IMPORT___(false);
var ___CSS_LOADER_URL_REPLACEMENT_0___ = ___CSS_LOADER_GET_URL_IMPORT___(___CSS_LOADER_URL_IMPORT_0___);
// Module
exports.push([module.i, ".layout-content > div[data-v-7a70d022] {\n  height: 100%;\n  overflow: auto;\n}\n.layout-content[data-v-7a70d022] {\n  width: 100vw;\n  height: calc(var(--window-height)  - env(safe-area-inset-bottom)) !important;\n  left: 0;\n  top: 0;\n  bottom: 9vh;\n  position: absolute;\n}\n.layout-footer[data-v-7a70d022] {\n  width: 100vw;\n  height: 9vh;\n  left: 0;\n  top: auto;\n  bottom: 0;\n  position: absolute;\n}\n.slide-left-enter-active[data-v-7a70d022],\n.slide-left-leave-active[data-v-7a70d022],\n.slide-right-enter-active[data-v-7a70d022],\n.slide-right-leave-active[data-v-7a70d022] {\n  transition: transform 0.5s ease, opacity 0.5s ease;\n  position: absolute;\n  will-change: transform;\n}\n.slide-left-enter[data-v-7a70d022] {\n  transform: translateX(100%);\n  opacity: 0;\n}\n.slide-left-leave-to[data-v-7a70d022] {\n  transform: translateX(-30%);\n  opacity: 0;\n}\n.slide-right-enter[data-v-7a70d022] {\n  transform: translateX(-100%);\n  opacity: 0;\n}\n.slide-right-leave-to[data-v-7a70d022] {\n  transform: translateX(30%);\n  opacity: 0;\n}\n.transbag[data-v-7a70d022] {\n  background: #fff;\n}\n.updatecontent[data-v-7a70d022] {\n  width: 300px;\n  height: 400px;\n}\n.updatecontent .headimg[data-v-7a70d022] {\n    position: relative;\n    width: 100%;\n}\n.updatecontent .headimg img.imgstyles[data-v-7a70d022] {\n      width: 100%;\n}\n.updatecontent .headimg .rightfonts[data-v-7a70d022] {\n      position: absolute;\n      right: 0;\n      top: 50%;\n      font-size: 16px;\n      color: #fff;\n      padding-right: 20px;\n}\n.updatecontent .contents[data-v-7a70d022] {\n    width: 100%;\n    height: 260px;\n    background: #fff;\n    margin-top: -10px;\n    padding: 0 20px;\n    padding-top: 40px;\n    box-sizing: border-box;\n    border-radius: 0 0 4px 4px;\n}\n.updatecontent .contents .somefonts[data-v-7a70d022] {\n      height: 120px;\n      font-size: 14px;\n}\n.updatecontent .contents .btns[data-v-7a70d022] {\n      width: 60%;\n      height: 40px;\n      text-align: center;\n      margin: 0 auto;\n      background: #5667fe;\n      color: #fff;\n      border-radius: 6px;\n      line-height: 40px;\n}\n.updatecontent .contents .btnscancel[data-v-7a70d022] {\n      text-align: center;\n      height: 40px;\n      line-height: 40px;\n      color: #999;\n      margin-top: 5px;\n}\n.hasblacks[data-v-7a70d022] {\n  background-image: url(" + ___CSS_LOADER_URL_REPLACEMENT_0___ + ") !important;\n  background-repeat: no-repeat;\n  background-size: 100% 100%;\n  background-position: center;\n}\n", ""]);
// Exports
module.exports = exports;


/***/ }),

/***/ "./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/views/layouts/index.vue?vue&type=style&index=1&id=7a70d022&lang=scss":
/*!********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src??ref--9-oneOf-1-2!./node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader/lib??vue-loader-options!./src/views/layouts/index.vue?vue&type=style&index=1&id=7a70d022&lang=scss ***!
  \********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// Imports
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
exports = ___CSS_LOADER_API_IMPORT___(false);
// Module
exports.push([module.i, "#app::after {\n  display: none;\n}\n", ""]);
// Exports
module.exports = exports;


/***/ }),

/***/ "./node_modules/vue-style-loader/index.js?!./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/components/TabBar.vue?vue&type=style&index=0&id=42921124&lang=scss&scoped=true":
/*!********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/vue-style-loader??ref--9-oneOf-1-0!./node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src??ref--9-oneOf-1-2!./node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader/lib??vue-loader-options!./src/components/TabBar.vue?vue&type=style&index=0&id=42921124&lang=scss&scoped=true ***!
  \********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// style-loader: Adds some css to the DOM by adding a <style> tag

// load the styles
var content = __webpack_require__(/*! !../../node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!../../node_modules/vue-loader/lib/loaders/stylePostLoader.js!../../node_modules/postcss-loader/src??ref--9-oneOf-1-2!../../node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../node_modules/vue-loader/lib??vue-loader-options!./TabBar.vue?vue&type=style&index=0&id=42921124&lang=scss&scoped=true */ "./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/components/TabBar.vue?vue&type=style&index=0&id=42921124&lang=scss&scoped=true");
if(content.__esModule) content = content.default;
if(typeof content === 'string') content = [[module.i, content, '']];
if(content.locals) module.exports = content.locals;
// add the styles to the DOM
var add = __webpack_require__(/*! ../../node_modules/vue-style-loader/lib/addStylesClient.js */ "./node_modules/vue-style-loader/lib/addStylesClient.js").default
var update = add("43715d82", content, false, {"sourceMap":false,"shadowMode":false});
// Hot Module Replacement
if(false) {}

/***/ }),

/***/ "./node_modules/vue-style-loader/index.js?!./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/views/layouts/index.vue?vue&type=style&index=0&id=7a70d022&lang=scss&scoped=true":
/*!**********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/vue-style-loader??ref--9-oneOf-1-0!./node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src??ref--9-oneOf-1-2!./node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader/lib??vue-loader-options!./src/views/layouts/index.vue?vue&type=style&index=0&id=7a70d022&lang=scss&scoped=true ***!
  \**********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// style-loader: Adds some css to the DOM by adding a <style> tag

// load the styles
var content = __webpack_require__(/*! !../../../node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!../../../node_modules/vue-loader/lib/loaders/stylePostLoader.js!../../../node_modules/postcss-loader/src??ref--9-oneOf-1-2!../../../node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!../../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../../node_modules/vue-loader/lib??vue-loader-options!./index.vue?vue&type=style&index=0&id=7a70d022&lang=scss&scoped=true */ "./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/views/layouts/index.vue?vue&type=style&index=0&id=7a70d022&lang=scss&scoped=true");
if(content.__esModule) content = content.default;
if(typeof content === 'string') content = [[module.i, content, '']];
if(content.locals) module.exports = content.locals;
// add the styles to the DOM
var add = __webpack_require__(/*! ../../../node_modules/vue-style-loader/lib/addStylesClient.js */ "./node_modules/vue-style-loader/lib/addStylesClient.js").default
var update = add("128417f6", content, false, {"sourceMap":false,"shadowMode":false});
// Hot Module Replacement
if(false) {}

/***/ }),

/***/ "./node_modules/vue-style-loader/index.js?!./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/views/layouts/index.vue?vue&type=style&index=1&id=7a70d022&lang=scss":
/*!**********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/vue-style-loader??ref--9-oneOf-1-0!./node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src??ref--9-oneOf-1-2!./node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader/lib??vue-loader-options!./src/views/layouts/index.vue?vue&type=style&index=1&id=7a70d022&lang=scss ***!
  \**********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// style-loader: Adds some css to the DOM by adding a <style> tag

// load the styles
var content = __webpack_require__(/*! !../../../node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!../../../node_modules/vue-loader/lib/loaders/stylePostLoader.js!../../../node_modules/postcss-loader/src??ref--9-oneOf-1-2!../../../node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!../../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../../node_modules/vue-loader/lib??vue-loader-options!./index.vue?vue&type=style&index=1&id=7a70d022&lang=scss */ "./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/views/layouts/index.vue?vue&type=style&index=1&id=7a70d022&lang=scss");
if(content.__esModule) content = content.default;
if(typeof content === 'string') content = [[module.i, content, '']];
if(content.locals) module.exports = content.locals;
// add the styles to the DOM
var add = __webpack_require__(/*! ../../../node_modules/vue-style-loader/lib/addStylesClient.js */ "./node_modules/vue-style-loader/lib/addStylesClient.js").default
var update = add("20cea5e2", content, false, {"sourceMap":false,"shadowMode":false});
// Hot Module Replacement
if(false) {}

/***/ }),

/***/ "./src/assets/img/download/dmodals.png":
/*!*********************************************!*\
  !*** ./src/assets/img/download/dmodals.png ***!
  \*********************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/dmodals.39de8d02.png";

/***/ }),

/***/ "./src/assets/img/newPage/home.svg":
/*!*****************************************!*\
  !*** ./src/assets/img/newPage/home.svg ***!
  \*****************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/home.77ae7811.svg";

/***/ }),

/***/ "./src/assets/img/newPage/mine.svg":
/*!*****************************************!*\
  !*** ./src/assets/img/newPage/mine.svg ***!
  \*****************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/mine.f36c019d.svg";

/***/ }),

/***/ "./src/assets/img/newPage/services.svg":
/*!*********************************************!*\
  !*** ./src/assets/img/newPage/services.svg ***!
  \*********************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/services.c677720d.svg";

/***/ }),

/***/ "./src/assets/img/newPage/zhangdan.svg":
/*!*********************************************!*\
  !*** ./src/assets/img/newPage/zhangdan.svg ***!
  \*********************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/zhangdan.ecfffece.svg";

/***/ }),

/***/ "./src/assets/img/newPage/zuqiu.svg":
/*!******************************************!*\
  !*** ./src/assets/img/newPage/zuqiu.svg ***!
  \******************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/zuqiu.38719fc4.svg";

/***/ }),

/***/ "./src/assets/img/tabbar/tab1.png":
/*!****************************************!*\
  !*** ./src/assets/img/tabbar/tab1.png ***!
  \****************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/tab1.bfd1638c.png";

/***/ }),

/***/ "./src/assets/img/tabbar/tab2.png":
/*!****************************************!*\
  !*** ./src/assets/img/tabbar/tab2.png ***!
  \****************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = "data:image/png;base64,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"

/***/ }),

/***/ "./src/assets/img/tabbar/tab4.png":
/*!****************************************!*\
  !*** ./src/assets/img/tabbar/tab4.png ***!
  \****************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = "data:image/png;base64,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"

/***/ }),

/***/ "./src/assets/img/tabbar/tab5.png":
/*!****************************************!*\
  !*** ./src/assets/img/tabbar/tab5.png ***!
  \****************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = "data:image/png;base64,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"

/***/ }),

/***/ "./src/assets/img/updatehead.png":
/*!***************************************!*\
  !*** ./src/assets/img/updatehead.png ***!
  \***************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/updatehead.e6647d71.png";

/***/ }),

/***/ "./src/components/TabBar.vue":
/*!***********************************!*\
  !*** ./src/components/TabBar.vue ***!
  \***********************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _TabBar_vue_vue_type_template_id_42921124_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./TabBar.vue?vue&type=template&id=42921124&scoped=true */ "./src/components/TabBar.vue?vue&type=template&id=42921124&scoped=true");
/* harmony import */ var _TabBar_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./TabBar.vue?vue&type=script&lang=js */ "./src/components/TabBar.vue?vue&type=script&lang=js");
/* empty/unused harmony star reexport *//* harmony import */ var _TabBar_vue_vue_type_style_index_0_id_42921124_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./TabBar.vue?vue&type=style&index=0&id=42921124&lang=scss&scoped=true */ "./src/components/TabBar.vue?vue&type=style&index=0&id=42921124&lang=scss&scoped=true");
/* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");






/* normalize component */

var component = Object(_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__["default"])(
  _TabBar_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"],
  _TabBar_vue_vue_type_template_id_42921124_scoped_true__WEBPACK_IMPORTED_MODULE_0__["render"],
  _TabBar_vue_vue_type_template_id_42921124_scoped_true__WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  "42921124",
  null
  
)

/* hot reload */
if (false) { var api; }
component.options.__file = "src/components/TabBar.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ "./src/components/TabBar.vue?vue&type=script&lang=js":
/*!***********************************************************!*\
  !*** ./src/components/TabBar.vue?vue&type=script&lang=js ***!
  \***********************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_TabBar_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../node_modules/cache-loader/dist/cjs.js??ref--13-0!../../node_modules/babel-loader/lib!../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../node_modules/vue-loader/lib??vue-loader-options!./TabBar.vue?vue&type=script&lang=js */ "./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/components/TabBar.vue?vue&type=script&lang=js");
/* empty/unused harmony star reexport */ /* harmony default export */ __webpack_exports__["default"] = (_node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_TabBar_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ }),

/***/ "./src/components/TabBar.vue?vue&type=style&index=0&id=42921124&lang=scss&scoped=true":
/*!********************************************************************************************!*\
  !*** ./src/components/TabBar.vue?vue&type=style&index=0&id=42921124&lang=scss&scoped=true ***!
  \********************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_TabBar_vue_vue_type_style_index_0_id_42921124_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../node_modules/vue-style-loader??ref--9-oneOf-1-0!../../node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!../../node_modules/vue-loader/lib/loaders/stylePostLoader.js!../../node_modules/postcss-loader/src??ref--9-oneOf-1-2!../../node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../node_modules/vue-loader/lib??vue-loader-options!./TabBar.vue?vue&type=style&index=0&id=42921124&lang=scss&scoped=true */ "./node_modules/vue-style-loader/index.js?!./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/components/TabBar.vue?vue&type=style&index=0&id=42921124&lang=scss&scoped=true");
/* harmony import */ var _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_TabBar_vue_vue_type_style_index_0_id_42921124_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_TabBar_vue_vue_type_style_index_0_id_42921124_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_TabBar_vue_vue_type_style_index_0_id_42921124_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_TabBar_vue_vue_type_style_index_0_id_42921124_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));


/***/ }),

/***/ "./src/components/TabBar.vue?vue&type=template&id=42921124&scoped=true":
/*!*****************************************************************************!*\
  !*** ./src/components/TabBar.vue?vue&type=template&id=42921124&scoped=true ***!
  \*****************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_cache_loader_dist_cjs_js_cacheDirectory_node_modules_cache_vue_loader_cacheIdentifier_caf44c8e_vue_loader_template_node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_TabBar_vue_vue_type_template_id_42921124_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../node_modules/cache-loader/dist/cjs.js?{"cacheDirectory":"node_modules/.cache/vue-loader","cacheIdentifier":"caf44c8e-vue-loader-template"}!../../node_modules/cache-loader/dist/cjs.js??ref--13-0!../../node_modules/babel-loader/lib!../../node_modules/vue-loader/lib/loaders/templateLoader.js??ref--6!../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../node_modules/vue-loader/lib??vue-loader-options!./TabBar.vue?vue&type=template&id=42921124&scoped=true */ "./node_modules/cache-loader/dist/cjs.js?{\"cacheDirectory\":\"node_modules/.cache/vue-loader\",\"cacheIdentifier\":\"caf44c8e-vue-loader-template\"}!./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/components/TabBar.vue?vue&type=template&id=42921124&scoped=true");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _node_modules_cache_loader_dist_cjs_js_cacheDirectory_node_modules_cache_vue_loader_cacheIdentifier_caf44c8e_vue_loader_template_node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_TabBar_vue_vue_type_template_id_42921124_scoped_true__WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _node_modules_cache_loader_dist_cjs_js_cacheDirectory_node_modules_cache_vue_loader_cacheIdentifier_caf44c8e_vue_loader_template_node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_TabBar_vue_vue_type_template_id_42921124_scoped_true__WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });



/***/ }),

/***/ "./src/views/layouts/index.vue":
/*!*************************************!*\
  !*** ./src/views/layouts/index.vue ***!
  \*************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _index_vue_vue_type_template_id_7a70d022_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./index.vue?vue&type=template&id=7a70d022&scoped=true */ "./src/views/layouts/index.vue?vue&type=template&id=7a70d022&scoped=true");
/* harmony import */ var _index_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./index.vue?vue&type=script&lang=js */ "./src/views/layouts/index.vue?vue&type=script&lang=js");
/* empty/unused harmony star reexport *//* harmony import */ var _index_vue_vue_type_style_index_0_id_7a70d022_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./index.vue?vue&type=style&index=0&id=7a70d022&lang=scss&scoped=true */ "./src/views/layouts/index.vue?vue&type=style&index=0&id=7a70d022&lang=scss&scoped=true");
/* harmony import */ var _index_vue_vue_type_style_index_1_id_7a70d022_lang_scss__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./index.vue?vue&type=style&index=1&id=7a70d022&lang=scss */ "./src/views/layouts/index.vue?vue&type=style&index=1&id=7a70d022&lang=scss");
/* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");







/* normalize component */

var component = Object(_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_4__["default"])(
  _index_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"],
  _index_vue_vue_type_template_id_7a70d022_scoped_true__WEBPACK_IMPORTED_MODULE_0__["render"],
  _index_vue_vue_type_template_id_7a70d022_scoped_true__WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  "7a70d022",
  null
  
)

/* hot reload */
if (false) { var api; }
component.options.__file = "src/views/layouts/index.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ "./src/views/layouts/index.vue?vue&type=script&lang=js":
/*!*************************************************************!*\
  !*** ./src/views/layouts/index.vue?vue&type=script&lang=js ***!
  \*************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_index_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/cache-loader/dist/cjs.js??ref--13-0!../../../node_modules/babel-loader/lib!../../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../../node_modules/vue-loader/lib??vue-loader-options!./index.vue?vue&type=script&lang=js */ "./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/views/layouts/index.vue?vue&type=script&lang=js");
/* empty/unused harmony star reexport */ /* harmony default export */ __webpack_exports__["default"] = (_node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_index_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ }),

/***/ "./src/views/layouts/index.vue?vue&type=style&index=0&id=7a70d022&lang=scss&scoped=true":
/*!**********************************************************************************************!*\
  !*** ./src/views/layouts/index.vue?vue&type=style&index=0&id=7a70d022&lang=scss&scoped=true ***!
  \**********************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_index_vue_vue_type_style_index_0_id_7a70d022_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/vue-style-loader??ref--9-oneOf-1-0!../../../node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!../../../node_modules/vue-loader/lib/loaders/stylePostLoader.js!../../../node_modules/postcss-loader/src??ref--9-oneOf-1-2!../../../node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!../../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../../node_modules/vue-loader/lib??vue-loader-options!./index.vue?vue&type=style&index=0&id=7a70d022&lang=scss&scoped=true */ "./node_modules/vue-style-loader/index.js?!./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/views/layouts/index.vue?vue&type=style&index=0&id=7a70d022&lang=scss&scoped=true");
/* harmony import */ var _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_index_vue_vue_type_style_index_0_id_7a70d022_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_index_vue_vue_type_style_index_0_id_7a70d022_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_index_vue_vue_type_style_index_0_id_7a70d022_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_index_vue_vue_type_style_index_0_id_7a70d022_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));


/***/ }),

/***/ "./src/views/layouts/index.vue?vue&type=style&index=1&id=7a70d022&lang=scss":
/*!**********************************************************************************!*\
  !*** ./src/views/layouts/index.vue?vue&type=style&index=1&id=7a70d022&lang=scss ***!
  \**********************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_index_vue_vue_type_style_index_1_id_7a70d022_lang_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/vue-style-loader??ref--9-oneOf-1-0!../../../node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!../../../node_modules/vue-loader/lib/loaders/stylePostLoader.js!../../../node_modules/postcss-loader/src??ref--9-oneOf-1-2!../../../node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!../../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../../node_modules/vue-loader/lib??vue-loader-options!./index.vue?vue&type=style&index=1&id=7a70d022&lang=scss */ "./node_modules/vue-style-loader/index.js?!./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/views/layouts/index.vue?vue&type=style&index=1&id=7a70d022&lang=scss");
/* harmony import */ var _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_index_vue_vue_type_style_index_1_id_7a70d022_lang_scss__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_index_vue_vue_type_style_index_1_id_7a70d022_lang_scss__WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_index_vue_vue_type_style_index_1_id_7a70d022_lang_scss__WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_index_vue_vue_type_style_index_1_id_7a70d022_lang_scss__WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));


/***/ }),

/***/ "./src/views/layouts/index.vue?vue&type=template&id=7a70d022&scoped=true":
/*!*******************************************************************************!*\
  !*** ./src/views/layouts/index.vue?vue&type=template&id=7a70d022&scoped=true ***!
  \*******************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_cache_loader_dist_cjs_js_cacheDirectory_node_modules_cache_vue_loader_cacheIdentifier_caf44c8e_vue_loader_template_node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_index_vue_vue_type_template_id_7a70d022_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/cache-loader/dist/cjs.js?{"cacheDirectory":"node_modules/.cache/vue-loader","cacheIdentifier":"caf44c8e-vue-loader-template"}!../../../node_modules/cache-loader/dist/cjs.js??ref--13-0!../../../node_modules/babel-loader/lib!../../../node_modules/vue-loader/lib/loaders/templateLoader.js??ref--6!../../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../../node_modules/vue-loader/lib??vue-loader-options!./index.vue?vue&type=template&id=7a70d022&scoped=true */ "./node_modules/cache-loader/dist/cjs.js?{\"cacheDirectory\":\"node_modules/.cache/vue-loader\",\"cacheIdentifier\":\"caf44c8e-vue-loader-template\"}!./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/views/layouts/index.vue?vue&type=template&id=7a70d022&scoped=true");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _node_modules_cache_loader_dist_cjs_js_cacheDirectory_node_modules_cache_vue_loader_cacheIdentifier_caf44c8e_vue_loader_template_node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_index_vue_vue_type_template_id_7a70d022_scoped_true__WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _node_modules_cache_loader_dist_cjs_js_cacheDirectory_node_modules_cache_vue_loader_cacheIdentifier_caf44c8e_vue_loader_template_node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_index_vue_vue_type_template_id_7a70d022_scoped_true__WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });



/***/ })

}]);
//# sourceMappingURL=26.undefined.1767527922963.js.map