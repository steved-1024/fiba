(window["webpackJsonp"] = window["webpackJsonp"] || []).push([[40],{

/***/ "./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/views/login/registry.vue?vue&type=script&lang=js":
/*!*****************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/babel-loader/lib!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader/lib??vue-loader-options!./src/views/login/registry.vue?vue&type=script&lang=js ***!
  \*****************************************************************************************************************************************************************************************************************************************************/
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
/* harmony import */ var core_js_modules_es_iterator_for_each_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! core-js/modules/es.iterator.for-each.js */ "./node_modules/core-js/modules/es.iterator.for-each.js");
/* harmony import */ var core_js_modules_es_iterator_for_each_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_iterator_for_each_js__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var core_js_modules_es_iterator_map_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! core-js/modules/es.iterator.map.js */ "./node_modules/core-js/modules/es.iterator.map.js");
/* harmony import */ var core_js_modules_es_iterator_map_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_iterator_map_js__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var core_js_modules_es_regexp_flags_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! core-js/modules/es.regexp.flags.js */ "./node_modules/core-js/modules/es.regexp.flags.js");
/* harmony import */ var core_js_modules_es_regexp_flags_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_regexp_flags_js__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var vuex__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! vuex */ "./node_modules/vuex/dist/vuex.esm.js");
/* harmony import */ var vue_verify_slider__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! vue-verify-slider */ "./node_modules/vue-verify-slider/dist/vue-verify-slider.umd.min.js");
/* harmony import */ var vue_verify_slider__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(vue_verify_slider__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var _config__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @/config */ "./src/config/index.js");
/* harmony import */ var _config__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(_config__WEBPACK_IMPORTED_MODULE_8__);
/* harmony import */ var _api_login__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @/api/login */ "./src/api/login.js");
/* harmony import */ var _components_languagePick_vue__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @/components/languagePick.vue */ "./src/components/languagePick.vue");
/* harmony import */ var _utils_solar__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @/utils/solar */ "./src/utils/solar.js");












const compare = property => {
  return function (a, b) {
    var value1 = a[property];
    var value2 = b[property];
    return Number(value1) - Number(value2);
  };
};
_utils_solar__WEBPACK_IMPORTED_MODULE_11__["phonesList"].sort(compare('code'));
/* harmony default export */ __webpack_exports__["default"] = ({
  name: 'registry',
  components: {
    LanguagePick: _components_languagePick_vue__WEBPACK_IMPORTED_MODULE_10__["default"],
    VerifySlider: vue_verify_slider__WEBPACK_IMPORTED_MODULE_7__["VerifySlider"]
  },
  data() {
    return {
      userNameListActions: [],
      agentName: '',
      showPopover: false,
      userNameList: [],
      dropmenusList: [],
      langData: {},
      mathTime: '',
      dialogStatus: false,
      selected: true,
      transitionName: 'slide-left',
      isShowd: false,
      isUsername: true,
      ispassword: true,
      token: '',
      defaults: this.$t('language.confirmvalidate'),
      puzzleScale1: '',
      img1: '',
      position: {
        x: 0,
        y: 0
      },
      nx: '',
      ny: '',
      dx: '',
      dy: '',
      xPum: '',
      yPum: '',
      messagess: '',
      issends: false,
      fixdes: false,
      registePwdStatus: false,
      registeConfirmPwdStatus: false,
      showRegistryPhoneEyeStatus: false,
      hasValida: false,
      issuccess: false,
      registryData: {
        confirmPassword: '',
        password: '',
        username: '',
        validCode: '',
        code: '',
        phone: '',
        email: '',
        phoneAuthCode: ''
      },
      phonerNumber: '',
      ishowCloseBtnData: {
        registryUserStatus: false,
        registryPwdStatus: false,
        registryConfirmPwdStatus: false
      },
      isTip: false,
      passwordType1: 'password',
      passwordType2: 'password',
      theColorMap: {
        1: '#3f7fff',
        2: '#C9A269',
        3: '#FF6F00'
      },
      myCaptcha: null,
      appId: '',
      apiServer: '',
      areaCode: '',
      configGlobalData: {},
      nationalLogo: '',
      showPwdAreaStatus: false,
      phonesList: _utils_solar__WEBPACK_IMPORTED_MODULE_11__["phonesList"],
      noareasmap: _utils_solar__WEBPACK_IMPORTED_MODULE_11__["noareasmap"],
      usernameStatus: false,
      passwordStatus: false,
      confirmPasswordStatus: false,
      passwordText: '',
      confirmPasswordText: '',
      phoneStatus: false,
      codeStatus: false,
      emailStatus: false,
      phoneAuthCodeStatus: false,
      passwordSameStatus: false,
      validateText: this.$t('language.getphoneAuthCode'),
      time: '',
      imgurl: '',
      imgsMap: {
        10005: 'logincontent_a',
        10009: 'logincontent_m',
        10050: 'logincontent_m',
        10035: 'logincontent_m',
        10018: 'logincontent_hs',
        10025: 'logincontent_sev',
        10030: 'logincontent_vbet',
        10033: 'logincontent_cfc',
        10032: 'logincontent_shark',
        10043: 'logincontent_spacial',
        10046: 'logincontent_spacial',
        10045: 'logincontent_m',
        10038: 'logincontent_m',
        10044: 'logincontent_psg'
        // 10017: 'logincontent_cfc',
      },
      uncludesPhoneMap: {
        10041: ['+51', '+57', '+86'],
        10036: ['+57', '+58', '+86']
      }
    };
  },
  computed: {
    ...Object(vuex__WEBPACK_IMPORTED_MODULE_6__["mapGetters"])(['supportLanguages', 'oprationId', 'enablePhoneAuth']),
    registryBtnStatus() {
      const registryData = this.registryData;
      const isNumberOrEn = /^[a-zA-Z0-9]+$/;
      const isNumberAndEn = /^[a-zA-Z0-9]+$/;
      if (registryData.username.length > 5 && registryData.username.length < 17 && isNumberOrEn.test(registryData.username) && registryData.password.length > 5 && registryData.password.length < 17 && isNumberAndEn.test(registryData.password) && registryData.confirmPassword.length > 5 && registryData.confirmPassword.length < 17 && isNumberAndEn.test(registryData.confirmPassword) && this.registryData.code && this.registryData.code.length > 5 &&
      // this.areaCode &&
      // this.phonerNumber &&
      // this.phonerNumber.length > 5 &&
      // this.phonerNumber.length < 17 &&
      this.selected) {
        if (this.enablePhoneAuth && !this.registryData.phoneAuthCode.length) {
          return true;
        }
        if (this.oprationId == 10024) {
          if (this.registryData.email) {
            if (this.$store.state.app.verificationCodeType == 1) {
              return false;
            } else {
              if (registryData.validCode && registryData.validCode.length) {
                return false;
              } else {
                return true;
              }
            }
          } else {
            return true;
          }
        } else {
          if (this.$store.state.app.verificationCodeType == 1) {
            return false;
          } else {
            if (registryData.validCode && registryData.validCode.length) {
              return false;
            } else {
              return true;
            }
          }
        }
      } else {
        return true;
      }
    },
    countDownStatus: function () {
      const time = this.time;
      if (this.phonerNumber.length) {
        if (time) {
          return true;
        } else {
          return false;
        }
      } else {
        return true;
      }
    }
  },
  watch: {
    areaCode: {
      handler: function () {
        this.registryData.phone = `${this.areaCode}-${this.phonerNumber}`;
      },
      deep: true
    },
    phonerNumber: {
      handler: function () {
        this.registryData.phone = `${this.areaCode}-${this.phonerNumber}`;
      },
      deep: true
    },
    isShow: {
      handler: function (oldval, newval) {
        if (!oldval) {
          this.img1 = '';
          this.puzzleScale1 = '';
        }
      },
      deep: true
    }
  },
  created() {
    if (this.$route.query.invitationCode) {
      this.registryData.code = this.$route.query.invitationCode;
    } else {
      this.registryData.code = '';
    }
    if (this.$store.state.app.verificationCodeType == 2) {
      this.getcaptcha();
    }
    this.getUserNameListFunc(this.registryData.code);
  },
  mounted() {
    const timerMapData = $getItem('timerMapData') && JSON.parse($getItem('timerMapData')) || {};
    Object.keys(timerMapData).length && Object.keys(timerMapData).forEach(item => {
      clearInterval(timerMapData[item]);
    });
    const username = $getItem('username');
    const password = $getItem('password');
    const fingerprintVal = $getItem('fingerprintVal');
    window.localStorage.clear();
    $setItem('username', username);
    $setItem('password', password);
    $setItem('fingerprintVal', fingerprintVal);
  },
  methods: {
    countdownFinish() {
      this.hasValida = false;
      this.time = '';
      this.validateText = this.$t('language.regets');
    },
    sendAuthCodeHandle() {
      if (!this.phonerNumber.length) {
        return;
      }
      if (this.hasValida) {
        return;
      }
      Object(_api_login__WEBPACK_IMPORTED_MODULE_9__["sendPhoneAuthCode"])({
        phone: this.registryData.phone
      }).then(res => {
        if (res.data.code == 0) {
          this.$toast(this.$t('language.setgets'));
          this.time = 60 * 1000;
          this.hasValida = true;
        } else {
          this.$toast(res.data.msg);
        }
      });
    },
    phoneAuthCodeBlurHandle(event) {
      const phoneAuthCode = this.registryData.phoneAuthCode;
      if (!phoneAuthCode || !phoneAuthCode.length) {
        this.phoneAuthCode = true;
      }
    },
    phoneAuthCodeInputHandle(value) {
      if (value || value === '' || value === undefined || value === null) {
        this.phoneAuthCode = false;
      }
    },
    getcaptcha() {
      const _this = this;
      this.mathTime = new Date().getTime() + '' + _this.rand(1000, 9999);
      Object(_api_login__WEBPACK_IMPORTED_MODULE_9__["MemberCaptcha"])({
        codeNonce: _this.mathTime,
        type: 'math'
      }).then(res => {
        _this.imgurl = _config__WEBPACK_IMPORTED_MODULE_8__["baseApi"] + '/member/captcha?codeNonce=' + _this.mathTime + '&type=math';
      });
    },
    renderHandle(supportLanguages) {
      const lang = window.sessionStorage.getItem('lang');
      const dropmenusList = supportLanguages;
      if (lang) {
        if (dropmenusList.find(item => item.lang == lang)) {
          const langData = dropmenusList.find(item => item.lang == lang) || {};
          this.langData = langData;
          this.$i18n.locale = lang;
          if (this.oprationId == 10022 && lang == 'es-es') {
            this.areaCode = '+57';
            this.nationalLogo = this.phonesList.find(item => item.code == this.areaCode).nationalLogo;
          } else {
            this.areaCode = this.noareasmap[lang];
            this.nationalLogo = this.phonesList.find(item => item.code == this.areaCode).nationalLogo;
          }
        } else {
          this.langData = dropmenusList.find(item => item.sysDefault);
          this.$i18n.locale = this.langData.lang;
          if (this.oprationId == 10022 && this.langData.lang == 'es-es') {
            this.areaCode = '+57';
            this.nationalLogo = this.phonesList.find(item => item.code == this.areaCode).nationalLogo;
          } else {
            this.areaCode = this.noareasmap[this.langData.lang];
            this.nationalLogo = this.langData.img;
          }
        }
      } else {
        this.langData = dropmenusList.find(item => item.sysDefault);
        this.$i18n.locale = this.langData.lang;
        if (this.oprationId == 10022 && this.langData.lang == 'es-es') {
          this.areaCode = '+57';
          this.nationalLogo = this.phonesList.find(item => item.code == this.areaCode).nationalLogo;
        } else {
          this.areaCode = this.noareasmap[this.langData.lang];
          this.nationalLogo = this.langData.img;
        }
      }
      this.dropmenusList = dropmenusList;
    },
    sightRules() {
      this.$router.push({
        path: '/servicerules'
      });
    },
    connectService() {
      this.$router.push({
        path: '/service'
      });
    },
    goback() {
      this.$router.go(-1);
    },
    getLangItemHandle(lang) {
      const dropmenusList = this.dropmenusList;
      const langData = dropmenusList.find(item => item.lang == lang) || {};
      this.langData = langData;
      this.$i18n.locale = lang;
      this.areaCode = this.noareasmap[lang];
      this.nationalLogo = this.phonesList.find(item => item.code == this.areaCode).nationalLogo;
      window.sessionStorage.setItem('lang', lang);
    },
    getNoAreaHandle(data) {
      this.areaCode = data.code;
      this.nationalLogo = this.phonesList.find(item => item.regionCode == data.regionCode).nationalLogo;
    },
    rand(min, max) {
      return Math.floor(Math.random() * (max - min)) + min;
    },
    focusInput(e, keyName) {
      if (e && e.stopPropagation)
        //因此它支持W3C的stopPropagation()方法
        e.stopPropagation();else {
        //否则，我们需要使用IE的方式来取消事件冒泡
        window.event.cancelBubble = true;
      }
      if (e && e.preventDefault) e.preventDefault();
      //IE中阻止函数器默认动作的方式0000000
      else window.event.returnValue = false;
      this.ishowCloseBtnData[`${keyName}`] = true;
    },
    registryInour(e, keyName, showkey) {
      this.ishowCloseBtnData[`${showkey}`] = true;
      this.registryData[`${keyName}`] = e.target.value.replace(/[^\a-\z\A-\Z0-9]/g, '');
      const value = e.target.value;
      const isNumberOrEn = /^[a-zA-Z0-9]+$/;
      if (value && value.length && isNumberOrEn.test(value) && value.length > 5 && value.length < 17 || !value) {
        this.usernameStatus = false;
      }
    },
    registryInourpwd(e, keyName, showkey) {
      this.ishowCloseBtnData[`${showkey}`] = true;
      this.registryData[`${keyName}`] = e.target.value.replace(/[^\a-\z\A-\Z0-9]/g, '');
      const value = e.target.value;
      const isNumberAndEn = /^[a-zA-Z0-9]+$/;
      if (value && value.length && isNumberAndEn.test(value) && value.length > 5 && value.length < 17 || !value) {
        if (keyName == 'registryPwdStatus') {
          if (this.passwordSameStatus) {
            if (this.registryData.password.length && this.registryData.confirmPassword.length) {
              if (this.registryData.password == this.registryData.confirmPassword) {
                this.passwordSameStatus = false;
                this.passwordText = '';
                this.passwordStatus = false;
                this.confirmPasswordStatus = false;
              }
            }
          } else {
            this.passwordText = '';
            this.passwordStatus = false;
          }
        } else {
          if (this.passwordSameStatus) {
            if (this.registryData.password.length && this.registryData.confirmPassword.length) {
              if (this.registryData.password == this.registryData.confirmPassword) {
                this.passwordSameStatus = false;
                this.confirmPasswordText = '';
                this.confirmPasswordStatus = false;
                this.passwordStatus = false;
              }
            }
          } else {
            this.confirmPasswordText = '';
            this.confirmPasswordStatus = false;
          }
        }
      }
    },
    codeBlurHandle(event) {
      const code = this.registryData.code;
      const isNumber = /^[0-9]*$/;
      if (code && code.length && (!isNumber.test(code) || code.length !== 6)) {
        this.codeStatus = true;
      }
    },
    codeInputHandle(value) {
      const isNumber = /^[0-9]*$/;
      if (value && value.length && isNumber.test(value) && value.length == 6 || value === '' || value === undefined || value === null) {
        this.codeStatus = false;
      }
    },
    emailBlurHandle(event) {
      const email = this.registryData.email;
      if (!email || !email.length) {
        this.emailStatus = true;
      }
    },
    emailInputHandle(value) {
      if (value || value === '' || value === undefined || value === null) {
        this.emailStatus = false;
      }
    },
    phoneBlurHandle(event) {
      const phonerNumber = this.phonerNumber;
      const isNumber = /^[0-9]*$/;
      if (phonerNumber && phonerNumber.length && (!isNumber.test(phonerNumber) || phonerNumber.length < 6)) {
        this.phoneStatus = true;
      }
    },
    phoneInputHandle(value) {
      const isNumber = /^[0-9]*$/;
      if (value && value.length && isNumber.test(value) && value.length > 5 || value === '' || value === undefined || value === null) {
        this.phoneStatus = false;
      }
    },
    usernameBlurHandle(e, keyName) {
      if (e && e.stopPropagation)
        //因此它支持W3C的stopPropagation()方法
        e.stopPropagation();else {
        //否则，我们需要使用IE的方式来取消事件冒泡
        window.event.cancelBubble = true;
      }
      if (e && e.preventDefault) e.preventDefault();
      //IE中阻止函数器默认动作的方式
      else window.event.returnValue = false;
      const value = e.target.value;
      const isNumberOrEn = /^[a-zA-Z0-9]+$/;
      if (value && value.length && (!isNumberOrEn.test(value) || value.length < 6 || value.length > 16)) {
        this.usernameStatus = true;
      }
      setTimeout(() => {
        this.ishowCloseBtnData[`${keyName}`] = false;
      }, 100);
    },
    passwordBlurhandle(e, keyName) {
      if (e && e.stopPropagation)
        //因此它支持W3C的stopPropagation()方法
        e.stopPropagation();else {
        //否则，我们需要使用IE的方式来取消事件冒泡
        window.event.cancelBubble = true;
      }
      if (e && e.preventDefault) e.preventDefault();
      //IE中阻止函数器默认动作的方式
      else window.event.returnValue = false;
      const value = e.target.value;
      const isNumberAndEn = /^[a-zA-Z0-9]+$/;
      setTimeout(() => {
        this.ishowCloseBtnData[`${keyName}`] = false;
      }, 100);
      if (value && value.length && (!isNumberAndEn.test(value) || value.length < 6 || value.length > 16)) {
        if (keyName == 'registryPwdStatus') {
          this.passwordText = this.$t('language.passwordInputPlaceholder');
          this.passwordStatus = true;
        } else {
          this.confirmPasswordText = this.$t('language.passwordInputPlaceholder');
          this.confirmPasswordStatus = true;
        }
        return;
      }
      if (this.registryData.password.length && this.registryData.confirmPassword.length) {
        if (this.registryData.password !== this.registryData.confirmPassword) {
          if (keyName == 'registryPwdStatus') {
            this.passwordText = this.$t('language.eachPasswordSame');
            this.passwordStatus = true;
          } else {
            this.confirmPasswordText = this.$t('language.eachPasswordSame');
            this.confirmPasswordStatus = true;
          }
          this.passwordSameStatus = true;
        }
      }
    },
    clearRegistryUsername(e) {
      this.registryData.username = '';
    },
    clearRegistryPassword(e) {
      this.registryData.password = '';
    },
    clearRegistryConfirmPassword() {
      this.registryData.confirmPassword = '';
    },
    clearRegistryPhone() {
      this.registryData.phone = '';
    },
    showRegistryPhoneEye() {
      this.showRegistryPhoneEyeStatus = !this.showRegistryPhoneEyeStatus;
    },
    showRegistryConfirmEye() {
      setTimeout(() => {
        this.ishowCloseBtnData.registryConfirmPwdStatus = true;
      }, 100);
      this.registeConfirmPwdStatus = !this.registeConfirmPwdStatus;
    },
    showRegistryEye() {
      setTimeout(() => {
        this.ishowCloseBtnData.registryPwdStatus = true;
      }, 100);
      this.registePwdStatus = !this.registePwdStatus;
    },
    getSelectPos(esrc) {
      if (esrc == null) {
        esrc = event.srcElement;
      }
      if (typeof esrc.createTextRange !== 'undefined') {
        var rtextRange = esrc.createTextRange();
        rtextRange.moveStart('character', esrc.value.length);
        rtextRange.collapse(true);
        rtextRange.select();
      } else if (typeof esrc.selectionStart !== 'undefined') {
        esrc.selectionStart = esrc.value.length;
        esrc.focus();
      }
    },
    getUserInfo() {
      Object(_api_login__WEBPACK_IMPORTED_MODULE_9__["getMemberUserInfo"])().then(res => {
        if (res.data.code == 0) {
          const loginInfo = $getItem('loginInfo') && JSON.parse($getItem('loginInfo'));
          const ueserInfo = res.data.data;
          if (!ueserInfo.avatar) {
            if (this.isNewPage) {
              // if (this.oprationId == 10043) {
              //   let numIndex = Math.floor(Math.random() * 8 + 1)
              //   ueserInfo.avatar = require(`@/assets/img/avatar/10043/${numIndex}.png`)
              // } else if (this.oprationId == 10046) {
              // } else {
              //   ueserInfo.avatar = require('@/assets/img/loading.png')
              // }
              let numIndex = Math.floor(Math.random() * 10 + 1);
              ueserInfo.avatar = this.$store.state.app.oprationId == 30004 ? __webpack_require__(/*! @/assets/img/lr.jpg */ "./src/assets/img/lr.jpg") : __webpack_require__("./src/assets/img/avatar/10046 sync recursive ^\\.\\/.*\\.png$")(`./${numIndex}.png`);
            } else {
              ueserInfo.avatar = __webpack_require__(/*! @/assets/img/defaultavatar.png */ "./src/assets/img/defaultavatar.png");
            }
          }
          const infoData = Object.assign({}, loginInfo, ueserInfo);
          $setItem('loginInfo', JSON.stringify(infoData));
        }
      });
    },
    registry() {
      const {
        confirmPassword,
        password,
        username,
        validCode,
        code,
        phone,
        email,
        phoneAuthCode
      } = this.registryData;
      const fingerprintVal = $getItem('fingerprintVal');
      const newJson = this.oprationId == 10024 ? {
        email
      } : {};
      const newphoneAuthCodeJson = this.enablePhoneAuth ? {
        phoneAuthCode
      } : {};
      Object(_api_login__WEBPACK_IMPORTED_MODULE_9__["userRegister"])({
        params: {
          confirmPassword: confirmPassword.trim(),
          password: password.trim(),
          username: username.trim(),
          validCode: validCode.trim(),
          codeNonce: this.mathTime,
          code: code.trim(),
          phone: phone.trim(),
          ...newJson,
          ...newphoneAuthCodeJson
        }
      }, {
        imei: `${fingerprintVal}`
      }).then(res => {
        if (res.data.code == 0) {
          const obj = {
            username: res.data.data.username,
            token: res.data.data.token,
            amount: res.data.data.amount,
            mark: this.compileStr(password.trim())
          };
          $setItem('username', username);
          $setItem('password', password);
          $setItem('loginInfo', JSON.stringify(obj));
          $setItem('sk', res.data.data.sk);
          $setItem('token', res.data.data.token);
          $setItem('tokenMe', res.data.data.me);
          $setItem('phoneNo', res.data.data.phone);
          $setItem('loginOut', true);
          this.$toast(this.$t('language.registrySuccess'));
          this.getUserInfo();
          setTimeout(() => {
            if (!this.isNewPage) {
              this.$router.replace({
                path: '/home'
              });
            } else {
              this.$router.replace({
                path: '/page'
              });
            }
          }, 1000);
        } else {
          if (this.$store.state.app.verificationCodeType == 2) {
            this.getcaptcha();
          }
          this.$notify({
            type: 'danger',
            message: res.data.msg,
            background: '#F75064'
          });
        }
        this.$refs.slider.init();
        this.isShowd = false;
      }).catch(() => {
        this.isShowd = false;
        this.$refs.slider.init();
        if (this.$store.state.app.verificationCodeType == 2) {
          this.getcaptcha();
        }
      });
    },
    registryhandle() {
      if (!window.navigator.onLine) {
        this.$notify({
          background: '#F75064',
          type: 'danger',
          message: this.$t('language.netUseError')
        });
        return;
      }
      if (this.registryBtnStatus) {
        return;
      }
      if (this.$store.state.app.verificationCodeType == 1) {
        this.registryData.validCode = '';
        this.getcaptchaPic();
      } else {
        this.registry();
      }
    },
    //加密
    compileStr(code) {
      var c = String.fromCharCode(code.charCodeAt(0) + code.length);
      for (var i = 1; i < code.length; i++) {
        c += String.fromCharCode(code.charCodeAt(i) + code.charCodeAt(i - 1));
      }
      return escape(c);
    },
    //解密
    uncompileStr(code) {
      code = unescape(code);
      var c = String.fromCharCode(code.charCodeAt(0) - code.length);
      for (var i = 1; i < code.length; i++) {
        c += String.fromCharCode(code.charCodeAt(i) - c.charCodeAt(i - 1));
      }
      return c;
    },
    remberPwd() {
      this.selected = !this.selected;
    },
    hiddenFn() {
      this.isShowd = false;
    },
    //滑块滑动
    down(event) {
      if (event && event.stopPropagation)
        //因此它支持W3C的stopPropagation()方法
        event.stopPropagation();else {
        //否则，我们需要使用IE的方式来取消事件冒泡
        window.event.cancelBubble = true;
      }
      if (event && event.preventDefault) event.preventDefault();
      //IE中阻止函数器默认动作的方式
      else window.event.returnValue = false;
      this.flags = true;
      var touch;
      if (event.touches) {
        touch = event.touches[0];
      } else {
        touch = event;
      }
      this.position.x = touch.clientX;
      this.position.y = touch.clientY;
      this.dx = moveDiv.offsetLeft;
      this.dy = moveDiv.offsetTop;
    },
    move(event) {
      if (event && event.stopPropagation)
        //因此它支持W3C的stopPropagation()方法
        event.stopPropagation();else {
        //否则，我们需要使用IE的方式来取消事件冒泡
        window.event.cancelBubble = true;
      }
      if (event && event.preventDefault) event.preventDefault();
      if (this.flags) {
        var touch;
        if (event.touches) {
          touch = event.touches[0];
        } else {
          touch = event;
        }
        this.nx = touch.clientX - this.position.x;
        this.ny = touch.clientY - this.position.y;
        this.xPum = this.dx + this.nx;
        // this.yPum = this.dy + this.ny;
        if (this.xPum <= 0) {
          this.xPum = 0;
        }
        if (this.xPum > 224) {
          this.xPum = 224;
        }
        let imgs = $S('#imgs');
        let moveDiv = $S('#moveDiv');
        let box2 = $S('#box2');
        moveDiv.style.left = this.xPum + 'px';
        imgs.style.left = this.xPum + 'px';
        box2.style.width = this.xPum + 46 + 'px';
        // moveDiv.style.top = this.yPum + "px";
        //阻止页面的滑动默认事件；如果碰到滑动问题，1.2 请注意是否获取到 touchmove
      }
    },
    //鼠标释放时候的函数
    end() {
      const _this = this;
      Object(_api_login__WEBPACK_IMPORTED_MODULE_9__["checkCaptcha"])({
        codeNonce: _this.mathTime,
        offset: parseInt(_this.xPum) - 5
      }).then(function (res) {
        let imgs = $S('#imgs');
        let box2 = $S('#box2');
        let moveDiv = $S('#moveDiv');
        if (res.data.code == 0) {
          _this.issuccess = true;
          _this.messagess = _this.$t('language.confirmvalidate_success');
          setTimeout(function () {
            _this.defaults = _this.$t('language.confirmvalidate_success');
            imgs.style.left = 0 + 'px';
            box2.style.width = 46 + 'px';
            moveDiv.style.left = 0 + 'px';
            _this.isShowd = false;
            _this.issends = false;
          }, 3000);
          _this.registryData.validCode = res.data.data;
          _this.registry();
        } else {
          _this.issuccess = false;
          _this.messagess = _this.$t('language.confirmvalidate_success');
          _this.getcaptchaPic();
          setTimeout(function () {
            _this.defaults = _this.$t('language.confirmvalidate_error');
            imgs.style.left = 0 + 'px';
            box2.style.width = 46 + 'px';
            moveDiv.style.left = 0 + 'px';
            _this.issends = false;
          }, 3000);
        }
        _this.issends = true;
      }).catch(err => {});
    },
    getfn() {
      this.getcaptchaPic();
    },
    initValid() {
      this.myCaptcha = _dx.Captcha(document.getElementById('dingxiang'), {
        appId: this.appId || '989f2fe4107134207481a4d571056570',
        //appId，在控制台中“应用管理”或“应用配置”模块获取
        apiServer: this.apiServer || '',
        // 请填写这个配置，按照下面“接入域名”所示!注意：末尾不要有斜杆！
        style: 'popup',
        success: token => {
          this.$store.commit('SET_FETCH_LOADING', true);
          Object(_api_login__WEBPACK_IMPORTED_MODULE_9__["checkCaptcha"])({
            codeNonce: this.mathTime,
            offset: token
          }).then(res => {
            this.$store.commit('SET_FETCH_LOADING', false);
            if (res.data.code == 0) {
              this.myCaptcha.hide();
              this.registryData.validCode = res.data.data;
              this.registry();
            } else {
              this.$notify({
                type: 'danger',
                message: res.data.msg,
                background: '#F75064'
              });
              this.myCaptcha.reload();
            }
          });
        },
        fail: () => {
          const fingerprintVal = $getItem('fingerprintVal');
          Object(_api_login__WEBPACK_IMPORTED_MODULE_9__["creatCaptcha"])({
            codeNonce: this.mathTime
          }, {
            imei: `${fingerprintVal}`
          }).then(res => {
            if (res.data.code == 0) {
              if (res.data.data.type != 2) {
                this.myCaptcha.hide();
                if (res.data.data.type == 1) {
                  this.img1 = 'data:image/png;base64,' + res.data.data.bg;
                  this.puzzleScale1 = 'data:image/png;base64,' + res.data.data.slide;
                  this.isShowd = true;
                }
              }
            } else {}
          });
        }
      });
      this.$nextTick(() => {
        this.myCaptcha.show();
      });
      if (this.myCaptcha) {
        let closeAndRefresh = document.getElementById('dingxiang');
        closeAndRefresh.addEventListener('click', e => {
          if (e.target.className === 'dx_captcha_clickword_tr-btn-close' || e.target.className === 'dx_captcha_basic_tr-btn-close') {
            this.myCaptcha.hide();
          }
          if (e.target.className === 'dx_captcha_basic_icon-btns' || e.target.className === 'dx_captcha_clickword_icon-btns') {
            this.myCaptcha.reload();
          }
        });
        this.myCaptcha.on('verify', res => {
          let closeAndRefreshStep = document.getElementsByClassName('dx_captcha_overlay_shown')[0];
          closeAndRefreshStep.addEventListener('click', e => {
            if (e.target.className === 'dx_captcha_clickword_tr-btn-close' || e.target.className === 'dx_captcha_basic_tr-btn-close') {
              e.target.children[0].click();
            }
            if (e.target.className === 'dx_captcha_basic_icon-btns' || e.target.className === 'dx_captcha_clickword_icon-btns') {
              e.target.children[0].click();
            }
          });
        });
      }
    },
    showPwdArea() {
      setTimeout(() => {
        this.ishowCloseBtnData.registryPwdStatus = true;
      }, 100);
      this.showPwdAreaStatus = !this.showPwdAreaStatus;
    },
    getcaptchaPic() {
      const _this = this;
      _this.mathTime = new Date().getTime() + '' + _this.rand(1000, 9999);
      const fingerprintVal = $getItem('fingerprintVal');
      Object(_api_login__WEBPACK_IMPORTED_MODULE_9__["creatCaptcha"])({
        codeNonce: _this.mathTime
      }, {
        imei: `${fingerprintVal}`
      }).then(res => {
        if (res.data.code == 0) {
          if (res.data.data && !res.data.data.verificationCode) {
            _this.img1 = 'data:image/png;base64,' + res.data.data.bg;
            _this.puzzleScale1 = 'data:image/png;base64,' + res.data.data.slide;
            _this.appId = res.data.data.appId;
            _this.apiServer = res.data.data.apiServer;
            if (res.data.data.type == 1) {
              _this.isShowd = true;
            } else if (res.data.data.type == 2) {
              _this.isShowd = false;
              _this.initValid();
            }
          }
        } else {
          _this.$notify({
            type: 'danger',
            message: res.data.msg,
            background: '#F75064'
          });
        }
      });
    },
    onSelectUserName(item) {
      this.registryData.username = item.text;
    },
    getUserNameListFunc(agentName) {
      if (!agentName) return;
      const _this = this;
      Object(_api_login__WEBPACK_IMPORTED_MODULE_9__["getUserNameList"])({
        size: 10,
        agentName: agentName
      }).then(res => {
        if (res.data.code == 0) {
          _this.userNameList = res.data.data;
          _this.userNameList.map(item => {
            _this.userNameListActions.push({
              text: item
            });
          });
        } else {
          _this.$dialog.alert({
            message: res.data.msg,
            confirmButtonColor: '#070e29',
            confirmButtonText: _this.$t('language.connectService'),
            showCancelButton: true,
            cancelButtonText: _this.$t('language.cancelFonts')
          }).then(() => {
            _this.$router.push('/service');
          });
        }
      });
    }
  }
});

/***/ }),

/***/ "./node_modules/cache-loader/dist/cjs.js?{\"cacheDirectory\":\"node_modules/.cache/vue-loader\",\"cacheIdentifier\":\"caf44c8e-vue-loader-template\"}!./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/views/login/registry.vue?vue&type=template&id=e97d9986&scoped=true":
/*!************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/cache-loader/dist/cjs.js?{"cacheDirectory":"node_modules/.cache/vue-loader","cacheIdentifier":"caf44c8e-vue-loader-template"}!./node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/babel-loader/lib!./node_modules/vue-loader/lib/loaders/templateLoader.js??ref--6!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader/lib??vue-loader-options!./src/views/login/registry.vue?vue&type=template&id=e97d9986&scoped=true ***!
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
    class: ["registry-content", _vm.oprationId && _vm.imgsMap[_vm.oprationId] || ""]
  }, [_c("div", {
    class: [_vm.oprationId == 10025 || _vm.oprationId == 10030 || _vm.oprationId == 10043 || _vm.oprationId == 10046 || _vm.oprationId == 10050 || _vm.oprationId == 10035 || _vm.oprationId == 30001 || _vm.oprationId == 30005 || _vm.oprationId == 11001 ? "evenBgcolor" : ""]
  }, [_c("div", {
    staticClass: "topopations"
  }, [!_vm.$route.query.invitationCode ? _c("div", {
    staticClass: "lefts",
    on: {
      click: _vm.goback
    }
  }, [_c("img", {
    attrs: {
      src: __webpack_require__(/*! @/assets/img/left.png */ "./src/assets/img/left.png"),
      alt: ""
    }
  })]) : _vm._e(), !_vm.$route.query.invitationCode ? _c("div", {
    staticClass: "close",
    on: {
      click: _vm.goback
    }
  }, [_c("img", {
    attrs: {
      src: __webpack_require__(/*! @/assets/img/close.png */ "./src/assets/img/close.png"),
      alt: ""
    }
  })]) : _vm._e()]), _vm._m(0), _c("div", {
    staticClass: "languageareas"
  }, [_c("div", {
    staticClass: "lagunagechange"
  }, [_vm.$store.state.app.supportLanguages.length ? _c("LanguagePick", {
    on: {
      onRender: _vm.renderHandle
    }
  }) : _vm._e()], 1)]), _c("div", {
    staticClass: "loginform"
  }, [_c("div", {
    staticClass: "forms"
  }, [_c("div", {
    staticClass: "label"
  }, [_vm._v(_vm._s(_vm.$t("language.promotionCode")) + " "), _c("span", [_vm._v(_vm._s(_vm.registryData.code))])])]), _c("div", {
    staticClass: "forms"
  }, [_c("div", {
    staticClass: "label"
  }, [_vm._v(_vm._s(_vm.$t("language.account")))]), _c("div", {
    class: ["form-item", _vm.usernameStatus ? "bordercolor" : ""]
  }, [_c("div", {
    staticClass: "inputarea"
  }, [_c("label", {
    staticStyle: {
      height: "100%",
      width: "100%",
      display: "block"
    },
    attrs: {
      for: "registryusername"
    }
  }, [_c("van-popover", {
    attrs: {
      trigger: "click",
      actions: _vm.userNameListActions
    },
    on: {
      select: _vm.onSelectUserName
    },
    scopedSlots: _vm._u([{
      key: "reference",
      fn: function () {
        return [_c("input", {
          directives: [{
            name: "model",
            rawName: "v-model",
            value: _vm.registryData.username,
            expression: "registryData.username"
          }],
          ref: "username",
          staticClass: "van-field__control",
          attrs: {
            readonly: "",
            autocomplete: "off",
            placeholder: _vm.$t("language.username_placeholder"),
            maxlength: "16",
            minlength: "6",
            id: "registryusername"
          },
          domProps: {
            value: _vm.registryData.username
          },
          on: {
            focus: e => _vm.focusInput(e, "registryUserStatus"),
            blur: e => _vm.usernameBlurHandle(e, "registryUserStatus"),
            input: [function ($event) {
              if ($event.target.composing) return;
              _vm.$set(_vm.registryData, "username", $event.target.value);
            }, e => _vm.registryInour(e, "username", "registryUserStatus")]
          }
        })];
      },
      proxy: true
    }]),
    model: {
      value: _vm.showPopover,
      callback: function ($$v) {
        _vm.showPopover = $$v;
      },
      expression: "showPopover"
    }
  }), _vm.registryData.username.length && _vm.ishowCloseBtnData.registryUserStatus ? _c("div", {
    staticClass: "righticon",
    on: {
      click: _vm.clearRegistryUsername
    }
  }, [_c("img", {
    attrs: {
      src: __webpack_require__(/*! @/assets/img/closepwd.png */ "./src/assets/img/closepwd.png")
    }
  })]) : _vm._e()], 1)]), _c("div", {
    class: ["notices", "moretops", _vm.usernameStatus ? "noticeshow" : ""]
  }, [_vm._v(" " + _vm._s(_vm.$t("language.usernameInputPlaceholder")) + " ")])])]), _c("div", {
    staticClass: "forms"
  }, [_c("div", {
    staticClass: "label"
  }, [_vm._v(_vm._s(_vm.$t("language.password")))]), _c("div", {
    class: ["form-item", _vm.passwordStatus ? "bordercolor" : ""]
  }, [_c("div", {
    staticClass: "inputarea"
  }, [_c("label", {
    attrs: {
      for: "registryPwd"
    }
  }, [(_vm.registePwdStatus ? "text" : "password") === "checkbox" ? _c("input", {
    directives: [{
      name: "model",
      rawName: "v-model",
      value: _vm.registryData.password,
      expression: "registryData.password"
    }],
    ref: "password",
    staticClass: "van-field__control",
    attrs: {
      placeholder: _vm.$t("language.password_placeholder"),
      maxlength: "16",
      minlength: "6",
      autocomplete: "new-password",
      id: "registryPwd",
      type: "checkbox"
    },
    domProps: {
      checked: Array.isArray(_vm.registryData.password) ? _vm._i(_vm.registryData.password, null) > -1 : _vm.registryData.password
    },
    on: {
      focus: e => _vm.focusInput(e, "registryPwdStatus"),
      blur: e => _vm.passwordBlurhandle(e, "registryPwdStatus"),
      input: e => _vm.registryInourpwd(e, "password", "registryPwdStatus"),
      change: function ($event) {
        var $$a = _vm.registryData.password,
          $$el = $event.target,
          $$c = $$el.checked ? true : false;
        if (Array.isArray($$a)) {
          var $$v = null,
            $$i = _vm._i($$a, $$v);
          if ($$el.checked) {
            $$i < 0 && _vm.$set(_vm.registryData, "password", $$a.concat([$$v]));
          } else {
            $$i > -1 && _vm.$set(_vm.registryData, "password", $$a.slice(0, $$i).concat($$a.slice($$i + 1)));
          }
        } else {
          _vm.$set(_vm.registryData, "password", $$c);
        }
      }
    }
  }) : (_vm.registePwdStatus ? "text" : "password") === "radio" ? _c("input", {
    directives: [{
      name: "model",
      rawName: "v-model",
      value: _vm.registryData.password,
      expression: "registryData.password"
    }],
    ref: "password",
    staticClass: "van-field__control",
    attrs: {
      placeholder: _vm.$t("language.password_placeholder"),
      maxlength: "16",
      minlength: "6",
      autocomplete: "new-password",
      id: "registryPwd",
      type: "radio"
    },
    domProps: {
      checked: _vm._q(_vm.registryData.password, null)
    },
    on: {
      focus: e => _vm.focusInput(e, "registryPwdStatus"),
      blur: e => _vm.passwordBlurhandle(e, "registryPwdStatus"),
      input: e => _vm.registryInourpwd(e, "password", "registryPwdStatus"),
      change: function ($event) {
        return _vm.$set(_vm.registryData, "password", null);
      }
    }
  }) : _c("input", {
    directives: [{
      name: "model",
      rawName: "v-model",
      value: _vm.registryData.password,
      expression: "registryData.password"
    }],
    ref: "password",
    staticClass: "van-field__control",
    attrs: {
      placeholder: _vm.$t("language.password_placeholder"),
      maxlength: "16",
      minlength: "6",
      autocomplete: "new-password",
      id: "registryPwd",
      type: _vm.registePwdStatus ? "text" : "password"
    },
    domProps: {
      value: _vm.registryData.password
    },
    on: {
      focus: e => _vm.focusInput(e, "registryPwdStatus"),
      blur: e => _vm.passwordBlurhandle(e, "registryPwdStatus"),
      input: [function ($event) {
        if ($event.target.composing) return;
        _vm.$set(_vm.registryData, "password", $event.target.value);
      }, e => _vm.registryInourpwd(e, "password", "registryPwdStatus")]
    }
  }), _vm.registryData.password && _vm.ishowCloseBtnData.registryPwdStatus ? _c("div", {
    staticClass: "righticon"
  }, [_c("div", {
    on: {
      click: _vm.clearRegistryPassword
    }
  }, [_c("img", {
    staticClass: "closebtn",
    attrs: {
      src: __webpack_require__(/*! @/assets/img/closepwd.png */ "./src/assets/img/closepwd.png")
    }
  })]), _c("div", {
    on: {
      click: _vm.showRegistryEye
    }
  }, [_vm.showPwdAreaStatus ? _c("img", {
    attrs: {
      src: __webpack_require__(/*! @/assets/img/showsee.png */ "./src/assets/img/showsee.png")
    }
  }) : _c("img", {
    attrs: {
      src: __webpack_require__(/*! @/assets/img/unsee.png */ "./src/assets/img/unsee.png")
    }
  })])]) : _vm._e()])]), _c("div", {
    class: ["notices", _vm.passwordStatus ? "noticeshow" : ""]
  }, [_vm._v(_vm._s(_vm.passwordText))])])]), _c("div", {
    staticClass: "forms"
  }, [_c("div", {
    staticClass: "label"
  }, [_vm._v(_vm._s(_vm.$t("language.confirmpassword")))]), _c("div", {
    class: ["form-item", _vm.confirmPasswordStatus ? "bordercolor" : ""]
  }, [_c("div", {
    staticClass: "inputarea"
  }, [_c("label", {
    attrs: {
      for: "registeConfirmPwd"
    }
  }, [(_vm.registeConfirmPwdStatus ? "text" : "password") === "checkbox" ? _c("input", {
    directives: [{
      name: "model",
      rawName: "v-model",
      value: _vm.registryData.confirmPassword,
      expression: "registryData.confirmPassword"
    }],
    ref: "confirmPassword",
    staticClass: "van-field__control",
    attrs: {
      placeholder: _vm.$t("language.password_placeholder"),
      maxlength: "16",
      minlength: "6",
      autocomplete: "new-password",
      id: "registeConfirmPwd",
      type: "checkbox"
    },
    domProps: {
      checked: Array.isArray(_vm.registryData.confirmPassword) ? _vm._i(_vm.registryData.confirmPassword, null) > -1 : _vm.registryData.confirmPassword
    },
    on: {
      focus: e => _vm.focusInput(e, "registryConfirmPwdStatus"),
      blur: e => _vm.passwordBlurhandle(e, "registryConfirmPwdStatus"),
      input: e => _vm.registryInourpwd(e, "confirmPassword", "registryConfirmPwdStatus"),
      change: function ($event) {
        var $$a = _vm.registryData.confirmPassword,
          $$el = $event.target,
          $$c = $$el.checked ? true : false;
        if (Array.isArray($$a)) {
          var $$v = null,
            $$i = _vm._i($$a, $$v);
          if ($$el.checked) {
            $$i < 0 && _vm.$set(_vm.registryData, "confirmPassword", $$a.concat([$$v]));
          } else {
            $$i > -1 && _vm.$set(_vm.registryData, "confirmPassword", $$a.slice(0, $$i).concat($$a.slice($$i + 1)));
          }
        } else {
          _vm.$set(_vm.registryData, "confirmPassword", $$c);
        }
      }
    }
  }) : (_vm.registeConfirmPwdStatus ? "text" : "password") === "radio" ? _c("input", {
    directives: [{
      name: "model",
      rawName: "v-model",
      value: _vm.registryData.confirmPassword,
      expression: "registryData.confirmPassword"
    }],
    ref: "confirmPassword",
    staticClass: "van-field__control",
    attrs: {
      placeholder: _vm.$t("language.password_placeholder"),
      maxlength: "16",
      minlength: "6",
      autocomplete: "new-password",
      id: "registeConfirmPwd",
      type: "radio"
    },
    domProps: {
      checked: _vm._q(_vm.registryData.confirmPassword, null)
    },
    on: {
      focus: e => _vm.focusInput(e, "registryConfirmPwdStatus"),
      blur: e => _vm.passwordBlurhandle(e, "registryConfirmPwdStatus"),
      input: e => _vm.registryInourpwd(e, "confirmPassword", "registryConfirmPwdStatus"),
      change: function ($event) {
        return _vm.$set(_vm.registryData, "confirmPassword", null);
      }
    }
  }) : _c("input", {
    directives: [{
      name: "model",
      rawName: "v-model",
      value: _vm.registryData.confirmPassword,
      expression: "registryData.confirmPassword"
    }],
    ref: "confirmPassword",
    staticClass: "van-field__control",
    attrs: {
      placeholder: _vm.$t("language.password_placeholder"),
      maxlength: "16",
      minlength: "6",
      autocomplete: "new-password",
      id: "registeConfirmPwd",
      type: _vm.registeConfirmPwdStatus ? "text" : "password"
    },
    domProps: {
      value: _vm.registryData.confirmPassword
    },
    on: {
      focus: e => _vm.focusInput(e, "registryConfirmPwdStatus"),
      blur: e => _vm.passwordBlurhandle(e, "registryConfirmPwdStatus"),
      input: [function ($event) {
        if ($event.target.composing) return;
        _vm.$set(_vm.registryData, "confirmPassword", $event.target.value);
      }, e => _vm.registryInourpwd(e, "confirmPassword", "registryConfirmPwdStatus")]
    }
  }), _vm.registryData.confirmPassword.length && _vm.ishowCloseBtnData.registryConfirmPwdStatus ? _c("div", {
    staticClass: "righticon"
  }, [_c("div", {
    on: {
      click: _vm.clearRegistryConfirmPassword
    }
  }, [_c("img", {
    staticClass: "closebtn",
    attrs: {
      src: __webpack_require__(/*! @/assets/img/closepwd.png */ "./src/assets/img/closepwd.png")
    }
  })]), _c("div", {
    on: {
      click: _vm.showRegistryConfirmEye
    }
  }, [_vm.registeConfirmPwdStatus ? _c("img", {
    attrs: {
      src: __webpack_require__(/*! @/assets/img/showsee.png */ "./src/assets/img/showsee.png")
    }
  }) : _c("img", {
    attrs: {
      src: __webpack_require__(/*! @/assets/img/unsee.png */ "./src/assets/img/unsee.png")
    }
  })])]) : _vm._e()])]), _c("div", {
    class: ["notices", _vm.confirmPasswordStatus ? "noticeshow" : ""]
  }, [_vm._v(" " + _vm._s(_vm.confirmPasswordText) + " ")])])]), _vm.oprationId == 10024 ? _c("div", {
    staticClass: "forms"
  }, [_c("div", {
    staticClass: "label"
  }, [_vm._v(_vm._s(_vm.$t("language.email")))]), _c("div", {
    class: ["form-item", _vm.emailStatus ? "bordercolor" : ""]
  }, [_c("div", {
    staticClass: "inputarea changedefault"
  }, [_c("van-field", {
    attrs: {
      type: "text",
      placeholder: _vm.$t("language.email")
    },
    on: {
      blur: _vm.emailBlurHandle,
      input: _vm.emailInputHandle
    },
    model: {
      value: _vm.registryData.email,
      callback: function ($$v) {
        _vm.$set(_vm.registryData, "email", typeof $$v === "string" ? $$v.trim() : $$v);
      },
      expression: "registryData.email"
    }
  })], 1), _c("div", {
    class: ["notices", _vm.emailStatus ? "noticeshow" : ""]
  }, [_vm._v(" " + _vm._s(_vm.$t("language.defaultPlaceholder") + _vm.$t("language.email")) + " ")])])]) : _vm._e(), _vm.enablePhoneAuth ? _c("div", {
    staticClass: "forms"
  }, [_c("div", {
    staticClass: "label"
  }, [_vm._v(_vm._s(_vm.$t("language.phoneAuthCode")))]), _c("div", {
    class: ["form-item", _vm.phoneAuthCodeStatus ? "bordercolor" : ""]
  }, [_c("div", {
    staticClass: "inputarea changedefault"
  }, [_c("van-field", {
    attrs: {
      type: "text",
      placeholder: _vm.$t("language.phoneAuthCode")
    },
    on: {
      blur: _vm.phoneAuthCodeBlurHandle,
      input: _vm.phoneAuthCodeInputHandle
    },
    scopedSlots: _vm._u([{
      key: "button",
      fn: function () {
        return [_c("div", {
          on: {
            click: _vm.sendAuthCodeHandle
          }
        }, [!_vm.hasValida ? _c("span", {
          class: _vm.countDownStatus ? "grayclass" : "greencolor"
        }, [_vm._v(_vm._s(_vm.validateText))]) : _c("van-count-down", {
          ref: "countdowns",
          attrs: {
            time: _vm.time,
            format: "ss s"
          },
          on: {
            finish: _vm.countdownFinish
          }
        })], 1)];
      },
      proxy: true
    }], null, false, 1730376500),
    model: {
      value: _vm.registryData.phoneAuthCode,
      callback: function ($$v) {
        _vm.$set(_vm.registryData, "phoneAuthCode", typeof $$v === "string" ? $$v.trim() : $$v);
      },
      expression: "registryData.phoneAuthCode"
    }
  })], 1), _c("div", {
    class: ["notices", _vm.phoneAuthCodeStatus ? "noticeshow" : ""]
  }, [_vm._v(" " + _vm._s(_vm.$t("language.defaultPlaceholder") + _vm.$t("language.phoneAuthCode")) + " ")])])]) : _vm._e(), _vm.$store.state.app.verificationCodeType == 2 ? _c("div", {
    staticClass: "phones"
  }, [_c("div", {
    staticClass: "label"
  }, [_vm._v(_vm._s(_vm.$t("language.validateCode")))]), _c("div", {
    staticClass: "specialblocks"
  }, [_c("div", {
    class: ["form-item", "fels"]
  }, [_c("div", {
    staticClass: "inputarea changedefault"
  }, [_c("van-field", {
    attrs: {
      maxlength: "6",
      type: "phone",
      placeholder: _vm.$t("language.validateCode")
    },
    model: {
      value: _vm.registryData.validCode,
      callback: function ($$v) {
        _vm.$set(_vm.registryData, "validCode", $$v);
      },
      expression: "registryData.validCode"
    }
  })], 1)]), _c("div", {
    staticClass: "validcodes",
    on: {
      click: _vm.getcaptcha
    }
  }, [_c("img", {
    attrs: {
      src: _vm.imgurl
    }
  })])])]) : _vm._e(), _c("div", {
    staticClass: "someselects"
  }, [_c("div", {
    staticClass: "remenbers"
  }, [_c("div", {
    class: ["circles", _vm.selected ? "selectedstyle backgroundColor darkredscolor" : ""],
    on: {
      click: _vm.remberPwd
    }
  }), _c("div", {
    staticClass: "fogetpwd"
  }, [_c("span", {
    on: {
      click: _vm.remberPwd
    }
  }, [_vm._v(_vm._s(_vm.$t("language.fulleightrules")))]), _c("span", {
    staticClass: "hascolor fontColor",
    on: {
      click: _vm.sightRules
    }
  }, [_vm._v(_vm._s(_vm.$t("language.servicerules")))])])])]), _c("div", {
    class: ["loginin", "backgroundColor", _vm.registryBtnStatus ? "disabeled" : ""]
  }, [_c("VerifySlider", {
    ref: "slider",
    staticStyle: {
      color: "#333",
      width: "315px"
    },
    attrs: {
      tips: _vm.$t("language.slideBtnFontsText"),
      successTips: "verify success",
      barSize: {
        width: "270px",
        height: "45px"
      },
      type: 3,
      showButton: false
    },
    on: {
      success: _vm.registry,
      error: function ($event) {}
    }
  })], 1), _c("div", {
    staticClass: "connects"
  }, [_c("div", {
    staticClass: "fonts",
    on: {
      click: _vm.connectService
    }
  }, [_vm._v(_vm._s(_vm.$t("language.connectService")))])])])]), _vm.isShowd ? _c("div", {
    staticClass: "pic_validate"
  }, [_c("div", {
    staticClass: "pic_validate_container",
    staticStyle: {
      width: "300px",
      height: "270px",
      display: "flex",
      "align-items": "center",
      "justify-content": "center",
      "flex-direction": "column"
    }
  }, [_c("VerifySlider", {
    ref: "slider",
    attrs: {
      tips: "",
      successTips: "verify success",
      barSize: {
        width: "270px",
        height: "45px"
      },
      type: 3,
      showButton: false
    },
    on: {
      success: _vm.registry,
      error: function ($event) {}
    }
  }), _c("span", {
    staticStyle: {
      "margin-top": "10px"
    }
  }, [_vm._v(_vm._s(_vm.$t("language.slideBtnFontsText")))]), _c("div", {
    staticClass: "close_btn",
    on: {
      click: _vm.hiddenFn
    }
  }, [_c("img", {
    attrs: {
      src: __webpack_require__(/*! @/assets/img/closemodal.png */ "./src/assets/img/closemodal.png")
    }
  })])], 1)]) : _vm._e(), _c("div", {
    attrs: {
      id: "dingxiang"
    }
  })]);
};
var staticRenderFns = [function () {
  var _vm = this,
    _c = _vm._self._c;
  return _c("div", {
    staticClass: "logoarea"
  }, [_c("img", {
    attrs: {
      src: __webpack_require__(/*! ../../assets/img-newui/fifa-logo.svg */ "./src/assets/img-newui/fifa-logo.svg"),
      alt: ""
    }
  })]);
}];
render._withStripped = true;


/***/ }),

/***/ "./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/views/login/registry.vue?vue&type=style&index=0&id=e97d9986&scoped=true&lang=scss":
/*!*********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src??ref--9-oneOf-1-2!./node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader/lib??vue-loader-options!./src/views/login/registry.vue?vue&type=style&index=0&id=e97d9986&scoped=true&lang=scss ***!
  \*********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// Imports
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
var ___CSS_LOADER_GET_URL_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/getUrl.js */ "./node_modules/css-loader/dist/runtime/getUrl.js");
var ___CSS_LOADER_URL_IMPORT_0___ = __webpack_require__(/*! ../../assets/img-newui/nav-bottom.png?123 */ "./src/assets/img-newui/nav-bottom.png?123");
var ___CSS_LOADER_URL_IMPORT_1___ = __webpack_require__(/*! ../../assets/img/postimga.png */ "./src/assets/img/postimga.png");
var ___CSS_LOADER_URL_IMPORT_2___ = __webpack_require__(/*! ../../assets/img/postimgm.png */ "./src/assets/img/postimgm.png");
var ___CSS_LOADER_URL_IMPORT_3___ = __webpack_require__(/*! ../../assets/img/postimghs.png */ "./src/assets/img/postimghs.png");
var ___CSS_LOADER_URL_IMPORT_4___ = __webpack_require__(/*! ../../assets/img/postimgcfc.png */ "./src/assets/img/postimgcfc.png");
var ___CSS_LOADER_URL_IMPORT_5___ = __webpack_require__(/*! ../../assets/img/postimgsev.jpg */ "./src/assets/img/postimgsev.jpg");
var ___CSS_LOADER_URL_IMPORT_6___ = __webpack_require__(/*! ../../assets/img/postimgvbet.jpg */ "./src/assets/img/postimgvbet.jpg");
var ___CSS_LOADER_URL_IMPORT_7___ = __webpack_require__(/*! ../../assets/img/postimgshark.jpg */ "./src/assets/img/postimgshark.jpg");
var ___CSS_LOADER_URL_IMPORT_8___ = __webpack_require__(/*! ../../assets/img/newPage/3.jpg */ "./src/assets/img/newPage/3.jpg");
var ___CSS_LOADER_URL_IMPORT_9___ = __webpack_require__(/*! ../../assets/img/postimgpsg.jpg */ "./src/assets/img/postimgpsg.jpg");
exports = ___CSS_LOADER_API_IMPORT___(false);
var ___CSS_LOADER_URL_REPLACEMENT_0___ = ___CSS_LOADER_GET_URL_IMPORT___(___CSS_LOADER_URL_IMPORT_0___);
var ___CSS_LOADER_URL_REPLACEMENT_1___ = ___CSS_LOADER_GET_URL_IMPORT___(___CSS_LOADER_URL_IMPORT_1___);
var ___CSS_LOADER_URL_REPLACEMENT_2___ = ___CSS_LOADER_GET_URL_IMPORT___(___CSS_LOADER_URL_IMPORT_2___);
var ___CSS_LOADER_URL_REPLACEMENT_3___ = ___CSS_LOADER_GET_URL_IMPORT___(___CSS_LOADER_URL_IMPORT_3___);
var ___CSS_LOADER_URL_REPLACEMENT_4___ = ___CSS_LOADER_GET_URL_IMPORT___(___CSS_LOADER_URL_IMPORT_4___);
var ___CSS_LOADER_URL_REPLACEMENT_5___ = ___CSS_LOADER_GET_URL_IMPORT___(___CSS_LOADER_URL_IMPORT_5___);
var ___CSS_LOADER_URL_REPLACEMENT_6___ = ___CSS_LOADER_GET_URL_IMPORT___(___CSS_LOADER_URL_IMPORT_6___);
var ___CSS_LOADER_URL_REPLACEMENT_7___ = ___CSS_LOADER_GET_URL_IMPORT___(___CSS_LOADER_URL_IMPORT_7___);
var ___CSS_LOADER_URL_REPLACEMENT_8___ = ___CSS_LOADER_GET_URL_IMPORT___(___CSS_LOADER_URL_IMPORT_8___);
var ___CSS_LOADER_URL_REPLACEMENT_9___ = ___CSS_LOADER_GET_URL_IMPORT___(___CSS_LOADER_URL_IMPORT_9___);
// Module
exports.push([module.i, ".evenBgcolor[data-v-e97d9986] {\n  background: rgba(8, 19, 40, 0.6);\n}\n.logoarea[data-v-e97d9986] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding-top: 40px;\n  padding-bottom: 40px;\n}\n.logoarea img[data-v-e97d9986] {\n    height: auto;\n    width: 50%;\n}\n.layout-content .registry-content[data-v-e97d9986] {\n  background-image: url(" + ___CSS_LOADER_URL_REPLACEMENT_0___ + ");\n  background-size: 100% auto;\n  background-position: center bottom;\n  background-repeat: no-repeat;\n  position: fixed;\n  right: 0;\n  bottom: 0;\n  left: 0;\n  top: 0;\n  overflow-y: scroll;\n  overflow-x: hidden;\n  background-color: #b52121;\n}\n.layout-content .registry-content .topopations[data-v-e97d9986] {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    padding: 20px 21px;\n}\n.layout-content .registry-content .topopations .lefts[data-v-e97d9986] {\n      display: flex;\n      align-items: center;\n      justify-content: flex-start;\n}\n.layout-content .registry-content .topopations .lefts img[data-v-e97d9986] {\n        width: 9.5px;\n        height: 16.5px;\n        margin-right: 9px;\n}\n.layout-content .registry-content .topopations .lefts .backs[data-v-e97d9986] {\n        height: 20px;\n        line-height: 20px;\n        font-size: 14px;\n        color: #fff;\n}\n.layout-content .registry-content .topopations .close[data-v-e97d9986] {\n      display: flex;\n      align-items: center;\n      justify-content: center;\n}\n.layout-content .registry-content .topopations .close img[data-v-e97d9986] {\n        width: 13px;\n        height: 13px;\n}\n.layout-content .registry-content .languageareas[data-v-e97d9986] {\n    margin-bottom: 20px;\n}\n.layout-content .registry-content .languageareas .lagunagechange[data-v-e97d9986] {\n      width: 100%;\n      padding: 0 31px;\n}\n.layout-content .registry-content .languageareas .inners[data-v-e97d9986] {\n      width: 92px;\n      height: 37px;\n      background: #fff;\n      border-radius: 2px 2px;\n      margin-top: 29px;\n}\n.layout-content .registry-content .languageareas .inners .el-dropdown[data-v-e97d9986] {\n        width: 100%;\n        height: 100%;\n}\n.layout-content .registry-content .languageareas .inners .selectareas[data-v-e97d9986] {\n        display: flex;\n        align-items: center;\n        justify-content: space-between;\n        width: 100%;\n        height: 100%;\n        padding: 0 6px;\n        box-sizing: border-box;\n}\n.layout-content .registry-content .languageareas .inners .selectareas .lefts[data-v-e97d9986] {\n          display: flex;\n          align-items: center;\n          justify-content: flex-start;\n}\n.layout-content .registry-content .languageareas .inners .selectareas .lefts img[data-v-e97d9986] {\n            width: 18px;\n            height: 18px;\n            margin-right: 3px;\n            border-radius: 50%;\n}\n.layout-content .registry-content .languageareas .inners .selectareas .lefts .names[data-v-e97d9986] {\n            color: #333;\n            font-size: 16px;\n}\n.layout-content .registry-content .languageareas .inners .selectareas .rights[data-v-e97d9986] {\n          display: flex;\n          align-items: center;\n          justify-content: flex-start;\n          flex-direction: column;\n}\n.layout-content .registry-content .languageareas .inners .selectareas .rights img[data-v-e97d9986] {\n            width: 8.5px;\n            height: 4px;\n}\n.layout-content .registry-content .loginform[data-v-e97d9986] {\n    padding: 0 31px;\n    box-sizing: border-box;\n}\n.layout-content .registry-content .loginform .forms .label[data-v-e97d9986] {\n      font-size: 12px;\n      color: #fff;\n      letter-spacing: 1px;\n}\n.layout-content .registry-content .loginform .phones .label[data-v-e97d9986] {\n      font-size: 12px;\n      color: #fff;\n      letter-spacing: 1px;\n}\n.layout-content .registry-content .loginform .phones .specialblocks[data-v-e97d9986] {\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n}\n.layout-content .registry-content .loginform .phones .specialblocks .quhao[data-v-e97d9986] {\n        margin-right: 10px;\n        width: 89.5px;\n}\n.layout-content .registry-content .loginform .phones .specialblocks .quhao .el-dropdown[data-v-e97d9986] {\n          width: 100%;\n          height: 100%;\n}\n.layout-content .registry-content .loginform .phones .specialblocks .quhao .el-dropdown .selectareas[data-v-e97d9986] {\n            width: 100%;\n            height: 100%;\n            box-sizing: border-box;\n            padding: 0 10px;\n            display: flex;\n            align-items: center;\n            justify-content: space-between;\n}\n.layout-content .registry-content .loginform .phones .specialblocks .quhao .el-dropdown .selectareas .rights[data-v-e97d9986] {\n              height: 100%;\n              display: flex;\n              align-items: center;\n              flex-direction: column;\n              justify-content: center;\n}\n.layout-content .registry-content .loginform .phones .specialblocks .quhao .el-dropdown .selectareas .rights img[data-v-e97d9986] {\n                width: 8.5px;\n                height: 4px;\n}\n.layout-content .registry-content .loginform .phones .specialblocks .fels[data-v-e97d9986] {\n        flex: 1;\n}\n.layout-content .registry-content .loginform .phones .specialblocks .validcodes[data-v-e97d9986] {\n        width: 110px;\n        height: 45px;\n        margin-left: 12px;\n        margin-bottom: 24px;\n        margin-top: 10px;\n}\n.layout-content .registry-content .loginform .phones .specialblocks .validcodes img[data-v-e97d9986] {\n          width: 100%;\n          height: 100%;\n          display: block;\n}\n.layout-content .registry-content .loginform .form-item[data-v-e97d9986] {\n      width: 100%;\n      height: 45px;\n      background: #fff;\n      border: 1px solid #f8f9f9;\n      border-radius: 2px 2px;\n      box-sizing: border-box;\n      display: flex;\n      align-items: center;\n      justify-content: flex-start;\n      margin-bottom: 24px;\n      margin-top: 10px;\n      position: relative;\n}\n.layout-content .registry-content .loginform .form-item .inputarea[data-v-e97d9986] {\n        position: relative;\n        width: 100%;\n        height: 100%;\n        padding: 0 10px;\n}\n.layout-content .registry-content .loginform .form-item .inputarea .van-popover__wrapper[data-v-e97d9986] {\n          height: 100%;\n}\n.layout-content .registry-content .loginform .form-item .inputarea .van-field__control[data-v-e97d9986] {\n          color: #333;\n          font-size: 14px;\n          height: 100%;\n          width: 100%;\n}\n.layout-content .registry-content .loginform .form-item .inputarea .van-field__control[data-v-e97d9986]::-moz-placeholder {\n            color: #c8c9cc;\n            font-size: 14px;\n            text-align: left;\n}\n.layout-content .registry-content .loginform .form-item .inputarea .van-field__control[data-v-e97d9986]::placeholder {\n            color: #c8c9cc;\n            font-size: 14px;\n            text-align: left;\n}\n.layout-content .registry-content .loginform .form-item .changedefault[data-v-e97d9986] .van-cell {\n        padding-left: 0 !important;\n}\n.layout-content .registry-content .loginform .form-item .changedefault .greencolor[data-v-e97d9986] {\n        color: #28a03b;\n}\n.layout-content .registry-content .loginform .form-item .changedefault .grayclass[data-v-e97d9986] {\n        color: #ddd;\n}\n.layout-content .registry-content .loginform .form-item .notices[data-v-e97d9986] {\n        position: absolute;\n        top: 20px;\n        left: 0;\n        z-index: -1;\n        width: 100%;\n        color: #f75064;\n        transition: all 0.3s;\n}\n.layout-content .registry-content .loginform .form-item .moretops[data-v-e97d9986] {\n        top: 16px;\n}\n.layout-content .registry-content .loginform .form-item .noticeshow[data-v-e97d9986] {\n        z-index: 1;\n        top: 45px;\n}\n.layout-content .registry-content .loginform .bordercolor[data-v-e97d9986] {\n      border-color: #f75064;\n}\n.layout-content .registry-content .loginform .someselects[data-v-e97d9986] {\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n}\n.layout-content .registry-content .loginform .someselects .fogetpwd[data-v-e97d9986] {\n        color: #fff;\n        font-size: 12px;\n}\n.layout-content .registry-content .loginform .someselects .fogetpwd .hascolor[data-v-e97d9986] {\n          color: #f5ff00  !important;\n}\n.layout-content .registry-content .loginform .someselects .remenbers[data-v-e97d9986] {\n        display: flex;\n        align-items: center;\n        justify-content: flex-start;\n}\n.layout-content .registry-content .loginform .someselects .remenbers .circles[data-v-e97d9986] {\n          width: 14px;\n          height: 14px;\n          min-width: 14px;\n          border: 2px solid #fff;\n          border-radius: 50%;\n          margin-right: 5px;\n}\n.layout-content .registry-content .loginform .someselects .remenbers .selectedstyle[data-v-e97d9986] {\n          background: #fff !important;\n}\n.layout-content .registry-content .loginform .loginin[data-v-e97d9986] {\n      width: 100%;\n      height: 40px;\n      text-align: center;\n      line-height: 40px;\n      border-radius: 3px 3px;\n      background: #4a4d5b;\n      color: #fff;\n      opacity: 0.9;\n      margin-top: 40px;\n}\n.layout-content .registry-content .loginform .disabeled[data-v-e97d9986] {\n      opacity: 0.7 !important;\n      pointer-events: none;\n}\n.layout-content .registry-content .loginform .connects[data-v-e97d9986] {\n      display: flex;\n      align-items: center;\n      justify-content: flex-end;\n      padding-bottom: 54px;\n      margin-top: 12px;\n}\n.layout-content .registry-content .loginform .connects .fonts[data-v-e97d9986] {\n        text-align: right;\n        color: #fff;\n        font-size: 14px;\n}\n.layout-content .registry-content .pic_validate[data-v-e97d9986] {\n    width: 100vw;\n    height: var(--window-height);\n    position: fixed;\n    top: 0;\n    left: 0;\n    background: rgba(0, 0, 0, 0.2);\n    z-index: 998;\n}\n.layout-content .registry-content .pic_validate .pic_validate_container[data-v-e97d9986] {\n      background: #fff;\n      position: fixed;\n      top: 50%;\n      left: 50%;\n      transform: translate(-50%, -50%);\n      padding: 15px;\n      box-sizing: border-box;\n      border-radius: 10px;\n}\n.layout-content .registry-content .pic_validate .pic_validate_container .validate_container_img[data-v-e97d9986] {\n        width: 100%;\n        position: relative;\n        overflow: hidden;\n}\n.layout-content .registry-content .pic_validate .pic_validate_container .validate_container_img img[data-v-e97d9986] {\n          width: 100%;\n          display: block;\n          border-radius: 10px;\n}\n.layout-content .registry-content .pic_validate .pic_validate_container .validate_container_img img.small[data-v-e97d9986] {\n          display: block;\n          position: absolute;\n          top: 5px;\n          left: 0;\n}\n.layout-content .registry-content .pic_validate .pic_validate_container .validate_container_img .reful[data-v-e97d9986] {\n          position: absolute;\n          top: 10px;\n          right: 10px;\n          z-index: 9999;\n}\n.layout-content .registry-content .pic_validate .pic_validate_container .validate_container_img .reful img[data-v-e97d9986] {\n            width: 100%;\n            height: 100%;\n            display: block;\n}\n.layout-content .registry-content .pic_validate .pic_validate_container .auth-control_[data-v-e97d9986] {\n        overflow: hidden;\n}\n.layout-content .registry-content .pic_validate .pic_validate_container .range-box[data-v-e97d9986] {\n        position: relative;\n        width: 100%;\n        background-color: #eef1f8;\n        margin-top: 20px;\n        border-radius: 3px;\n        box-shadow: 0 0 8px rgba(240, 240, 240, 0.6) inset;\n}\n.layout-content .registry-content .pic_validate .pic_validate_container .range-box .range-text[data-v-e97d9986] {\n        position: absolute;\n        top: 50%;\n        left: 50%;\n        transform: translate(-50%, -50%);\n        font-size: 14px;\n        color: #b7bcd1;\n        white-space: nowrap;\n        overflow: hidden;\n        text-overflow: ellipsis;\n        text-align: center;\n        width: 100%;\n}\n.layout-content .registry-content .pic_validate .pic_validate_container .range-box .range-slider[data-v-e97d9986] {\n        position: absolute;\n        height: 100%;\n        width: 46px;\n        background: rgba(106, 160, 255, 0.8);\n        border-radius: 3px;\n}\n.layout-content .registry-content .pic_validate .pic_validate_container .range-btn[data-v-e97d9986] {\n        position: absolute;\n        display: flex;\n        align-items: center;\n        justify-content: center;\n        right: 0;\n        width: 46px;\n        height: 100%;\n        background: #999;\n        border-radius: 3px;\n        box-shadow: 0 0 4px #ccc;\n        cursor: pointer;\n}\n.layout-content .registry-content .pic_validate .pic_validate_container .range-btn > div[data-v-e97d9986] {\n        width: 0;\n        height: 30%;\n        margin-right: 2px;\n        border: solid 1px #eef1f8;\n}\n.layout-content .registry-content .pic_validate .pic_validate_container .close_btn[data-v-e97d9986] {\n        position: fixed;\n        right: -2%;\n        top: -20%;\n}\n.layout-content .registry-content .pic_validate .pic_validate_container .close_btn img[data-v-e97d9986] {\n          width: 24px;\n          height: 24px;\n          display: block;\n}\n.layout-content .registry-content .success[data-v-e97d9986] {\n    width: 100%;\n    height: 25px;\n    background: #eef1f8;\n    position: absolute;\n    bottom: -32px;\n    left: 0;\n    font-size: 12px;\n    text-align: center;\n    line-height: 25px;\n    border-radius: 0 0 5px 5px;\n    transition: all 0.5s;\n    opacity: 0;\n}\n.layout-content .registry-content .green[data-v-e97d9986] {\n    background: #eef1f8;\n    color: #28a03b;\n}\n.layout-content .registry-content .red[data-v-e97d9986] {\n    color: #fff;\n    background: #f75064;\n}\n.layout-content .registry-content .bottomtotop[data-v-e97d9986] {\n    bottom: 0;\n    opacity: 1;\n}\n.layout-content .registry-content .imgsnums[data-v-e97d9986] {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    padding: 0 10px;\n    width: 100%;\n    height: 100%;\n}\n.layout-content .registry-content .imgsnums img.imgs[data-v-e97d9986] {\n      width: 20px;\n      height: 20px;\n}\n.layout-content .registry-content .imgsnums .inphones[data-v-e97d9986] {\n      color: #333;\n      font-size: 12px;\n}\n.layout-content .registry-content .splicagfd[data-v-e97d9986] {\n    padding: 0 7px !important;\n}\n.layout-content .registry-content .splicagfd .imgs[data-v-e97d9986] {\n      border-radius: 50%;\n}\n.layout-content .registry-content .righticon[data-v-e97d9986] {\n    position: absolute;\n    right: 14px;\n    top: 0;\n    bottom: 0;\n    height: 100%;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    z-index: 2;\n}\n.layout-content .registry-content .righticon img[data-v-e97d9986] {\n      display: block;\n}\n.layout-content .registry-content .righticon img[data-v-e97d9986]:first-child {\n        width: 22px;\n        height: 20px;\n        display: block;\n}\n.layout-content .registry-content .righticon img[data-v-e97d9986]:nth-child(2) {\n        width: 20px;\n        height: 20px;\n        display: block;\n}\n.layout-content .registry-content .righticon .closebtn[data-v-e97d9986] {\n      margin-right: 10px;\n}\n.logincontent_a[data-v-e97d9986] {\n  background-image: url(" + ___CSS_LOADER_URL_REPLACEMENT_1___ + ");\n}\n.logincontent_m[data-v-e97d9986] {\n  background-image: url(" + ___CSS_LOADER_URL_REPLACEMENT_2___ + ");\n}\n.logincontent_hs[data-v-e97d9986] {\n  background-image: url(" + ___CSS_LOADER_URL_REPLACEMENT_3___ + ");\n}\n.logincontent_cfc[data-v-e97d9986] {\n  background-image: url(" + ___CSS_LOADER_URL_REPLACEMENT_4___ + ");\n}\n.logincontent_sev[data-v-e97d9986] {\n  background-image: url(" + ___CSS_LOADER_URL_REPLACEMENT_5___ + ");\n}\n.logincontent_vbet[data-v-e97d9986] {\n  background-image: url(" + ___CSS_LOADER_URL_REPLACEMENT_6___ + ");\n}\n.logincontent_cfc[data-v-e97d9986] {\n  background-image: url(" + ___CSS_LOADER_URL_REPLACEMENT_4___ + ");\n}\n.logincontent_shark[data-v-e97d9986] {\n  background-image: url(" + ___CSS_LOADER_URL_REPLACEMENT_7___ + ");\n}\n.logincontent_spacial[data-v-e97d9986] {\n  background-image: url(" + ___CSS_LOADER_URL_REPLACEMENT_8___ + ");\n}\n.logincontent_psg[data-v-e97d9986] {\n  background-image: url(" + ___CSS_LOADER_URL_REPLACEMENT_9___ + ");\n}\n", ""]);
// Exports
module.exports = exports;


/***/ }),

/***/ "./node_modules/vue-style-loader/index.js?!./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/views/login/registry.vue?vue&type=style&index=0&id=e97d9986&scoped=true&lang=scss":
/*!***********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/vue-style-loader??ref--9-oneOf-1-0!./node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src??ref--9-oneOf-1-2!./node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader/lib??vue-loader-options!./src/views/login/registry.vue?vue&type=style&index=0&id=e97d9986&scoped=true&lang=scss ***!
  \***********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// style-loader: Adds some css to the DOM by adding a <style> tag

// load the styles
var content = __webpack_require__(/*! !../../../node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!../../../node_modules/vue-loader/lib/loaders/stylePostLoader.js!../../../node_modules/postcss-loader/src??ref--9-oneOf-1-2!../../../node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!../../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../../node_modules/vue-loader/lib??vue-loader-options!./registry.vue?vue&type=style&index=0&id=e97d9986&scoped=true&lang=scss */ "./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/views/login/registry.vue?vue&type=style&index=0&id=e97d9986&scoped=true&lang=scss");
if(content.__esModule) content = content.default;
if(typeof content === 'string') content = [[module.i, content, '']];
if(content.locals) module.exports = content.locals;
// add the styles to the DOM
var add = __webpack_require__(/*! ../../../node_modules/vue-style-loader/lib/addStylesClient.js */ "./node_modules/vue-style-loader/lib/addStylesClient.js").default
var update = add("1c92d00e", content, false, {"sourceMap":false,"shadowMode":false});
// Hot Module Replacement
if(false) {}

/***/ }),

/***/ "./src/assets/img/close.png":
/*!**********************************!*\
  !*** ./src/assets/img/close.png ***!
  \**********************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACcAAAAnCAYAAACMo1E1AAAAAXNSR0IArs4c6QAAAvVJREFUWEe1mMmvDUEUxn8l9iQkNsTwV2BrYyMWEgTP9NggHiskdsSUGGJYsTALEolY2GBn/iMEKwkxrEXJd1N9c2/f7qo61f16dd/r4Xx9fn2+OnWc934OsBSYBtYAv4G7wDPnnH7P6uG9nwesA7YB+v0KuAF8dt775cAdYBUgoTr+BYHHnXNfZ0ud934xcALYXov9Tv+TuJPAsZGTlZa/wEPggHPuV98CvffzgSvAZmBu7flKzjmJexOy1hb/JnC4T4FB2Hlgd+SlP0jcc2BtIjP3lN0+EAeUp8M3Fgv7QuKmgFuAi1zZC+IEytHwHtgjcaqQy8CWBvZ1vcWIM1EqnhLxADg4yJb3fglwJghMfftmxAaUii1hR51zX4Yow5tdAnYk1JkQG1AqrCxtxjn3U3+MfWfhQdeAjX0gNqJ8DOyvhE2I6xNxKcpRao0V2hVxF5RJcSGDcnAz4q4os8QVItbL7Msw2LGqbCvAmPEO7jEi/g4szCimsaosFleAOOZEsqGJquwkrgBxW7yhwaacvtFKYjcZEDc9JgtldkE0RTAadbVWZqPsJC4gXg08ARZl4PkGbHDOvc64duySZLXWH2g02Cpzj8LSZOqoTeIMBtuUJHO7lS3OuFa2Ebwf2qGsTVOWuAKUbeLkc9mIk+KCsAvArsQHrcA/gAUZK0QW4qi40CFrM7I1o9JksNXaqpY/dSQRt4oLGbsKbMrIxNBgw30XgZ0ZmY4ijvVzuSgnDNZo1K2IJ8QVoBxsRhr80LJpakTctIcwo2zD1xVxffdVjDIh0NxRD7uSvlBGBBYhrnb82q9qPlaf9tTj3QYOjW7fUn5RnTci1sZ9RuIkSkFTs5KitmdUvKGKNSuZzp0ymTrYRMOai3gwZXoLrIw8sBhlxyr+KHGngCMtk83OKAurWFjPStyKMEBR9qqZsE5qaK2Z8ITB5hZB6rrgEkqO1u7qm9fI9T0wJXEStAzYG6bpf4LYp32OWhMZXB/cQlOGl8B14NN/K+qbUP9y6SIAAAAASUVORK5CYII="

/***/ }),

/***/ "./src/assets/img/closepwd.png":
/*!*************************************!*\
  !*** ./src/assets/img/closepwd.png ***!
  \*************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADwAAAA2BAMAAABpSecnAAAALVBMVEVJT1YAAABKUFdJT1FJT1c/TlNITlZIT1ZFTVVKT1dJTFZKUVdHT1dITldHTlcTa5SHAAAAD3RSTlNNACELPwc7SBwURTQnLC4O/OezAAABhklEQVQ4y3zQsUvDQBQG8IdIC93kCDhKU6sODpcpgsLhJLbLOdktdKmLUhw6uGmqoG5KQRChg6CDOHXQ2U6OCoL/gIN/RcN3L+0lV/ptd79H7sujhZmx2Nu4OyuXVy9vtcPQ9cET0UntC57n8G+3TUmKj0exy+EPEAOHcZ4bQyh7vZdlcd0nK6U3meGgRZl0fJvFkHKpS4s3VZ7nPyYsKuRkW455P3K5cD7m+7bLxfeUxSdNyYtkXjTFJlsz5U6ZtwCdQcq1Foa+DXsXODVvFJdaq2L+QIPFv6niVfiXtKn6KsGNiG8DhTd9niv0wIEyJ19UKUlTBhGZOfBDP93Tnkoul9Mdln7BvBQAD/FiwF0c+LN4grMDvuITSqEg5xm8QgjKhzFqmxyDlwhBeU+jtsmczXhNe12axaPC6hgHABAEgmBPxxv4/x9JaKBibE2MHrdr3m0cjqvhYYgFoWIk70CjUAeUCVVEkYEBIAKCABj4Qx5QD8QF7VmaK+RNbZQsYVv3/ize1TO9mtLCe2crAAAAAElFTkSuQmCC"

/***/ }),

/***/ "./src/assets/img/left.png":
/*!*********************************!*\
  !*** ./src/assets/img/left.png ***!
  \*********************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAB0AAAAyCAYAAACgadDsAAAAAXNSR0IArs4c6QAABAVJREFUWEe1mFvoVlUQxX+rsgtd6CZYiS/dKYsgsXpIDEQIJCgouwilRaWQhjc0wvKh7MUiLUqLrCSigkhIfaiMoBLMBxEMIcooiqggKy27OLH+7S9On2ef7zsX5/WcM+vMnpk1a7Y4DBYRAs4BTgR2SPq7COOHnVtETAReAOx/IbCpCNw5aERcDKwFrgAC+AaYLWlDL7pOQSPidGA9MLXv+A4CM4FXJR3oDDQixgFPAtdl8vUVMF3SR52ARsQZwCrghooCeQp4QNLe1qARcQLwqPMGHFEC6sp9E7hJko95pLoaWwJcCiwARpU4+gN4A7hX0s+tCykijgOWA/cBR2f+fFMC/LJ1n0aEo5qXQI8tAXSrfA5MlPRj//PaxxsRzpvL/zHg1BJA5+1j4GZJrthDrAnoncAK4LTMkW4H7pH0Sa5YaoFGxI3Ac4lTy3z+CkyuAqxVvRExBXCvnZuJ4AtglqQtg9phqEgTga8DLqgAnFfk1yrggaARcQnwDjA642hfIob1veZvFWlEjAeeBa7MONoLPAw8IcltMpRlI42IMcDLwDUZevsJeMicO2yElYwUEaekI70sQ5UHUtuskPT7UOEVXjok0jQxVgPXZ5z9BTwPzJfkfNa2/4EmAn8cmAEcU+LNgM7x0iKB10X9DzSJKTu8PTMxXCjWPY7Q+WxsI6ApwmVpROWcbQTulvR1Y7T0odKImgssAU7KOHw38elnbQFHaDAiPCncGtdWOFwmybOzE+sd74RUkSaDMnM+Pc5ekWQ10MqKhXQ1sAY4P+PxWxcR8LokV3Fj62+Zy61NgbMzHi2cb5X0fmPEfrZJbePcunXOyjj+BfCY21aX/nr+yhjpSOCWJJxPzgDvdjUDHzQBLiX8iDgKmAZ4hpa1kXXQDuA2SbvqHnXVlPGzWcDKCnnyKTBJ0vd1gCuHeEQcD5g4zFY5bfshcJck/8BQNoxy8NpgYJNDbm2wqPY6WCo5+/9kIGjvg4jwvuIF14VWZq+ldhrYw3VArXMfAe7ITCH/yEvAIknfVZ3z0KB2kga8C2t6xqk3NLPag2XrRLZPB1VCRPh43y7Ztnufup2c/+U5sVYr0kJ+x6aIzEzu6X770+oCeFrS/saFVPww0eWFacXIyVNPI6tFy9Pfit83irQQsdf+rYDvG8rMPH2/ZU6RLluBpuK6KN2oXJqRq95Pvelt6GT9T6AmjEnAM8B5mYh/SATjK52DrSMtAF8FvFfRw57FpsuNnYAWcuxqfhFwrsvME2lm16A+as9iXw2cmQFe1SloOmpfgrhwvJoUB4TF3b+DYRADNX0eEYt9Q5ZmsVlqMzBH0p7DCWrfFvC++nnLM1mSi6ndjdmgU0jrivt3Z3Hh+geIH0IhxAanBAAAAABJRU5ErkJggg=="

/***/ }),

/***/ "./src/assets/img/showsee.png":
/*!************************************!*\
  !*** ./src/assets/img/showsee.png ***!
  \************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADwAAAA2BAMAAABpSecnAAAAMFBMVEUAAABJT1ZJTlZHUlRJTlVITlZJTVZITlZJT1VJTlZJTlZJTVZKTVVITlZITVVJT1cEfEH6AAAAEHRSTlMATUgHFjg/RAsoMyMPLh8bxH1HegAAAmxJREFUOMvdlM1rE2EQxge2hxVy2QUT8LYLGhSEheQQ8aOFVEibVLCUhLZQiZAGKQpZSMBAYSF7U6toWiH2YmkJQYsH0/pRLYH0YBUvpRipgodaKfTgoRSKYNuXfd7ddNv+BZ3TzPz2eWb23Q86BhEwP06ldX+u70ckcJiK10pxXZEk2Z+q/DYO0lC0zBhCzlcLbip0pUHBc8uai3YkJFdki/v5SJm3VZUn+fUm9YwpgNm+qYQK/1u15uCk1fJX/ra375R0q/A644Ow9vWGrWo0A/swF/+D9XAEtdmA/SsN4gm4FTX7NjDrHORdXMx2ERdiBtuUy5ettZ+imGQ0ujJdZbwTgrtMQBeT8N5krnHdn2IzWnnrNZt0VcIkg4INa0idxAn0ejTyLCEd0mgxY93fOAmz6J2vwZvFpNO8o1EnMu+qvYb8ncQlrjHogWLv/k1C9oRariM92UYXgKXbdJPjR9Rq400Hn6GMg6/YeJVOcOyjsm1+lDpPaw72PEd6qkaXOR6gRZ69JOExsrMafeaacQp2I72h0ZZi9XpI2ELvdJiEN0iHDRrptnrrJDack6Svin234prO3qgBwz4B+ScRtTANjprMUjxVCRM7fHi3MSz8cZwEc2M+ppHYPHwW95K4dpvlgQAR30HyvsXHN4ZJ/QahnlFgx+svXF40LNrBxR8I4ZnF5dnqp0LofjQBs6EaqDNMTk0/e7cSV+DV/MiE//yxqoODKn+UvzRy4tJMRnKFr78OgjBHlf1U7o2QKx6W4A/nyjYdiOD7tA7oz70IuxDms1+TyrZjP6Y6HRGhhd2Nubn53ViBjn/sAat7yNNGc2omAAAAAElFTkSuQmCC"

/***/ }),

/***/ "./src/assets/img/unsee.png":
/*!**********************************!*\
  !*** ./src/assets/img/unsee.png ***!
  \**********************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADwAAAA2BAMAAABpSecnAAAAMFBMVEUAAABJT1ZIS1RJTVZITlZFT1VJTVVJTlVJTVZITldJTlZJTlVITVZJT1VITVZJTlXiHo4IAAAAEHRSTlMATAc5RgoaICQ+QhQrDzUxJpr8WwAAAsZJREFUOMuFVE9Ik2EYfxgMAtnhxe+yHeYYrAlrh1B0dIkxD+lBh4cahJeNrIhKjHUxKDTXLBACSQwvwx1qhI0O67BkUK1Spw0hE0q8hPRnJdGIZBU97/u877c/8K3fYbzb7/s9v+f5PXs/QLh/FcEYptxCtAntKbNuhzEdSrDWJvKDhxnrDhp7X/Kz1lE6O53GctNQZng4u9FImyMoj7oy8dffOjr2ft8439Cou5Mx35l9PxPoK40N1rtHGLOlkCVoCy/qOz2O8loEJF9tvoG/5Whovh6L0frmyXTv7xFZx1dd01AQ3Fz+MJbNqgFsq6p8y/oouqN4FTNzbS6TfCAt6SdJ3NiJTqZ9AY63H2i8CsktK6w1jHIlMOX8tfKtBMOFozvKxUpavpN8TTw8hUfcmBln7y+8GnPwEAXuBfWRu7hcDRxKCBotAXb84kjNY8n5IFhkSF8xkJt0/AO8eYR1EswrqroeZwVIjj5kTtXfyxCfAkj3Yw7YYYQ1mJA7vsaTF4trK8IhSfvgs6RHQMntaZ3uhwQdbCPg3SB3exgOSNoGMzrtifHkRUPtku6FZb245wfNbh3Xi89DTtLjYC7fwehuM63LoTqv8O8CeTBdx7LmKWzoVEQ6ToKlTEfcdc6PyYdQ/lGm1pYG01k6PuABSnlfkn5DM2iX68EnL87sCrkaK8//LM/15VumS0UhJwwUAXGBUp/FSt4l/FBybbf2Cqg3hC4PhOUNYiSnm63kGi9Hi6BOfgaVnP4/qpp0D7w8t72diQVRzp25mNzLcpKjhcJ+bxTlNJWEaUs129MjRgiJ5KsX9KpcO5lS8mHQ4Z1IVvlZcidzwslpv05bq/Iqf+WTfEBbDINwJ7nyf7w+dzeVuj9XwtGE3F4rx5fiu9Px+OWlN056EfNLVA+na1BwIC6XlgdDoDvef2OYn1WgGTYfwf/wD0vy8Sv1zHsZAAAAAElFTkSuQmCC"

/***/ }),

/***/ "./src/views/login/registry.vue":
/*!**************************************!*\
  !*** ./src/views/login/registry.vue ***!
  \**************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _registry_vue_vue_type_template_id_e97d9986_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./registry.vue?vue&type=template&id=e97d9986&scoped=true */ "./src/views/login/registry.vue?vue&type=template&id=e97d9986&scoped=true");
/* harmony import */ var _registry_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./registry.vue?vue&type=script&lang=js */ "./src/views/login/registry.vue?vue&type=script&lang=js");
/* empty/unused harmony star reexport *//* harmony import */ var _registry_vue_vue_type_style_index_0_id_e97d9986_scoped_true_lang_scss__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./registry.vue?vue&type=style&index=0&id=e97d9986&scoped=true&lang=scss */ "./src/views/login/registry.vue?vue&type=style&index=0&id=e97d9986&scoped=true&lang=scss");
/* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");






/* normalize component */

var component = Object(_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__["default"])(
  _registry_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"],
  _registry_vue_vue_type_template_id_e97d9986_scoped_true__WEBPACK_IMPORTED_MODULE_0__["render"],
  _registry_vue_vue_type_template_id_e97d9986_scoped_true__WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  "e97d9986",
  null
  
)

/* hot reload */
if (false) { var api; }
component.options.__file = "src/views/login/registry.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ "./src/views/login/registry.vue?vue&type=script&lang=js":
/*!**************************************************************!*\
  !*** ./src/views/login/registry.vue?vue&type=script&lang=js ***!
  \**************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_registry_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/cache-loader/dist/cjs.js??ref--13-0!../../../node_modules/babel-loader/lib!../../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../../node_modules/vue-loader/lib??vue-loader-options!./registry.vue?vue&type=script&lang=js */ "./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/views/login/registry.vue?vue&type=script&lang=js");
/* empty/unused harmony star reexport */ /* harmony default export */ __webpack_exports__["default"] = (_node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_registry_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ }),

/***/ "./src/views/login/registry.vue?vue&type=style&index=0&id=e97d9986&scoped=true&lang=scss":
/*!***********************************************************************************************!*\
  !*** ./src/views/login/registry.vue?vue&type=style&index=0&id=e97d9986&scoped=true&lang=scss ***!
  \***********************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_registry_vue_vue_type_style_index_0_id_e97d9986_scoped_true_lang_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/vue-style-loader??ref--9-oneOf-1-0!../../../node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!../../../node_modules/vue-loader/lib/loaders/stylePostLoader.js!../../../node_modules/postcss-loader/src??ref--9-oneOf-1-2!../../../node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!../../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../../node_modules/vue-loader/lib??vue-loader-options!./registry.vue?vue&type=style&index=0&id=e97d9986&scoped=true&lang=scss */ "./node_modules/vue-style-loader/index.js?!./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/views/login/registry.vue?vue&type=style&index=0&id=e97d9986&scoped=true&lang=scss");
/* harmony import */ var _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_registry_vue_vue_type_style_index_0_id_e97d9986_scoped_true_lang_scss__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_registry_vue_vue_type_style_index_0_id_e97d9986_scoped_true_lang_scss__WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_registry_vue_vue_type_style_index_0_id_e97d9986_scoped_true_lang_scss__WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_registry_vue_vue_type_style_index_0_id_e97d9986_scoped_true_lang_scss__WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));


/***/ }),

/***/ "./src/views/login/registry.vue?vue&type=template&id=e97d9986&scoped=true":
/*!********************************************************************************!*\
  !*** ./src/views/login/registry.vue?vue&type=template&id=e97d9986&scoped=true ***!
  \********************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_cache_loader_dist_cjs_js_cacheDirectory_node_modules_cache_vue_loader_cacheIdentifier_caf44c8e_vue_loader_template_node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_registry_vue_vue_type_template_id_e97d9986_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/cache-loader/dist/cjs.js?{"cacheDirectory":"node_modules/.cache/vue-loader","cacheIdentifier":"caf44c8e-vue-loader-template"}!../../../node_modules/cache-loader/dist/cjs.js??ref--13-0!../../../node_modules/babel-loader/lib!../../../node_modules/vue-loader/lib/loaders/templateLoader.js??ref--6!../../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../../node_modules/vue-loader/lib??vue-loader-options!./registry.vue?vue&type=template&id=e97d9986&scoped=true */ "./node_modules/cache-loader/dist/cjs.js?{\"cacheDirectory\":\"node_modules/.cache/vue-loader\",\"cacheIdentifier\":\"caf44c8e-vue-loader-template\"}!./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/views/login/registry.vue?vue&type=template&id=e97d9986&scoped=true");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _node_modules_cache_loader_dist_cjs_js_cacheDirectory_node_modules_cache_vue_loader_cacheIdentifier_caf44c8e_vue_loader_template_node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_registry_vue_vue_type_template_id_e97d9986_scoped_true__WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _node_modules_cache_loader_dist_cjs_js_cacheDirectory_node_modules_cache_vue_loader_cacheIdentifier_caf44c8e_vue_loader_template_node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_registry_vue_vue_type_template_id_e97d9986_scoped_true__WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });



/***/ })

}]);
//# sourceMappingURL=40.undefined.1767527922963.js.map