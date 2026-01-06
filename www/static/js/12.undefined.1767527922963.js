(window["webpackJsonp"] = window["webpackJsonp"] || []).push([[12],{

/***/ "./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/components/newNotice.vue?vue&type=script&lang=js":
/*!*****************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/babel-loader/lib!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader/lib??vue-loader-options!./src/components/newNotice.vue?vue&type=script&lang=js ***!
  \*****************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var vue_seamless_scroll__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue-seamless-scroll */ "./node_modules/vue-seamless-scroll/dist/vue-seamless-scroll.min.js");
/* harmony import */ var vue_seamless_scroll__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(vue_seamless_scroll__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _api_home_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/api/home.js */ "./src/api/home.js");


/* harmony default export */ __webpack_exports__["default"] = ({
  components: {
    vueSeamless: (vue_seamless_scroll__WEBPACK_IMPORTED_MODULE_0___default())
  },
  props: {
    hiddenRightIocn: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      noticeMessageList: [],
      token: '',
      messages: '',
      onlineCount: 0
    };
  },
  mounted() {
    this.nexts();
  },
  computed: {
    optionSetting() {
      return {
        step: 0.5,
        limitMoveNum: 1,
        hoverStop: true,
        // 是否开启鼠标悬停stop

        direction: 2,
        openWatch: true,
        // 开启数据实时监控刷新dom

        singleHeight: 0,
        singleWidth: 0,
        waitTime: 1000 // 单步运动停止的时间(默认值1000ms)
      };
    }
  },
  activated() {
    this.getNoticeMessageListData();
  },
  deactivated() {},
  methods: {
    showMsg(item) {
      this.$emit('sendok', item);
      $setItem('messageAd', item.noticeContent);
    },
    nexts() {
      this.$nextTick(() => {
        this.getNoticeMessageListData();
      });
    },
    getNoticeMessageListData() {
      let _this = this;
      Object(_api_home_js__WEBPACK_IMPORTED_MODULE_1__["getNoticeMessageList"])().then(res => {
        if (res.data.code == 0) {
          this.noticeMessageList = res.data.data.notice;
          this.onlineCount = res.data.data.onlineCount;
        }
      }).catch(() => {});
    },
    sendshow() {
      this.$emit('sendFather');
    }
  }
});

/***/ }),

/***/ "./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/views/home/page.vue?vue&type=script&lang=js":
/*!************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/babel-loader/lib!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader/lib??vue-loader-options!./src/views/home/page.vue?vue&type=script&lang=js ***!
  \************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var core_js_modules_es_array_push_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! core-js/modules/es.array.push.js */ "./node_modules/core-js/modules/es.array.push.js");
/* harmony import */ var core_js_modules_es_array_push_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_array_push_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var core_js_modules_es_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! core-js/modules/es.iterator.constructor.js */ "./node_modules/core-js/modules/es.iterator.constructor.js");
/* harmony import */ var core_js_modules_es_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var core_js_modules_es_iterator_for_each_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! core-js/modules/es.iterator.for-each.js */ "./node_modules/core-js/modules/es.iterator.for-each.js");
/* harmony import */ var core_js_modules_es_iterator_for_each_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_iterator_for_each_js__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var core_js_modules_es_regexp_flags_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! core-js/modules/es.regexp.flags.js */ "./node_modules/core-js/modules/es.regexp.flags.js");
/* harmony import */ var core_js_modules_es_regexp_flags_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_regexp_flags_js__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var swiper__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! swiper */ "./node_modules/swiper/swiper.esm.js");
/* harmony import */ var vuex__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! vuex */ "./node_modules/vuex/dist/vuex.esm.js");
/* harmony import */ var _components_newNotice_vue__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @/components/newNotice.vue */ "./src/components/newNotice.vue");
/* harmony import */ var _components_dialogNotice_vue__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @/components/dialogNotice.vue */ "./src/components/dialogNotice.vue");
/* harmony import */ var _components_languagePick_vue__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @/components/languagePick.vue */ "./src/components/languagePick.vue");
/* harmony import */ var _components_SideMenu_vue__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @/components/SideMenu.vue */ "./src/components/SideMenu.vue");
/* harmony import */ var _api_home__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @/api/home */ "./src/api/home.js");
/* harmony import */ var _api_login__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @/api/login */ "./src/api/login.js");
/* harmony import */ var _api_betting__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @/api/betting */ "./src/api/betting.js");













var screenWidth = window.screen.width;
var screenHeight = window.innerHeight;
/* harmony default export */ __webpack_exports__["default"] = ({
  name: 'Page',
  inject: ['reload'],
  data() {
    return {
      isShowNewYearActivity: false,
      userAgent: null,
      isAdv: true,
      noNoticeStatus: true,
      isActivedKey: 'hot',
      bannerList: [],
      noticeMessageData: {},
      uesrInfoData: {},
      hotMatchList: [],
      ishiddens: false,
      popularisshow: false,
      dx: 0,
      dy: 0,
      jinqiuledx: 0,
      jinqiuledy: 0,
      flags: false,
      jinqiuleflags: false,
      position: {
        x: document.body.clientWidth - 90,
        y: screenHeight - 220,
        jinqiulex: document.body.clientWidth - 90,
        jinqiuley: screenHeight - 130
      },
      redarea: true,
      chatdx: 0,
      chatdy: 0,
      chatflags: false,
      chatposition: {
        x: document.body.clientWidth - 60,
        y: screenHeight - 320
      },
      expandstyle: false,
      mySwiper: null,
      appList: [],
      noticeContentList: [],
      iconMap: {
        'instagram://': __webpack_require__(/*! @/assets/img/chatlogo/instagram.svg */ "./src/assets/img/chatlogo/instagram.svg"),
        'fb://group': __webpack_require__(/*! @/assets/img/chatlogo/facebook.svg */ "./src/assets/img/chatlogo/facebook.svg"),
        skype: __webpack_require__(/*! @/assets/img/chatlogo/skype.svg */ "./src/assets/img/chatlogo/skype.svg"),
        'tg://resolve': __webpack_require__(/*! @/assets/img/chatlogo/telegram.svg */ "./src/assets/img/chatlogo/telegram.svg"),
        twitter: __webpack_require__(/*! @/assets/img/chatlogo/twitter.svg */ "./src/assets/img/chatlogo/twitter.svg"),
        'chat.whatsapp': __webpack_require__(/*! @/assets/img/chatlogo/whatsapp.svg */ "./src/assets/img/chatlogo/whatsapp.svg"),
        'line.me/ti/g': __webpack_require__(/*! @/assets/img/chatlogo/line.svg */ "./src/assets/img/chatlogo/line.svg"),
        'line.me/ti/p': __webpack_require__(/*! @/assets/img/chatlogo/linepersnal.svg */ "./src/assets/img/chatlogo/linepersnal.svg"),
        'zalo.me': __webpack_require__(/*! @/assets/img/chatlogo/zalo.svg */ "./src/assets/img/chatlogo/zalo.svg"),
        'wa.me': __webpack_require__(/*! @/assets/img/chatlogo/whatsapppersonal.svg */ "./src/assets/img/chatlogo/whatsapppersonal.svg"),
        youtube: __webpack_require__(/*! @/assets/img/chatlogo/youtube.svg */ "./src/assets/img/chatlogo/youtube.svg")
      },
      floatsAtstation: '',
      isLoginStatus: false,
      isSideMenuOpen: false
    };
  },
  components: {
    NoticeView: _components_newNotice_vue__WEBPACK_IMPORTED_MODULE_6__["default"],
    dialogNotice: _components_dialogNotice_vue__WEBPACK_IMPORTED_MODULE_7__["default"],
    LanguagePick: _components_languagePick_vue__WEBPACK_IMPORTED_MODULE_8__["default"],
    SideMenu: _components_SideMenu_vue__WEBPACK_IMPORTED_MODULE_9__["default"]
  },
  watch: {
    '$store.state.app.timerMapData': {
      handler: function (newVal, oldVal) {
        if (Object.keys(newVal).length != Object.keys(oldVal).length) {
          this.getUserInfo();
        }
      },
      deep: true
    }
  },
  computed: {
    ...Object(vuex__WEBPACK_IMPORTED_MODULE_5__["mapGetters"])(['globalTitle', 'globalIcon', 'globalDefultIcon', 'hlbEnable', 'fissionEnable', 'oprationId'])
  },
  created() {
    const token = $getItem('token');
    if (token) {
      const loginInfo = $getItem('loginInfo') && JSON.parse($getItem('loginInfo'));
      this.uesrInfoData = loginInfo;
      this.getUserInfo();
      this.isLoginStatus = true;
    }
    this.getBannerListData();
    this.getHotMatchList();
    this.getoutsideAppConfigs();
    this.getTimeSetCookieFun();
    this.userAgent = window.navigator.userAgent;
  },
  mounted() {
    window.getQrcode = url => {
      try {
        var _url$split;
        this.$router.push("/registry?" + ((_url$split = url.split('?')) === null || _url$split === void 0 ? void 0 : _url$split[1]));
      } catch (e) {
        console.log(url, "链接错误");
      }
    };
  },
  methods: {
    scanQrcode() {
      console.log("scan..........");
      window.scanQrCode && window.scanQrCode();
    },
    toLoginHandle() {
      if (!this.isLoginStatus) {
        this.$router.push('/login');
      }
    },
    // 移除Swiper初始化，改用grid布局
    // initSwiper() {
    //   let that = this
    //   this.mySwiper = new Swiper('.swiper-container-match', {
    //     spaceBetween: 10,
    //     slidesPerView: 'auto'
    //   })
    // },
    selectChange() {
      if (this.noNoticeStatus) {
        var newTime = new Date();
        this.setcookieTimeFun('day', newTime);
      } else {
        this.delTimeCookie('day');
      }
      this.noNoticeStatus = !this.noNoticeStatus;
    },
    // 获取日期时间
    getTimeSetCookieFun() {
      var day = this.getCookieFun('day') == '' ? '' : this.getCookieFun('day');
      if (day == '') {
        Object(_api_home__WEBPACK_IMPORTED_MODULE_10__["getAlertList"])().then(res => {
          if (res.data.code == 0) {
            const noticeContentList = res.data.data;
            this.noticeContentList = noticeContentList;
            setTimeout(() => {
              this.isShowNewYearActivity = !!noticeContentList.length;
            }, 1000);
            console.log(this.isShowNewYearActivity);
          }
        });
      } else {
        var newTime = new Date();
        if (newTime > day) {
          Object(_api_home__WEBPACK_IMPORTED_MODULE_10__["getAlertList"])().then(res => {
            if (res.data.code == 0) {
              const noticeContentList = res.data.data;
              this.noticeContentList = noticeContentList;
              setTimeout(() => {
                this.isShowNewYearActivity = !!noticeContentList.length;
              }, 1000);
            }
          });
        } else {
          this.isShowNewYearActivity = false;
        }
      }
    },
    // 设置cookie时间
    setcookieTimeFun(name, value) {
      var curDate = new Date();
      //当前时间戳
      var curTamp = curDate.getTime();
      //当日凌晨的时间戳,减去一毫秒是为了防止后续得到的时间不会达到00:00:00的状态
      var curWeeHours = new Date(curDate.toLocaleDateString()).getTime() - 1;
      //当日已经过去的时间（毫秒）
      var passedTamp = curTamp - curWeeHours;
      //当日剩余时间
      var leftTamp = 24 * 60 * 60 * 1000 - passedTamp;
      var leftTime = new Date();
      leftTime.setTime(leftTamp + curTamp);
      //创建cookie
      document.cookie = name + '=' + value + ';expires=' + leftTime.toGMTString();
    },
    // 取出设置的cookie时间,存在就返回获取到的值,不存在返回''
    getCookieFun(c_name) {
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
    },
    //移除某一个cookie
    delTimeCookie(name) {
      var exp = new Date();
      exp.setTime(exp.getTime() - 1);
      var cval = this.getCookieFun(name);
      if (cval != null) document.cookie = name + '=' + cval + ';expires=' + exp.toGMTString();
    },
    closeChange() {
      this.isShowNewYearActivity = false;
    },
    checkOpen(cb) {
      const clickTime = +new Date();
      let check = elsTime => {
        if (document.hidden || document.webkitHidden) {
          cb(true);
        } else {
          cb(false);
        }
      };
      let count = 0;
      let intHandle = null;
      intHandle = setInterval(() => {
        count++;
        const elsTime = +new Date() - clickTime;
        if (count >= 120 || elsTime > 3000) {
          clearInterval(intHandle);
          check(elsTime);
        }
      }, 20);
    },
    toOtherApp(href, aUrl) {
      const userAgent = window.navigator.userAgent;
      if (userAgent.includes('ua_H5') || userAgent.includes('ua_Android')) {
        if (userAgent.includes('ua_H5')) {
          window.webkit.messageHandlers.browserWeb.postMessage({
            url: href
          });
          this.checkOpen(opened => {
            if (!opened) {
              this.$toast(this.$t('language.appdown'));
            }
          });
          return;
        }
        if (userAgent.includes('ua_Android')) {
          window.yyJavaScript.browserWeb(aUrl);
          this.checkOpen(opened => {
            if (!opened) {
              this.$toast(this.$t('language.appdown'));
            }
          });
          return;
        }

        // var ifr = document.createElement('iframe')
        // ifr.setAttribute('src', href)
        // ifr.setAttribute('style', 'display:none')
        // document.body.appendChild(href)
      } else {
        var a = document.createElement('a');
        a.setAttribute('href', href);
        a.setAttribute('target', '_blank');
        a.setAttribute('id', 'startTelMedicine');
        // 防止反复添加
        if (document.getElementById('startTelMedicine')) {
          document.body.removeChild(document.getElementById('startTelMedicine'));
        }
        this.checkOpen(opened => {
          if (!opened) {
            this.$toast(this.$t('language.appdown'));
          }
        });
        document.body.appendChild(a);
        a.click();
        setTimeout(() => {
          document.body.removeChild(document.getElementById('startTelMedicine'));
        }, 2000);
      }
    },
    getoutsideAppConfigs() {
      var u = navigator.userAgent;
      var isAndroid = u.indexOf('Android') > -1 || u.indexOf('Linux') > -1; //android终端或者uc浏览器
      var isiOS = !!u.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/); //ios终端
      Object(_api_home__WEBPACK_IMPORTED_MODULE_10__["outsideAppConfigs"])().then(res => {
        if (res.data.code == 0) {
          let lists = res.data.data;
          lists.forEach(item => {
            item.key = item.appName.toLowerCase();
            for (let keyname in this.iconMap) {
              if (item.mobileUrl.includes(keyname)) {
                item.icon = this.iconMap[keyname];
              }
            }
            if (item.mobileUrl.includes('fb://group')) {
              let id = item.mobileUrl.split('id=')[1];
              if (isAndroid) {
                item.mobileUrl = `fb://group/${id}`;
              }
              if (isiOS) {
                item.mobileUrl = `fb://group?id=${id}`;
              }
            }
            if (item.mobileUrl.includes('youtube')) {
              let id = item.mobileUrl.split('/channel/')[1];
              if (isAndroid) {
                item.mobileUrl = `vnd.youtube://www.youtube.com/channel/${id}`;
              }
              if (isiOS) {
                item.mobileUrl = `youtube://www.youtube.com/channel/${id}`;
              }
            }
            if (item.mobileUrl.includes('twitter://user')) {
              let id = item.mobileUrl.split('screen_name=@')[1] || item.mobileUrl.split('screen_name=')[1];
              if (isAndroid) {
                item.mobileUrl = `twitter://user?screen_name=${id}`;
              }
              // if (isiOS) {
              //   item.mobileUrl = `fb://group?id=${id}`
              // }
            }
          });
          this.appList = lists || [];
          this.floatsAtstation = this.appList.length > 1 ? `expandstyleright-${this.appList.length}` : 'expandstyleright';
        }
      });
    },
    toLogin() {
      this.$router.push('/login');
    },
    toggleMenu() {
      console.log('toggleMenu called, setting isSideMenuOpen to true');
      this.isSideMenuOpen = true;
      console.log('isSideMenuOpen is now:', this.isSideMenuOpen);
    },
    closeSideMenu() {
      this.isSideMenuOpen = false;
    },
    downLoadApp() {
      this.$router.push('/downloadApp');
    },
    hideAdv() {
      this.isAdv = false;
    },
    toRedPage() {
      this.$router.push('/Bonus');
    },
    closeRed() {
      // $setItem('redarea', 1)
      this.redarea = false;
    },
    down(event) {
      this.flags = true;
      var touch;
      if (event.touches) {
        touch = event.touches[0];
      } else {
        touch = event;
      }
      this.dx = touch.clientX - document.getElementById('redBlock').offsetLeft;
      this.dy = touch.clientY - document.getElementById('redBlock').offsetTop;
    },
    move(event) {
      if (event && event.stopPropagation)
        //因此它支持W3C的stopPropagation()方法
        event.stopPropagation();else {
        //否则，我们需要使用IE的方式来取消事件冒泡
        window.event.cancelBubble = true;
      }
      if (event && event.preventDefault) event.preventDefault();
      //IE中阻止函数器默认动作的方式
      else window.event.returnValue = false;
      if (this.flags) {
        var touch;
        if (event.touches) {
          touch = event.touches[0];
        } else {
          touch = event;
        }
        // 定位滑块的位置
        this.position.x = touch.clientX - this.dx;
        this.position.y = touch.clientY - this.dy;
        // 限制滑块超出页面
        if (this.position.x < 0) {
          this.position.x = 0;
        } else if (this.position.x > screenWidth - touch.target.clientWidth) {
          this.position.x = screenWidth - touch.target.clientWidth;
        }
        if (this.position.y < 60) {
          this.position.y = 60;
        } else if (this.position.y > screenHeight - 50 - touch.target.clientHeight) {
          this.position.y = screenHeight - 50 - touch.target.clientHeight;
        }
        //阻止页面的滑动默认事件
        document.addEventListener('touchmove', function () {
          event.preventDefault();
        }, false);
      }
    },
    //鼠标释放时候的函数
    end(event) {
      let bodyWidth = document.body.clientWidth;
      if (this.position.x < bodyWidth / 2) {
        this.position.x = 0;
      } else {
        this.position.x = bodyWidth - 80;
      }
      this.flags = false;
    },
    jinqiuledown(event) {
      this.jinqiuleflags = true;
      var touch;
      if (event.touches) {
        touch = event.touches[0];
      } else {
        touch = event;
      }
      this.jinqiuledx = touch.clientX - document.getElementById('jinqiuleBlock').offsetLeft;
      this.jinqiuledy = touch.clientY - document.getElementById('jinqiuleBlock').offsetTop;
    },
    jinqiulemove(event) {
      if (event && event.stopPropagation)
        //因此它支持W3C的stopPropagation()方法
        event.stopPropagation();else {
        //否则，我们需要使用IE的方式来取消事件冒泡
        window.event.cancelBubble = true;
      }
      if (event && event.preventDefault) event.preventDefault();
      //IE中阻止函数器默认动作的方式
      else window.event.returnValue = false;
      if (this.jinqiuleflags) {
        var touch;
        if (event.touches) {
          touch = event.touches[0];
        } else {
          touch = event;
        }
        // 定位滑块的位置
        this.position.jinqiulex = touch.clientX - this.jinqiuledx;
        this.position.jinqiuley = touch.clientY - this.jinqiuledy;
        // 限制滑块超出页面
        if (this.position.jinqiulex < 0) {
          this.position.jinqiulex = 0;
        } else if (this.position.jinqiulex > screenWidth - touch.target.clientWidth) {
          this.position.jinqiulex = screenWidth - touch.target.clientWidth;
        }
        if (this.position.jinqiuley < 60) {
          this.position.jinqiuley = 60;
        } else if (this.position.jinqiuley > screenHeight - 50 - touch.target.clientHeight) {
          this.position.jinqiuley = screenHeight - 50 - touch.target.clientHeight;
        }
        //阻止页面的滑动默认事件
        document.addEventListener('touchmove', function () {
          event.preventDefault();
        }, false);
      }
    },
    //鼠标释放时候的函数
    jinqiuleend(event) {
      let bodyWidth = document.body.clientWidth;
      if (this.position.jinqiulex < bodyWidth / 2) {
        this.position.jinqiulex = 0;
      } else {
        this.position.jinqiulex = bodyWidth - 80;
      }
      this.jinqiuleflags = false;
    },
    tojinquilePage() {
      const loginInfo = $getItem('loginInfo') && JSON.parse($getItem('loginInfo'));
      if (loginInfo.finishedFirstDeposit) {
        this.$router.push('/invitePage');
      } else {
        this.$dialog.alert({
          message: this.$t('language.finshisDep'),
          confirmButtonText: this.$t('language.inowks'),
          confirmButtonColor: '#070e29'
        });
      }
    },
    chatdown(event) {
      this.chatflags = true;
      var touch;
      if (event.touches) {
        touch = event.touches[0];
      } else {
        touch = event;
      }
      this.chatdx = touch.clientX - document.getElementById('chatBlock').offsetLeft;
      this.chatdy = touch.clientY - document.getElementById('chatBlock').offsetTop;
    },
    chatmove(event) {
      if (event && event.stopPropagation)
        //因此它支持W3C的stopPropagation()方法
        event.stopPropagation();else {
        //否则，我们需要使用IE的方式来取消事件冒泡
        window.event.cancelBubble = true;
      }
      if (event && event.preventDefault) event.preventDefault();
      //IE中阻止函数器默认动作的方式
      else window.event.returnValue = false;
      if (this.chatflags) {
        var touch;
        if (event.touches) {
          touch = event.touches[0];
        } else {
          touch = event;
        }
        // 定位滑块的位置
        this.chatposition.x = touch.clientX - this.chatdx;
        this.chatposition.y = touch.clientY - this.chatdy;
        // 限制滑块超出页面
        if (this.chatposition.x < 0) {
          this.chatposition.x = 0;
        } else if (this.chatposition.x > screenWidth - touch.target.clientWidth) {
          this.chatposition.x = screenWidth - touch.target.clientWidth;
        }
        if (this.chatposition.y < 45) {
          this.chatposition.y = 45;
        } else if (this.chatposition.y > screenHeight - 50 - touch.target.clientHeight) {
          this.chatposition.y = screenHeight - 50 - touch.target.clientHeight;
        }
        //阻止页面的滑动默认事件
        document.addEventListener('touchmove', function () {
          event.preventDefault();
        }, false);
      }
    },
    //鼠标释放时候的函数
    chatend(event) {
      let bodyWidth = document.body.clientWidth;
      if (this.chatposition.x < bodyWidth / 2) {
        this.chatposition.x = 0;
        this.floatsAtstation = this.appList.length > 1 ? `expandstyleleft-${this.appList.length}` : 'expandstyleleft';
      } else {
        this.chatposition.x = bodyWidth - 60;
        this.floatsAtstation = this.appList.length > 1 ? `expandstyleright-${this.appList.length}` : 'expandstyleright';
      }
      this.chatflags = false;
    },
    expandMenu() {
      if (this.appList.length) {
        if (this.appList.length == 1) {
          this.toOtherApp(this.appList[0].mobileUrl, this.appList[0].pcUrl);
        } else {
          this.expandstyle = !this.expandstyle;
        }
      }
    },
    calcTime(value) {
      if (!value) {
        return;
      }
      let times = value.split(':');
      if (times.length == 3) {
        return times[0] * 60 * 60 * 1000 + times[1] * 60 * 1000 + times[2] * 1000;
      } else {
        return 0;
      }
    },
    dealwithBodan(value) {
      if (!value) {
        return;
      }
      if (value == 'AOS') {
        return 'other';
      }
      let bdList = value.split('');
      return `${this.$t('language.bodan')}  ${bdList[1]}-${bdList[3]}`;
    },
    getHotMatchList() {
      Object(_api_betting__WEBPACK_IMPORTED_MODULE_12__["JinbbHotMatch"])().then(res => {
        if (res.data.code == 0) {
          this.hotMatchList = res.data.data;
          // 移除Swiper初始化调用，现在使用grid布局
        }
      });
    },
    routerChnageHandle(path) {
      this.$router.push({
        path
      });
    },
    getUserInfo() {
      Object(_api_login__WEBPACK_IMPORTED_MODULE_11__["getMemberUserInfo"])().then(res => {
        if (res.data.code == 0) {
          const loginInfo = $getItem('loginInfo') && JSON.parse($getItem('loginInfo'));
          const ueserInfo = res.data.data;
          if (!ueserInfo.avatar) {
            ueserInfo.avatar = loginInfo.avatar;
          }
          const infoData = Object.assign({}, loginInfo, ueserInfo);
          $setItem('loginInfo', JSON.stringify(infoData));
          this.uesrInfoData = infoData;
        }
      });
    },
    tohome() {
      if (!this.isNewPage) {
        this.$router.push({
          path: '/home'
        });
      } else {
        this.$router.push({
          path: '/page'
        });
      }
    },
    toNavigate(item) {
      this.$router.push({
        path: `/hotmatchdetail?matchCode=${item.matchCode}&bet=${item.bet}&betType=${item.betType}`
      });
    },
    changeBtnsHandle(key) {
      if (key == 'gift') {
        this.$router.push({
          path: '/activity'
        });
      }
      this.isActivedKey = key;
    },
    getBannerListData() {
      Object(_api_home__WEBPACK_IMPORTED_MODULE_10__["getBannerList"])({
        type: '1'
      }).then(res => {
        this.bannerList = res.data && res.data.data;
      }).catch(() => {});
    },
    reloadPage() {
      this.reload();
    },
    sendFather() {
      this.popularisshow = true;
    },
    changemsg(data) {
      this.noticeMessageData = data;
      this.ishiddens = true;
    },
    closeMessageModal() {
      this.ishiddens = false;
    },
    navigateTo(path) {
      this.$router.push(path);
    },
    toggleSection(section) {
      // Vant的collapse组件会自动处理展开/收起，这里不需要额外逻辑
      console.log('Toggle section:', section);
    }
  }
});

/***/ }),

/***/ "./node_modules/cache-loader/dist/cjs.js?{\"cacheDirectory\":\"node_modules/.cache/vue-loader\",\"cacheIdentifier\":\"caf44c8e-vue-loader-template\"}!./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/components/newNotice.vue?vue&type=template&id=e90f9e90&scoped=true":
/*!************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/cache-loader/dist/cjs.js?{"cacheDirectory":"node_modules/.cache/vue-loader","cacheIdentifier":"caf44c8e-vue-loader-template"}!./node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/babel-loader/lib!./node_modules/vue-loader/lib/loaders/templateLoader.js??ref--6!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader/lib??vue-loader-options!./src/components/newNotice.vue?vue&type=template&id=e90f9e90&scoped=true ***!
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
  return _c("div", {
    attrs: {
      id: "notice"
    }
  }, [_c("div", {
    staticClass: "notice"
  }, [_c("div", {
    staticClass: "notice_main"
  }, [_c("div", {
    staticClass: "notice_main_left"
  }, [_vm._v(" " + _vm._s(_vm.$t("language.notgices")) + " ")]), _c("div", {
    staticClass: "notice_main_right"
  }, [_c("div", {
    staticClass: "notice_test"
  }, [_vm.noticeMessageList.length == 1 && _vm.noticeMessageList[0].noticeContent.length < 24 ? _c("div", [_vm._v(" " + _vm._s(_vm.noticeMessageList[0].noticeContent) + " ")]) : _c("vueSeamless", {
    attrs: {
      data: _vm.noticeMessageList,
      "class-option": _vm.optionSetting
    }
  }, [_c("ul", {
    attrs: {
      id: "list"
    }
  }, [!_vm.noticeMessageList.length ? _c("li", [_vm._v(_vm._s(_vm.$t("language.noNoticeShellmont")))]) : _vm._l(_vm.noticeMessageList, function (item, index) {
    return _c("li", {
      key: index,
      on: {
        click: function ($event) {
          return _vm.showMsg(item);
        }
      }
    }, [_vm._v(" " + _vm._s(item.noticeContent) + " ")]);
  })], 2)])], 1)]), !_vm.hiddenRightIocn ? _c("div", {
    staticClass: "notice_main_right_content brightBackgroundColor"
  }, [_c("img", {
    attrs: {
      src: __webpack_require__(/*! @/assets/img/home/mines.png */ "./src/assets/img/home/mines.png"),
      alt: ""
    }
  }), _c("div", {
    staticClass: "nums"
  }, [_vm._v(_vm._s(_vm.onlineCount))])]) : _vm._e()])])]);
};
var staticRenderFns = [];
render._withStripped = true;


/***/ }),

/***/ "./node_modules/cache-loader/dist/cjs.js?{\"cacheDirectory\":\"node_modules/.cache/vue-loader\",\"cacheIdentifier\":\"caf44c8e-vue-loader-template\"}!./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/views/home/page.vue?vue&type=template&id=eba4dcd6&scoped=true":
/*!*******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/cache-loader/dist/cjs.js?{"cacheDirectory":"node_modules/.cache/vue-loader","cacheIdentifier":"caf44c8e-vue-loader-template"}!./node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/babel-loader/lib!./node_modules/vue-loader/lib/loaders/templateLoader.js??ref--6!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader/lib??vue-loader-options!./src/views/home/page.vue?vue&type=template&id=eba4dcd6&scoped=true ***!
  \*******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
/* harmony import */ var core_js_modules_es_regexp_flags_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! core-js/modules/es.regexp.flags.js */ "./node_modules/core-js/modules/es.regexp.flags.js");
/* harmony import */ var core_js_modules_es_regexp_flags_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_regexp_flags_js__WEBPACK_IMPORTED_MODULE_0__);

var render = function render() {
  var _vm = this,
    _c = _vm._self._c;
  return _c("div", {
    staticClass: "index-container page-content anothpage"
  }, [_c("div", {
    staticClass: "tophead"
  }, [_vm._m(0), _c("div", {
    staticClass: "action-section"
  }, [!_vm.isLoginStatus ? _c("div", {
    staticClass: "login-btn",
    on: {
      click: _vm.toLogin
    }
  }, [_vm._v(" " + _vm._s(_vm.$t("language.login")) + " ")]) : _vm._e(), !_vm.isLoginStatus ? _c("div", {
    staticClass: "login-btn",
    on: {
      click: function ($event) {
        return _vm.scanQrcode();
      }
    }
  }, [_vm._v(" " + _vm._s(_vm.$t("language.newRegistry")) + " ")]) : _vm._e(), _vm.isLoginStatus ? _c("div", {
    staticClass: "user-info"
  }, [_c("div", {
    staticClass: "username"
  }, [_vm._v(_vm._s(_vm.uesrInfoData.username))])]) : _vm._e(), _c("div", {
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
  })])])]), _c("div", {
    staticClass: "wrap-content"
  }, [_c("div", {
    staticClass: "menuslist"
  }, [_c("div", {
    staticClass: "rights"
  }, [_c("div", {
    staticClass: "menu-item",
    on: {
      click: function ($event) {
        return _vm.routerChnageHandle("/recharge?type=1");
      }
    }
  }, [_c("img", {
    attrs: {
      src: __webpack_require__(/*! @/assets/img/newPage/10013/chognzhi.svg */ "./src/assets/img/newPage/10013/chognzhi.svg")
    }
  }), _c("div", {
    staticClass: "fonts"
  }, [_vm._v(_vm._s(_vm.$t("language.recharge")))])]), _c("div", {
    staticClass: "menu-item",
    on: {
      click: function ($event) {
        return _vm.routerChnageHandle("/recharge?type=2");
      }
    }
  }, [_c("img", {
    attrs: {
      src: __webpack_require__(/*! @/assets/img/newPage/10013/tixian.svg */ "./src/assets/img/newPage/10013/tixian.svg")
    }
  }), _c("div", {
    staticClass: "fonts"
  }, [_vm._v(_vm._s(_vm.$t("language.withdraw")))])])])])]), _c("div", {
    staticClass: "warpper"
  }, [_c("van-swipe", {
    staticClass: "my-swipe",
    attrs: {
      autoplay: 3000,
      "indicator-color": "white"
    }
  }, [!_vm.bannerList.length ? _c("van-swipe-item", [_c("div", {
    staticClass: "default_img"
  })]) : _vm._e(), _vm._l(_vm.bannerList, function (image, index) {
    return _c("van-swipe-item", {
      key: index
    }, [_c("div", {
      staticClass: "image-bg",
      style: {
        backgroundImage: `url(${image.smallImgUrl})`
      }
    }), image.smallImgUrl ? _c("img", {
      staticClass: "image-rl",
      attrs: {
        src: image.smallImgUrl
      }
    }) : _vm._e()]);
  })], 2)], 1), _c("div", {
    staticClass: "listareastabs"
  }, [_c("div", {
    staticClass: "title"
  }, [_vm._v(" " + _vm._s(_vm.$t("language.hotMatchicoFonts")) + " ")])]), _c("div", {
    staticClass: "listscollre"
  }, [_c("div", {
    staticClass: "hot-match-grid"
  }, _vm._l(_vm.hotMatchList.slice(0, 4), function (item, index) {
    return _c("div", {
      key: index,
      staticClass: "match-card",
      on: {
        click: function ($event) {
          return _vm.toNavigate(item);
        }
      }
    }, [_c("div", {
      staticClass: "match-header"
    }, [_c("div", {
      staticClass: "match-status"
    }, [_vm._v(_vm._s(_vm.$t("language.closeDistance")))]), _c("div", {
      staticClass: "match-time"
    }, [_vm._v(_vm._s(item.matchTime))])]), _c("div", {
      staticClass: "league-name"
    }, [_vm._v(_vm._s(item.leagueName))]), _c("div", {
      staticClass: "teams-container"
    }, [_c("div", {
      staticClass: "team home-team"
    }, [_c("img", {
      directives: [{
        name: "lazy",
        rawName: "v-lazy",
        value: {
          loading: _vm.globalDefultIcon,
          error: _vm.globalDefultIcon,
          src: item.teamhIcon
        },
        expression: "{\n                loading: globalDefultIcon,\n                error: globalDefultIcon,\n                src: item.teamhIcon\n              }"
      }],
      staticClass: "team-logo",
      attrs: {
        alt: ""
      }
    }), _c("div", {
      staticClass: "team-name"
    }, [_vm._v(_vm._s(item.hostName))])]), _c("div", {
      staticClass: "team away-team"
    }, [_c("img", {
      directives: [{
        name: "lazy",
        rawName: "v-lazy",
        value: {
          loading: _vm.globalDefultIcon,
          error: _vm.globalDefultIcon,
          src: item.teamcIcon
        },
        expression: "{\n                loading: globalDefultIcon,\n                error: globalDefultIcon,\n                src: item.teamcIcon\n              }"
      }],
      staticClass: "team-logo",
      attrs: {
        alt: ""
      }
    }), _c("div", {
      staticClass: "team-name"
    }, [_vm._v(_vm._s(item.guestName))])])]), _c("div", {
      staticClass: "match-footer"
    }, [_c("div", {
      staticClass: "volume-info"
    }, [_c("span", {
      staticClass: "volume-label"
    }, [_vm._v(_vm._s(_vm.$t("language.volumefonts")))]), _c("span", {
      staticClass: "volume-value"
    }, [_vm._v(_vm._s(item.amountCount))])]), _c("div", {
      staticClass: "score"
    }, [_c("span", {
      staticClass: "score-value"
    }, [_vm._v(_vm._s(item.hostScore || 0) + " - " + _vm._s(item.guestScore || 0))])])])]);
  }), 0)]), _vm.isShowNewYearActivity ? _c("div", {
    staticClass: "mask-area"
  }) : _vm._e(), _vm.isShowNewYearActivity ? _c("div", {
    staticClass: "commonnocement"
  }, [_c("div", {
    staticClass: "noticeblock"
  }, [_c("div", {
    staticClass: "topheader"
  }, [_c("div", {
    staticClass: "headerimg lingrdients"
  }, [_vm._v(_vm._s(_vm.$t("language.adasd")))]), _c("div", {
    staticClass: "rightclose",
    on: {
      click: _vm.closeChange
    }
  }, [_c("img", {
    attrs: {
      src: __webpack_require__(/*! @/assets/img/annoceclose.png */ "./src/assets/img/annoceclose.png")
    }
  })])]), _c("div", {
    staticClass: "wrapercolor"
  }, [_c("div", {
    staticClass: "content"
  }, _vm._l(_vm.noticeContentList, function (item, index) {
    return _c("div", {
      key: index,
      staticClass: "item"
    }, [_c("div", {
      staticClass: "titles"
    }, [_vm._v(_vm._s(item.noticeTitle))]), _c("div", {
      staticClass: "fonts"
    }, [_vm._v(_vm._s(item.noticeContent))])]);
  }), 0), _c("div", {
    staticClass: "selecthase",
    on: {
      click: _vm.selectChange
    }
  }, [_vm.noNoticeStatus ? _c("div", {
    staticClass: "dots"
  }) : _c("img", {
    attrs: {
      src: __webpack_require__("./src/assets/img sync recursive ^\\.\\/.*gouxuan\\.png$")(`./${_vm.themeOprationIdList.includes(_vm.$store.state.app.oprationId) ? `${_vm.$store.state.app.oprationId}/` : ""}gouxuan.png`)
    }
  }), _c("div", {
    staticClass: "fonts"
  }, [_vm._v(_vm._s(_vm.$t("language.ewq")))])])])])]) : _vm._e(), _c("div", {
    directives: [{
      name: "show",
      rawName: "v-show",
      value: _vm.fissionEnable,
      expression: "fissionEnable"
    }],
    staticClass: "floatball_red",
    style: {
      top: _vm.position.jinqiuley + "px",
      left: _vm.position.jinqiulex + "px",
      transition: _vm.jinqiuleflags ? "unset" : "all 300ms ease 0s"
    },
    attrs: {
      id: "jinqiuleBlock"
    },
    on: {
      mousedown: function ($event) {
        $event.preventDefault();
        return _vm.jinqiuledown.apply(null, arguments);
      },
      touchstart: function ($event) {
        $event.stopPropagation();
        return _vm.jinqiuledown.apply(null, arguments);
      },
      mousemove: function ($event) {
        $event.preventDefault();
        return _vm.jinqiulemove.apply(null, arguments);
      },
      touchmove: function ($event) {
        $event.stopPropagation();
        return _vm.jinqiulemove.apply(null, arguments);
      },
      mouseup: function ($event) {
        $event.preventDefault();
        return _vm.jinqiuleend.apply(null, arguments);
      },
      touchend: function ($event) {
        $event.stopPropagation();
        return _vm.jinqiuleend.apply(null, arguments);
      }
    }
  }, [_c("div", {
    staticClass: "hotarea fixed-area"
  }, [_vm._m(1), _c("div", {
    staticStyle: {
      height: "100%",
      width: "100%",
      position: "absolute",
      top: "0",
      left: "0",
      bottom: "0",
      right: "0",
      "z-index": "1"
    },
    on: {
      click: _vm.tojinquilePage
    }
  })])]), _c("div", {
    directives: [{
      name: "show",
      rawName: "v-show",
      value: _vm.hlbEnable,
      expression: "hlbEnable"
    }],
    staticClass: "floatball_red",
    style: {
      top: _vm.position.y + "px",
      left: _vm.position.x + "px",
      transition: _vm.flags ? "unset" : "all 300ms ease 0s"
    },
    attrs: {
      id: "redBlock"
    },
    on: {
      mousedown: function ($event) {
        $event.preventDefault();
        return _vm.down.apply(null, arguments);
      },
      touchstart: function ($event) {
        $event.stopPropagation();
        return _vm.down.apply(null, arguments);
      },
      mousemove: function ($event) {
        $event.preventDefault();
        return _vm.move.apply(null, arguments);
      },
      touchmove: function ($event) {
        $event.stopPropagation();
        return _vm.move.apply(null, arguments);
      },
      mouseup: function ($event) {
        $event.preventDefault();
        return _vm.end.apply(null, arguments);
      },
      touchend: function ($event) {
        $event.stopPropagation();
        return _vm.end.apply(null, arguments);
      }
    }
  }, [_c("div", {
    directives: [{
      name: "show",
      rawName: "v-show",
      value: _vm.redarea,
      expression: "redarea"
    }],
    staticClass: "hotarea fixed-area"
  }, [_vm._m(2), _c("div", {
    staticStyle: {
      height: "100%",
      width: "100%",
      position: "absolute",
      top: "0",
      left: "0",
      bottom: "0",
      right: "0",
      "z-index": "1"
    },
    on: {
      click: _vm.toRedPage
    }
  }), _c("div", {
    staticClass: "imgswrap",
    on: {
      click: function ($event) {
        $event.preventDefault();
        if ($event.target !== $event.currentTarget) return null;
        return _vm.closeRed.apply(null, arguments);
      }
    }
  }, [_c("img", {
    staticClass: "closebtn",
    attrs: {
      src: __webpack_require__(/*! @/assets/img/home_close.png */ "./src/assets/img/home_close.png")
    }
  })])])]), _vm.appList.length ? _c("div", {
    staticClass: "ownerBlocks",
    style: {
      top: _vm.chatposition.y + "px",
      left: _vm.chatposition.x + "px",
      transition: _vm.chatflags ? "unset" : "all 300ms ease 0s"
    },
    attrs: {
      id: "chatBlock"
    },
    on: {
      mousedown: function ($event) {
        $event.preventDefault();
        return _vm.chatdown.apply(null, arguments);
      },
      touchstart: function ($event) {
        $event.stopPropagation();
        return _vm.chatdown.apply(null, arguments);
      },
      mousemove: function ($event) {
        $event.preventDefault();
        return _vm.chatmove.apply(null, arguments);
      },
      touchmove: function ($event) {
        $event.stopPropagation();
        return _vm.chatmove.apply(null, arguments);
      },
      mouseup: function ($event) {
        $event.preventDefault();
        return _vm.chatend.apply(null, arguments);
      },
      touchend: function ($event) {
        $event.stopPropagation();
        return _vm.chatend.apply(null, arguments);
      }
    }
  }, [_c("div", {
    staticClass: "hotarea fixed-area"
  }, [_c("div", {
    staticClass: "mainimgs"
  }, [_c("img", {
    staticClass: "rarotes",
    attrs: {
      src: _vm.appList[0] && _vm.appList[0].icon,
      alt: ""
    }
  }), _c("div", {
    class: [_vm.appList.length > 1 ? `menulist-${_vm.appList.length}` : "menulist", _vm.expandstyle ? _vm.floatsAtstation : ""]
  }, _vm._l(_vm.appList, function (item) {
    return _c("div", {
      key: item.key,
      staticClass: "imgwrap",
      on: {
        click: function ($event) {
          return _vm.toOtherApp(item.mobileUrl, item.pcUrl);
        }
      }
    }, [_c("img", {
      attrs: {
        src: item.icon,
        alt: ""
      }
    })]);
  }), 0)]), _c("div", {
    staticStyle: {
      height: "100%",
      width: "100%",
      position: "absolute",
      top: "0",
      left: "0",
      bottom: "0",
      right: "0",
      "z-index": "1"
    },
    on: {
      click: _vm.expandMenu
    }
  })])]) : _vm._e(), _c("dialog-notice", {
    attrs: {
      ishiddens: _vm.ishiddens,
      noticeMessageData: _vm.noticeMessageData
    },
    on: {
      hideDialogHandle: _vm.closeMessageModal
    }
  }), _c("SideMenu", {
    attrs: {
      visible: _vm.isSideMenuOpen,
      "brand-name": "FIFA"
    },
    on: {
      close: _vm.closeSideMenu,
      navigate: _vm.navigateTo
    }
  })], 1);
};
var staticRenderFns = [function () {
  var _vm = this,
    _c = _vm._self._c;
  return _c("div", {
    staticClass: "brand-section"
  }, [_c("div", {
    staticClass: "brand-name"
  }, [_vm._v("FIFA")])]);
}, function () {
  var _vm = this,
    _c = _vm._self._c;
  return _c("div", {
    staticClass: "mainimgs floaigimgs"
  }, [_c("img", {
    attrs: {
      src: __webpack_require__(/*! @/assets/img/jinqiule.png */ "./src/assets/img/jinqiule.png"),
      alt: ""
    }
  })]);
}, function () {
  var _vm = this,
    _c = _vm._self._c;
  return _c("div", {
    staticClass: "mainimgs"
  }, [_c("img", {
    attrs: {
      src: __webpack_require__(/*! @/assets/img/interestgolden.gif */ "./src/assets/img/interestgolden.gif"),
      alt: ""
    }
  })]);
}];
render._withStripped = true;


/***/ }),

/***/ "./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/components/newNotice.vue?vue&type=style&index=0&id=e90f9e90&lang=scss&scoped=true":
/*!*********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src??ref--9-oneOf-1-2!./node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader/lib??vue-loader-options!./src/components/newNotice.vue?vue&type=style&index=0&id=e90f9e90&lang=scss&scoped=true ***!
  \*********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// Imports
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
exports = ___CSS_LOADER_API_IMPORT___(false);
// Module
exports.push([module.i, ".notice[data-v-e90f9e90] {\n  width: 100%;\n  height: 30px;\n}\n.notice .notice_icon[data-v-e90f9e90] {\n    width: 13.5px;\n    height: 11.5px;\n    float: right;\n}\n.notice .notice_icon img[data-v-e90f9e90] {\n      display: block;\n      width: 13.5px;\n      height: 11.5px;\n}\n.notice .notice_main[data-v-e90f9e90] {\n    height: 30px;\n    display: flex;\n    align-items: center;\n    border-radius: 5px 5px 5px 5px;\n    background-color: #fff;\n    box-sizing: border-box;\n    padding: 0 10px;\n}\n[data-theme='yaying-theme'] .notice .notice_main[data-v-e90f9e90] {\n      background: rgba(255, 255, 255, 0.5);\n}\n[data-theme='huangguan-theme'] .notice .notice_main[data-v-e90f9e90] {\n      background: rgba(0, 0, 0, 0.5);\n}\n[data-theme='eight-theme'] .notice .notice_main[data-v-e90f9e90] {\n      background: #25252b;\n}\n[data-theme='kk-theme'] .notice .notice_main[data-v-e90f9e90] {\n      background: rgba(255, 255, 255, 0.6);\n}\n.notice .notice_main .notice_main_left[data-v-e90f9e90] {\n      height: 16.5px;\n      float: left;\n      white-space: nowrap;\n      font-family: fangzenghanzheng;\n      color: #5D3EE1;\n}\n.notice .notice_main .notice_main_right[data-v-e90f9e90] {\n      float: left;\n      font-size: 12px;\n      color: #333;\n      overflow: hidden;\n      line-height: 24px;\n      height: 24px;\n      margin-left: 10px;\n      background: #fff;\n      border-radius: 4px;\n      padding: 0 6px;\n}\n.notice .notice_main .notice_main_right .notice_test[data-v-e90f9e90] {\n        white-space: nowrap;\n        height: 24px;\n        padding: 0 10px;\n        box-sizing: border-box;\n        overflow: hidden;\n}\n.notice .notice_main .notice_main_right .notice_test ul[data-v-e90f9e90] {\n          display: flex;\n          height: 24px;\n          overflow: hidden;\n}\n.notice .notice_main .notice_main_right .notice_test ul li[data-v-e90f9e90] {\n            flex: 1;\n            margin-right: 70px;\n            text-decoration: none;\n            display: block;\n            font-size: 12px;\n            color: #929ec1;\n}\n.notice .notice_main .notice_main_right_content[data-v-e90f9e90] {\n      height: 17.5px;\n      padding: 0 10px;\n      border-radius: 8.25px 8.25px;\n      display: flex;\n      align-items: center;\n      justify-content: center;\n      color: #fff;\n      background: #c0ccf4;\n      margin-left: 10px;\n}\n.notice .notice_main .notice_main_right_content img[data-v-e90f9e90] {\n        width: 16.5px;\n        height: 10.5px;\n        margin-right: 5px;\n}\n.notice .notice_main .notice_main_right_content .nums[data-v-e90f9e90] {\n        font-size: 12px;\n        color: #fff;\n}\n", ""]);
// Exports
module.exports = exports;


/***/ }),

/***/ "./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/views/home/page.vue?vue&type=style&index=0&id=eba4dcd6&lang=scss&scoped=true":
/*!****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src??ref--9-oneOf-1-2!./node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader/lib??vue-loader-options!./src/views/home/page.vue?vue&type=style&index=0&id=eba4dcd6&lang=scss&scoped=true ***!
  \****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// Imports
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
var ___CSS_LOADER_GET_URL_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/getUrl.js */ "./node_modules/css-loader/dist/runtime/getUrl.js");
var ___CSS_LOADER_URL_IMPORT_0___ = __webpack_require__(/*! ../../assets/img/home/lanebg.png */ "./src/assets/img/home/lanebg.png");
exports = ___CSS_LOADER_API_IMPORT___(false);
var ___CSS_LOADER_URL_REPLACEMENT_0___ = ___CSS_LOADER_GET_URL_IMPORT___(___CSS_LOADER_URL_IMPORT_0___);
// Module
exports.push([module.i, ".van-overlay {\n  display: none !important;\n}\n.anothpage .advertising[data-v-eba4dcd6] {\n  font-size: 13px;\n  height: 41px;\n  line-height: 40px;\n  padding: 0 13px;\n  padding-bottom: 0;\n  display: flex;\n  justify-content: space-between;\n  position: sticky;\n  top: 45px;\n  z-index: 1;\n  background: #fff;\n  box-shadow: 0 1px 6px 0 rgba(0, 0, 0, 0.2);\n}\n.anothpage .advertising .inses[data-v-eba4dcd6] {\n    display: flex;\n    align-items: center;\n    justify-content: flex-start;\n}\n.anothpage .advertising .lineas[data-v-eba4dcd6] {\n    display: inline-block;\n    max-width: 180px;\n    text-overflow: ellipsis;\n    overflow: hidden;\n    white-space: nowrap;\n}\n.anothpage .advertising .rightstyles[data-v-eba4dcd6] {\n    color: #fe0101;\n    white-space: nowrap;\n    font-weight: 600;\n}\n.anothpage .tophead[data-v-eba4dcd6] {\n  height: calc(50px + env(safe-area-inset-top));\n  color: #fff;\n  font-size: 15px;\n  font-weight: 700;\n  text-align: center;\n  background: linear-gradient(97deg, #f01e28, #c90811);\n  width: 100%;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 4px 10px;\n  box-sizing: border-box;\n  position: fixed;\n  top: 0;\n  left: 0;\n  right: 0;\n  z-index: 3;\n  box-shadow: 0px 2px 6px 0px rgba(68, 93, 158, 0.11);\n  padding-top: env(safe-area-inset-top);\n}\n.anothpage .tophead .brand-section[data-v-eba4dcd6] {\n    display: flex;\n    align-items: center;\n    justify-content: flex-start;\n    color: #fff;\n    flex: 1;\n}\n.anothpage .tophead .brand-section .brand-name[data-v-eba4dcd6] {\n      font-weight: bold;\n      font-size: 18px;\n      color: #fff;\n      font-style: italic;\n}\n.anothpage .tophead .action-section[data-v-eba4dcd6] {\n    display: flex;\n    align-items: center;\n    justify-content: flex-end;\n    flex: 1;\n    gap: 15px;\n}\n.anothpage .tophead .action-section .login-btn[data-v-eba4dcd6] {\n      background: #4a4a4a;\n      color: #fff;\n      font-size: 14px;\n      font-weight: 600;\n      padding: 8px 16px;\n      border-radius: 4px;\n      width: 60px;\n      cursor: pointer;\n      border: none;\n}\n.anothpage .tophead .action-section .user-info[data-v-eba4dcd6] {\n      display: flex;\n      align-items: center;\n      justify-content: flex-end;\n}\n.anothpage .tophead .action-section .user-info .username[data-v-eba4dcd6] {\n        color: #fff;\n        font-size: 14px;\n        font-weight: 600;\n}\n.anothpage .tophead .action-section .hamburger-menu[data-v-eba4dcd6] {\n      display: flex;\n      flex-direction: column;\n      justify-content: space-between;\n      width: 24px;\n      height: 18px;\n      cursor: pointer;\n}\n.anothpage .tophead .action-section .hamburger-menu .hamburger-line[data-v-eba4dcd6] {\n        height: 3px;\n        background-color: #fff;\n        border-radius: 2px;\n}\n.anothpage .warpper[data-v-eba4dcd6] {\n  position: relative;\n  margin-top: 5px;\n  box-sizing: border-box;\n}\n.anothpage .warpper .image-rl[data-v-eba4dcd6] {\n    position: relative;\n    z-index: 2;\n}\n.anothpage .warpper .image-bg[data-v-eba4dcd6] {\n    position: absolute;\n    top: 0;\n    left: 0;\n    width: 100%;\n    height: 100%;\n    background-size: 200% 200%;\n    background-position: center center;\n    filter: blur(1.33333vw) brightness(0.8);\n}\n.anothpage .warpper .default_img[data-v-eba4dcd6] {\n    width: 100%;\n    background-color: #ddd;\n    height: 150px;\n    display: flex;\n    align-items: center;\n    flex-direction: column;\n    justify-content: center;\n}\n.anothpage .warpper .my-swipe .van-swipe-item[data-v-eba4dcd6] {\n    text-align: center;\n    width: 100%;\n}\n.anothpage .warpper .my-swipe .van-swipe-item img[data-v-eba4dcd6] {\n      width: auto;\n      height: 150px;\n      background: #fff;\n}\n.anothpage .noticearea[data-v-eba4dcd6] {\n  width: 100%;\n  box-sizing: border-box;\n  padding: 0 10px;\n  margin-top: 8px;\n}\n.anothpage .wrap-content[data-v-eba4dcd6] {\n  margin-top: env(safe-area-inset-top);\n}\n.anothpage .menuslist[data-v-eba4dcd6] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  background: #262834;\n  height: 80px;\n  padding: 0 10px;\n  box-sizing: border-box;\n}\n.anothpage .menuslist .lefts .toplines[data-v-eba4dcd6] {\n    display: flex;\n    align-items: center;\n}\n.anothpage .menuslist .lefts .toplines .amounts[data-v-eba4dcd6] {\n      color: #9aa4c2;\n      font-size: 12px;\n      margin-right: 5px;\n}\n.anothpage .menuslist .lefts .toplines .vips[data-v-eba4dcd6] {\n      width: 42px;\n      height: 16px;\n      color: #fff;\n      background: linear-gradient(to right, #fe0101, #d40000);\n      border-radius: 4px 4px;\n      padding: 2px 0;\n      text-align: center;\n      font-weight: 600;\n}\n.anothpage .menuslist .lefts .bottomlines[data-v-eba4dcd6] {\n    color: #414655;\n    font-size: 18px;\n    font-weight: bold;\n    font-family: DINProMedium;\n}\n.anothpage .menuslist .lefts .bottomlines .fixas[data-v-eba4dcd6] {\n      font-size: 12px;\n      margin-right: 4px;\n      display: inline-block;\n}\n.anothpage .menuslist .lefts .unlogin[data-v-eba4dcd6] {\n    font-weight: bold;\n    font-size: 14px;\n    margin-bottom: 4px;\n    white-space: nowrap;\n}\n.anothpage .menuslist .lefts .unloginfonts[data-v-eba4dcd6] {\n    font-weight: bold;\n    font-size: 12px;\n    white-space: nowrap;\n}\n.anothpage .menuslist .rights[data-v-eba4dcd6] {\n    display: flex;\n    align-items: center;\n    justify-content: space-around;\n    padding: 5px 10px;\n    width: 100%;\n    height: 100%;\n    box-sizing: border-box;\n}\n.anothpage .menuslist .rights .menu-item[data-v-eba4dcd6] {\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      flex-direction: column;\n      width: 56px;\n      height: 50px;\n}\n.anothpage .menuslist .rights .menu-item img[data-v-eba4dcd6] {\n        width: 32px;\n        height: 28px;\n}\n.anothpage .menuslist .rights .menu-item .fonts[data-v-eba4dcd6] {\n        color: #fff;\n        font-size: 12px;\n        width: 60px;\n        text-align: center;\n        text-overflow: ellipsis;\n        overflow: hidden;\n}\n.anothpage .istsarea[data-v-eba4dcd6] {\n  padding: 0 10px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-top: 7px;\n}\n.anothpage .istsarea .loginsreas[data-v-eba4dcd6] {\n    width: 100%;\n    height: 62px;\n    position: relative;\n}\n.anothpage .istsarea .loginsreas img.bigimgs[data-v-eba4dcd6] {\n      width: 100%;\n      height: 100%;\n}\n.anothpage .istsarea .loginsreas .lofin[data-v-eba4dcd6] {\n      position: absolute;\n      width: 100%;\n      height: 100%;\n      left: 0;\n      right: 0;\n      bottom: 0;\n      top: 0;\n      padding: 10px;\n      box-sizing: border-box;\n      display: flex;\n      align-items: flex-start;\n      justify-content: space-between;\n      flex-direction: column;\n}\n.anothpage .istsarea .loginsreas .lofin .topslines[data-v-eba4dcd6] {\n        display: flex;\n        align-items: center;\n        justify-content: space-between;\n        width: 100%;\n}\n.anothpage .istsarea .loginsreas .lofin .topslines .lefts[data-v-eba4dcd6] {\n          color: #666666;\n          font-size: 12px;\n}\n.anothpage .istsarea .loginsreas .lofin .topslines .rights[data-v-eba4dcd6] {\n          color: #666666;\n          font-size: 12px;\n}\n.anothpage .istsarea .loginsreas .lofin .topslines .amounts[data-v-eba4dcd6] {\n          color: #333;\n          font-size: 12px;\n          margin-right: 5px;\n}\n.anothpage .istsarea .loginsreas .lofin .topslines .vips[data-v-eba4dcd6] {\n          width: 42px;\n          height: 16px;\n          color: #fff;\n          background: linear-gradient(to right, #ffca32, #fc9414);\n          border-radius: 4px 4px;\n          padding: 2px 0;\n          text-align: center;\n}\n.anothpage .istsarea .loginsreas .lofin .bottomslines[data-v-eba4dcd6] {\n        color: #333;\n        font-size: 15px;\n        font-weight: bold;\n}\n.anothpage .istsarea .loginsreas .lofin .bottomlines[data-v-eba4dcd6] {\n        color: #414655;\n        font-size: 18px;\n        font-weight: bold;\n        font-family: DINProMedium;\n}\n.anothpage .istsarea .loginsreas .lofin .bottomlines .fixas[data-v-eba4dcd6] {\n          font-size: 12px;\n          margin-right: 4px;\n          display: inline-block;\n}\n.anothpage .istsarea .btnsblock[data-v-eba4dcd6] {\n    flex: 1;\n    border-radius: 6px 6px;\n    height: 40px;\n    color: #8198aa;\n    background: url(" + ___CSS_LOADER_URL_REPLACEMENT_0___ + ");\n    background-size: 100% 100%;\n    background-position: center;\n    background-repeat: no-repeat;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    transition: all 0.3s;\n}\n.anothpage .istsarea .btnsblock img[data-v-eba4dcd6] {\n      width: 18.5px;\n      height: 18.5px;\n      margin-right: 6.5px;\n}\n.anothpage .istsarea .margin-right[data-v-eba4dcd6] {\n    margin-right: 10px;\n}\n.anothpage .istsarea .hasColor[data-v-eba4dcd6] {\n    color: #fff;\n    background: linear-gradient(to right, #fe0101, #d40000);\n}\n.anothpage .listareastabs[data-v-eba4dcd6] {\n  border-radius: 10px 10px 0 0;\n  overflow: hidden;\n}\n.anothpage .listareastabs .title[data-v-eba4dcd6] {\n    color: #333;\n    font-size: 14px;\n    font-weight: bold;\n    padding: 10px;\n}\n.anothpage .listscollre[data-v-eba4dcd6] {\n  padding: 0 10px;\n  padding-bottom: 70px;\n}\n.anothpage .listscollre .hot-match-grid[data-v-eba4dcd6] {\n    display: grid;\n    grid-template-columns: 1fr 1fr;\n    gap: 10px;\n    width: 100%;\n}\n.anothpage .listscollre .match-card[data-v-eba4dcd6] {\n    background: #fff;\n    padding: 12px;\n    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);\n    cursor: pointer;\n    transition: transform 0.2s ease;\n}\n.anothpage .listscollre .match-card[data-v-eba4dcd6]:hover {\n      transform: translateY(-2px);\n}\n.anothpage .listscollre .match-card .match-header[data-v-eba4dcd6] {\n      display: flex;\n      justify-content: space-between;\n      align-items: center;\n      margin-bottom: 8px;\n}\n.anothpage .listscollre .match-card .match-header .match-status[data-v-eba4dcd6] {\n        background: #c52222;\n        color: #fff;\n        font-size: 10px;\n        padding: 2px 6px;\n        border-radius: 8px;\n        font-weight: 500;\n        width: 40%;\n        margin-right: 10px;\n}\n.anothpage .listscollre .match-card .match-header .match-time[data-v-eba4dcd6] {\n        color: #666;\n        font-size: 11px;\n        font-weight: 500;\n}\n.anothpage .listscollre .match-card .league-name[data-v-eba4dcd6] {\n      color: #333;\n      font-size: 12px;\n      font-weight: 600;\n      margin-bottom: 12px;\n      text-align: left;\n}\n.anothpage .listscollre .match-card .teams-container[data-v-eba4dcd6] {\n      margin-bottom: 12px;\n}\n.anothpage .listscollre .match-card .teams-container .team[data-v-eba4dcd6] {\n        display: flex;\n        align-items: center;\n        margin-bottom: 6px;\n}\n.anothpage .listscollre .match-card .teams-container .team[data-v-eba4dcd6]:last-child {\n          margin-bottom: 0;\n}\n.anothpage .listscollre .match-card .teams-container .team .team-logo[data-v-eba4dcd6] {\n          width: 16px;\n          height: 16px;\n          border-radius: 50%;\n          margin-right: 6px;\n          -o-object-fit: cover;\n             object-fit: cover;\n}\n.anothpage .listscollre .match-card .teams-container .team .team-name[data-v-eba4dcd6] {\n          font-size: 11px;\n          color: #555;\n          flex: 1;\n          overflow: hidden;\n          text-overflow: ellipsis;\n          white-space: nowrap;\n}\n.anothpage .listscollre .match-card .teams-container .home-team .team-name[data-v-eba4dcd6] {\n        font-weight: 600;\n}\n.anothpage .listscollre .match-card .match-footer[data-v-eba4dcd6] {\n      display: flex;\n      justify-content: space-between;\n      align-items: center;\n      padding-top: 8px;\n      border-top: 1px solid #f0f0f0;\n}\n.anothpage .listscollre .match-card .match-footer .volume-info[data-v-eba4dcd6] {\n        display: flex;\n        flex-direction: column;\n}\n.anothpage .listscollre .match-card .match-footer .volume-info .volume-label[data-v-eba4dcd6] {\n          font-size: 9px;\n          color: #999;\n          margin-bottom: 2px;\n}\n.anothpage .listscollre .match-card .match-footer .volume-info .volume-value[data-v-eba4dcd6] {\n          font-size: 11px;\n          font-weight: 600;\n          color: #fe0101;\n}\n.anothpage .listscollre .match-card .match-footer .score .score-value[data-v-eba4dcd6] {\n        font-size: 14px;\n        font-weight: 700;\n        color: #333;\n        font-family: 'DINProMedium', Arial, sans-serif;\n}\n.anothpage .floatball_red[data-v-eba4dcd6] {\n  width: 60px;\n  height: 60px;\n  padding: 5px;\n  z-index: 11;\n  position: fixed;\n  top: 60px;\n  right: 310px;\n  transition: all 300ms ease 0s;\n}\n.anothpage .floatball_red .fixed-area[data-v-eba4dcd6] {\n    position: relative;\n}\n.anothpage .floatball_red .fixed-area .mainimgs[data-v-eba4dcd6] {\n      display: block;\n}\n.anothpage .floatball_red .fixed-area .mainimgs img[data-v-eba4dcd6] {\n        width: 60px;\n        height: 60px;\n}\n.anothpage .floatball_red .fixed-area .floaigimgs img[data-v-eba4dcd6] {\n      width: 60px;\n      height: auto;\n      animation: ani-img-bounce-eba4dcd6 1s 0s ease-in-out infinite;\n}\n@keyframes ani-img-bounce-eba4dcd6 {\n0% {\n    transform: scale(1);\n}\n50% {\n    transform: scale(0.9);\n}\nto {\n    transform: scale(1);\n}\n}\n.anothpage .floatball_red .fixed-area .imgswrap[data-v-eba4dcd6] {\n      width: 14.5px;\n      height: 14.5px;\n      position: absolute;\n      z-index: 3;\n      border-radius: 50%;\n}\n.anothpage .floatball_red .fixed-area .closebtn[data-v-eba4dcd6] {\n      width: 14.5px;\n      height: 14.5px;\n}\n.anothpage .floatball_red .hotarea[data-v-eba4dcd6] {\n    width: 60px;\n    height: 60px;\n}\n.anothpage .floatball_red .hotarea .mainimgs[data-v-eba4dcd6] {\n      width: 60px;\n      height: 60px;\n}\n.anothpage .floatball_red .hotarea .imgswrap[data-v-eba4dcd6] {\n      top: -20px;\n      right: -6px;\n}\n.anothpage .ownerBlocks1[data-v-eba4dcd6] {\n  width: 40px;\n  height: 40px;\n  padding: 5px;\n  z-index: 11;\n  position: fixed;\n  top: 40px;\n  right: 310px;\n  transition: all 300ms ease 0s;\n}\n.anothpage .ownerBlocks1 .hotarea[data-v-eba4dcd6] {\n    position: relative;\n}\n.anothpage .ownerBlocks1 .hotarea .mainimgs[data-v-eba4dcd6] {\n      display: block;\n      border-radius: 50%;\n      position: relative;\n}\n.anothpage .ownerBlocks1 .hotarea .mainimgs img[data-v-eba4dcd6] {\n        width: 40px;\n        height: 40px;\n        border-radius: 50%;\n        box-shadow: 0px 0px 6px 0px rgba(91, 125, 239, 0.2);\n}\n.anothpage .ownerBlocks1 .hotarea .mainimgs .menulist[data-v-eba4dcd6] {\n        transform: scale(0);\n        transition: transform 1s 0.07s;\n        z-index: -1;\n}\n.anothpage .ownerBlocks1 .hotarea .mainimgs .menulist .imgwrap[data-v-eba4dcd6] {\n          position: absolute;\n          top: -20px;\n          left: -90px;\n          transform-origin: 120px 0;\n          transition: all 0.6s;\n}\n.anothpage .ownerBlocks1 .hotarea .mainimgs .menulist .imgwrap img[data-v-eba4dcd6] {\n            width: 40px;\n            height: 40px;\n            border-radius: 50%;\n            box-shadow: 0px 0px 6px 0px rgba(91, 125, 239, 0.2);\n}\n.anothpage .ownerBlocks1 .hotarea .mainimgs .expandstyleleft[data-v-eba4dcd6] {\n        transition: transform 0.4s 0.08s, z-index 0s 0.5s;\n        transform: scale(1);\n        z-index: 1;\n}\n.anothpage .ownerBlocks1 .hotarea .mainimgs .expandstyleleft .imgwrap[data-v-eba4dcd6]:nth-child(1) {\n          transition-delay: 0.02s;\n          transform: rotate(100deg);\n}\n.anothpage .ownerBlocks1 .hotarea .mainimgs .expandstyleleft .imgwrap:nth-child(1) img[data-v-eba4dcd6] {\n            transition-delay: 0.04s;\n            transform: rotate(-100deg);\n}\n.anothpage .ownerBlocks1 .hotarea .mainimgs .expandstyleleft .imgwrap[data-v-eba4dcd6]:nth-child(2) {\n          transition-delay: 0.04s;\n          transform: rotate(136deg);\n}\n.anothpage .ownerBlocks1 .hotarea .mainimgs .expandstyleleft .imgwrap:nth-child(2) img[data-v-eba4dcd6] {\n            transition-delay: 0.08s;\n            transform: rotate(-136deg);\n}\n.anothpage .ownerBlocks1 .hotarea .mainimgs .expandstyleleft .imgwrap[data-v-eba4dcd6]:nth-child(3) {\n          transition-delay: 0.06s;\n          transform: rotate(172deg);\n}\n.anothpage .ownerBlocks1 .hotarea .mainimgs .expandstyleleft .imgwrap:nth-child(3) img[data-v-eba4dcd6] {\n            transition-delay: 0.12s;\n            transform: rotate(-172deg);\n}\n.anothpage .ownerBlocks1 .hotarea .mainimgs .expandstyleleft .imgwrap[data-v-eba4dcd6]:nth-child(4) {\n          transition-delay: 0.08s;\n          transform: rotate(208deg);\n}\n.anothpage .ownerBlocks1 .hotarea .mainimgs .expandstyleleft .imgwrap:nth-child(4) img[data-v-eba4dcd6] {\n            transition-delay: 0.16s;\n            transform: rotate(-208deg);\n}\n.anothpage .ownerBlocks1 .hotarea .mainimgs .expandstyleleft .imgwrap[data-v-eba4dcd6]:nth-child(5) {\n          transition-delay: 0.1s;\n          transform: rotate(244deg);\n}\n.anothpage .ownerBlocks1 .hotarea .mainimgs .expandstyleleft .imgwrap:nth-child(5) img[data-v-eba4dcd6] {\n            transition-delay: 0.2s;\n            transform: rotate(-244deg);\n}\n.anothpage .ownerBlocks1 .hotarea .mainimgs .expandstyleleft .imgwrap[data-v-eba4dcd6]:nth-child(6) {\n          transition-delay: 0.12s;\n          transform: rotate(280deg);\n}\n.anothpage .ownerBlocks1 .hotarea .mainimgs .expandstyleleft .imgwrap:nth-child(6) img[data-v-eba4dcd6] {\n            transition-delay: 0.24s;\n            transform: rotate(-280deg);\n}\n.anothpage .ownerBlocks1 .hotarea .mainimgs .expandstyleright[data-v-eba4dcd6] {\n        transition: transform 0.4s 0.08s, z-index 0s 0.5s;\n        transform: scale(1);\n        z-index: 1;\n}\n.anothpage .ownerBlocks1 .hotarea .mainimgs .expandstyleright .imgwrap[data-v-eba4dcd6]:nth-child(1) {\n          transition-delay: 0.02s;\n          transform: rotate(100deg);\n}\n.anothpage .ownerBlocks1 .hotarea .mainimgs .expandstyleright .imgwrap:nth-child(1) img[data-v-eba4dcd6] {\n            transition-delay: 0.04s;\n            transform: rotate(-100deg);\n}\n.anothpage .ownerBlocks1 .hotarea .mainimgs .expandstyleright .imgwrap[data-v-eba4dcd6]:nth-child(2) {\n          transition-delay: 0.04s;\n          transform: rotate(64deg);\n}\n.anothpage .ownerBlocks1 .hotarea .mainimgs .expandstyleright .imgwrap:nth-child(2) img[data-v-eba4dcd6] {\n            transition-delay: 0.08s;\n            transform: rotate(-64deg);\n}\n.anothpage .ownerBlocks1 .hotarea .mainimgs .expandstyleright .imgwrap[data-v-eba4dcd6]:nth-child(3) {\n          transition-delay: 0.06s;\n          transform: rotate(28deg);\n}\n.anothpage .ownerBlocks1 .hotarea .mainimgs .expandstyleright .imgwrap:nth-child(3) img[data-v-eba4dcd6] {\n            transition-delay: 0.12s;\n            transform: rotate(28deg);\n}\n.anothpage .ownerBlocks1 .hotarea .mainimgs .expandstyleright .imgwrap[data-v-eba4dcd6]:nth-child(4) {\n          transition-delay: 0.08s;\n          transform: rotate(-8deg);\n}\n.anothpage .ownerBlocks1 .hotarea .mainimgs .expandstyleright .imgwrap:nth-child(4) img[data-v-eba4dcd6] {\n            transition-delay: 0.16s;\n            transform: rotate(8deg);\n}\n.anothpage .ownerBlocks1 .hotarea .mainimgs .expandstyleright .imgwrap[data-v-eba4dcd6]:nth-child(5) {\n          transition-delay: 0.1s;\n          transform: rotate(-44deg);\n}\n.anothpage .ownerBlocks1 .hotarea .mainimgs .expandstyleright .imgwrap:nth-child(5) img[data-v-eba4dcd6] {\n            transition-delay: 0.2s;\n            transform: rotate(44deg);\n}\n.anothpage .ownerBlocks1 .hotarea .mainimgs .expandstyleright .imgwrap[data-v-eba4dcd6]:nth-child(6) {\n          transition-delay: 0.12s;\n          transform: rotate(-80deg);\n}\n.anothpage .ownerBlocks1 .hotarea .mainimgs .expandstyleright .imgwrap:nth-child(6) img[data-v-eba4dcd6] {\n            transition-delay: 0.24s;\n            transform: rotate(80deg);\n}\n.anothpage .ownerBlocks[data-v-eba4dcd6] {\n  width: 40px;\n  height: 40px;\n  padding: 5px;\n  z-index: 11;\n  position: fixed;\n  top: 40px;\n  right: 310px;\n  transition: all 300ms ease 0s;\n}\n.anothpage .ownerBlocks .hotarea[data-v-eba4dcd6] {\n    position: relative;\n}\n.anothpage .ownerBlocks .hotarea .mainimgs[data-v-eba4dcd6] {\n      display: block;\n      border-radius: 50%;\n      position: relative;\n}\n.anothpage .ownerBlocks .hotarea .mainimgs img[data-v-eba4dcd6] {\n        width: 40px;\n        height: 40px;\n        border-radius: 50%;\n        box-shadow: 0px 0px 6px 0px rgba(91, 125, 239, 0.2);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .rarotes[data-v-eba4dcd6] {\n        animation: myRotate-eba4dcd6 2s linear infinite;\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .menulist[data-v-eba4dcd6] {\n        transform: scale(0);\n        transition: transform 1s 0.07s;\n        z-index: -1;\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .menulist .imgwrap[data-v-eba4dcd6] {\n          position: absolute;\n          top: -120px;\n          left: 0;\n          transform-origin: 20px 120px;\n          transition: all 0.6s;\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .menulist .imgwrap img[data-v-eba4dcd6] {\n            background: #fff;\n            width: 40px;\n            height: 40px;\n            border-radius: 50%;\n            box-shadow: 0px 0px 6px 0px rgba(91, 125, 239, 0.2);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .menulist-7[data-v-eba4dcd6],\n      .anothpage .ownerBlocks .hotarea .mainimgs .menulist-8[data-v-eba4dcd6],\n      .anothpage .ownerBlocks .hotarea .mainimgs .menulist-9[data-v-eba4dcd6],\n      .anothpage .ownerBlocks .hotarea .mainimgs .menulist-10[data-v-eba4dcd6],\n      .anothpage .ownerBlocks .hotarea .mainimgs .menulist-11[data-v-eba4dcd6],\n      .anothpage .ownerBlocks .hotarea .mainimgs .menulist-12[data-v-eba4dcd6],\n      .anothpage .ownerBlocks .hotarea .mainimgs .menulist-13[data-v-eba4dcd6],\n      .anothpage .ownerBlocks .hotarea .mainimgs .menulist-14[data-v-eba4dcd6] {\n        transform: scale(0);\n        transition: transform 1s 0.07s;\n        z-index: -1;\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .menulist-7 .imgwrap[data-v-eba4dcd6],\n        .anothpage .ownerBlocks .hotarea .mainimgs .menulist-8 .imgwrap[data-v-eba4dcd6],\n        .anothpage .ownerBlocks .hotarea .mainimgs .menulist-9 .imgwrap[data-v-eba4dcd6],\n        .anothpage .ownerBlocks .hotarea .mainimgs .menulist-10 .imgwrap[data-v-eba4dcd6],\n        .anothpage .ownerBlocks .hotarea .mainimgs .menulist-11 .imgwrap[data-v-eba4dcd6],\n        .anothpage .ownerBlocks .hotarea .mainimgs .menulist-12 .imgwrap[data-v-eba4dcd6],\n        .anothpage .ownerBlocks .hotarea .mainimgs .menulist-13 .imgwrap[data-v-eba4dcd6],\n        .anothpage .ownerBlocks .hotarea .mainimgs .menulist-14 .imgwrap[data-v-eba4dcd6] {\n          position: absolute;\n          top: -140px;\n          left: 0;\n          transform-origin: 20px 120px;\n          transition: all 0.6s;\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .menulist-7 .imgwrap img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .menulist-8 .imgwrap img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .menulist-9 .imgwrap img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .menulist-10 .imgwrap img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .menulist-11 .imgwrap img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .menulist-12 .imgwrap img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .menulist-13 .imgwrap img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .menulist-14 .imgwrap img[data-v-eba4dcd6] {\n            background: #fff;\n            width: 40px;\n            height: 40px;\n            border-radius: 50%;\n            box-shadow: 0px 0px 6px 0px rgba(91, 125, 239, 0.2);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .menulist-7 .imgwrap[data-v-eba4dcd6]:nth-child(7),\n        .anothpage .ownerBlocks .hotarea .mainimgs .menulist-8 .imgwrap[data-v-eba4dcd6]:nth-child(7),\n        .anothpage .ownerBlocks .hotarea .mainimgs .menulist-9 .imgwrap[data-v-eba4dcd6]:nth-child(7),\n        .anothpage .ownerBlocks .hotarea .mainimgs .menulist-10 .imgwrap[data-v-eba4dcd6]:nth-child(7),\n        .anothpage .ownerBlocks .hotarea .mainimgs .menulist-11 .imgwrap[data-v-eba4dcd6]:nth-child(7),\n        .anothpage .ownerBlocks .hotarea .mainimgs .menulist-12 .imgwrap[data-v-eba4dcd6]:nth-child(7),\n        .anothpage .ownerBlocks .hotarea .mainimgs .menulist-13 .imgwrap[data-v-eba4dcd6]:nth-child(7),\n        .anothpage .ownerBlocks .hotarea .mainimgs .menulist-14 .imgwrap[data-v-eba4dcd6]:nth-child(7) {\n          top: -90px;\n          transform-origin: 20px 70px;\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .menulist-7 .imgwrap[data-v-eba4dcd6]:nth-child(8),\n        .anothpage .ownerBlocks .hotarea .mainimgs .menulist-8 .imgwrap[data-v-eba4dcd6]:nth-child(8),\n        .anothpage .ownerBlocks .hotarea .mainimgs .menulist-9 .imgwrap[data-v-eba4dcd6]:nth-child(8),\n        .anothpage .ownerBlocks .hotarea .mainimgs .menulist-10 .imgwrap[data-v-eba4dcd6]:nth-child(8),\n        .anothpage .ownerBlocks .hotarea .mainimgs .menulist-11 .imgwrap[data-v-eba4dcd6]:nth-child(8),\n        .anothpage .ownerBlocks .hotarea .mainimgs .menulist-12 .imgwrap[data-v-eba4dcd6]:nth-child(8),\n        .anothpage .ownerBlocks .hotarea .mainimgs .menulist-13 .imgwrap[data-v-eba4dcd6]:nth-child(8),\n        .anothpage .ownerBlocks .hotarea .mainimgs .menulist-14 .imgwrap[data-v-eba4dcd6]:nth-child(8) {\n          top: -90px;\n          transform-origin: 20px 70px;\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .menulist-7 .imgwrap[data-v-eba4dcd6]:nth-child(9),\n        .anothpage .ownerBlocks .hotarea .mainimgs .menulist-8 .imgwrap[data-v-eba4dcd6]:nth-child(9),\n        .anothpage .ownerBlocks .hotarea .mainimgs .menulist-9 .imgwrap[data-v-eba4dcd6]:nth-child(9),\n        .anothpage .ownerBlocks .hotarea .mainimgs .menulist-10 .imgwrap[data-v-eba4dcd6]:nth-child(9),\n        .anothpage .ownerBlocks .hotarea .mainimgs .menulist-11 .imgwrap[data-v-eba4dcd6]:nth-child(9),\n        .anothpage .ownerBlocks .hotarea .mainimgs .menulist-12 .imgwrap[data-v-eba4dcd6]:nth-child(9),\n        .anothpage .ownerBlocks .hotarea .mainimgs .menulist-13 .imgwrap[data-v-eba4dcd6]:nth-child(9),\n        .anothpage .ownerBlocks .hotarea .mainimgs .menulist-14 .imgwrap[data-v-eba4dcd6]:nth-child(9) {\n          top: -90px;\n          transform-origin: 20px 70px;\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .menulist-7 .imgwrap[data-v-eba4dcd6]:nth-child(10),\n        .anothpage .ownerBlocks .hotarea .mainimgs .menulist-8 .imgwrap[data-v-eba4dcd6]:nth-child(10),\n        .anothpage .ownerBlocks .hotarea .mainimgs .menulist-9 .imgwrap[data-v-eba4dcd6]:nth-child(10),\n        .anothpage .ownerBlocks .hotarea .mainimgs .menulist-10 .imgwrap[data-v-eba4dcd6]:nth-child(10),\n        .anothpage .ownerBlocks .hotarea .mainimgs .menulist-11 .imgwrap[data-v-eba4dcd6]:nth-child(10),\n        .anothpage .ownerBlocks .hotarea .mainimgs .menulist-12 .imgwrap[data-v-eba4dcd6]:nth-child(10),\n        .anothpage .ownerBlocks .hotarea .mainimgs .menulist-13 .imgwrap[data-v-eba4dcd6]:nth-child(10),\n        .anothpage .ownerBlocks .hotarea .mainimgs .menulist-14 .imgwrap[data-v-eba4dcd6]:nth-child(10) {\n          top: -90px;\n          transform-origin: 20px 70px;\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .menulist-7 .imgwrap[data-v-eba4dcd6]:nth-child(11),\n        .anothpage .ownerBlocks .hotarea .mainimgs .menulist-8 .imgwrap[data-v-eba4dcd6]:nth-child(11),\n        .anothpage .ownerBlocks .hotarea .mainimgs .menulist-9 .imgwrap[data-v-eba4dcd6]:nth-child(11),\n        .anothpage .ownerBlocks .hotarea .mainimgs .menulist-10 .imgwrap[data-v-eba4dcd6]:nth-child(11),\n        .anothpage .ownerBlocks .hotarea .mainimgs .menulist-11 .imgwrap[data-v-eba4dcd6]:nth-child(11),\n        .anothpage .ownerBlocks .hotarea .mainimgs .menulist-12 .imgwrap[data-v-eba4dcd6]:nth-child(11),\n        .anothpage .ownerBlocks .hotarea .mainimgs .menulist-13 .imgwrap[data-v-eba4dcd6]:nth-child(11),\n        .anothpage .ownerBlocks .hotarea .mainimgs .menulist-14 .imgwrap[data-v-eba4dcd6]:nth-child(11) {\n          top: -190px;\n          transform-origin: 20px 170px;\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .menulist-7 .imgwrap[data-v-eba4dcd6]:nth-child(12),\n        .anothpage .ownerBlocks .hotarea .mainimgs .menulist-8 .imgwrap[data-v-eba4dcd6]:nth-child(12),\n        .anothpage .ownerBlocks .hotarea .mainimgs .menulist-9 .imgwrap[data-v-eba4dcd6]:nth-child(12),\n        .anothpage .ownerBlocks .hotarea .mainimgs .menulist-10 .imgwrap[data-v-eba4dcd6]:nth-child(12),\n        .anothpage .ownerBlocks .hotarea .mainimgs .menulist-11 .imgwrap[data-v-eba4dcd6]:nth-child(12),\n        .anothpage .ownerBlocks .hotarea .mainimgs .menulist-12 .imgwrap[data-v-eba4dcd6]:nth-child(12),\n        .anothpage .ownerBlocks .hotarea .mainimgs .menulist-13 .imgwrap[data-v-eba4dcd6]:nth-child(12),\n        .anothpage .ownerBlocks .hotarea .mainimgs .menulist-14 .imgwrap[data-v-eba4dcd6]:nth-child(12) {\n          top: -190px;\n          transform-origin: 20px 170px;\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .menulist-7 .imgwrap[data-v-eba4dcd6]:nth-child(13),\n        .anothpage .ownerBlocks .hotarea .mainimgs .menulist-8 .imgwrap[data-v-eba4dcd6]:nth-child(13),\n        .anothpage .ownerBlocks .hotarea .mainimgs .menulist-9 .imgwrap[data-v-eba4dcd6]:nth-child(13),\n        .anothpage .ownerBlocks .hotarea .mainimgs .menulist-10 .imgwrap[data-v-eba4dcd6]:nth-child(13),\n        .anothpage .ownerBlocks .hotarea .mainimgs .menulist-11 .imgwrap[data-v-eba4dcd6]:nth-child(13),\n        .anothpage .ownerBlocks .hotarea .mainimgs .menulist-12 .imgwrap[data-v-eba4dcd6]:nth-child(13),\n        .anothpage .ownerBlocks .hotarea .mainimgs .menulist-13 .imgwrap[data-v-eba4dcd6]:nth-child(13),\n        .anothpage .ownerBlocks .hotarea .mainimgs .menulist-14 .imgwrap[data-v-eba4dcd6]:nth-child(13) {\n          top: -190px;\n          transform-origin: 20px 170px;\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .menulist-7 .imgwrap[data-v-eba4dcd6]:nth-child(14),\n        .anothpage .ownerBlocks .hotarea .mainimgs .menulist-8 .imgwrap[data-v-eba4dcd6]:nth-child(14),\n        .anothpage .ownerBlocks .hotarea .mainimgs .menulist-9 .imgwrap[data-v-eba4dcd6]:nth-child(14),\n        .anothpage .ownerBlocks .hotarea .mainimgs .menulist-10 .imgwrap[data-v-eba4dcd6]:nth-child(14),\n        .anothpage .ownerBlocks .hotarea .mainimgs .menulist-11 .imgwrap[data-v-eba4dcd6]:nth-child(14),\n        .anothpage .ownerBlocks .hotarea .mainimgs .menulist-12 .imgwrap[data-v-eba4dcd6]:nth-child(14),\n        .anothpage .ownerBlocks .hotarea .mainimgs .menulist-13 .imgwrap[data-v-eba4dcd6]:nth-child(14),\n        .anothpage .ownerBlocks .hotarea .mainimgs .menulist-14 .imgwrap[data-v-eba4dcd6]:nth-child(14) {\n          top: -190px;\n          transform-origin: 20px 170px;\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .menulist-6[data-v-eba4dcd6] {\n        transform: scale(0);\n        transition: transform 1s 0.07s;\n        z-index: -1;\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .menulist-6 .imgwrap[data-v-eba4dcd6] {\n          position: absolute;\n          top: -140px;\n          left: 0;\n          transform-origin: 20px 120px;\n          transition: all 0.6s;\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .menulist-6 .imgwrap img[data-v-eba4dcd6] {\n            background: #fff;\n            width: 40px;\n            height: 40px;\n            border-radius: 50%;\n            box-shadow: 0px 0px 6px 0px rgba(91, 125, 239, 0.2);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .menulist-6 .imgwrap[data-v-eba4dcd6]:nth-child(6) {\n          top: -90px;\n          transform-origin: 20px 70px;\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .menulist-6 .imgwrap[data-v-eba4dcd6]:nth-child(7) {\n          top: -90px;\n          transform-origin: 20px 70px;\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .menulist-6 .imgwrap[data-v-eba4dcd6]:nth-child(8) {\n          top: -90px;\n          transform-origin: 20px 70px;\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .menulist-5[data-v-eba4dcd6] {\n        transform: scale(0);\n        transition: transform 1s 0.07s;\n        z-index: -1;\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .menulist-5 .imgwrap[data-v-eba4dcd6] {\n          position: absolute;\n          top: -110px;\n          left: 0;\n          transform-origin: 20px 90px;\n          transition: all 0.6s;\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .menulist-5 .imgwrap img[data-v-eba4dcd6] {\n            background: #fff;\n            width: 40px;\n            height: 40px;\n            border-radius: 50%;\n            box-shadow: 0px 0px 6px 0px rgba(91, 125, 239, 0.2);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .menulist-4[data-v-eba4dcd6] {\n        transform: scale(0);\n        transition: transform 1s 0.07s;\n        z-index: -1;\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .menulist-4 .imgwrap[data-v-eba4dcd6] {\n          position: absolute;\n          top: -110px;\n          left: 0;\n          transform-origin: 20px 90px;\n          transition: all 0.6s;\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .menulist-4 .imgwrap img[data-v-eba4dcd6] {\n            background: #fff;\n            width: 40px;\n            height: 40px;\n            border-radius: 50%;\n            box-shadow: 0px 0px 6px 0px rgba(91, 125, 239, 0.2);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .menulist-3[data-v-eba4dcd6] {\n        transform: scale(0);\n        transition: transform 1s 0.07s;\n        z-index: -1;\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .menulist-3 .imgwrap[data-v-eba4dcd6] {\n          position: absolute;\n          top: -110px;\n          left: 0;\n          transform-origin: 20px 90px;\n          transition: all 0.6s;\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .menulist-3 .imgwrap img[data-v-eba4dcd6] {\n            background: #fff;\n            width: 40px;\n            height: 40px;\n            border-radius: 50%;\n            box-shadow: 0px 0px 6px 0px rgba(91, 125, 239, 0.2);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .menulist-2[data-v-eba4dcd6] {\n        transform: scale(0);\n        transition: transform 1s 0.07s;\n        z-index: -1;\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .menulist-2 .imgwrap[data-v-eba4dcd6] {\n          position: absolute;\n          top: -110px;\n          left: 0;\n          transform-origin: 20px 90px;\n          transition: all 0.6s;\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .menulist-2 .imgwrap img[data-v-eba4dcd6] {\n            background: #fff;\n            width: 40px;\n            height: 40px;\n            border-radius: 50%;\n            box-shadow: 0px 0px 6px 0px rgba(91, 125, 239, 0.2);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft[data-v-eba4dcd6] {\n        transition: transform 0.4s 0.08s, z-index 0s 0.5s;\n        transform: scale(1);\n        z-index: 1;\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft .imgwrap[data-v-eba4dcd6]:nth-child(1) {\n          transition-delay: 0.02s;\n          transform: rotate(100deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft .imgwrap:nth-child(1) img[data-v-eba4dcd6] {\n            transition-delay: 0.04s;\n            transform: rotate(-100deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft .imgwrap[data-v-eba4dcd6]:nth-child(2) {\n          transition-delay: 0.04s;\n          transform: rotate(136deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft .imgwrap:nth-child(2) img[data-v-eba4dcd6] {\n            transition-delay: 0.08s;\n            transform: rotate(-136deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft .imgwrap[data-v-eba4dcd6]:nth-child(3) {\n          transition-delay: 0.06s;\n          transform: rotate(172deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft .imgwrap:nth-child(3) img[data-v-eba4dcd6] {\n            transition-delay: 0.12s;\n            transform: rotate(-172deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft .imgwrap[data-v-eba4dcd6]:nth-child(4) {\n          transition-delay: 0.08s;\n          transform: rotate(208deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft .imgwrap:nth-child(4) img[data-v-eba4dcd6] {\n            transition-delay: 0.16s;\n            transform: rotate(-208deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft .imgwrap[data-v-eba4dcd6]:nth-child(5) {\n          transition-delay: 0.1s;\n          transform: rotate(244deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft .imgwrap:nth-child(5) img[data-v-eba4dcd6] {\n            transition-delay: 0.2s;\n            transform: rotate(-244deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft .imgwrap[data-v-eba4dcd6]:nth-child(6) {\n          transition-delay: 0.12s;\n          transform: rotate(280deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft .imgwrap:nth-child(6) img[data-v-eba4dcd6] {\n            transition-delay: 0.24s;\n            transform: rotate(-280deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright[data-v-eba4dcd6] {\n        transition: transform 0.4s 0.08s, z-index 0s 0.5s;\n        transform: scale(1);\n        z-index: 1;\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright .imgwrap[data-v-eba4dcd6]:nth-child(1) {\n          transition-delay: 0.02s;\n          transform: rotate(100deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright .imgwrap:nth-child(1) img[data-v-eba4dcd6] {\n            transition-delay: 0.04s;\n            transform: rotate(-100deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright .imgwrap[data-v-eba4dcd6]:nth-child(2) {\n          transition-delay: 0.04s;\n          transform: rotate(64deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright .imgwrap:nth-child(2) img[data-v-eba4dcd6] {\n            transition-delay: 0.08s;\n            transform: rotate(-64deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright .imgwrap[data-v-eba4dcd6]:nth-child(3) {\n          transition-delay: 0.06s;\n          transform: rotate(28deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright .imgwrap:nth-child(3) img[data-v-eba4dcd6] {\n            transition-delay: 0.12s;\n            transform: rotate(28deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright .imgwrap[data-v-eba4dcd6]:nth-child(4) {\n          transition-delay: 0.08s;\n          transform: rotate(-8deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright .imgwrap:nth-child(4) img[data-v-eba4dcd6] {\n            transition-delay: 0.16s;\n            transform: rotate(8deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright .imgwrap[data-v-eba4dcd6]:nth-child(5) {\n          transition-delay: 0.1s;\n          transform: rotate(-44deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright .imgwrap:nth-child(5) img[data-v-eba4dcd6] {\n            transition-delay: 0.2s;\n            transform: rotate(44deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright .imgwrap[data-v-eba4dcd6]:nth-child(6) {\n          transition-delay: 0.12s;\n          transform: rotate(-80deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright .imgwrap:nth-child(6) img[data-v-eba4dcd6] {\n            transition-delay: 0.24s;\n            transform: rotate(80deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-7[data-v-eba4dcd6],\n      .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-8[data-v-eba4dcd6],\n      .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-9[data-v-eba4dcd6],\n      .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-10[data-v-eba4dcd6],\n      .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-11[data-v-eba4dcd6],\n      .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-12[data-v-eba4dcd6],\n      .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-13 .expandstyleleft-14[data-v-eba4dcd6] {\n        transition: transform 0.4s 0.08s, z-index 0s 0.5s;\n        transform: scale(1);\n        z-index: 1;\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-7 .imgwrap[data-v-eba4dcd6]:nth-child(1),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-8 .imgwrap[data-v-eba4dcd6]:nth-child(1),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-9 .imgwrap[data-v-eba4dcd6]:nth-child(1),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-10 .imgwrap[data-v-eba4dcd6]:nth-child(1),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-11 .imgwrap[data-v-eba4dcd6]:nth-child(1),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-12 .imgwrap[data-v-eba4dcd6]:nth-child(1),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-13 .expandstyleleft-14 .imgwrap[data-v-eba4dcd6]:nth-child(1) {\n          transition-delay: 0.12s;\n          transform: rotate(15deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-7 .imgwrap:nth-child(1) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-8 .imgwrap:nth-child(1) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-9 .imgwrap:nth-child(1) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-10 .imgwrap:nth-child(1) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-11 .imgwrap:nth-child(1) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-12 .imgwrap:nth-child(1) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-13 .expandstyleleft-14 .imgwrap:nth-child(1) img[data-v-eba4dcd6] {\n            transition-delay: 0.24s;\n            transform: rotate(-15deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-7 .imgwrap[data-v-eba4dcd6]:nth-child(2),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-8 .imgwrap[data-v-eba4dcd6]:nth-child(2),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-9 .imgwrap[data-v-eba4dcd6]:nth-child(2),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-10 .imgwrap[data-v-eba4dcd6]:nth-child(2),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-11 .imgwrap[data-v-eba4dcd6]:nth-child(2),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-12 .imgwrap[data-v-eba4dcd6]:nth-child(2),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-13 .expandstyleleft-14 .imgwrap[data-v-eba4dcd6]:nth-child(2) {\n          transition-delay: 0.1s;\n          transform: rotate(45deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-7 .imgwrap:nth-child(2) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-8 .imgwrap:nth-child(2) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-9 .imgwrap:nth-child(2) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-10 .imgwrap:nth-child(2) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-11 .imgwrap:nth-child(2) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-12 .imgwrap:nth-child(2) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-13 .expandstyleleft-14 .imgwrap:nth-child(2) img[data-v-eba4dcd6] {\n            transition-delay: 0.2s;\n            transform: rotate(-45deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-7 .imgwrap[data-v-eba4dcd6]:nth-child(3),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-8 .imgwrap[data-v-eba4dcd6]:nth-child(3),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-9 .imgwrap[data-v-eba4dcd6]:nth-child(3),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-10 .imgwrap[data-v-eba4dcd6]:nth-child(3),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-11 .imgwrap[data-v-eba4dcd6]:nth-child(3),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-12 .imgwrap[data-v-eba4dcd6]:nth-child(3),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-13 .expandstyleleft-14 .imgwrap[data-v-eba4dcd6]:nth-child(3) {\n          transition-delay: 0.08s;\n          transform: rotate(75deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-7 .imgwrap:nth-child(3) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-8 .imgwrap:nth-child(3) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-9 .imgwrap:nth-child(3) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-10 .imgwrap:nth-child(3) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-11 .imgwrap:nth-child(3) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-12 .imgwrap:nth-child(3) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-13 .expandstyleleft-14 .imgwrap:nth-child(3) img[data-v-eba4dcd6] {\n            transition-delay: 0.16s;\n            transform: rotate(-75deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-7 .imgwrap[data-v-eba4dcd6]:nth-child(4),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-8 .imgwrap[data-v-eba4dcd6]:nth-child(4),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-9 .imgwrap[data-v-eba4dcd6]:nth-child(4),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-10 .imgwrap[data-v-eba4dcd6]:nth-child(4),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-11 .imgwrap[data-v-eba4dcd6]:nth-child(4),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-12 .imgwrap[data-v-eba4dcd6]:nth-child(4),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-13 .expandstyleleft-14 .imgwrap[data-v-eba4dcd6]:nth-child(4) {\n          transition-delay: 0.06s;\n          transform: rotate(105deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-7 .imgwrap:nth-child(4) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-8 .imgwrap:nth-child(4) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-9 .imgwrap:nth-child(4) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-10 .imgwrap:nth-child(4) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-11 .imgwrap:nth-child(4) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-12 .imgwrap:nth-child(4) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-13 .expandstyleleft-14 .imgwrap:nth-child(4) img[data-v-eba4dcd6] {\n            transition-delay: 0.12s;\n            transform: rotate(-105deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-7 .imgwrap[data-v-eba4dcd6]:nth-child(5),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-8 .imgwrap[data-v-eba4dcd6]:nth-child(5),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-9 .imgwrap[data-v-eba4dcd6]:nth-child(5),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-10 .imgwrap[data-v-eba4dcd6]:nth-child(5),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-11 .imgwrap[data-v-eba4dcd6]:nth-child(5),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-12 .imgwrap[data-v-eba4dcd6]:nth-child(5),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-13 .expandstyleleft-14 .imgwrap[data-v-eba4dcd6]:nth-child(5) {\n          transition-delay: 0.04s;\n          transform: rotate(135deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-7 .imgwrap:nth-child(5) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-8 .imgwrap:nth-child(5) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-9 .imgwrap:nth-child(5) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-10 .imgwrap:nth-child(5) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-11 .imgwrap:nth-child(5) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-12 .imgwrap:nth-child(5) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-13 .expandstyleleft-14 .imgwrap:nth-child(5) img[data-v-eba4dcd6] {\n            transition-delay: 0.08s;\n            transform: rotate(-135deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-7 .imgwrap[data-v-eba4dcd6]:nth-child(6),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-8 .imgwrap[data-v-eba4dcd6]:nth-child(6),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-9 .imgwrap[data-v-eba4dcd6]:nth-child(6),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-10 .imgwrap[data-v-eba4dcd6]:nth-child(6),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-11 .imgwrap[data-v-eba4dcd6]:nth-child(6),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-12 .imgwrap[data-v-eba4dcd6]:nth-child(6),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-13 .expandstyleleft-14 .imgwrap[data-v-eba4dcd6]:nth-child(6) {\n          transition-delay: 0.02s;\n          transform: rotate(165deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-7 .imgwrap:nth-child(6) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-8 .imgwrap:nth-child(6) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-9 .imgwrap:nth-child(6) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-10 .imgwrap:nth-child(6) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-11 .imgwrap:nth-child(6) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-12 .imgwrap:nth-child(6) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-13 .expandstyleleft-14 .imgwrap:nth-child(6) img[data-v-eba4dcd6] {\n            transition-delay: 0.04s;\n            transform: rotate(-165deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-7 .imgwrap[data-v-eba4dcd6]:nth-child(7),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-8 .imgwrap[data-v-eba4dcd6]:nth-child(7),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-9 .imgwrap[data-v-eba4dcd6]:nth-child(7),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-10 .imgwrap[data-v-eba4dcd6]:nth-child(7),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-11 .imgwrap[data-v-eba4dcd6]:nth-child(7),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-12 .imgwrap[data-v-eba4dcd6]:nth-child(7),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-13 .expandstyleleft-14 .imgwrap[data-v-eba4dcd6]:nth-child(7) {\n          transform: rotate(15deg);\n          transition-delay: 0.1s;\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-7 .imgwrap:nth-child(7) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-8 .imgwrap:nth-child(7) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-9 .imgwrap:nth-child(7) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-10 .imgwrap:nth-child(7) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-11 .imgwrap:nth-child(7) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-12 .imgwrap:nth-child(7) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-13 .expandstyleleft-14 .imgwrap:nth-child(7) img[data-v-eba4dcd6] {\n            transition-delay: 0.04s;\n            transform: rotate(-15deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-7 .imgwrap[data-v-eba4dcd6]:nth-child(8),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-8 .imgwrap[data-v-eba4dcd6]:nth-child(8),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-9 .imgwrap[data-v-eba4dcd6]:nth-child(8),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-10 .imgwrap[data-v-eba4dcd6]:nth-child(8),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-11 .imgwrap[data-v-eba4dcd6]:nth-child(8),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-12 .imgwrap[data-v-eba4dcd6]:nth-child(8),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-13 .expandstyleleft-14 .imgwrap[data-v-eba4dcd6]:nth-child(8) {\n          transform: rotate(70deg);\n          transition-delay: 0.04s;\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-7 .imgwrap:nth-child(8) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-8 .imgwrap:nth-child(8) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-9 .imgwrap:nth-child(8) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-10 .imgwrap:nth-child(8) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-11 .imgwrap:nth-child(8) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-12 .imgwrap:nth-child(8) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-13 .expandstyleleft-14 .imgwrap:nth-child(8) img[data-v-eba4dcd6] {\n            transition-delay: 0.08s;\n            transform: rotate(-70deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-7 .imgwrap[data-v-eba4dcd6]:nth-child(9),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-8 .imgwrap[data-v-eba4dcd6]:nth-child(9),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-9 .imgwrap[data-v-eba4dcd6]:nth-child(9),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-10 .imgwrap[data-v-eba4dcd6]:nth-child(9),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-11 .imgwrap[data-v-eba4dcd6]:nth-child(9),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-12 .imgwrap[data-v-eba4dcd6]:nth-child(9),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-13 .expandstyleleft-14 .imgwrap[data-v-eba4dcd6]:nth-child(9) {\n          transform: rotate(125deg);\n          transition-delay: 0.04s;\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-7 .imgwrap:nth-child(9) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-8 .imgwrap:nth-child(9) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-9 .imgwrap:nth-child(9) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-10 .imgwrap:nth-child(9) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-11 .imgwrap:nth-child(9) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-12 .imgwrap:nth-child(9) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-13 .expandstyleleft-14 .imgwrap:nth-child(9) img[data-v-eba4dcd6] {\n            transition-delay: 0.08s;\n            transform: rotate(-125deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-7 .imgwrap[data-v-eba4dcd6]:nth-child(10),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-8 .imgwrap[data-v-eba4dcd6]:nth-child(10),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-9 .imgwrap[data-v-eba4dcd6]:nth-child(10),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-10 .imgwrap[data-v-eba4dcd6]:nth-child(10),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-11 .imgwrap[data-v-eba4dcd6]:nth-child(10),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-12 .imgwrap[data-v-eba4dcd6]:nth-child(10),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-13 .expandstyleleft-14 .imgwrap[data-v-eba4dcd6]:nth-child(10) {\n          transform: rotate(180deg);\n          transition-delay: 0.04s;\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-7 .imgwrap:nth-child(10) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-8 .imgwrap:nth-child(10) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-9 .imgwrap:nth-child(10) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-10 .imgwrap:nth-child(10) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-11 .imgwrap:nth-child(10) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-12 .imgwrap:nth-child(10) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-13 .expandstyleleft-14 .imgwrap:nth-child(10) img[data-v-eba4dcd6] {\n            transition-delay: 0.08s;\n            transform: rotate(-180deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-7 .imgwrap[data-v-eba4dcd6]:nth-child(11),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-8 .imgwrap[data-v-eba4dcd6]:nth-child(11),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-9 .imgwrap[data-v-eba4dcd6]:nth-child(11),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-10 .imgwrap[data-v-eba4dcd6]:nth-child(11),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-11 .imgwrap[data-v-eba4dcd6]:nth-child(11),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-12 .imgwrap[data-v-eba4dcd6]:nth-child(11),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-13 .expandstyleleft-14 .imgwrap[data-v-eba4dcd6]:nth-child(11) {\n          transform: rotate(15deg);\n          transition-delay: 0.04s;\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-7 .imgwrap:nth-child(11) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-8 .imgwrap:nth-child(11) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-9 .imgwrap:nth-child(11) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-10 .imgwrap:nth-child(11) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-11 .imgwrap:nth-child(11) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-12 .imgwrap:nth-child(11) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-13 .expandstyleleft-14 .imgwrap:nth-child(11) img[data-v-eba4dcd6] {\n            transition-delay: 0.04s;\n            transform: rotate(-15deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-7 .imgwrap[data-v-eba4dcd6]:nth-child(12),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-8 .imgwrap[data-v-eba4dcd6]:nth-child(12),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-9 .imgwrap[data-v-eba4dcd6]:nth-child(12),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-10 .imgwrap[data-v-eba4dcd6]:nth-child(12),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-11 .imgwrap[data-v-eba4dcd6]:nth-child(12),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-12 .imgwrap[data-v-eba4dcd6]:nth-child(12),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-13 .expandstyleleft-14 .imgwrap[data-v-eba4dcd6]:nth-child(12) {\n          transform: rotate(40deg);\n          transition-delay: 0.04s;\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-7 .imgwrap:nth-child(12) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-8 .imgwrap:nth-child(12) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-9 .imgwrap:nth-child(12) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-10 .imgwrap:nth-child(12) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-11 .imgwrap:nth-child(12) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-12 .imgwrap:nth-child(12) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-13 .expandstyleleft-14 .imgwrap:nth-child(12) img[data-v-eba4dcd6] {\n            transition-delay: 0.04s;\n            transform: rotate(-40deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-7 .imgwrap[data-v-eba4dcd6]:nth-child(13),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-8 .imgwrap[data-v-eba4dcd6]:nth-child(13),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-9 .imgwrap[data-v-eba4dcd6]:nth-child(13),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-10 .imgwrap[data-v-eba4dcd6]:nth-child(13),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-11 .imgwrap[data-v-eba4dcd6]:nth-child(13),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-12 .imgwrap[data-v-eba4dcd6]:nth-child(13),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-13 .expandstyleleft-14 .imgwrap[data-v-eba4dcd6]:nth-child(13) {\n          transform: rotate(60deg);\n          transition-delay: 0.04s;\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-7 .imgwrap:nth-child(13) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-8 .imgwrap:nth-child(13) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-9 .imgwrap:nth-child(13) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-10 .imgwrap:nth-child(13) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-11 .imgwrap:nth-child(13) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-12 .imgwrap:nth-child(13) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-13 .expandstyleleft-14 .imgwrap:nth-child(13) img[data-v-eba4dcd6] {\n            transition-delay: 0.04s;\n            transform: rotate(-60deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-7 .imgwrap[data-v-eba4dcd6]:nth-child(14),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-8 .imgwrap[data-v-eba4dcd6]:nth-child(14),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-9 .imgwrap[data-v-eba4dcd6]:nth-child(14),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-10 .imgwrap[data-v-eba4dcd6]:nth-child(14),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-11 .imgwrap[data-v-eba4dcd6]:nth-child(14),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-12 .imgwrap[data-v-eba4dcd6]:nth-child(14),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-13 .expandstyleleft-14 .imgwrap[data-v-eba4dcd6]:nth-child(14) {\n          transform: rotate(90deg);\n          transition-delay: 0.04s;\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-7 .imgwrap:nth-child(14) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-8 .imgwrap:nth-child(14) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-9 .imgwrap:nth-child(14) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-10 .imgwrap:nth-child(14) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-11 .imgwrap:nth-child(14) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-12 .imgwrap:nth-child(14) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-13 .expandstyleleft-14 .imgwrap:nth-child(14) img[data-v-eba4dcd6] {\n            transition-delay: 0.04s;\n            transform: rotate(-90deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-7[data-v-eba4dcd6],\n      .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-8[data-v-eba4dcd6],\n      .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-9[data-v-eba4dcd6],\n      .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-10[data-v-eba4dcd6],\n      .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-11[data-v-eba4dcd6],\n      .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-12[data-v-eba4dcd6],\n      .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-13[data-v-eba4dcd6],\n      .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-14[data-v-eba4dcd6] {\n        transition: transform 0.4s 0.08s, z-index 0s 0.5s;\n        transform: scale(1);\n        z-index: 1;\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-7 .imgwrap[data-v-eba4dcd6]:nth-child(1),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-8 .imgwrap[data-v-eba4dcd6]:nth-child(1),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-9 .imgwrap[data-v-eba4dcd6]:nth-child(1),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-10 .imgwrap[data-v-eba4dcd6]:nth-child(1),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-11 .imgwrap[data-v-eba4dcd6]:nth-child(1),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-12 .imgwrap[data-v-eba4dcd6]:nth-child(1),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-13 .imgwrap[data-v-eba4dcd6]:nth-child(1),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-14 .imgwrap[data-v-eba4dcd6]:nth-child(1) {\n          transition-delay: 0.12s;\n          transform: rotate(-15deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-7 .imgwrap:nth-child(1) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-8 .imgwrap:nth-child(1) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-9 .imgwrap:nth-child(1) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-10 .imgwrap:nth-child(1) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-11 .imgwrap:nth-child(1) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-12 .imgwrap:nth-child(1) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-13 .imgwrap:nth-child(1) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-14 .imgwrap:nth-child(1) img[data-v-eba4dcd6] {\n            transition-delay: 0.24s;\n            transform: rotate(15deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-7 .imgwrap[data-v-eba4dcd6]:nth-child(2),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-8 .imgwrap[data-v-eba4dcd6]:nth-child(2),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-9 .imgwrap[data-v-eba4dcd6]:nth-child(2),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-10 .imgwrap[data-v-eba4dcd6]:nth-child(2),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-11 .imgwrap[data-v-eba4dcd6]:nth-child(2),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-12 .imgwrap[data-v-eba4dcd6]:nth-child(2),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-13 .imgwrap[data-v-eba4dcd6]:nth-child(2),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-14 .imgwrap[data-v-eba4dcd6]:nth-child(2) {\n          transition-delay: 0.1s;\n          transform: rotate(-45deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-7 .imgwrap:nth-child(2) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-8 .imgwrap:nth-child(2) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-9 .imgwrap:nth-child(2) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-10 .imgwrap:nth-child(2) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-11 .imgwrap:nth-child(2) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-12 .imgwrap:nth-child(2) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-13 .imgwrap:nth-child(2) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-14 .imgwrap:nth-child(2) img[data-v-eba4dcd6] {\n            transition-delay: 0.2s;\n            transform: rotate(45deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-7 .imgwrap[data-v-eba4dcd6]:nth-child(3),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-8 .imgwrap[data-v-eba4dcd6]:nth-child(3),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-9 .imgwrap[data-v-eba4dcd6]:nth-child(3),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-10 .imgwrap[data-v-eba4dcd6]:nth-child(3),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-11 .imgwrap[data-v-eba4dcd6]:nth-child(3),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-12 .imgwrap[data-v-eba4dcd6]:nth-child(3),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-13 .imgwrap[data-v-eba4dcd6]:nth-child(3),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-14 .imgwrap[data-v-eba4dcd6]:nth-child(3) {\n          transition-delay: 0.08s;\n          transform: rotate(-75deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-7 .imgwrap:nth-child(3) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-8 .imgwrap:nth-child(3) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-9 .imgwrap:nth-child(3) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-10 .imgwrap:nth-child(3) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-11 .imgwrap:nth-child(3) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-12 .imgwrap:nth-child(3) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-13 .imgwrap:nth-child(3) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-14 .imgwrap:nth-child(3) img[data-v-eba4dcd6] {\n            transition-delay: 0.16s;\n            transform: rotate(75deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-7 .imgwrap[data-v-eba4dcd6]:nth-child(4),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-8 .imgwrap[data-v-eba4dcd6]:nth-child(4),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-9 .imgwrap[data-v-eba4dcd6]:nth-child(4),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-10 .imgwrap[data-v-eba4dcd6]:nth-child(4),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-11 .imgwrap[data-v-eba4dcd6]:nth-child(4),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-12 .imgwrap[data-v-eba4dcd6]:nth-child(4),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-13 .imgwrap[data-v-eba4dcd6]:nth-child(4),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-14 .imgwrap[data-v-eba4dcd6]:nth-child(4) {\n          transition-delay: 0.06s;\n          transform: rotate(-105deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-7 .imgwrap:nth-child(4) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-8 .imgwrap:nth-child(4) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-9 .imgwrap:nth-child(4) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-10 .imgwrap:nth-child(4) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-11 .imgwrap:nth-child(4) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-12 .imgwrap:nth-child(4) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-13 .imgwrap:nth-child(4) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-14 .imgwrap:nth-child(4) img[data-v-eba4dcd6] {\n            transition-delay: 0.12s;\n            transform: rotate(105deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-7 .imgwrap[data-v-eba4dcd6]:nth-child(5),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-8 .imgwrap[data-v-eba4dcd6]:nth-child(5),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-9 .imgwrap[data-v-eba4dcd6]:nth-child(5),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-10 .imgwrap[data-v-eba4dcd6]:nth-child(5),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-11 .imgwrap[data-v-eba4dcd6]:nth-child(5),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-12 .imgwrap[data-v-eba4dcd6]:nth-child(5),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-13 .imgwrap[data-v-eba4dcd6]:nth-child(5),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-14 .imgwrap[data-v-eba4dcd6]:nth-child(5) {\n          transition-delay: 0.04s;\n          transform: rotate(-135deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-7 .imgwrap:nth-child(5) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-8 .imgwrap:nth-child(5) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-9 .imgwrap:nth-child(5) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-10 .imgwrap:nth-child(5) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-11 .imgwrap:nth-child(5) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-12 .imgwrap:nth-child(5) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-13 .imgwrap:nth-child(5) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-14 .imgwrap:nth-child(5) img[data-v-eba4dcd6] {\n            transition-delay: 0.08s;\n            transform: rotate(135deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-7 .imgwrap[data-v-eba4dcd6]:nth-child(6),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-8 .imgwrap[data-v-eba4dcd6]:nth-child(6),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-9 .imgwrap[data-v-eba4dcd6]:nth-child(6),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-10 .imgwrap[data-v-eba4dcd6]:nth-child(6),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-11 .imgwrap[data-v-eba4dcd6]:nth-child(6),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-12 .imgwrap[data-v-eba4dcd6]:nth-child(6),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-13 .imgwrap[data-v-eba4dcd6]:nth-child(6),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-14 .imgwrap[data-v-eba4dcd6]:nth-child(6) {\n          transform: rotate(-165deg);\n          transition-delay: 0.02s;\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-7 .imgwrap:nth-child(6) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-8 .imgwrap:nth-child(6) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-9 .imgwrap:nth-child(6) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-10 .imgwrap:nth-child(6) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-11 .imgwrap:nth-child(6) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-12 .imgwrap:nth-child(6) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-13 .imgwrap:nth-child(6) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-14 .imgwrap:nth-child(6) img[data-v-eba4dcd6] {\n            transition-delay: 0.04s;\n            transform: rotate(165deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-7 .imgwrap[data-v-eba4dcd6]:nth-child(7),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-8 .imgwrap[data-v-eba4dcd6]:nth-child(7),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-9 .imgwrap[data-v-eba4dcd6]:nth-child(7),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-10 .imgwrap[data-v-eba4dcd6]:nth-child(7),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-11 .imgwrap[data-v-eba4dcd6]:nth-child(7),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-12 .imgwrap[data-v-eba4dcd6]:nth-child(7),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-13 .imgwrap[data-v-eba4dcd6]:nth-child(7),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-14 .imgwrap[data-v-eba4dcd6]:nth-child(7) {\n          transform: rotate(-15deg);\n          transition-delay: 0.02s;\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-7 .imgwrap:nth-child(7) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-8 .imgwrap:nth-child(7) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-9 .imgwrap:nth-child(7) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-10 .imgwrap:nth-child(7) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-11 .imgwrap:nth-child(7) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-12 .imgwrap:nth-child(7) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-13 .imgwrap:nth-child(7) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-14 .imgwrap:nth-child(7) img[data-v-eba4dcd6] {\n            transition-delay: 0.02s;\n            transform: rotate(15deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-7 .imgwrap[data-v-eba4dcd6]:nth-child(8),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-8 .imgwrap[data-v-eba4dcd6]:nth-child(8),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-9 .imgwrap[data-v-eba4dcd6]:nth-child(8),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-10 .imgwrap[data-v-eba4dcd6]:nth-child(8),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-11 .imgwrap[data-v-eba4dcd6]:nth-child(8),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-12 .imgwrap[data-v-eba4dcd6]:nth-child(8),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-13 .imgwrap[data-v-eba4dcd6]:nth-child(8),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-14 .imgwrap[data-v-eba4dcd6]:nth-child(8) {\n          transform: rotate(-70deg);\n          transition-delay: 0.04s;\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-7 .imgwrap:nth-child(8) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-8 .imgwrap:nth-child(8) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-9 .imgwrap:nth-child(8) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-10 .imgwrap:nth-child(8) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-11 .imgwrap:nth-child(8) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-12 .imgwrap:nth-child(8) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-13 .imgwrap:nth-child(8) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-14 .imgwrap:nth-child(8) img[data-v-eba4dcd6] {\n            transition-delay: 0.04s;\n            transform: rotate(70deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-7 .imgwrap[data-v-eba4dcd6]:nth-child(9),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-8 .imgwrap[data-v-eba4dcd6]:nth-child(9),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-9 .imgwrap[data-v-eba4dcd6]:nth-child(9),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-10 .imgwrap[data-v-eba4dcd6]:nth-child(9),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-11 .imgwrap[data-v-eba4dcd6]:nth-child(9),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-12 .imgwrap[data-v-eba4dcd6]:nth-child(9),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-13 .imgwrap[data-v-eba4dcd6]:nth-child(9),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-14 .imgwrap[data-v-eba4dcd6]:nth-child(9) {\n          transform: rotate(-125deg);\n          transition-delay: 0.04s;\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-7 .imgwrap:nth-child(9) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-8 .imgwrap:nth-child(9) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-9 .imgwrap:nth-child(9) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-10 .imgwrap:nth-child(9) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-11 .imgwrap:nth-child(9) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-12 .imgwrap:nth-child(9) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-13 .imgwrap:nth-child(9) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-14 .imgwrap:nth-child(9) img[data-v-eba4dcd6] {\n            transition-delay: 0.04s;\n            transform: rotate(125deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-7 .imgwrap[data-v-eba4dcd6]:nth-child(10),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-8 .imgwrap[data-v-eba4dcd6]:nth-child(10),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-9 .imgwrap[data-v-eba4dcd6]:nth-child(10),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-10 .imgwrap[data-v-eba4dcd6]:nth-child(10),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-11 .imgwrap[data-v-eba4dcd6]:nth-child(10),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-12 .imgwrap[data-v-eba4dcd6]:nth-child(10),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-13 .imgwrap[data-v-eba4dcd6]:nth-child(10),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-14 .imgwrap[data-v-eba4dcd6]:nth-child(10) {\n          transform: rotate(-180deg);\n          transition-delay: 0.04s;\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-7 .imgwrap:nth-child(10) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-8 .imgwrap:nth-child(10) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-9 .imgwrap:nth-child(10) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-10 .imgwrap:nth-child(10) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-11 .imgwrap:nth-child(10) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-12 .imgwrap:nth-child(10) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-13 .imgwrap:nth-child(10) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-14 .imgwrap:nth-child(10) img[data-v-eba4dcd6] {\n            transition-delay: 0.04s;\n            transform: rotate(180deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-7 .imgwrap[data-v-eba4dcd6]:nth-child(11),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-8 .imgwrap[data-v-eba4dcd6]:nth-child(11),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-9 .imgwrap[data-v-eba4dcd6]:nth-child(11),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-10 .imgwrap[data-v-eba4dcd6]:nth-child(11),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-11 .imgwrap[data-v-eba4dcd6]:nth-child(11),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-12 .imgwrap[data-v-eba4dcd6]:nth-child(11),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-13 .imgwrap[data-v-eba4dcd6]:nth-child(11),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-14 .imgwrap[data-v-eba4dcd6]:nth-child(11) {\n          transform: rotate(-15deg);\n          transition-delay: 0.04s;\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-7 .imgwrap:nth-child(11) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-8 .imgwrap:nth-child(11) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-9 .imgwrap:nth-child(11) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-10 .imgwrap:nth-child(11) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-11 .imgwrap:nth-child(11) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-12 .imgwrap:nth-child(11) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-13 .imgwrap:nth-child(11) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-14 .imgwrap:nth-child(11) img[data-v-eba4dcd6] {\n            transition-delay: 0.04s;\n            transform: rotate(15deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-7 .imgwrap[data-v-eba4dcd6]:nth-child(12),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-8 .imgwrap[data-v-eba4dcd6]:nth-child(12),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-9 .imgwrap[data-v-eba4dcd6]:nth-child(12),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-10 .imgwrap[data-v-eba4dcd6]:nth-child(12),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-11 .imgwrap[data-v-eba4dcd6]:nth-child(12),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-12 .imgwrap[data-v-eba4dcd6]:nth-child(12),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-13 .imgwrap[data-v-eba4dcd6]:nth-child(12),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-14 .imgwrap[data-v-eba4dcd6]:nth-child(12) {\n          transform: rotate(-40deg);\n          transition-delay: 0.04s;\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-7 .imgwrap:nth-child(12) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-8 .imgwrap:nth-child(12) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-9 .imgwrap:nth-child(12) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-10 .imgwrap:nth-child(12) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-11 .imgwrap:nth-child(12) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-12 .imgwrap:nth-child(12) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-13 .imgwrap:nth-child(12) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-14 .imgwrap:nth-child(12) img[data-v-eba4dcd6] {\n            transition-delay: 0.04s;\n            transform: rotate(40deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-7 .imgwrap[data-v-eba4dcd6]:nth-child(13),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-8 .imgwrap[data-v-eba4dcd6]:nth-child(13),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-9 .imgwrap[data-v-eba4dcd6]:nth-child(13),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-10 .imgwrap[data-v-eba4dcd6]:nth-child(13),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-11 .imgwrap[data-v-eba4dcd6]:nth-child(13),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-12 .imgwrap[data-v-eba4dcd6]:nth-child(13),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-13 .imgwrap[data-v-eba4dcd6]:nth-child(13),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-14 .imgwrap[data-v-eba4dcd6]:nth-child(13) {\n          transform: rotate(-60deg);\n          transition-delay: 0.04s;\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-7 .imgwrap:nth-child(13) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-8 .imgwrap:nth-child(13) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-9 .imgwrap:nth-child(13) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-10 .imgwrap:nth-child(13) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-11 .imgwrap:nth-child(13) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-12 .imgwrap:nth-child(13) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-13 .imgwrap:nth-child(13) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-14 .imgwrap:nth-child(13) img[data-v-eba4dcd6] {\n            transition-delay: 0.04s;\n            transform: rotate(60deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-7 .imgwrap[data-v-eba4dcd6]:nth-child(14),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-8 .imgwrap[data-v-eba4dcd6]:nth-child(14),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-9 .imgwrap[data-v-eba4dcd6]:nth-child(14),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-10 .imgwrap[data-v-eba4dcd6]:nth-child(14),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-11 .imgwrap[data-v-eba4dcd6]:nth-child(14),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-12 .imgwrap[data-v-eba4dcd6]:nth-child(14),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-13 .imgwrap[data-v-eba4dcd6]:nth-child(14),\n        .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-14 .imgwrap[data-v-eba4dcd6]:nth-child(14) {\n          transform: rotate(-90deg);\n          transition-delay: 0.04s;\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-7 .imgwrap:nth-child(14) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-8 .imgwrap:nth-child(14) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-9 .imgwrap:nth-child(14) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-10 .imgwrap:nth-child(14) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-11 .imgwrap:nth-child(14) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-12 .imgwrap:nth-child(14) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-13 .imgwrap:nth-child(14) img[data-v-eba4dcd6],\n          .anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-14 .imgwrap:nth-child(14) img[data-v-eba4dcd6] {\n            transition-delay: 0.04s;\n            transform: rotate(90deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-6[data-v-eba4dcd6] {\n        transition: transform 0.4s 0.08s, z-index 0s 0.5s;\n        transform: scale(1);\n        z-index: 1;\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-6 .imgwrap[data-v-eba4dcd6]:nth-child(1) {\n          transition-delay: 0.12s;\n          transform: rotate(20deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-6 .imgwrap:nth-child(1) img[data-v-eba4dcd6] {\n            transition-delay: 0.24s;\n            transform: rotate(-20deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-6 .imgwrap[data-v-eba4dcd6]:nth-child(2) {\n          transition-delay: 0.1s;\n          transform: rotate(55deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-6 .imgwrap:nth-child(2) img[data-v-eba4dcd6] {\n            transition-delay: 0.2s;\n            transform: rotate(-55deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-6 .imgwrap[data-v-eba4dcd6]:nth-child(3) {\n          transition-delay: 0.08s;\n          transform: rotate(90deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-6 .imgwrap:nth-child(3) img[data-v-eba4dcd6] {\n            transition-delay: 0.16s;\n            transform: rotate(-90deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-6 .imgwrap[data-v-eba4dcd6]:nth-child(4) {\n          transition-delay: 0.06s;\n          transform: rotate(125deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-6 .imgwrap:nth-child(4) img[data-v-eba4dcd6] {\n            transition-delay: 0.12s;\n            transform: rotate(-125deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-6 .imgwrap[data-v-eba4dcd6]:nth-child(5) {\n          transition-delay: 0.04s;\n          transform: rotate(160deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-6 .imgwrap:nth-child(5) img[data-v-eba4dcd6] {\n            transition-delay: 0.08s;\n            transform: rotate(-160deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-6 .imgwrap[data-v-eba4dcd6]:nth-child(6) {\n          transition-delay: 0.02s;\n          transform: rotate(30deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-6 .imgwrap:nth-child(6) img[data-v-eba4dcd6] {\n            transition-delay: 0.04s;\n            transform: rotate(-30deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-6 .imgwrap[data-v-eba4dcd6]:nth-child(7) {\n          transform: rotate(88deg);\n          transition-delay: 0.1s;\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-6 .imgwrap:nth-child(7) img[data-v-eba4dcd6] {\n            transition-delay: 0.04s;\n            transform: rotate(-88deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-6 .imgwrap[data-v-eba4dcd6]:nth-child(8) {\n          transform: rotate(155deg);\n          transition-delay: 0.04s;\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-6 .imgwrap:nth-child(8) img[data-v-eba4dcd6] {\n            transition-delay: 0.08s;\n            transform: rotate(-155deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-6[data-v-eba4dcd6] {\n        transition: transform 0.4s 0.08s, z-index 0s 0.5s;\n        transform: scale(1);\n        z-index: 1;\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-6 .imgwrap[data-v-eba4dcd6]:nth-child(1) {\n          transition-delay: 0.12s;\n          transform: rotate(-20deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-6 .imgwrap:nth-child(1) img[data-v-eba4dcd6] {\n            transition-delay: 0.24s;\n            transform: rotate(20deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-6 .imgwrap[data-v-eba4dcd6]:nth-child(2) {\n          transition-delay: 0.1s;\n          transform: rotate(-55deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-6 .imgwrap:nth-child(2) img[data-v-eba4dcd6] {\n            transition-delay: 0.2s;\n            transform: rotate(55deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-6 .imgwrap[data-v-eba4dcd6]:nth-child(3) {\n          transition-delay: 0.08s;\n          transform: rotate(-90deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-6 .imgwrap:nth-child(3) img[data-v-eba4dcd6] {\n            transition-delay: 0.16s;\n            transform: rotate(90deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-6 .imgwrap[data-v-eba4dcd6]:nth-child(4) {\n          transition-delay: 0.06s;\n          transform: rotate(-125deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-6 .imgwrap:nth-child(4) img[data-v-eba4dcd6] {\n            transition-delay: 0.12s;\n            transform: rotate(125deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-6 .imgwrap[data-v-eba4dcd6]:nth-child(5) {\n          transition-delay: 0.04s;\n          transform: rotate(-160deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-6 .imgwrap:nth-child(5) img[data-v-eba4dcd6] {\n            transition-delay: 0.08s;\n            transform: rotate(160deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-6 .imgwrap[data-v-eba4dcd6]:nth-child(6) {\n          transform: rotate(-30deg);\n          transition-delay: 0.02s;\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-6 .imgwrap:nth-child(6) img[data-v-eba4dcd6] {\n            transition-delay: 0.04s;\n            transform: rotate(30deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-6 .imgwrap[data-v-eba4dcd6]:nth-child(7) {\n          transform: rotate(-88deg);\n          transition-delay: 0.02s;\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-6 .imgwrap:nth-child(7) img[data-v-eba4dcd6] {\n            transition-delay: 0.02s;\n            transform: rotate(88deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-6 .imgwrap[data-v-eba4dcd6]:nth-child(8) {\n          transform: rotate(-155deg);\n          transition-delay: 0.04s;\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-6 .imgwrap:nth-child(8) img[data-v-eba4dcd6] {\n            transition-delay: 0.04s;\n            transform: rotate(155deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-5[data-v-eba4dcd6] {\n        transition: transform 0.4s 0.08s, z-index 0s 0.5s;\n        transform: scale(1);\n        z-index: 1;\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-5 .imgwrap[data-v-eba4dcd6]:nth-child(1) {\n          transition-delay: 0.12s;\n          transform: rotate(0deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-5 .imgwrap:nth-child(1) img[data-v-eba4dcd6] {\n            transition-delay: 0.24s;\n            transform: rotate(0deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-5 .imgwrap[data-v-eba4dcd6]:nth-child(2) {\n          transition-delay: 0.1s;\n          transform: rotate(45deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-5 .imgwrap:nth-child(2) img[data-v-eba4dcd6] {\n            transition-delay: 0.2s;\n            transform: rotate(-45deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-5 .imgwrap[data-v-eba4dcd6]:nth-child(3) {\n          transition-delay: 0.08s;\n          transform: rotate(90deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-5 .imgwrap:nth-child(3) img[data-v-eba4dcd6] {\n            transition-delay: 0.16s;\n            transform: rotate(-90deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-5 .imgwrap[data-v-eba4dcd6]:nth-child(4) {\n          transition-delay: 0.06s;\n          transform: rotate(135deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-5 .imgwrap:nth-child(4) img[data-v-eba4dcd6] {\n            transition-delay: 0.12s;\n            transform: rotate(-135deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-5 .imgwrap[data-v-eba4dcd6]:nth-child(5) {\n          transition-delay: 0.04s;\n          transform: rotate(180deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-5 .imgwrap:nth-child(5) img[data-v-eba4dcd6] {\n            transition-delay: 0.08s;\n            transform: rotate(-180deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-5[data-v-eba4dcd6] {\n        transition: transform 0.4s 0.08s, z-index 0s 0.5s;\n        transform: scale(1);\n        z-index: 1;\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-5 .imgwrap[data-v-eba4dcd6]:nth-child(1) {\n          transition-delay: 0.12s;\n          transform: rotate(0deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-5 .imgwrap:nth-child(1) img[data-v-eba4dcd6] {\n            transition-delay: 0.24s;\n            transform: rotate(0deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-5 .imgwrap[data-v-eba4dcd6]:nth-child(2) {\n          transition-delay: 0.1s;\n          transform: rotate(-45deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-5 .imgwrap:nth-child(2) img[data-v-eba4dcd6] {\n            transition-delay: 0.2s;\n            transform: rotate(45deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-5 .imgwrap[data-v-eba4dcd6]:nth-child(3) {\n          transition-delay: 0.08s;\n          transform: rotate(-90deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-5 .imgwrap:nth-child(3) img[data-v-eba4dcd6] {\n            transition-delay: 0.16s;\n            transform: rotate(90deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-5 .imgwrap[data-v-eba4dcd6]:nth-child(4) {\n          transition-delay: 0.06s;\n          transform: rotate(-135deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-5 .imgwrap:nth-child(4) img[data-v-eba4dcd6] {\n            transition-delay: 0.12s;\n            transform: rotate(135deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-5 .imgwrap[data-v-eba4dcd6]:nth-child(5) {\n          transition-delay: 0.04s;\n          transform: rotate(-180deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-5 .imgwrap:nth-child(5) img[data-v-eba4dcd6] {\n            transition-delay: 0.08s;\n            transform: rotate(180deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-4[data-v-eba4dcd6] {\n        transition: transform 0.4s 0.08s, z-index 0s 0.5s;\n        transform: scale(1);\n        z-index: 1;\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-4 .imgwrap[data-v-eba4dcd6]:nth-child(1) {\n          transition-delay: 0.12s;\n          transform: rotate(20deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-4 .imgwrap:nth-child(1) img[data-v-eba4dcd6] {\n            transition-delay: 0.24s;\n            transform: rotate(-20deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-4 .imgwrap[data-v-eba4dcd6]:nth-child(2) {\n          transition-delay: 0.1s;\n          transform: rotate(70deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-4 .imgwrap:nth-child(2) img[data-v-eba4dcd6] {\n            transition-delay: 0.2s;\n            transform: rotate(-70deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-4 .imgwrap[data-v-eba4dcd6]:nth-child(3) {\n          transition-delay: 0.08s;\n          transform: rotate(115deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-4 .imgwrap:nth-child(3) img[data-v-eba4dcd6] {\n            transition-delay: 0.16s;\n            transform: rotate(-115deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-4 .imgwrap[data-v-eba4dcd6]:nth-child(4) {\n          transition-delay: 0.06s;\n          transform: rotate(160deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-4 .imgwrap:nth-child(4) img[data-v-eba4dcd6] {\n            transition-delay: 0.12s;\n            transform: rotate(-160deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-4[data-v-eba4dcd6] {\n        transition: transform 0.4s 0.08s, z-index 0s 0.5s;\n        transform: scale(1);\n        z-index: 1;\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-4 .imgwrap[data-v-eba4dcd6]:nth-child(1) {\n          transition-delay: 0.12s;\n          transform: rotate(-20deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-4 .imgwrap:nth-child(1) img[data-v-eba4dcd6] {\n            transition-delay: 0.24s;\n            transform: rotate(20deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-4 .imgwrap[data-v-eba4dcd6]:nth-child(2) {\n          transition-delay: 0.1s;\n          transform: rotate(-70deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-4 .imgwrap:nth-child(2) img[data-v-eba4dcd6] {\n            transition-delay: 0.2s;\n            transform: rotate(70deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-4 .imgwrap[data-v-eba4dcd6]:nth-child(3) {\n          transition-delay: 0.08s;\n          transform: rotate(-115deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-4 .imgwrap:nth-child(3) img[data-v-eba4dcd6] {\n            transition-delay: 0.16s;\n            transform: rotate(115deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-4 .imgwrap[data-v-eba4dcd6]:nth-child(4) {\n          transition-delay: 0.06s;\n          transform: rotate(-160deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-4 .imgwrap:nth-child(4) img[data-v-eba4dcd6] {\n            transition-delay: 0.12s;\n            transform: rotate(160deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-3[data-v-eba4dcd6] {\n        transition: transform 0.4s 0.08s, z-index 0s 0.5s;\n        transform: scale(1);\n        z-index: 1;\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-3 .imgwrap[data-v-eba4dcd6]:nth-child(1) {\n          transition-delay: 0.12s;\n          transform: rotate(20deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-3 .imgwrap:nth-child(1) img[data-v-eba4dcd6] {\n            transition-delay: 0.24s;\n            transform: rotate(-20deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-3 .imgwrap[data-v-eba4dcd6]:nth-child(2) {\n          transition-delay: 0.1s;\n          transform: rotate(70deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-3 .imgwrap:nth-child(2) img[data-v-eba4dcd6] {\n            transition-delay: 0.2s;\n            transform: rotate(-70deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-3 .imgwrap[data-v-eba4dcd6]:nth-child(3) {\n          transition-delay: 0.08s;\n          transform: rotate(115deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-3 .imgwrap:nth-child(3) img[data-v-eba4dcd6] {\n            transition-delay: 0.16s;\n            transform: rotate(-115deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-3[data-v-eba4dcd6] {\n        transition: transform 0.4s 0.08s, z-index 0s 0.5s;\n        transform: scale(1);\n        z-index: 1;\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-3 .imgwrap[data-v-eba4dcd6]:nth-child(1) {\n          transition-delay: 0.12s;\n          transform: rotate(-20deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-3 .imgwrap:nth-child(1) img[data-v-eba4dcd6] {\n            transition-delay: 0.24s;\n            transform: rotate(20deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-3 .imgwrap[data-v-eba4dcd6]:nth-child(2) {\n          transition-delay: 0.1s;\n          transform: rotate(-70deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-3 .imgwrap:nth-child(2) img[data-v-eba4dcd6] {\n            transition-delay: 0.2s;\n            transform: rotate(70deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-3 .imgwrap[data-v-eba4dcd6]:nth-child(3) {\n          transition-delay: 0.08s;\n          transform: rotate(-115deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-3 .imgwrap:nth-child(3) img[data-v-eba4dcd6] {\n            transition-delay: 0.16s;\n            transform: rotate(115deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-2[data-v-eba4dcd6] {\n        transition: transform 0.4s 0.08s, z-index 0s 0.5s;\n        transform: scale(1);\n        z-index: 1;\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-2 .imgwrap[data-v-eba4dcd6]:nth-child(1) {\n          transition-delay: 0.12s;\n          transform: rotate(60deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-2 .imgwrap:nth-child(1) img[data-v-eba4dcd6] {\n            transition-delay: 0.24s;\n            transform: rotate(-60deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-2 .imgwrap[data-v-eba4dcd6]:nth-child(2) {\n          transition-delay: 0.1s;\n          transform: rotate(120deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleleft-2 .imgwrap:nth-child(2) img[data-v-eba4dcd6] {\n            transition-delay: 0.2s;\n            transform: rotate(-120deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-2[data-v-eba4dcd6] {\n        transition: transform 0.4s 0.08s, z-index 0s 0.5s;\n        transform: scale(1);\n        z-index: 1;\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-2 .imgwrap[data-v-eba4dcd6]:nth-child(1) {\n          transition-delay: 0.12s;\n          transform: rotate(-60deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-2 .imgwrap:nth-child(1) img[data-v-eba4dcd6] {\n            transition-delay: 0.24s;\n            transform: rotate(60deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-2 .imgwrap[data-v-eba4dcd6]:nth-child(2) {\n          transition-delay: 0.1s;\n          transform: rotate(-120deg);\n}\n.anothpage .ownerBlocks .hotarea .mainimgs .expandstyleright-2 .imgwrap:nth-child(2) img[data-v-eba4dcd6] {\n            transition-delay: 0.2s;\n            transform: rotate(120deg);\n}\n@keyframes myRotate-eba4dcd6 {\n0% {\n    -webkit-transform: scale(1);\n}\n50% {\n    -webkit-transform: scale(0.8);\n}\n100% {\n    -webkit-transform: scale(1);\n}\n}\n.anothpage .mask-area[data-v-eba4dcd6] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  bottom: 0;\n  right: 0;\n  width: 100%;\n  height: 100%;\n  margin: 0 auto;\n  z-index: 999;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-direction: column;\n  opacity: 1;\n  overflow: hidden;\n  background: rgba(0, 0, 0, 0.3);\n}\n.anothpage .commonnocement[data-v-eba4dcd6] {\n  position: fixed;\n  top: 50%;\n  left: 50%;\n  transform: translate(-50%, -60%);\n  width: 305px;\n  min-width: 190px;\n  z-index: 1000;\n  border-radius: 7.5px 7.5px;\n}\n.anothpage .commonnocement .noticeblock .topheader[data-v-eba4dcd6] {\n    position: relative;\n}\n.anothpage .commonnocement .noticeblock .topheader .headerimg[data-v-eba4dcd6] {\n      width: 100%;\n      height: 50px;\n      display: block;\n      background: linear-gradient(to right, #82b6f9, #4374f5);\n      border-radius: 10px 10px 0 0;\n      line-height: 50px;\n      padding-left: 30px;\n      color: #fff;\n      box-sizing: border-box;\n      font-size: 16px;\n      font-weight: bold;\n}\n.anothpage .commonnocement .noticeblock .topheader .rightclose[data-v-eba4dcd6] {\n      height: 100%;\n      width: 10%;\n      position: absolute;\n      right: 0;\n      bottom: 0;\n      top: 0;\n      display: flex;\n      justify-content: center;\n      align-items: flex-end;\n      flex-direction: column;\n      padding-right: 18px;\n}\n.anothpage .commonnocement .noticeblock .topheader .rightclose img[data-v-eba4dcd6] {\n        width: 16px;\n        height: 16px;\n        display: block;\n}\n.anothpage .commonnocement .noticeblock .wrapercolor[data-v-eba4dcd6] {\n    background: #fff;\n    border-radius: 0 0 7.5px 7.5px;\n}\n.anothpage .commonnocement .noticeblock .content[data-v-eba4dcd6] {\n    height: 238px;\n    overflow-y: scroll;\n    background: #fff;\n    padding: 0 18px;\n    width: 305px;\n    word-wrap: break-word;\n    word-break: break-word;\n    box-sizing: border-box;\n}\n.anothpage .commonnocement .noticeblock .content .item[data-v-eba4dcd6] {\n      margin-top: 30px;\n}\n.anothpage .commonnocement .noticeblock .content .item .titles[data-v-eba4dcd6] {\n        font-size: 15px;\n        color: #333;\n        font-weight: Bold;\n        margin-bottom: 14px;\n}\n.anothpage .commonnocement .noticeblock .content .item .fonts[data-v-eba4dcd6] {\n        color: #a5a9b2;\n        font-size: 14px;\n        line-height: 19px;\n}\n.anothpage .commonnocement .noticeblock .selecthase[data-v-eba4dcd6] {\n    background: #fff;\n    display: flex;\n    align-items: center;\n    justify-content: flex-start;\n    padding: 15px 18px;\n    border-radius: 0 0 10px 10px;\n}\n.anothpage .commonnocement .noticeblock .selecthase img[data-v-eba4dcd6] {\n      width: 16px;\n      height: 16px;\n      display: block;\n      margin-right: 8.5px;\n}\n.anothpage .commonnocement .noticeblock .selecthase .fonts[data-v-eba4dcd6] {\n      color: #d5d5d5;\n      font-size: 14px;\n}\n.anothpage .commonnocement .noticeblock .selecthase .dots[data-v-eba4dcd6] {\n      width: 15px;\n      height: 15px;\n      border: 1px solid #eee;\n      border-radius: 50%;\n      margin-right: 8.5px;\n}\n", ""]);
// Exports
module.exports = exports;


/***/ }),

/***/ "./node_modules/vue-style-loader/index.js?!./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/components/newNotice.vue?vue&type=style&index=0&id=e90f9e90&lang=scss&scoped=true":
/*!***********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/vue-style-loader??ref--9-oneOf-1-0!./node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src??ref--9-oneOf-1-2!./node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader/lib??vue-loader-options!./src/components/newNotice.vue?vue&type=style&index=0&id=e90f9e90&lang=scss&scoped=true ***!
  \***********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// style-loader: Adds some css to the DOM by adding a <style> tag

// load the styles
var content = __webpack_require__(/*! !../../node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!../../node_modules/vue-loader/lib/loaders/stylePostLoader.js!../../node_modules/postcss-loader/src??ref--9-oneOf-1-2!../../node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../node_modules/vue-loader/lib??vue-loader-options!./newNotice.vue?vue&type=style&index=0&id=e90f9e90&lang=scss&scoped=true */ "./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/components/newNotice.vue?vue&type=style&index=0&id=e90f9e90&lang=scss&scoped=true");
if(content.__esModule) content = content.default;
if(typeof content === 'string') content = [[module.i, content, '']];
if(content.locals) module.exports = content.locals;
// add the styles to the DOM
var add = __webpack_require__(/*! ../../node_modules/vue-style-loader/lib/addStylesClient.js */ "./node_modules/vue-style-loader/lib/addStylesClient.js").default
var update = add("f08bea90", content, false, {"sourceMap":false,"shadowMode":false});
// Hot Module Replacement
if(false) {}

/***/ }),

/***/ "./node_modules/vue-style-loader/index.js?!./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/views/home/page.vue?vue&type=style&index=0&id=eba4dcd6&lang=scss&scoped=true":
/*!******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/vue-style-loader??ref--9-oneOf-1-0!./node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src??ref--9-oneOf-1-2!./node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader/lib??vue-loader-options!./src/views/home/page.vue?vue&type=style&index=0&id=eba4dcd6&lang=scss&scoped=true ***!
  \******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// style-loader: Adds some css to the DOM by adding a <style> tag

// load the styles
var content = __webpack_require__(/*! !../../../node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!../../../node_modules/vue-loader/lib/loaders/stylePostLoader.js!../../../node_modules/postcss-loader/src??ref--9-oneOf-1-2!../../../node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!../../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../../node_modules/vue-loader/lib??vue-loader-options!./page.vue?vue&type=style&index=0&id=eba4dcd6&lang=scss&scoped=true */ "./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/views/home/page.vue?vue&type=style&index=0&id=eba4dcd6&lang=scss&scoped=true");
if(content.__esModule) content = content.default;
if(typeof content === 'string') content = [[module.i, content, '']];
if(content.locals) module.exports = content.locals;
// add the styles to the DOM
var add = __webpack_require__(/*! ../../../node_modules/vue-style-loader/lib/addStylesClient.js */ "./node_modules/vue-style-loader/lib/addStylesClient.js").default
var update = add("7e777014", content, false, {"sourceMap":false,"shadowMode":false});
// Hot Module Replacement
if(false) {}

/***/ }),

/***/ "./src/assets/img/annoceclose.png":
/*!****************************************!*\
  !*** ./src/assets/img/annoceclose.png ***!
  \****************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAvCAYAAAClgknJAAAISklEQVRoQ81aa3BVVxVe377J2ScnuTeBTqiFlBnGwT+O/8HpjD/0h7UqMEKtlTJYkVaSgpQgUBAKhrY8pE+KdcBiVUY7Y+347FidjHV8dqA+GuuIGB3wBSboNck9Z59z9nJWvMmcbG4uN8kNcv7e81jfWt/61mNfMLMfRdHHANzLzGfTNN0bBMGvAFi6jq6hoaE3NTQ0dBPR+4joB0mS7Gtpafk74ji+xVr7TWZuIyImojNKqU7P835+vdg/MjJys1LqUSJaQUSKiGJm7unr63sYpVJpDYAvZIwVEOeSJFnV0tLyy/83CDEewAkA7yIijNnDzM/6vt+FMAzfIiEhoo6sscz8J2vtyiAIzgAQUNf8GhoaurGhoeFJIlqZNZ6IhomoW2v9DJi5oVQqrVJKfYaIbspGgpl/kcvlhE6nr7X1w8PD85VShwF8sEybURMAhER0uFgsHmxvb//PaEiY2TPG3MrMXySivEOnNwDcobX+zbUCMTIyskAp9Vkius3xvBi/e3Bw8Oj8+fNHRgFljYrj+N1JknwZwFzH2D8CWO553uuzTadisXhDY2PjU2XPZ+2LABzyPK8HQDRm3wQAzNwYhuGHABwkohudSPwkSZKu2UxskcpcLvcIgLuytCEiMfgJrbUYX8w6dwIA+eHs2bN64cKF72fmzxNRiwNC6sNqrXVfvekknM/lcpKwy13jAfR4nvcoAEneCdcVAMZ+DcPwNgCnmLngPHMOwHu11r+rFwhmbjXGPMXMH3ZoHQM44nnenixtqkYgo7ONcRzfZa19hIjanUi8AqBLa/36TEEwc3sURfuJ6KOO541S6tjQ0NCeuXPn/nuy70wagbI66TAMRWKPMfMEOjHzq0qptVrrN6YLYnh4+Cal1BEAt1egzQHP8w4BGKr2/qoAxh6MomgZM58ioiD7MumdALzH9/0/TBWEOMQY8yQzr3GMT4noca31zrLmV311TQBEneI4vpuZ9zPzDQ6degF0TiUnRCo9z9tLRB93jI+VUieGh4d3zJkz51+1OKUmAGU6+XEc38nMTzBzswPix8Jh3/d/f7WPSnuQy+UOipo5FVak8jHP8x5ypXLGFMoktjLGfICITjLzBDoRkST0ct/3z032wYsXL7YUCoUjRHQ3EeUy9wltjmqtH6gklXUDUI5EYxRF9wDYx8xznEi8TESdlXJC2vUoinYT0SbH8zERfcnzvPsB1ESbmmS0GmpmborjeK219rCT2NK19hLRPVkQIpVhGO4HcIVUEtHTWusHAUwqlXWNwNjLent7G5YsWXIHgM8RUZPzkdPMvKqpqalf8iWKImlN1hNRQ5Y2SqlnGhsbd0yF8y6YmpO4khf6+vq8xYsXb2DmB6WaOnR6CcBWZpa+ZqujNgmA50ulUldbW9vlqyX+rEQgk9hBFEXi3YecSAidfk1Eb3M4b5j5eFnnp8z5ukYgA0LqxGpr7dEKdMp+U9TmhNZ623QStlIkZkQhpyp7SZJsStNUlCbbdozdlgJ4MQzD9a2trYMzoc2MVWiyjzPzzVEUfZeI3lrhnhGl1C2e571WL+PlPfWMgOTCPiLqIiJdwUjJiR8y89qmpqY/1wtEXQCcP3++ad68eVtEjZwK69opIF5M07Szubn5b/UAMWMAUo2NMSKXn3SMlwr7IyJ6OxH5GWNl4/eCtfb+IAjOzxTEjABIPxSG4aeUUpukOmeLlLTfzLxLKbUCwMPO7xKJl62162YKYtoAyquYzdJiO54XD39fa30ngAGZsTs6OrYrpbZVAPG1OI478/n8xelGYloALl++3BYEwSfEw1njAQhtvu55XieAf44ZdenSpXyhUNhGRJInE+gE4CtJkmxtbm7+63RATBmAeNEYs52ZZVOcbalTZn7eWrulUoLKc1EUiUKJUmVBCJ2+Za3dEATBhamCmBIAaeCWLl16HxEdcmgjRrxijFlZKBTGPX+FBDFrY8yucsJ72d4JwFfDMOycapGrGYCsV4wxXcwsHswOI9KYfdsYs74WLjNz3hgj1fo+Zs7WC8vMz/m+vx3AP2qNRE0AJPxhGHYDEB5nx0lpD15I01QksebwS4ttjNlMRDvdnJAcstZuCoLgL7WAuCoAZkYURZ0yr7pFCsBPjTHL8vn8pVo+5vROQqe9zLzFmRNYFmqe522oZU6oCkDUI5/PS6t8wKVNWSrXTiXcFXKiEEVRj0xwRJTNCZHi43Ec77qacyYFIKE1xkiB2plduQOQlvgb1trN9ehpZD8UhqG01zL0TMiJssR2V2s7qu1G75UFk+MZOUt41Vq7rF69jESlPGN/Wrjv0MkCeK5YLG6Uw4ya5oHyDCvDt5zYTJhhpZtM03R1PY3PDEWtURQdAPARqfLZ3slaeyxJkj2FQmHABeGeD8iR6wYi2kNE2a20cPI7zLxRBvWpJmyt9w8MDBSam5ulum906SQSm6bpDjlanXSgKZVK65RSj1dYWp221q4oS+WsHvhJTsRx3MPMnXJ+N2YsgEROJrXWsj8aX/iORqC/v99fsGDBmvJM69LmZ2ma3j7dXqVW7zsSK+cFj5XPCxqdVlwWv7vHQIwCKJVK7ySiUwDmOTd/TyrmdLbP0zHcBRHH8V5rrSyA3ZzoDoJADr7/N1KGYSick/5m/EYAZ2Q5pbXun+2DvcnADg4OtgZBIOsaqRPZ9uUl3/dvHQdQjsBJAB3CNWvta77vyyBSUzmfqberPS87VWPM08wsS2VxcGitfWBCBGTDtmjRouVKqXcAGGTmk9W2zLNpcKV3lxfD64jozUT0W631cQCl8QhktFj6dGnQZDC5ri5mVhcuXJDpTs6Lx/9J8190cBHas/5QFgAAAABJRU5ErkJggg=="

/***/ }),

/***/ "./src/assets/img/chatlogo/facebook.svg":
/*!**********************************************!*\
  !*** ./src/assets/img/chatlogo/facebook.svg ***!
  \**********************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/facebook.b0453b26.svg";

/***/ }),

/***/ "./src/assets/img/chatlogo/instagram.svg":
/*!***********************************************!*\
  !*** ./src/assets/img/chatlogo/instagram.svg ***!
  \***********************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/instagram.b2474acb.svg";

/***/ }),

/***/ "./src/assets/img/chatlogo/line.svg":
/*!******************************************!*\
  !*** ./src/assets/img/chatlogo/line.svg ***!
  \******************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/line.62e83cd7.svg";

/***/ }),

/***/ "./src/assets/img/chatlogo/linepersnal.svg":
/*!*************************************************!*\
  !*** ./src/assets/img/chatlogo/linepersnal.svg ***!
  \*************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/linepersnal.203b7c8f.svg";

/***/ }),

/***/ "./src/assets/img/chatlogo/skype.svg":
/*!*******************************************!*\
  !*** ./src/assets/img/chatlogo/skype.svg ***!
  \*******************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/skype.c323ada5.svg";

/***/ }),

/***/ "./src/assets/img/chatlogo/telegram.svg":
/*!**********************************************!*\
  !*** ./src/assets/img/chatlogo/telegram.svg ***!
  \**********************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/telegram.924c7558.svg";

/***/ }),

/***/ "./src/assets/img/chatlogo/twitter.svg":
/*!*********************************************!*\
  !*** ./src/assets/img/chatlogo/twitter.svg ***!
  \*********************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/twitter.c86b433a.svg";

/***/ }),

/***/ "./src/assets/img/chatlogo/whatsapp.svg":
/*!**********************************************!*\
  !*** ./src/assets/img/chatlogo/whatsapp.svg ***!
  \**********************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/whatsapp.adab28eb.svg";

/***/ }),

/***/ "./src/assets/img/chatlogo/whatsapppersonal.svg":
/*!******************************************************!*\
  !*** ./src/assets/img/chatlogo/whatsapppersonal.svg ***!
  \******************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/whatsapppersonal.acf51bc4.svg";

/***/ }),

/***/ "./src/assets/img/chatlogo/youtube.svg":
/*!*********************************************!*\
  !*** ./src/assets/img/chatlogo/youtube.svg ***!
  \*********************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/youtube.57bf780e.svg";

/***/ }),

/***/ "./src/assets/img/chatlogo/zalo.svg":
/*!******************************************!*\
  !*** ./src/assets/img/chatlogo/zalo.svg ***!
  \******************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/zalo.9087cf4a.svg";

/***/ }),

/***/ "./src/assets/img/home/lanebg.png":
/*!****************************************!*\
  !*** ./src/assets/img/home/lanebg.png ***!
  \****************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/lanebg.1fd07bf7.png";

/***/ }),

/***/ "./src/assets/img/home_close.png":
/*!***************************************!*\
  !*** ./src/assets/img/home_close.png ***!
  \***************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACwAAAAsCAMAAAApWqozAAAAmVBMVEUAAADhZDzlZDvlZDvkZDvmZTvoYjrnZz7kZDrkZDrlZDrlYzrlZDrnZDzkZDvlZDrlZTrkZDvlZDvkZDvkZDvlZDrmZDvkZDrkZDvlZDrjYzriYzvmZTrkZTrkZDrlZDvlZDvlZDvkZDviYjjlaDzlYz/kZDvlZDnkZDvjZDvkYzrkZDrlZTvjYzzmZDrjYznkYTvkZjzkZDswiV4gAAAAMnRSTlMABfzz+mcUDO3Iu3BkJ/bZK+/Uv+TDtoIb6GAzIh/okmtRQTwPCc6yp56GenZMwFo4VTehp24AAAHxSURBVDjLpdTpsqIwEAXgk7AjwpVFUMR9X+690+//cGOwiiQoMFXz/VO7wul0IzTMHs8vXhqak+iUbysH3dguT0Jq8OgyL9Dh65xy0hlHi+EDx5rQJ/7Xp2OpQzQ/QDf2OHUxro5e61IP88bUDB71MtZKb2dOA9WbpjigQfFCBh5k5q/Y7Ez/IH0dvUvlw7ZXkyTv92Y0H671wbns7hcYNZn4tIKdyR5tAHZCjVx0O6MXfwyUETXWor1QaWMEMOv1ReIAzjdXlgTAnBRuwIDRRGQogEWm7UgFXEg1s0SSZZ3hyyfVcgu0Jh3WSU62aIbrU/wBZqSbBAxCkbXnsgZMallagMwg8TtAb0542rzvwLPYaB/g2xBG8gd5rxHppuIeNgCsZav1ADiRJimAwnfFnQT6G+w+gFzP4KBeCMMS0wm1vSuBLW9nSOo7CUQS9V6Pe6BSQnsVsPD5677r6ShJVgAcZd4l4GRNQxbDXlnJHZ7m8o5udvmt7om9i+VTWT3Xoxx/FnF18lncfDQfwy+3bH2PGpsO17qb5g8pHixeORBkjz3iAxqH3Owr5V4BxeHWd7ZXQsOs7uq4Qgv7E3+O4q4OeDe+pu+l5nTj4BO2WBnttI89OtnrJJoZJiczdNPjasfQb7H9Wd/vo+BR7vFf/gK4e+2TkFXU9QAAAABJRU5ErkJggg=="

/***/ }),

/***/ "./src/assets/img/interestgolden.gif":
/*!*******************************************!*\
  !*** ./src/assets/img/interestgolden.gif ***!
  \*******************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/interestgolden.b4f270d2.gif";

/***/ }),

/***/ "./src/assets/img/jinqiule.png":
/*!*************************************!*\
  !*** ./src/assets/img/jinqiule.png ***!
  \*************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/jinqiule.a11b7fa3.png";

/***/ }),

/***/ "./src/assets/img/newPage/10013/chognzhi.svg":
/*!***************************************************!*\
  !*** ./src/assets/img/newPage/10013/chognzhi.svg ***!
  \***************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/chognzhi.1a0f26af.svg";

/***/ }),

/***/ "./src/assets/img/newPage/10013/tixian.svg":
/*!*************************************************!*\
  !*** ./src/assets/img/newPage/10013/tixian.svg ***!
  \*************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/tixian.f3bbde64.svg";

/***/ }),

/***/ "./src/components/newNotice.vue":
/*!**************************************!*\
  !*** ./src/components/newNotice.vue ***!
  \**************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _newNotice_vue_vue_type_template_id_e90f9e90_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./newNotice.vue?vue&type=template&id=e90f9e90&scoped=true */ "./src/components/newNotice.vue?vue&type=template&id=e90f9e90&scoped=true");
/* harmony import */ var _newNotice_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./newNotice.vue?vue&type=script&lang=js */ "./src/components/newNotice.vue?vue&type=script&lang=js");
/* empty/unused harmony star reexport *//* harmony import */ var _newNotice_vue_vue_type_style_index_0_id_e90f9e90_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./newNotice.vue?vue&type=style&index=0&id=e90f9e90&lang=scss&scoped=true */ "./src/components/newNotice.vue?vue&type=style&index=0&id=e90f9e90&lang=scss&scoped=true");
/* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");






/* normalize component */

var component = Object(_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__["default"])(
  _newNotice_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"],
  _newNotice_vue_vue_type_template_id_e90f9e90_scoped_true__WEBPACK_IMPORTED_MODULE_0__["render"],
  _newNotice_vue_vue_type_template_id_e90f9e90_scoped_true__WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  "e90f9e90",
  null
  
)

/* hot reload */
if (false) { var api; }
component.options.__file = "src/components/newNotice.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ "./src/components/newNotice.vue?vue&type=script&lang=js":
/*!**************************************************************!*\
  !*** ./src/components/newNotice.vue?vue&type=script&lang=js ***!
  \**************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_newNotice_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../node_modules/cache-loader/dist/cjs.js??ref--13-0!../../node_modules/babel-loader/lib!../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../node_modules/vue-loader/lib??vue-loader-options!./newNotice.vue?vue&type=script&lang=js */ "./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/components/newNotice.vue?vue&type=script&lang=js");
/* empty/unused harmony star reexport */ /* harmony default export */ __webpack_exports__["default"] = (_node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_newNotice_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ }),

/***/ "./src/components/newNotice.vue?vue&type=style&index=0&id=e90f9e90&lang=scss&scoped=true":
/*!***********************************************************************************************!*\
  !*** ./src/components/newNotice.vue?vue&type=style&index=0&id=e90f9e90&lang=scss&scoped=true ***!
  \***********************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_newNotice_vue_vue_type_style_index_0_id_e90f9e90_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../node_modules/vue-style-loader??ref--9-oneOf-1-0!../../node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!../../node_modules/vue-loader/lib/loaders/stylePostLoader.js!../../node_modules/postcss-loader/src??ref--9-oneOf-1-2!../../node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../node_modules/vue-loader/lib??vue-loader-options!./newNotice.vue?vue&type=style&index=0&id=e90f9e90&lang=scss&scoped=true */ "./node_modules/vue-style-loader/index.js?!./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/components/newNotice.vue?vue&type=style&index=0&id=e90f9e90&lang=scss&scoped=true");
/* harmony import */ var _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_newNotice_vue_vue_type_style_index_0_id_e90f9e90_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_newNotice_vue_vue_type_style_index_0_id_e90f9e90_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_newNotice_vue_vue_type_style_index_0_id_e90f9e90_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_newNotice_vue_vue_type_style_index_0_id_e90f9e90_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));


/***/ }),

/***/ "./src/components/newNotice.vue?vue&type=template&id=e90f9e90&scoped=true":
/*!********************************************************************************!*\
  !*** ./src/components/newNotice.vue?vue&type=template&id=e90f9e90&scoped=true ***!
  \********************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_cache_loader_dist_cjs_js_cacheDirectory_node_modules_cache_vue_loader_cacheIdentifier_caf44c8e_vue_loader_template_node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_newNotice_vue_vue_type_template_id_e90f9e90_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../node_modules/cache-loader/dist/cjs.js?{"cacheDirectory":"node_modules/.cache/vue-loader","cacheIdentifier":"caf44c8e-vue-loader-template"}!../../node_modules/cache-loader/dist/cjs.js??ref--13-0!../../node_modules/babel-loader/lib!../../node_modules/vue-loader/lib/loaders/templateLoader.js??ref--6!../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../node_modules/vue-loader/lib??vue-loader-options!./newNotice.vue?vue&type=template&id=e90f9e90&scoped=true */ "./node_modules/cache-loader/dist/cjs.js?{\"cacheDirectory\":\"node_modules/.cache/vue-loader\",\"cacheIdentifier\":\"caf44c8e-vue-loader-template\"}!./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/components/newNotice.vue?vue&type=template&id=e90f9e90&scoped=true");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _node_modules_cache_loader_dist_cjs_js_cacheDirectory_node_modules_cache_vue_loader_cacheIdentifier_caf44c8e_vue_loader_template_node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_newNotice_vue_vue_type_template_id_e90f9e90_scoped_true__WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _node_modules_cache_loader_dist_cjs_js_cacheDirectory_node_modules_cache_vue_loader_cacheIdentifier_caf44c8e_vue_loader_template_node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_newNotice_vue_vue_type_template_id_e90f9e90_scoped_true__WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });



/***/ }),

/***/ "./src/views/home/page.vue":
/*!*********************************!*\
  !*** ./src/views/home/page.vue ***!
  \*********************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _page_vue_vue_type_template_id_eba4dcd6_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./page.vue?vue&type=template&id=eba4dcd6&scoped=true */ "./src/views/home/page.vue?vue&type=template&id=eba4dcd6&scoped=true");
/* harmony import */ var _page_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./page.vue?vue&type=script&lang=js */ "./src/views/home/page.vue?vue&type=script&lang=js");
/* empty/unused harmony star reexport *//* harmony import */ var _page_vue_vue_type_style_index_0_id_eba4dcd6_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./page.vue?vue&type=style&index=0&id=eba4dcd6&lang=scss&scoped=true */ "./src/views/home/page.vue?vue&type=style&index=0&id=eba4dcd6&lang=scss&scoped=true");
/* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");






/* normalize component */

var component = Object(_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__["default"])(
  _page_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"],
  _page_vue_vue_type_template_id_eba4dcd6_scoped_true__WEBPACK_IMPORTED_MODULE_0__["render"],
  _page_vue_vue_type_template_id_eba4dcd6_scoped_true__WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  "eba4dcd6",
  null
  
)

/* hot reload */
if (false) { var api; }
component.options.__file = "src/views/home/page.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ "./src/views/home/page.vue?vue&type=script&lang=js":
/*!*********************************************************!*\
  !*** ./src/views/home/page.vue?vue&type=script&lang=js ***!
  \*********************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_page_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/cache-loader/dist/cjs.js??ref--13-0!../../../node_modules/babel-loader/lib!../../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../../node_modules/vue-loader/lib??vue-loader-options!./page.vue?vue&type=script&lang=js */ "./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/views/home/page.vue?vue&type=script&lang=js");
/* empty/unused harmony star reexport */ /* harmony default export */ __webpack_exports__["default"] = (_node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_page_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ }),

/***/ "./src/views/home/page.vue?vue&type=style&index=0&id=eba4dcd6&lang=scss&scoped=true":
/*!******************************************************************************************!*\
  !*** ./src/views/home/page.vue?vue&type=style&index=0&id=eba4dcd6&lang=scss&scoped=true ***!
  \******************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_page_vue_vue_type_style_index_0_id_eba4dcd6_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/vue-style-loader??ref--9-oneOf-1-0!../../../node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!../../../node_modules/vue-loader/lib/loaders/stylePostLoader.js!../../../node_modules/postcss-loader/src??ref--9-oneOf-1-2!../../../node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!../../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../../node_modules/vue-loader/lib??vue-loader-options!./page.vue?vue&type=style&index=0&id=eba4dcd6&lang=scss&scoped=true */ "./node_modules/vue-style-loader/index.js?!./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/views/home/page.vue?vue&type=style&index=0&id=eba4dcd6&lang=scss&scoped=true");
/* harmony import */ var _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_page_vue_vue_type_style_index_0_id_eba4dcd6_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_page_vue_vue_type_style_index_0_id_eba4dcd6_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_page_vue_vue_type_style_index_0_id_eba4dcd6_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_page_vue_vue_type_style_index_0_id_eba4dcd6_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));


/***/ }),

/***/ "./src/views/home/page.vue?vue&type=template&id=eba4dcd6&scoped=true":
/*!***************************************************************************!*\
  !*** ./src/views/home/page.vue?vue&type=template&id=eba4dcd6&scoped=true ***!
  \***************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_cache_loader_dist_cjs_js_cacheDirectory_node_modules_cache_vue_loader_cacheIdentifier_caf44c8e_vue_loader_template_node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_page_vue_vue_type_template_id_eba4dcd6_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/cache-loader/dist/cjs.js?{"cacheDirectory":"node_modules/.cache/vue-loader","cacheIdentifier":"caf44c8e-vue-loader-template"}!../../../node_modules/cache-loader/dist/cjs.js??ref--13-0!../../../node_modules/babel-loader/lib!../../../node_modules/vue-loader/lib/loaders/templateLoader.js??ref--6!../../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../../node_modules/vue-loader/lib??vue-loader-options!./page.vue?vue&type=template&id=eba4dcd6&scoped=true */ "./node_modules/cache-loader/dist/cjs.js?{\"cacheDirectory\":\"node_modules/.cache/vue-loader\",\"cacheIdentifier\":\"caf44c8e-vue-loader-template\"}!./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/views/home/page.vue?vue&type=template&id=eba4dcd6&scoped=true");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _node_modules_cache_loader_dist_cjs_js_cacheDirectory_node_modules_cache_vue_loader_cacheIdentifier_caf44c8e_vue_loader_template_node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_page_vue_vue_type_template_id_eba4dcd6_scoped_true__WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _node_modules_cache_loader_dist_cjs_js_cacheDirectory_node_modules_cache_vue_loader_cacheIdentifier_caf44c8e_vue_loader_template_node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_page_vue_vue_type_template_id_eba4dcd6_scoped_true__WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });



/***/ })

}]);
//# sourceMappingURL=12.undefined.1767527922963.js.map