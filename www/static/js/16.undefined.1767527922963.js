(window["webpackJsonp"] = window["webpackJsonp"] || []).push([[16],{

/***/ "./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/views/setting/serviceChat.vue?vue&type=script&lang=js":
/*!**********************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/babel-loader/lib!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader/lib??vue-loader-options!./src/views/setting/serviceChat.vue?vue&type=script&lang=js ***!
  \**********************************************************************************************************************************************************************************************************************************************************/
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
/* harmony import */ var core_js_modules_web_url_search_params_delete_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! core-js/modules/web.url-search-params.delete.js */ "./node_modules/core-js/modules/web.url-search-params.delete.js");
/* harmony import */ var core_js_modules_web_url_search_params_delete_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_web_url_search_params_delete_js__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var core_js_modules_web_url_search_params_has_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! core-js/modules/web.url-search-params.has.js */ "./node_modules/core-js/modules/web.url-search-params.has.js");
/* harmony import */ var core_js_modules_web_url_search_params_has_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_web_url_search_params_has_js__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var core_js_modules_web_url_search_params_size_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! core-js/modules/web.url-search-params.size.js */ "./node_modules/core-js/modules/web.url-search-params.size.js");
/* harmony import */ var core_js_modules_web_url_search_params_size_js__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_web_url_search_params_size_js__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var _api_mine__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @/api/mine */ "./src/api/mine.js");
/* harmony import */ var _api_user__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @/api/user */ "./src/api/user.js");
/* harmony import */ var _api_login__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @/api/login */ "./src/api/login.js");
/* harmony import */ var vuex__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! vuex */ "./node_modules/vuex/dist/vuex.esm.js");
/* harmony import */ var _utils_socket__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @/utils/socket */ "./src/utils/socket.js");












/* harmony default export */ __webpack_exports__["default"] = ({
  name: 'service',
  data() {
    return {
      isload: true,
      BaseUrl: '',
      isshow: true,
      subUrl: '',
      scrollTop: 0,
      isHasUnreadNums: 0,
      messages: [],
      inputMessage: '',
      userAvatar: __webpack_require__(/*! @/assets/img/defaultavatar.png */ "./src/assets/img/defaultavatar.png"),
      serviceAvatar: __webpack_require__(/*! @/assets/img/serviddepng.png */ "./src/assets/img/serviddepng.png"),
      connected: false,
      // 图片预览
      showImagePreview: false,
      previewImageUrl: '',
      senderAccount: '',
      token: '',
      uesrInfoData: {}
    };
  },
  computed: {
    ...Object(vuex__WEBPACK_IMPORTED_MODULE_10__["mapGetters"])(['globalIcon', 'oprationId'])
    // token() {
    //   return this.$store.getters.token || localStorage.getItem('token');
    // }
  },
  created() {
    _utils_socket__WEBPACK_IMPORTED_MODULE_11__["default"].disconnect();
    this.disconnectSocket();
    this.senderAccount = '';
    const token = $getItem('token');
    if (token) {
      const loginInfo = $getItem('loginInfo') && JSON.parse($getItem('loginInfo'));
      this.uesrInfoData = loginInfo;
      this.getUserInfo();
      this.isLoginStatus = true;
    }
  },
  mounted() {
    this.featchData();
    this.getChatInfo();
    this.$store.commit('SET_BGCOLOR', true);
  },
  beforeDestroy() {
    this.senderAccount = '';
    _utils_socket__WEBPACK_IMPORTED_MODULE_11__["default"].disconnect();
    this.disconnectSocket();
    this.$store.commit('SET_BGCOLOR', false);
    Vue.prototype.isNewPage = false;
  },
  beforeRouteLeave(to, from, next) {
    this.senderAccount = '';
    _utils_socket__WEBPACK_IMPORTED_MODULE_11__["default"].disconnect();
    // 离开路由时断开WebSocket连接
    this.disconnectSocket();
    this.$store.commit('SET_BGCOLOR', false);
    next();
  },
  methods: {
    getUserInfo() {
      Object(_api_login__WEBPACK_IMPORTED_MODULE_9__["getMemberUserInfo"])().then(res => {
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
    getChatInfo() {
      Object(_api_user__WEBPACK_IMPORTED_MODULE_8__["getCustomerService"])({
        userId: this.uesrInfoData.id || ''
      }).then(res => {
        if (res.data.code == 200) {
          this.token = res.data.data.id;
          let params = {};
          if (this.uesrInfoData.id) {
            params = {
              id: this.uesrInfoData.id,
              nickname: this.uesrInfoData.username,
              avatar: this.uesrInfoData.avatar
            };
          }
          Object(_api_user__WEBPACK_IMPORTED_MODULE_8__["getChatInfo"])(params || {}).then(res => {
            if (res.data.code == 200) {
              this.senderAccount = res.data.data.id;
              this.initSocketConnection();
              this.fetchChatHistory(); // 获取聊天账号后立即获取历史记录
              // 每次进入都显示欢迎语
              this.$nextTick(() => {
                this.showWelcomeMessage();
              });
            }
          });
        }
      });

      // this.$router.push({ name: 'MineCustomer' });
    },
    // 获取聊天历史记录
    fetchChatHistory() {
      // 确保发送者和接收者账号已经获取到
      if (!this.senderAccount || !this.token) {
        console.warn('Cannot fetch chat history: sender or receiver account is missing');
        return;
      }

      // 准备请求参数
      const params = {
        accounts: [this.senderAccount]
      };

      // 调用获取历史记录API
      Object(_api_user__WEBPACK_IMPORTED_MODULE_8__["getHistoryList"])(params).then(response => {
        if (response.data && response.data.code == 200 && response.data.data) {
          // 处理历史消息
          const historyMessages = response.data.data;
          this.processHistoryMessages(historyMessages);
        } else {
          console.warn('Failed to fetch chat history:', response.data);
        }
      }).catch(error => {
        console.error('Error fetching chat history:', error);
      });
    },
    // 处理历史消息数据
    processHistoryMessages(historyMessages) {
      if (!Array.isArray(historyMessages) || historyMessages.length === 0) {
        return;
      }

      // 临时存储处理后的消息
      const processedMessages = [];

      // 遍历历史消息
      historyMessages.reverse().forEach(msg => {
        // 判断消息类型和发送者
        const isSelf = msg.senderAccount == this.senderAccount;
        const messageType = parseInt(msg.type) || _utils_socket__WEBPACK_IMPORTED_MODULE_11__["default"].MESSAGE_TYPES.TEXT;

        // 处理不同类型的消息内容
        let messageContent = msg.msg;
        if (messageType === _utils_socket__WEBPACK_IMPORTED_MODULE_11__["default"].MESSAGE_TYPES.IMAGE) {
          // 图片消息处理
          messageContent = msg.msg; // 图片URL
        } else if (messageType === _utils_socket__WEBPACK_IMPORTED_MODULE_11__["default"].MESSAGE_TYPES.FILE) {
          // 文件消息处理
          try {
            messageContent = typeof msg.msg === 'string' ? JSON.parse(msg.msg) : msg.msg;
          } catch (e) {
            messageContent = msg.msg;
          }
        }

        // 创建消息对象
        const message = {
          id: msg.sendTime || msg.messageId || msg.id || Date.now().toString(),
          content: messageContent,
          type: messageType,
          time: this.formatMessageTime(msg.sendTime),
          isSelf: isSelf,
          status: 'received' // 历史消息都是已接收状态
        };
        processedMessages.push(message);
      });

      // 将处理后的消息添加到消息列表前面
      this.messages = [...processedMessages, ...this.messages];

      // 如果有消息，滚动到底部
      if (processedMessages.length > 0) {
        this.scrollToBottom();
      }
    },
    // 格式化消息时间
    formatMessageTime(timestamp) {
      if (!timestamp) return this.formatTime(new Date());
      let date;
      if (typeof timestamp === 'string') {
        date = new Date(timestamp);
      } else if (typeof timestamp === 'number') {
        date = new Date(timestamp);
      } else {
        date = new Date();
      }

      // 检查日期是否有效
      if (isNaN(date.getTime())) {
        return this.formatTime(new Date());
      }
      return this.formatTime(date);
    },
    goback() {
      this.disconnectSocket();
      this.$router.go(-1);
    },
    deliverToken() {
      this.isload = false;
    },
    featchData() {
      Object(_api_mine__WEBPACK_IMPORTED_MODULE_7__["getCustomerUrlList"])().then(res => {
        if (res.data.code == 0) {
          this.BaseUrl = res.data.data.customerServiceHomeUrl;
        }
      });
    },
    initSocketConnection() {
      // 添加消息处理器
      _utils_socket__WEBPACK_IMPORTED_MODULE_11__["default"].addMessageHandler(this.handleMessage);
      // 添加系统事件处理器
      _utils_socket__WEBPACK_IMPORTED_MODULE_11__["default"].addSystemHandler(this.handleSystemEvent);
      // 添加消息状态处理器
      _utils_socket__WEBPACK_IMPORTED_MODULE_11__["default"].addStatusHandler(this.handleMessageStatus);
      console.log('WebSocket connection initializing...🚀' + this.senderAccount);
      // 连接到WebSocket服务器
      _utils_socket__WEBPACK_IMPORTED_MODULE_11__["default"].connect(this.senderAccount).then(() => {
        console.log('Connected to WebSocket server');
      }).catch(error => {
        console.error('Failed to connect to WebSocket server:', error);
      });
    },
    disconnectSocket() {
      // 移除消息处理器
      _utils_socket__WEBPACK_IMPORTED_MODULE_11__["default"].removeMessageHandler(this.handleMessage);
      // 移除系统事件处理器
      _utils_socket__WEBPACK_IMPORTED_MODULE_11__["default"].removeSystemHandler(this.handleSystemEvent);
      // 移除消息状态处理器
      _utils_socket__WEBPACK_IMPORTED_MODULE_11__["default"].removeStatusHandler(this.handleMessageStatus);
      // 断开连接
      _utils_socket__WEBPACK_IMPORTED_MODULE_11__["default"].disconnect();
      console.log('WebSocket connection closed');
    },
    handleMessage(data) {
      // 处理收到的消息
      this.receiveMessage(data);
    },
    handleSystemEvent(event, data) {
      // 处理系统事件
      if (event == 'connect') {
        this.connected = true;
        //this.addSystemMessage(this.$t('language.connectedToService'));
      } else if (event == 'disconnect') {
        this.connected = false;
        // this.addSystemMessage(this.$t('language.disconnectedFromService'));
      } else if (event == 'error') {
        // this.addSystemMessage(this.$t('language.connectionError'));
      }
    },
    handleMessageStatus(messageId, status) {
      // 更新匹配ID的消息状态
      const index = this.messages.findIndex(m => m.id == messageId);
      if (index !== -1) {
        this.messages[index].status = status;
        this.$set(this.messages, index, this.messages[index]);
      }
    },
    // 发送文本消息
    sendTextMessage() {
      if (!this.inputMessage.trim() || !_utils_socket__WEBPACK_IMPORTED_MODULE_11__["default"].isSocketConnected()) return;

      // 先检查是否已连接
      if (!_utils_socket__WEBPACK_IMPORTED_MODULE_11__["default"].isSocketConnected()) {
        this.addSystemMessage(this.$t('language.notConnected'));
        return;
      }
      const messageText = this.inputMessage.trim();

      // 清空输入框
      this.inputMessage = '';

      // 生成消息ID
      const messageId = Date.now(); //this.senderAccount;

      // 发送消息前添加到消息列表，显示为"发送中"状态
      const message = {
        id: messageId,
        content: messageText,
        type: _utils_socket__WEBPACK_IMPORTED_MODULE_11__["default"].MESSAGE_TYPES.TEXT,
        time: this.formatTime(new Date()),
        isSelf: true,
        status: 'sending' // 初始状态为"发送中"
      };
      this.messages.push(message);
      this.scrollToBottom();
      // 使用socketService发送消息，传入消息ID以便追踪状态
      const success = _utils_socket__WEBPACK_IMPORTED_MODULE_11__["default"].sendMessage(messageText, this.token, _utils_socket__WEBPACK_IMPORTED_MODULE_11__["default"].MESSAGE_TYPES.TEXT, messageId, this.senderAccount);

      // 如果发送失败，更新消息状态
      if (!success) {
        const index = this.messages.findIndex(m => m.id == messageId);
        if (index !== -1) {
          this.messages[index].status = 'failed';
          this.$set(this.messages, index, this.messages[index]);
        }
      }
    },
    // 打开图片选择器
    openImageSelector() {
      this.$refs.imageInput.click();
    },
    // 处理选择的图片
    handleImageSelected(event) {
      const file = event.target.files[0];
      if (!file) return;

      // 检查文件大小，限制为5MB
      if (file.size > 5 * 1024 * 1024) {
        this.$toast(this.$t('language.imageSizeLimit'));
        return;
      }

      // 检查文件类型
      if (!file.type.startsWith('image/')) {
        this.$toast(this.$t('language.selectImageFile'));
        return;
      }

      // 生成消息ID
      const messageId = this.senderAccount;

      // 先添加一个临时消息到列表，显示为"上传中"状态
      const tempMessage = {
        id: messageId,
        content: {
          url: URL.createObjectURL(file),
          // 创建临时URL用于预览
          width: 0,
          height: 0,
          originalFile: file
        },
        type: _utils_socket__WEBPACK_IMPORTED_MODULE_11__["default"].MESSAGE_TYPES.IMAGE,
        time: this.formatTime(new Date()),
        isSelf: true,
        status: 'sending' // 初始状态为"发送中"
      };

      // this.messages.push(tempMessage);
      this.scrollToBottom();

      // 准备FormData进行上传
      const formData = new FormData();
      formData.append('file', file);

      // 调用上传接口
      Object(_api_user__WEBPACK_IMPORTED_MODULE_8__["uploadChatImage"])(formData).then(response => {
        if (response.data && response.data.code == 200 && response.data.data) {
          // 上传成功，获取图片URL
          const imageUrl = response.data.data.url || response.data.data;

          // 更新消息中的图片URL并发送消息
          this.sendImageMessage(imageUrl, file, messageId);
        } else {
          // 上传失败，更新消息状态
          const index = this.messages.findIndex(m => m.id == messageId);
          if (index !== -1) {
            this.messages[index].status = 'failed';
            this.$set(this.messages, index, this.messages[index]);
          }
          // this.$toast(this.$t('language.imageUploadFailed'));
        }
      }).catch(error => {
        console.error('Image upload failed:', error);
        const index = this.messages.findIndex(m => m.id == messageId);
        if (index !== -1) {
          this.messages[index].status = 'failed';
          this.$set(this.messages, index, this.messages[index]);
        }
        this.$toast(this.$t('language.imageUploadFailed'));
      });

      // 清空选择，以便能够再次选择同一文件
      event.target.value = '';
    },
    // 发送图片消息
    sendImageMessage(imageUrl, originalFile, messageId = null) {
      if (!_utils_socket__WEBPACK_IMPORTED_MODULE_11__["default"].isSocketConnected()) {
        this.addSystemMessage(this.$t('language.notConnected'));
        return false;
      }

      // 如果没有提供messageId，生成一个新的ID
      const msgId = messageId;

      // 如果是新消息，则添加到消息列表
      if (!messageId) {
        // const message = {
        //   id: msgId,
        //   content: imageUrl,
        //   type: socketService.MESSAGE_TYPES.IMAGE,
        //   time: this.formatTime(new Date()),
        //   isSelf: true,
        //   status: 'sending'
        // };

        // this.messages.push(message);
        // this.scrollToBottom();
      } else {
        // 如果是更新现有消息，找到并更新
        const index = this.messages.findIndex(m => m.id == msgId);
        if (index !== -1) {
          // this.messages[index].content = imageUrl;
          // this.$set(this.messages, index, this.messages[index]);
        }
      }
      const message = {
        id: msgId,
        content: imageUrl,
        type: _utils_socket__WEBPACK_IMPORTED_MODULE_11__["default"].MESSAGE_TYPES.IMAGE,
        time: this.formatTime(new Date()),
        isSelf: true,
        status: 'sending'
      };
      this.messages.push(message);
      this.scrollToBottom();

      // 发送图片URL消息到服务器
      const success = _utils_socket__WEBPACK_IMPORTED_MODULE_11__["default"].sendImageMessage(imageUrl, this.token, msgId);
      if (!success) {
        const index = this.messages.findIndex(m => m.id == msgId);
        if (index !== -1) {
          this.messages[index].status = 'failed';
          this.$set(this.messages, index, this.messages[index]);
        }
      }
      return success;
    },
    // 打开文件选择器
    openFileSelector() {
      this.$refs.fileInput.click();
    },
    // 处理选择的文件
    handleFileSelected(event) {
      const file = event.target.files[0];
      if (!file) return;

      // 检查文件大小，限制为5MB
      if (file.size > 5 * 1024 * 1024) {
        this.$toast(this.$t('language.fileSizeLimit'));
        return;
      }

      // 读取文件内容（可选，取决于如何处理文件）
      const reader = new FileReader();
      reader.onload = e => {
        // 在这里可以上传文件到服务器或处理文件内容
        this.sendFileMessage({
          name: file.name,
          size: file.size,
          type: file.type,
          url: e.target.result
        });
      };
      reader.readAsDataURL(file);

      // 清空选择，以便能够再次选择同一文件
      event.target.value = '';
    },
    // 发送文件消息
    sendFileMessage(fileInfo) {
      if (!_utils_socket__WEBPACK_IMPORTED_MODULE_11__["default"].isSocketConnected()) {
        this.addSystemMessage(this.$t('language.notConnected'));
        return;
      }

      // 生成消息ID
      const messageId = Date.now().toString();

      // 添加文件消息到消息列表
      const message = {
        id: messageId,
        content: fileInfo,
        type: _utils_socket__WEBPACK_IMPORTED_MODULE_11__["default"].MESSAGE_TYPES.FILE,
        time: this.formatTime(new Date()),
        isSelf: true,
        status: 'sending'
      };
      this.messages.push(message);
      this.scrollToBottom();

      // 发送文件消息
      const success = _utils_socket__WEBPACK_IMPORTED_MODULE_11__["default"].sendFileMessage(fileInfo, this.token, messageId);
      if (!success) {
        const index = this.messages.findIndex(m => m.id == messageId);
        if (index !== -1) {
          this.messages[index].status = 'failed';
          this.$set(this.messages, index, this.messages[index]);
        }
      }
    },
    // 获取图片URL
    getImageUrl(message) {
      if (message.type == _utils_socket__WEBPACK_IMPORTED_MODULE_11__["default"].MESSAGE_TYPES.IMAGE) {
        return typeof message.content == 'object' ? message.content.url : message.content;
      }
      return '';
    },
    // 预览图片
    previewImage(message) {
      const imageUrl = this.getImageUrl(message);
      if (imageUrl) {
        // 这里可以打开图片预览组件或在新窗口打开图片
        window.open(imageUrl, '_blank');
      }
    },
    // 获取文件名
    getFileName(message) {
      if (message.type == _utils_socket__WEBPACK_IMPORTED_MODULE_11__["default"].MESSAGE_TYPES.FILE && message.content && message.content.name) {
        return message.content.name;
      }
      return this.$t('language.file');
    },
    // 获取文件大小
    getFileSize(message) {
      if (message.type == _utils_socket__WEBPACK_IMPORTED_MODULE_11__["default"].MESSAGE_TYPES.FILE && message.content && message.content.size) {
        // 转换文件大小为人类可读格式
        const size = message.content.size;
        if (size < 1024) {
          return `${size}B`;
        } else if (size < 1024 * 1024) {
          return `${(size / 1024).toFixed(2)}KB`;
        } else {
          return `${(size / (1024 * 1024)).toFixed(2)}MB`;
        }
      }
      return '';
    },
    // 下载文件
    downloadFile(message) {
      if (message.type == _utils_socket__WEBPACK_IMPORTED_MODULE_11__["default"].MESSAGE_TYPES.FILE && message.content && message.content.url) {
        // 创建一个隐藏的a标签进行下载
        const a = document.createElement('a');
        a.href = message.content.url;
        a.download = message.content.name || this.$t('language.file');
        a.title = this.$t('language.downloadFile');
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      }
    },
    receiveMessage(data) {
      // 处理收到的消息
      let messageContent = '';
      let messageType = _utils_socket__WEBPACK_IMPORTED_MODULE_11__["default"].MESSAGE_TYPES.TEXT;
      let isSelf = false;

      // 提取消息内容
      if (data && typeof data == 'object') {
        // 处理发送消息的确认响应
        if (data.event == 'send_talk' && data.status == 'success' && data.data) {
          const message = {
            id: data.data.messageId,
            content: data.data.msg,
            type: data.data.type,
            time: this.formatTime(new Date()),
            isSelf: true,
            status: 'sending' // 初始状态为"发送中"
          };
          this.messages.push(message);
          // 这是我们自己发送的消息的确认，不需要添加到消息列表
          console.log('Message sent successfully:', data);
          return;
        }
        // 处理接收到的消息
        else if (data.event == 'recive_talk' && data.data) {
          if (typeof data.data == 'object') {
            messageContent = data.data.msg || '';
            messageType = data.data.type || _utils_socket__WEBPACK_IMPORTED_MODULE_11__["default"].MESSAGE_TYPES.TEXT;
            // 检查是否是自己发送的消息
            isSelf = data.data.senderAccount == this.senderAccount;
          } else {
            try {
              const parsedData = JSON.parse(data.data);
              messageContent = parsedData.msg || '';
              messageType = parsedData.type || _utils_socket__WEBPACK_IMPORTED_MODULE_11__["default"].MESSAGE_TYPES.TEXT;
              isSelf = parsedData.senderAccount == this.senderAccount;
              const message = {
                id: parsedData.messageId,
                content: messageContent,
                type: messageType,
                time: this.formatTime(new Date()),
                isSelf: isSelf,
                status: 'received'
              };
              this.messages.push(message);
            } catch (e) {
              messageContent = data.data;
            }
          }
        } else if (data.event == 'recall_msg' && data.status == 'success') {
          this.messages = this.messages.filter(v => v.id != data.messageId);
          this.$forceUpdate();
        }
        // 处理其他格式
        else if (data.data && typeof data.data == 'object' && data.data.msg) {
          messageContent = data.data.msg;
          messageType = data.data.type || _utils_socket__WEBPACK_IMPORTED_MODULE_11__["default"].MESSAGE_TYPES.TEXT;
          isSelf = data.data.senderAccount == this.token;
        } else if (data.msg) {
          messageContent = data.msg;
        } else {
          messageContent = JSON.stringify(data);
        }
      } else if (typeof data == 'string') {
        messageContent = data;
      } else {
        messageContent = JSON.stringify(data);
      }

      // 如果没有内容，不添加消息
      if (!messageContent) return;
      this.scrollToBottom();
    },
    addSystemMessage(text) {
      const message = {
        id: Date.now().toString(),
        content: text,
        type: _utils_socket__WEBPACK_IMPORTED_MODULE_11__["default"].MESSAGE_TYPES.SYSTEM,
        time: this.formatTime(new Date()),
        isSelf: false,
        isSystem: true,
        status: 'received'
      };
      if (this.messages.length > 0 && this.messages[this.messages.length - 1].isSystem) {
        this.messages[this.messages.length - 1] = message;
      } else {
        this.messages.push(message);
      }
      this.scrollToBottom();
    },
    // 显示欢迎语
    showWelcomeMessage() {
      const welcomeMessage = {
        id: 'welcome_' + Date.now(),
        content: '您好，欢迎您访问FIFA客服中心，FIFA真诚为您服务。',
        type: _utils_socket__WEBPACK_IMPORTED_MODULE_11__["default"].MESSAGE_TYPES.TEXT,
        time: this.formatTime(new Date()),
        isSelf: false,
        status: 'received'
      };
      this.messages.push(welcomeMessage);
      this.scrollToBottom();
    },
    formatTime(date) {
      const month = (date.getMonth() + 1).toString().padStart(2, '0'); // 月份从0开始需+1[1,3](@ref)
      const day = date.getDate().toString().padStart(2, '0'); // 日期补零[3,6](@ref)
      const hours = date.getHours().toString().padStart(2, '0'); // 小时补零[1,4](@ref)
      const minutes = date.getMinutes().toString().padStart(2, '0'); // 分钟补零[4,6](@ref)
      return `${month}-${day} ${hours}:${minutes}`; // 格式：MM-dd hh:mm
      //return `${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`;
    },
    scrollToBottom() {
      this.$nextTick(() => {
        if (this.$refs.messageContainer) {
          this.$refs.messageContainer.scrollTop = this.$refs.messageContainer.scrollHeight;
        }
      });
    },
    retryMessage(message) {
      // 只处理状态为失败的消息
      if (message.status !== 'failed' || !message.isSelf) return;
      console.log('Retrying message:', message);

      // 更新消息状态为"重新发送中"
      const index = this.messages.findIndex(m => m.id == message.id);
      if (index !== -1) {
        this.messages[index].status = 'sending';
        this.$set(this.messages, index, this.messages[index]);

        // 根据消息类型选择不同的发送方法
        let success = false;
        if (message.type == _utils_socket__WEBPACK_IMPORTED_MODULE_11__["default"].MESSAGE_TYPES.IMAGE) {
          // 图片消息的重试
          // 检查是否需要重新上传
          const imageUrl = typeof message.content == 'object' ? message.content.url : message.content;

          // 如果URL是blob:开头的本地URL，需要重新上传
          if (imageUrl.startsWith('blob:') && message.content.originalFile) {
            // 重新上传图片
            const formData = new FormData();
            formData.append('file', message.content.originalFile);
            Object(_api_user__WEBPACK_IMPORTED_MODULE_8__["uploadChatImage"])(formData).then(response => {
              if (response.data && response.data.code == 0 && response.data.data) {
                const newImageUrl = response.data.data.url || response.data.data;
                // 更新并发送消息
                this.sendImageMessage(newImageUrl, message.content.originalFile, message.id);
              } else {
                this.messages[index].status = 'failed';
                this.$set(this.messages, index, this.messages[index]);
                this.$toast(this.$t('language.imageUploadFailed'));
              }
            }).catch(error => {
              console.error('Image upload retry failed:', error);
              this.messages[index].status = 'failed';
              this.$set(this.messages, index, this.messages[index]);
              this.$toast(this.$t('language.imageUploadFailed'));
            });
          } else {
            // 已经有服务器URL，直接重试发送
            success = _utils_socket__WEBPACK_IMPORTED_MODULE_11__["default"].sendImageMessage(imageUrl, this.token, message.id);
          }
        } else if (message.type == _utils_socket__WEBPACK_IMPORTED_MODULE_11__["default"].MESSAGE_TYPES.FILE) {
          // 重新发送文件消息
          success = _utils_socket__WEBPACK_IMPORTED_MODULE_11__["default"].sendFileMessage(message.content, this.token, message.id);
        } else {
          // 重新发送文本消息
          success = _utils_socket__WEBPACK_IMPORTED_MODULE_11__["default"].sendMessage(message.content, this.token, message.type, message.id);
        }

        // 如果仍然失败并且不是图片消息（图片消息有自己的错误处理），恢复状态
        if (!success && message.type !== _utils_socket__WEBPACK_IMPORTED_MODULE_11__["default"].MESSAGE_TYPES.IMAGE) {
          this.messages[index].status = 'failed';
          this.$set(this.messages, index, this.messages[index]);
        }
      }
    }
  }
});

/***/ }),

/***/ "./node_modules/cache-loader/dist/cjs.js?{\"cacheDirectory\":\"node_modules/.cache/vue-loader\",\"cacheIdentifier\":\"caf44c8e-vue-loader-template\"}!./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/views/setting/serviceChat.vue?vue&type=template&id=ffc18d78&scoped=true":
/*!*****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/cache-loader/dist/cjs.js?{"cacheDirectory":"node_modules/.cache/vue-loader","cacheIdentifier":"caf44c8e-vue-loader-template"}!./node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/babel-loader/lib!./node_modules/vue-loader/lib/loaders/templateLoader.js??ref--6!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader/lib??vue-loader-options!./src/views/setting/serviceChat.vue?vue&type=template&id=ffc18d78&scoped=true ***!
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
    staticClass: "customer"
  }, [_c("div", {
    staticClass: "head"
  }, [_c("div", {
    staticClass: "left",
    on: {
      click: _vm.goback
    }
  }, [_c("img", {
    attrs: {
      src: __webpack_require__(/*! @/assets/img/lefticon-1.png */ "./src/assets/img/lefticon-1.png")
    }
  })]), _c("div", {
    staticClass: "middle"
  }, [_vm._v(_vm._s(_vm.$t("language.connectserveice")))]), _c("div", {
    staticClass: "lefts"
  })]), _c("div", {
    staticClass: "chatBox"
  }, [_c("div", {
    ref: "messageContainer",
    staticClass: "messages"
  }, _vm._l(_vm.messages, function (message, index) {
    return _c("div", {
      key: index,
      class: {
        "message-right": message.isSelf,
        "message-left": !message.isSelf
      }
    }, [_c("div", {
      staticClass: "avatar"
    }, [_c("img", {
      attrs: {
        src: message.isSelf ? _vm.userAvatar : _vm.serviceAvatar,
        alt: "avatar"
      }
    })]), _c("div", {
      staticClass: "message-content"
    }, [_c("div", {
      staticClass: "message-text",
      class: message.status,
      on: {
        click: function ($event) {
          return _vm.retryMessage(message);
        }
      }
    }, [message.type == 1 || !message.type ? _c("span", [_vm._v(_vm._s(message.content))]) : message.type == 2 ? _c("div", {
      staticClass: "image-container"
    }, [_c("img", {
      staticClass: "message-image",
      attrs: {
        src: _vm.getImageUrl(message),
        alt: "image"
      },
      on: {
        click: function ($event) {
          return _vm.previewImage(message);
        }
      }
    })]) : message.type == 4 ? _c("div", {
      staticClass: "file-container",
      on: {
        click: function ($event) {
          return _vm.downloadFile(message);
        }
      }
    }, [_c("i", {
      staticClass: "file-icon"
    }), _c("span", {
      staticClass: "file-name"
    }, [_vm._v(_vm._s(_vm.getFileName(message)))]), _c("span", {
      staticClass: "file-size"
    }, [_vm._v(_vm._s(_vm.getFileSize(message)))])]) : _c("span", [_vm._v(_vm._s(message.content))])]), _c("div", {
      staticClass: "message-time"
    }, [_vm._v(_vm._s(message.time))])])]);
  }), 0), _c("div", {
    staticClass: "message-tools"
  }, [_c("div", {
    staticClass: "tool-item",
    attrs: {
      "aria-label": _vm.$t("language.imageUpload")
    },
    on: {
      click: _vm.openImageSelector
    }
  }, [_c("i", {
    staticClass: "image-icon"
  })]), _c("div", {
    staticClass: "tool-item",
    attrs: {
      "aria-label": _vm.$t("language.fileUpload")
    },
    on: {
      click: _vm.openFileSelector
    }
  }, [_c("i", {
    staticClass: "file-icon"
  })])]), _c("div", {
    staticClass: "inputArea"
  }, [_c("input", {
    directives: [{
      name: "model",
      rawName: "v-model",
      value: _vm.inputMessage,
      expression: "inputMessage"
    }],
    attrs: {
      type: "text",
      placeholder: _vm.$t("language.typeMessage")
    },
    domProps: {
      value: _vm.inputMessage
    },
    on: {
      keyup: function ($event) {
        if (!$event.type.indexOf("key") && _vm._k($event.keyCode, "enter", 13, $event.key, "Enter")) return null;
        return _vm.sendTextMessage.apply(null, arguments);
      },
      input: function ($event) {
        if ($event.target.composing) return;
        _vm.inputMessage = $event.target.value;
      }
    }
  }), _c("button", {
    on: {
      click: _vm.sendTextMessage
    }
  }, [_vm._v(_vm._s(_vm.$t("language.send")))])]), _c("input", {
    ref: "imageInput",
    staticStyle: {
      display: "none"
    },
    attrs: {
      type: "file",
      accept: "image/*"
    },
    on: {
      change: _vm.handleImageSelected
    }
  }), _c("input", {
    ref: "fileInput",
    staticStyle: {
      display: "none"
    },
    attrs: {
      type: "file"
    },
    on: {
      change: _vm.handleFileSelected
    }
  })])]);
};
var staticRenderFns = [];
render._withStripped = true;


/***/ }),

/***/ "./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/views/setting/serviceChat.vue?vue&type=style&index=0&id=ffc18d78&lang=scss&scoped=true":
/*!**************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src??ref--9-oneOf-1-2!./node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader/lib??vue-loader-options!./src/views/setting/serviceChat.vue?vue&type=style&index=0&id=ffc18d78&lang=scss&scoped=true ***!
  \**************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// Imports
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
var ___CSS_LOADER_GET_URL_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/getUrl.js */ "./node_modules/css-loader/dist/runtime/getUrl.js");
var ___CSS_LOADER_URL_IMPORT_0___ = __webpack_require__(/*! ../../assets/img/file-icon.png */ "./src/assets/img/file-icon.png");
var ___CSS_LOADER_URL_IMPORT_1___ = __webpack_require__(/*! ../../assets/img/image-icon.png */ "./src/assets/img/image-icon.png");
exports = ___CSS_LOADER_API_IMPORT___(false);
var ___CSS_LOADER_URL_REPLACEMENT_0___ = ___CSS_LOADER_GET_URL_IMPORT___(___CSS_LOADER_URL_IMPORT_0___);
var ___CSS_LOADER_URL_REPLACEMENT_1___ = ___CSS_LOADER_GET_URL_IMPORT___(___CSS_LOADER_URL_IMPORT_1___);
// Module
exports.push([module.i, ".customer[data-v-ffc18d78] {\n  background-color: #f7f7f7;\n  height: var(--window-height);\n  display: flex;\n  flex-direction: column;\n}\n.relatives[data-v-ffc18d78] {\n  position: relative;\n}\n.relatives .van-info--dot[data-v-ffc18d78] {\n    width: 8px;\n    min-width: 0;\n    height: 8px;\n    background-color: #ee0a24;\n    border-radius: 100%;\n    position: absolute;\n    top: 0;\n    right: 0;\n    box-sizing: border-box;\n    padding: 0 3px;\n    color: #fff;\n    font-weight: 500;\n    font-size: 12px;\n    font-family: -apple-system-font, Helvetica Neue, Arial, sans-serif;\n    line-height: 1.2;\n    text-align: center;\n    border: 1px solid #fff;\n    transform: translate(50%, -50%);\n    transform-origin: 100%;\n}\n.titlefontsstyle[data-v-ffc18d78] {\n  width: 60%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-direction: column;\n  font-size: 16px;\n  font-weight: bold;\n  height: 100%;\n  color: #fff;\n}\n.customer .head[data-v-ffc18d78] {\n  padding-top: env(safe-area-inset-top);\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100%;\n  height: 47px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  z-index: 888;\n  background: #fff;\n}\n.customer .head .left[data-v-ffc18d78] {\n    flex: 1;\n    display: flex;\n    align-items: flex-start;\n    flex-direction: column;\n    justify-content: center;\n    height: 100%;\n    box-sizing: border-box;\n    padding-left: 10px;\n}\n.customer .head .left img[data-v-ffc18d78] {\n      width: 10px;\n      height: 16px;\n      display: block;\n}\n.customer .head .middle[data-v-ffc18d78] {\n    color: #333;\n    font-size: 16px;\n    font-weight: bold;\n    height: 100%;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    flex-direction: column;\n}\n.customer .head .lefts[data-v-ffc18d78] {\n    flex: 1;\n    height: 100%;\n}\n.customer .chatBox[data-v-ffc18d78] {\n  padding-top: env(safe-area-inset-top);\n  margin-top: 47px;\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  height: calc(var(--window-height)  - 47px);\n}\n.customer .chatBox .messages[data-v-ffc18d78] {\n    flex: 1;\n    overflow-y: auto;\n    padding: 10px;\n}\n.customer .chatBox .messages .message-left[data-v-ffc18d78], .customer .chatBox .messages .message-right[data-v-ffc18d78] {\n      display: flex;\n      margin-bottom: 15px;\n}\n.customer .chatBox .messages .message-left .avatar[data-v-ffc18d78], .customer .chatBox .messages .message-right .avatar[data-v-ffc18d78] {\n        width: 40px;\n        height: 40px;\n        border-radius: 50%;\n        overflow: hidden;\n        flex-shrink: 0;\n}\n.customer .chatBox .messages .message-left .avatar img[data-v-ffc18d78], .customer .chatBox .messages .message-right .avatar img[data-v-ffc18d78] {\n          width: 100%;\n          height: 100%;\n          -o-object-fit: cover;\n             object-fit: cover;\n}\n.customer .chatBox .messages .message-left .message-content[data-v-ffc18d78], .customer .chatBox .messages .message-right .message-content[data-v-ffc18d78] {\n        max-width: 70%;\n        margin: 0 10px;\n}\n.customer .chatBox .messages .message-left .message-content .message-text[data-v-ffc18d78], .customer .chatBox .messages .message-right .message-content .message-text[data-v-ffc18d78] {\n          padding: 8px 12px;\n          border-radius: 8px;\n          word-break: break-word;\n          position: relative;\n}\n.customer .chatBox .messages .message-left .message-content .message-text .image-container .message-image[data-v-ffc18d78], .customer .chatBox .messages .message-right .message-content .message-text .image-container .message-image[data-v-ffc18d78] {\n            max-width: 200px;\n            max-height: 200px;\n            border-radius: 4px;\n            cursor: pointer;\n}\n.customer .chatBox .messages .message-left .message-content .message-text .file-container[data-v-ffc18d78], .customer .chatBox .messages .message-right .message-content .message-text .file-container[data-v-ffc18d78] {\n            display: flex;\n            align-items: center;\n            cursor: pointer;\n}\n.customer .chatBox .messages .message-left .message-content .message-text .file-container .file-icon[data-v-ffc18d78], .customer .chatBox .messages .message-right .message-content .message-text .file-container .file-icon[data-v-ffc18d78] {\n              width: 20px;\n              height: 20px;\n              background: url(" + ___CSS_LOADER_URL_REPLACEMENT_0___ + ") no-repeat center;\n              background-size: contain;\n              margin-right: 8px;\n}\n.customer .chatBox .messages .message-left .message-content .message-text .file-container .file-name[data-v-ffc18d78], .customer .chatBox .messages .message-right .message-content .message-text .file-container .file-name[data-v-ffc18d78] {\n              font-size: 14px;\n              max-width: 150px;\n              white-space: nowrap;\n              overflow: hidden;\n              text-overflow: ellipsis;\n}\n.customer .chatBox .messages .message-left .message-content .message-text .file-container .file-size[data-v-ffc18d78], .customer .chatBox .messages .message-right .message-content .message-text .file-container .file-size[data-v-ffc18d78] {\n              font-size: 12px;\n              color: #999;\n              margin-left: 8px;\n}\n.customer .chatBox .messages .message-left .message-content .message-time[data-v-ffc18d78], .customer .chatBox .messages .message-right .message-content .message-time[data-v-ffc18d78] {\n          font-size: 12px;\n          color: #999;\n          margin-top: 5px;\n}\n.customer .chatBox .messages .message-left .message-content .message-text[data-v-ffc18d78] {\n      background: #fff;\n      color: #333;\n      border-top-left-radius: 0;\n}\n.customer .chatBox .messages .message-right[data-v-ffc18d78] {\n      flex-direction: row-reverse;\n}\n.customer .chatBox .messages .message-right .message-content .message-text[data-v-ffc18d78] {\n        background: #4a4d5b;\n        color: white;\n        border-top-right-radius: 0;\n}\n.customer .chatBox .messages .message-right .message-content .message-text[data-v-ffc18d78]::after {\n          content: '';\n          position: absolute;\n          bottom: -3px;\n          right: 8px;\n          width: 16px;\n          height: 16px;\n          background-position: center;\n          background-repeat: no-repeat;\n          background-size: contain;\n}\n.customer .chatBox .messages .message-right .message-content .message-text.failed[data-v-ffc18d78]::after {\n          cursor: pointer;\n}\n.customer .chatBox .messages .message-right .message-content .message-time[data-v-ffc18d78] {\n        text-align: right;\n}\n.customer .chatBox .message-tools[data-v-ffc18d78] {\n    padding: 10px;\n    display: flex;\n    background: #f1f1f1;\n    border-top: 1px solid #eee;\n}\n.customer .chatBox .message-tools .tool-item[data-v-ffc18d78] {\n      width: 36px;\n      height: 36px;\n      display: flex;\n      align-items: center;\n      justify-content: center;\n      margin-right: 10px;\n      cursor: pointer;\n}\n.customer .chatBox .message-tools .tool-item .image-icon[data-v-ffc18d78] {\n        width: 24px;\n        height: 24px;\n        background: url(" + ___CSS_LOADER_URL_REPLACEMENT_1___ + ") no-repeat center;\n        background-size: contain;\n}\n.customer .chatBox .message-tools .tool-item .file-icon[data-v-ffc18d78] {\n        width: 24px;\n        height: 24px;\n        background: url(" + ___CSS_LOADER_URL_REPLACEMENT_0___ + ") no-repeat center;\n        background-size: contain;\n}\n.customer .chatBox .inputArea[data-v-ffc18d78] {\n    padding: 10px;\n    background: #fff;\n    display: flex;\n    align-items: center;\n    border-top: 1px solid #eee;\n}\n.customer .chatBox .inputArea input[data-v-ffc18d78] {\n      flex: 1;\n      height: 36px;\n      border: 1px solid #ddd;\n      border-radius: 18px;\n      padding: 0 15px;\n      margin-right: 10px;\n      outline: none;\n}\n.customer .chatBox .inputArea button[data-v-ffc18d78] {\n      background: #4a4d5b;\n      color: white;\n      border: none;\n      border-radius: 18px;\n      padding: 0 15px;\n      height: 36px;\n      font-size: 14px;\n}\n", ""]);
// Exports
module.exports = exports;


/***/ }),

/***/ "./node_modules/vue-style-loader/index.js?!./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/views/setting/serviceChat.vue?vue&type=style&index=0&id=ffc18d78&lang=scss&scoped=true":
/*!****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/vue-style-loader??ref--9-oneOf-1-0!./node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src??ref--9-oneOf-1-2!./node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!./node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/vue-loader/lib??vue-loader-options!./src/views/setting/serviceChat.vue?vue&type=style&index=0&id=ffc18d78&lang=scss&scoped=true ***!
  \****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// style-loader: Adds some css to the DOM by adding a <style> tag

// load the styles
var content = __webpack_require__(/*! !../../../node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!../../../node_modules/vue-loader/lib/loaders/stylePostLoader.js!../../../node_modules/postcss-loader/src??ref--9-oneOf-1-2!../../../node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!../../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../../node_modules/vue-loader/lib??vue-loader-options!./serviceChat.vue?vue&type=style&index=0&id=ffc18d78&lang=scss&scoped=true */ "./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/views/setting/serviceChat.vue?vue&type=style&index=0&id=ffc18d78&lang=scss&scoped=true");
if(content.__esModule) content = content.default;
if(typeof content === 'string') content = [[module.i, content, '']];
if(content.locals) module.exports = content.locals;
// add the styles to the DOM
var add = __webpack_require__(/*! ../../../node_modules/vue-style-loader/lib/addStylesClient.js */ "./node_modules/vue-style-loader/lib/addStylesClient.js").default
var update = add("245ffa2e", content, false, {"sourceMap":false,"shadowMode":false});
// Hot Module Replacement
if(false) {}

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

/***/ "./src/api/mine.js":
/*!*************************!*\
  !*** ./src/api/mine.js ***!
  \*************************/
/*! exports provided: getMyInfoData, getGiftMoneyData, getAllVipInfoData, getAllVipEquityInfoData, getReceiveGiftData, getPrivilegesData, complaintAdd, complaintList, complaintDictList, complaintDetail, complaintSend, complaintTotalUnRead, getNoticeList, getUnreadNumNoticeList, readNumNotice, readNumAllNotice, deleteOddMsg, deleteMsg, uploadAvatar, updateMemberUserInfo, mapiMemberSetPhoneNumber, mapiMemberCaptchaSendAuthCode, mapiMemberAddDeliveryAddress, getTransRecord, withdrawRecords, getTransDetail, bettingRecord, getWalletProject, getSumProjectBetting, AgentList, AgentRegister, PromotionsApply, PromotionsGiftRecord, BonusCurrent, BonusDo, bonusWinRecord, RouletteDo, RouletteCurrent, RouletteWinRecord, GetAppUrl, GetVipShare, downLoadImg, VipSharLogList, ChangeNickname, getCustomerUrlList, DepositeDepositOrder, VerifySecQues */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getMyInfoData", function() { return getMyInfoData; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getGiftMoneyData", function() { return getGiftMoneyData; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getAllVipInfoData", function() { return getAllVipInfoData; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getAllVipEquityInfoData", function() { return getAllVipEquityInfoData; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getReceiveGiftData", function() { return getReceiveGiftData; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getPrivilegesData", function() { return getPrivilegesData; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "complaintAdd", function() { return complaintAdd; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "complaintList", function() { return complaintList; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "complaintDictList", function() { return complaintDictList; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "complaintDetail", function() { return complaintDetail; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "complaintSend", function() { return complaintSend; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "complaintTotalUnRead", function() { return complaintTotalUnRead; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getNoticeList", function() { return getNoticeList; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getUnreadNumNoticeList", function() { return getUnreadNumNoticeList; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "readNumNotice", function() { return readNumNotice; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "readNumAllNotice", function() { return readNumAllNotice; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "deleteOddMsg", function() { return deleteOddMsg; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "deleteMsg", function() { return deleteMsg; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "uploadAvatar", function() { return uploadAvatar; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "updateMemberUserInfo", function() { return updateMemberUserInfo; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "mapiMemberSetPhoneNumber", function() { return mapiMemberSetPhoneNumber; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "mapiMemberCaptchaSendAuthCode", function() { return mapiMemberCaptchaSendAuthCode; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "mapiMemberAddDeliveryAddress", function() { return mapiMemberAddDeliveryAddress; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getTransRecord", function() { return getTransRecord; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "withdrawRecords", function() { return withdrawRecords; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getTransDetail", function() { return getTransDetail; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "bettingRecord", function() { return bettingRecord; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getWalletProject", function() { return getWalletProject; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getSumProjectBetting", function() { return getSumProjectBetting; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AgentList", function() { return AgentList; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AgentRegister", function() { return AgentRegister; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "PromotionsApply", function() { return PromotionsApply; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "PromotionsGiftRecord", function() { return PromotionsGiftRecord; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "BonusCurrent", function() { return BonusCurrent; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "BonusDo", function() { return BonusDo; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "bonusWinRecord", function() { return bonusWinRecord; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "RouletteDo", function() { return RouletteDo; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "RouletteCurrent", function() { return RouletteCurrent; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "RouletteWinRecord", function() { return RouletteWinRecord; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "GetAppUrl", function() { return GetAppUrl; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "GetVipShare", function() { return GetVipShare; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "downLoadImg", function() { return downLoadImg; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "VipSharLogList", function() { return VipSharLogList; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ChangeNickname", function() { return ChangeNickname; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getCustomerUrlList", function() { return getCustomerUrlList; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "DepositeDepositOrder", function() { return DepositeDepositOrder; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "VerifySecQues", function() { return VerifySecQues; });
/* harmony import */ var _index__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./index */ "./src/api/index.js");
/* harmony import */ var _utils_request__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/utils/request */ "./src/utils/request.js");

// axios

function getMyInfoData(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].MyInfo,
    method: 'get',
    data
  });
}
function getGiftMoneyData(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].GiftMoney,
    method: 'get',
    data
  });
}
function getAllVipInfoData(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].AllVipInfo,
    method: 'get',
    data
  });
}
function getAllVipEquityInfoData(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].AllVipEquityInfo,
    method: 'get',
    data
  });
}
function getReceiveGiftData(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].ReceiveGift,
    method: 'post',
    data
  });
}
function getPrivilegesData(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].Privileges,
    method: 'get',
    data
  });
}
function complaintAdd(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].ComplaintAdd,
    method: 'post',
    data
  });
}
function complaintList(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].ComplaintList,
    method: 'post',
    data
  });
}
function complaintDictList(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].ComplaintDictList,
    method: 'get',
    data
  });
}
function complaintDetail(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].ComplaintDetail,
    method: 'post',
    data
  });
}
function complaintSend(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].ComplaintSend,
    method: 'post',
    data
  });
}
function complaintTotalUnRead(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].ComplaintTotalUnRead,
    method: 'get',
    data
  });
}
function getNoticeList(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].GetNoticeList,
    method: 'get',
    data
  });
}
function getUnreadNumNoticeList(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].GetUnreadNumNoticeList,
    method: 'get',
    data
  });
}
function readNumNotice(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].ReadNumNotice,
    method: 'PATCH',
    data
  });
}
function readNumAllNotice(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].ReadNumAllNotice,
    method: 'get',
    data
  });
}
function deleteOddMsg(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].DeleteOddMsg,
    method: 'delete',
    data
  });
}
function deleteMsg(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].DeleteMsg,
    method: 'get',
    data
  });
}
function uploadAvatar(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].UploadAvatar,
    method: 'post',
    data
  });
}
function updateMemberUserInfo(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].UpdateMemberUserInfo,
    method: 'post',
    data
  });
}
function mapiMemberSetPhoneNumber(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].MapiMemberSetPhoneNumber,
    method: 'post',
    data
  });
}
function mapiMemberCaptchaSendAuthCode(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].MapiMemberCaptchaSendAuthCode,
    method: 'get',
    data
  });
}
function mapiMemberAddDeliveryAddress(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].MapiMemberAddDeliveryAddress,
    method: 'post',
    data
  });
}
function getTransRecord(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].TransRecord,
    method: 'get',
    data
  });
}
function withdrawRecords(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].withdrawRecords,
    method: 'get',
    data
  });
}
function getTransDetail(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].MapiMyCenterTransDetail,
    method: 'get',
    data
  });
}
function bettingRecord(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].BettingRecord,
    method: 'post',
    data
  });
}
function getWalletProject(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].WalletProject,
    method: 'get',
    data
  });
}
function getSumProjectBetting(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].GetSumProjectBetting,
    method: 'post',
    data
  });
}
function AgentList(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].AgentList,
    method: 'post',
    data
  });
}
function AgentRegister(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].AgentRegister,
    method: 'post',
    data
  });
}
function PromotionsApply(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].PromotionsApply,
    method: 'post',
    data
  });
}
function PromotionsGiftRecord(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].PromotionsGiftRecord,
    method: 'post',
    data
  });
}
function BonusCurrent(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].BonusCurrent,
    method: 'get',
    data
  });
}
function BonusDo(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].BonusDo,
    method: 'post',
    data
  });
}
function bonusWinRecord(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].BonusWinRecord,
    method: 'get',
    data
  });
}
function RouletteDo(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].RouletteDo,
    method: 'post',
    data
  });
}
function RouletteCurrent(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].RouletteCurrent,
    method: 'get',
    data
  });
}
function RouletteWinRecord(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].RouletteWinRecord,
    method: 'get',
    data
  });
}
function GetAppUrl(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].GetAppUrl,
    method: 'get',
    data
  });
}
function GetVipShare(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].GetVipShare,
    method: 'get',
    data
  });
}
function downLoadImg(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].downLoadImg,
    method: 'post',
    data
  });
}
function VipSharLogList(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].VipSharLogList,
    method: 'post',
    data
  });
}
function ChangeNickname(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].ChangeNickname,
    method: 'post',
    data
  });
}
function getCustomerUrlList(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].CustomerUrlList,
    method: 'get',
    data
  });
}
function DepositeDepositOrder(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].DepositeDepositOrder,
    method: 'get',
    data
  });
}
function VerifySecQues(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_1__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_0__["default"].VerifySecQues,
    method: 'post',
    data
  });
}

/***/ }),

/***/ "./src/api/user.js":
/*!*************************!*\
  !*** ./src/api/user.js ***!
  \*************************/
/*! exports provided: login, getUserInfo, getUserName, uploadChatImage, getChatList, getCustomerService, getHistoryList, getChatInfo */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "login", function() { return login; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getUserInfo", function() { return getUserInfo; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getUserName", function() { return getUserName; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "uploadChatImage", function() { return uploadChatImage; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getChatList", function() { return getChatList; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getCustomerService", function() { return getCustomerService; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getHistoryList", function() { return getHistoryList; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getChatInfo", function() { return getChatInfo; });
/* harmony import */ var _config_env_production__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../config/env.production */ "./src/config/env.production.js");
/* harmony import */ var _config_env_production__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_config_env_production__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _index__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./index */ "./src/api/index.js");
/* harmony import */ var _utils_request__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/utils/request */ "./src/utils/request.js");
/* harmony import */ var _config__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/config */ "./src/config/index.js");
/* harmony import */ var _config__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_config__WEBPACK_IMPORTED_MODULE_3__);


// axios


// 登录
function login(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_2__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_1__["default"].Login,
    method: 'post',
    data
  });
}

// 用户信息 post 方法
function getUserInfo(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_2__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_1__["default"].UserInfo,
    method: 'post',
    data,
    hideloading: true
  });
}

// 用户名称 get 方法
function getUserName(params) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_2__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_1__["default"].UserName,
    method: 'get',
    params,
    hideloading: true
  });
}

// 聊天系统上传图片接口
function uploadChatImage(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_2__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_1__["default"].uploadChatImage,
    method: 'post',
    data
  });
}

// 获取客服列表
function getChatList(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_2__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_1__["default"].getChatList,
    method: 'post',
    data
  });
}

// 获取客服列表
function getCustomerService(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_2__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_1__["default"].getCustomerService,
    method: 'get',
    params: data,
    baseURL: `${_config__WEBPACK_IMPORTED_MODULE_3__["customApiUrl"]}`
  });
}

// 获取聊天记录
function getHistoryList(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_2__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_1__["default"].getHistoryList,
    method: 'post',
    data,
    baseURL: `${_config__WEBPACK_IMPORTED_MODULE_3__["customApiUrl"]}`
  });
}

// 获取聊天信息
function getChatInfo(data) {
  return Object(_utils_request__WEBPACK_IMPORTED_MODULE_2__["default"])({
    url: _index__WEBPACK_IMPORTED_MODULE_1__["default"].getChatInfo,
    method: 'post',
    data,
    baseURL: `${_config__WEBPACK_IMPORTED_MODULE_3__["customApiUrl"]}`
  });
}

/***/ }),

/***/ "./src/assets/img/defaultavatar.png":
/*!******************************************!*\
  !*** ./src/assets/img/defaultavatar.png ***!
  \******************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/defaultavatar.f53af6b0.png";

/***/ }),

/***/ "./src/assets/img/file-icon.png":
/*!**************************************!*\
  !*** ./src/assets/img/file-icon.png ***!
  \**************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = "data:image/png;base64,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"

/***/ }),

/***/ "./src/assets/img/image-icon.png":
/*!***************************************!*\
  !*** ./src/assets/img/image-icon.png ***!
  \***************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAAAAXNSR0IArs4c6QAABdxJREFUeF7tnVua2yAMhZ2VTWdl7ays6crayg0pcXwBJIEkTl466cdF6PyIm3FuS93n27Is37Ms9B2f8R64P0z49fj3R6lJt8KEVGAufGE2JBvoga+/dV+CcAUAhB+ooFDVpyCcAfBzWRaEeCEVBhdDQ8Tnng17AKRxHuIPVk2heoIgzRfW4vcA+K1QMYq04YG3SLAFAGHfhlCaVrxAkAOACZ+m222V/ZwY5gAg9NsSSduaVfsEAHq/trvtlb9GgQQAer89gXpYdCMA0Pt7uNpmHZ8AwKYwvay6EwBY+vVyt716AIA9TbpatAKACWBXn9uqTAKAqxNFWy2OZw2rAwMA/0AAAP8asloAAFju858ZAPjXkNUCAMByn//MAMC/hqwWAACW+/xnBgD+NWS1AACw3Oc/MwDwryGrBQCA5T7/mQGAfw1ZLQAALPf5zwwA/GvIagEAYLnPf+ZpAEh3FdM19fzuYn4/nv5+uf/mX+PTFoQHoPWyatH9+ABwhAWgVfitptFBCAkAiU9PK0t9IkMQDgCtiypRIQgFgJb4KZJEhCAMANJh/2j4iAZBGABYDamcLLy9KqUyv6XkLL9ZeSxcO/RvBTt8aZIlZQttCQEAqxGFjtomixIFWL6zEAF69/4EQpQoAAAaIwBli3CtzT0ArAYwxKesEYYBlv8sDAGsBgAA3u3u0QD0WvtH3hNgdaDZAYgwEQQAjGEgwq4gAAAA7R6YfQhABBB4RxB3Lc0KYe3srzmxDDQAwMjX1HHhZfInkp3VgUYPAeSBUUvBCOGf/OceAGrEiCgAAB574SyChPbTe0eBKOKHiQC9o4DW2J/fXUh/02ZT9e/5VcwOWB3YwhwgtbVXFNDq/SXH2lQ3fS5/z29GAJJjNH+gcqT4uaaSdoSJAMlBJT2pooM8k0o6Pa+/1V4pe8IBoBEJpJy9Ba9V/FSOhF0hAZCKBjQBIydrXBblip/ayD2RDA1APmGqmRtoCq8RoTj2hgdgO97S94/N7xqnHp5m2Ro9Xioqnc1fWs4mpgKgZfInmUcq7J/ZVDsvAACSCp+U1UP8lskhAOgAQK9Nqpa9AgCgDMAI8WsiAQBQBGCk+KUQAABFAFjOFbTrbK+AZaOlwyBBf4kUNeIZhTPDjyAAACJyvxZiTfzcuu1eAQAQBqDncq/V9BwCANDqxZ18HsTfTg4BgBAAnsTPIag5I3lzFSaB/1yiJT6F6vTCSyFOZYsBALrip0MpLcDYNMwOgJYwewc6FjaVMARkHugpfqrWHASzRgAtIUqPcs3sM8wIwGjxUzTQikBV84LZALAivhkIZgOAtWly0LVKw/5RzxwaCWYCQGPc5T7ROzwSzAKAZfGHQjADABohVqrnb4cFrTnK4cQwOgAa4pMztW4XU9ldIYgMgJb4Lc/uVy3NHok1hq1pdgK9i5+EUocgYgTQEp+73GuJAponlas90QCIJr76CiESAFHFV4UgCgBaM+dRYb/brmEEAGYRXyUSeAdgNvHFnyvwDoDFw53W2X5tPpEf1/YMgMYaWWuLt1bcmvSsTuAVAIj/H5HpANBY7nns+QmBqQDQEF/7cKcmnLeknQYALfF7He60iFuSZwoAIP4xCuEB0BLf2i5fSW/fSxMaAIh/jUVYACD+tfiUIiQAs27xlkn+miocABC/DoNQAED8OvHDDQEaW7xRZvtHaISJABrie97iLY0FIQCA+KVyv6dzD4DGcm+Gnm/mMKidXeQc7gF6HkAj/A5vGAwo8sAdABT5KWwiABBW2rKGfVEE0Np8KTMBqUZ6YAWAvZs0sgWom+WBWwJAYynGsgyZ1T2w7pDmLzpgbSiom4sKpD2wap8DgCgg7WK75T3PR7avOsGegF3RpCx72SXde9cNIJBytc1yXjTfAwDLQpvCca3a/YHqs7ddIRJwXW4n/+Hh2NXrzjAxtCNiqyWnD8RcAZAqBQit7h+Xr+hJqFIAchDo74/Hf9B8AZ/xHkg/TUOWkPD591Pr/gDNSakpZZbROQAAAABJRU5ErkJggg=="

/***/ }),

/***/ "./src/assets/img/lefticon-1.png":
/*!***************************************!*\
  !*** ./src/assets/img/lefticon-1.png ***!
  \***************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAB4AAAAwCAMAAAAxSDrWAAAAV1BMVEUAAAAHEyAHEyANGh4AEywIEyAAJCQHEyAIFCAAFCYHEx8JFCEGEyIIEyAHFCAIEyAHFB8HEyAKFiIHEyAIEyEIFCQHFCAIEyAJFCIKFSMOFSIKFB8HEyCTG8UWAAAAHHRSTlMA+uwSBZ4H9Y8M9nNTgK9fiuAy71sg2clySSUZmHCDuwAAAH1JREFUOMvtzEkSgzAMRFHZEcYJdsDMg+9/TkBrWnsKevurH13uE7vUMxGohck5Daj+TT7W4u+xcdCq7VmRTWDtG1S5vqPsVNk9Q6YIZVmXzwVQKUn2X5Bre+ZfA7qrSuke3DmWqs/V6z/Bj8if5W9X1TctkeJPG8G+FF7OO5yMHBv8QHnaAAAAAElFTkSuQmCC"

/***/ }),

/***/ "./src/assets/img/serviddepng.png":
/*!****************************************!*\
  !*** ./src/assets/img/serviddepng.png ***!
  \****************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/img/serviddepng.17276001.png";

/***/ }),

/***/ "./src/utils/socket.js":
/*!*****************************!*\
  !*** ./src/utils/socket.js ***!
  \*****************************/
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
/* harmony import */ var _config__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/config */ "./src/config/index.js");
/* harmony import */ var _config__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_config__WEBPACK_IMPORTED_MODULE_3__);



/**
 * WebSocket 工具类
 * 用于处理WebSocket连接、消息发送和接收
 */

class WebSocketService {
  constructor() {
    this.socket = null;
    this.isConnected = false;
    this.messageHandlers = [];
    this.systemHandlers = [];
    this.statusHandlers = [];
    this.pendingMessages = new Map();
    this.baseUrl = _config__WEBPACK_IMPORTED_MODULE_3__["wsurl"] || 'wss://customerapi.zztphtzy.com/websocket';
    this.reconnectAttempts = 0;
    this.maxReconnectAttempts = 5;
    this.reconnectTimeout = null;

    // 消息类型常量
    this.MESSAGE_TYPES = {
      TEXT: 1,
      // 文本消息
      IMAGE: 2,
      // 图片消息
      SYSTEM: 3,
      // 系统消息
      FILE: 4,
      // 文件消息
      VOICE: 5 // 语音消息
    };
  }

  /**
   * 连接到WebSocket服务器
   * @param {String} token - 用户令牌
   * @param {Boolean} autoReconnect - 是否自动重连
   * @returns {Promise} - 连接成功或失败的Promise
   */
  connect(token, autoReconnect = true) {
    return new Promise((resolve, reject) => {
      try {
        const url = `${this.baseUrl}?token=${token}`;
        this.socket = new WebSocket(url);
        this.socket.onopen = () => {
          console.log('WebSocket connected successfully');
          this.isConnected = true;
          this.reconnectAttempts = 0;
          this._notifySystem('connect');
          resolve();
        };
        this.socket.onclose = event => {
          console.log('WebSocket disconnected', event);
          this.isConnected = false;
          this._notifySystem('disconnect');

          // 自动重连逻辑
          if (autoReconnect && this.reconnectAttempts < this.maxReconnectAttempts) {
            this.reconnectTimeout = setTimeout(() => {
              this.reconnectAttempts++;
              console.log(`Attempting to reconnect (${this.reconnectAttempts}/${this.maxReconnectAttempts})`);
              this.connect(token, autoReconnect).catch(err => {
                console.error('Reconnection failed:', err);
              });
            }, 3000);
          }
        };
        this.socket.onerror = error => {
          console.error('WebSocket connection error:', error);
          this._notifySystem('error', error);
          reject(error);
        };
        this.socket.onmessage = event => {
          console.log('WebSocket message received:', event.data);
          try {
            const data = JSON.parse(event.data);

            // 处理发送消息的成功响应
            if (data.event === 'send_talk' && data.status === 'success' && data.data) {
              try {
                // 尝试解析嵌套的data字符串
                const innerData = JSON.parse(data.data);
                this._notifyMessageHandlers({
                  event: data.event,
                  status: data.status,
                  data: innerData
                });
              } catch (parseError) {
                // 如果data不是JSON字符串，直接传递原始数据
                this._notifyMessageHandlers(data);
              }
            } else {
              // 处理其他类型的消息
              this._notifyMessageHandlers(data);
            }
          } catch (e) {
            // 处理非JSON消息
            console.error('Error parsing WebSocket message:', e);
            this._notifyMessageHandlers({
              msg: event.data
            });
          }
        };
      } catch (error) {
        console.error('WebSocket initialization error:', error);
        this._notifySystem('error', error);
        reject(error);
      }
    });
  }

  /**
   * 发送消息到服务器
   * @param {String|Object} message - 要发送的消息内容，可以是文本或对象
   * @param {String} receiverAccount - 接收者账号
   * @param {Number} type - 消息类型，默认为1(文本)
   * @param {String} messageId - 可选的消息ID，用于跟踪消息状态
   * @returns {Boolean} - 发送是否成功
   */
  sendMessage(message, receiverAccount = 'service', type = 1, messageId = null, senderAccount) {
    if (!this.isConnected || !this.socket) {
      console.error('Cannot send message: WebSocket is not connected');
      return false;
    }

    // 生成唯一的消息ID，如果没有提供
    const msgId = messageId || Date.now().toString();
    try {
      let messageContent = message;

      // 处理不同类型的消息
      if (type !== this.MESSAGE_TYPES.TEXT && typeof message === 'object') {
        // 对于非文本类型的消息，保持对象格式
        messageContent = message;
      } else if (typeof message !== 'string') {
        // 如果是文本类型但不是字符串，转换为字符串
        messageContent = String(message);
      }
      const messageData = {
        event: 'send_talk',
        data: {
          senderAccount: senderAccount.toString(),
          type: type.toString(),
          msg: messageContent.toString(),
          receiverAccount: receiverAccount.toString(),
          messageId: msgId.toString()
        }
      };

      // 记录待处理消息
      this.pendingMessages.set(msgId, {
        content: messageContent,
        type: type,
        timestamp: Date.now(),
        status: 'sending'
      });
      this.socket.send(JSON.stringify(messageData));
      return true;
    } catch (error) {
      console.error('Error sending message:', error);

      // 更新消息状态为失败
      if (this.pendingMessages.has(msgId)) {
        const message = this.pendingMessages.get(msgId);
        message.status = 'failed';
        this._notifyStatusHandlers(msgId, 'failed');
      }
      return false;
    }
  }

  /**
   * 发送图片消息
   * @param {String} imageUrl - 图片URL或Base64数据
   * @param {String} receiverAccount - 接收者账号
   * @param {String} messageId - 可选的消息ID
   * @returns {Boolean} - 发送是否成功
   */
  sendImageMessage(imageUrl, receiverAccount = 'service', messageId = null) {
    return this.sendMessage(imageUrl, receiverAccount, this.MESSAGE_TYPES.IMAGE, messageId);
  }

  /**
   * 发送文件消息
   * @param {Object} fileInfo - 文件信息对象，包含url、name、size等
   * @param {String} receiverAccount - 接收者账号
   * @param {String} messageId - 可选的消息ID
   * @returns {Boolean} - 发送是否成功
   */
  sendFileMessage(fileInfo, receiverAccount = 'service', messageId = null) {
    return this.sendMessage(fileInfo, receiverAccount, this.MESSAGE_TYPES.FILE, messageId);
  }

  /**
   * 断开WebSocket连接
   */
  disconnect() {
    if (this.reconnectTimeout) {
      clearTimeout(this.reconnectTimeout);
      this.reconnectTimeout = null;
    }

    // 重置重连尝试次数，确保不会重连
    this.reconnectAttempts = this.maxReconnectAttempts;
    if (this.socket) {
      this.socket.close();
      this.socket = null;
      this.isConnected = false;
    }
  }

  /**
   * 添加消息处理器
   * @param {Function} handler - 消息处理回调函数
   */
  addMessageHandler(handler) {
    if (typeof handler === 'function' && !this.messageHandlers.includes(handler)) {
      this.messageHandlers.push(handler);
    }
  }

  /**
   * 移除消息处理器
   * @param {Function} handler - 要移除的消息处理回调函数
   */
  removeMessageHandler(handler) {
    const index = this.messageHandlers.indexOf(handler);
    if (index !== -1) {
      this.messageHandlers.splice(index, 1);
    }
  }

  /**
   * 添加系统事件处理器
   * @param {Function} handler - 系统事件处理回调函数
   */
  addSystemHandler(handler) {
    if (typeof handler === 'function' && !this.systemHandlers.includes(handler)) {
      this.systemHandlers.push(handler);
    }
  }

  /**
   * 移除系统事件处理器
   * @param {Function} handler - 要移除的系统事件处理回调函数
   */
  removeSystemHandler(handler) {
    const index = this.systemHandlers.indexOf(handler);
    if (index !== -1) {
      this.systemHandlers.splice(index, 1);
    }
  }

  /**
   * 添加消息状态处理器
   * @param {Function} handler - 消息状态处理回调函数
   */
  addStatusHandler(handler) {
    if (typeof handler === 'function' && !this.statusHandlers.includes(handler)) {
      this.statusHandlers.push(handler);
    }
  }

  /**
   * 移除消息状态处理器
   * @param {Function} handler - 要移除的消息状态处理回调函数
   */
  removeStatusHandler(handler) {
    const index = this.statusHandlers.indexOf(handler);
    if (index !== -1) {
      this.statusHandlers.splice(index, 1);
    }
  }

  /**
   * 获取当前WebSocket连接状态
   * @returns {Boolean} - 是否已连接
   */
  isSocketConnected() {
    return this.isConnected;
  }

  /**
   * 通知所有消息处理器
   * @param {Object} data - 收到的消息数据
   * @private
   */
  _notifyMessageHandlers(data) {
    // 如果event是event_login，这是系统连接成功的消息，不处理
    if (data && data.event === 'event_login') {
      console.log('Connection successful event_login received, not processing');
      return;
    }

    // 检查是否是已发送消息的状态更新
    if (data.event === 'send_talk' && data.status === 'success' && data.data) {
      try {
        // 尝试解析data字段
        let innerData;
        if (typeof data.data === 'string') {
          innerData = JSON.parse(data.data);
        } else {
          innerData = data.data;
        }

        // 查找消息ID并更新状态
        if (innerData.messageId && this.pendingMessages.has(innerData.messageId)) {
          const message = this.pendingMessages.get(innerData.messageId);
          message.status = 'sent';
          this._notifyStatusHandlers(innerData.messageId, 'sent');
        }
      } catch (e) {
        console.error('Error processing message status update:', e);
      }
    }

    // 处理接收到的消息
    if (data.event === 'recive_talk' && data.data) {
      // 处理接收到的消息，包括可能的图片和文件类型
      let messageData;
      try {
        if (typeof data.data === 'string') {
          messageData = JSON.parse(data.data);
        } else {
          messageData = data.data;
        }

        // 根据消息类型进行特殊处理
        if (messageData.type === this.MESSAGE_TYPES.IMAGE) {
          console.log('Received image message:', messageData);
        } else if (messageData.type === this.MESSAGE_TYPES.FILE) {
          console.log('Received file message:', messageData);
        } else if (messageData.type === this.MESSAGE_TYPES.TEXT) {
          console.log('Received file message:', messageData);
        }
      } catch (e) {
        console.error('Error processing received message:', e);
      }
    }

    // 通知所有消息处理器
    this.messageHandlers.forEach(handler => {
      try {
        handler(data);
      } catch (error) {
        console.error('Error in message handler:', error);
      }
    });
  }

  /**
   * 通知所有系统事件处理器
   * @param {String} event - 事件类型
   * @param {Object} data - 事件相关数据
   * @private
   */
  _notifySystem(event, data = null) {
    this.systemHandlers.forEach(handler => {
      try {
        handler(event, data);
      } catch (error) {
        console.error('Error in system handler:', error);
      }
    });
  }

  /**
   * 通知所有状态处理器
   * @param {String} messageId - 消息ID
   * @param {String} status - 消息状态
   * @private
   */
  _notifyStatusHandlers(messageId, status) {
    this.statusHandlers.forEach(handler => {
      try {
        handler(messageId, status);
      } catch (error) {
        console.error('Error in status handler:', error);
      }
    });
  }

  /**
   * 获取用户令牌
   * @returns {String} - 用户令牌
   * @private
   */
  _getToken() {
    // 在实际应用中，可以从存储中获取令牌
    return localStorage.getItem('token') || '';
  }
}

// 创建单例实例
const socketService = new WebSocketService();
/* harmony default export */ __webpack_exports__["default"] = (socketService);

/***/ }),

/***/ "./src/views/setting/serviceChat.vue":
/*!*******************************************!*\
  !*** ./src/views/setting/serviceChat.vue ***!
  \*******************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _serviceChat_vue_vue_type_template_id_ffc18d78_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./serviceChat.vue?vue&type=template&id=ffc18d78&scoped=true */ "./src/views/setting/serviceChat.vue?vue&type=template&id=ffc18d78&scoped=true");
/* harmony import */ var _serviceChat_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./serviceChat.vue?vue&type=script&lang=js */ "./src/views/setting/serviceChat.vue?vue&type=script&lang=js");
/* empty/unused harmony star reexport *//* harmony import */ var _serviceChat_vue_vue_type_style_index_0_id_ffc18d78_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./serviceChat.vue?vue&type=style&index=0&id=ffc18d78&lang=scss&scoped=true */ "./src/views/setting/serviceChat.vue?vue&type=style&index=0&id=ffc18d78&lang=scss&scoped=true");
/* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");






/* normalize component */

var component = Object(_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__["default"])(
  _serviceChat_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"],
  _serviceChat_vue_vue_type_template_id_ffc18d78_scoped_true__WEBPACK_IMPORTED_MODULE_0__["render"],
  _serviceChat_vue_vue_type_template_id_ffc18d78_scoped_true__WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  "ffc18d78",
  null
  
)

/* hot reload */
if (false) { var api; }
component.options.__file = "src/views/setting/serviceChat.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ "./src/views/setting/serviceChat.vue?vue&type=script&lang=js":
/*!*******************************************************************!*\
  !*** ./src/views/setting/serviceChat.vue?vue&type=script&lang=js ***!
  \*******************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_serviceChat_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/cache-loader/dist/cjs.js??ref--13-0!../../../node_modules/babel-loader/lib!../../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../../node_modules/vue-loader/lib??vue-loader-options!./serviceChat.vue?vue&type=script&lang=js */ "./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/views/setting/serviceChat.vue?vue&type=script&lang=js");
/* empty/unused harmony star reexport */ /* harmony default export */ __webpack_exports__["default"] = (_node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_serviceChat_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ }),

/***/ "./src/views/setting/serviceChat.vue?vue&type=style&index=0&id=ffc18d78&lang=scss&scoped=true":
/*!****************************************************************************************************!*\
  !*** ./src/views/setting/serviceChat.vue?vue&type=style&index=0&id=ffc18d78&lang=scss&scoped=true ***!
  \****************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_serviceChat_vue_vue_type_style_index_0_id_ffc18d78_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/vue-style-loader??ref--9-oneOf-1-0!../../../node_modules/css-loader/dist/cjs.js??ref--9-oneOf-1-1!../../../node_modules/vue-loader/lib/loaders/stylePostLoader.js!../../../node_modules/postcss-loader/src??ref--9-oneOf-1-2!../../../node_modules/sass-loader/dist/cjs.js??ref--9-oneOf-1-3!../../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../../node_modules/vue-loader/lib??vue-loader-options!./serviceChat.vue?vue&type=style&index=0&id=ffc18d78&lang=scss&scoped=true */ "./node_modules/vue-style-loader/index.js?!./node_modules/css-loader/dist/cjs.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/sass-loader/dist/cjs.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/views/setting/serviceChat.vue?vue&type=style&index=0&id=ffc18d78&lang=scss&scoped=true");
/* harmony import */ var _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_serviceChat_vue_vue_type_style_index_0_id_ffc18d78_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_serviceChat_vue_vue_type_style_index_0_id_ffc18d78_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_serviceChat_vue_vue_type_style_index_0_id_ffc18d78_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _node_modules_vue_style_loader_index_js_ref_9_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_9_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_9_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_9_oneOf_1_3_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_serviceChat_vue_vue_type_style_index_0_id_ffc18d78_lang_scss_scoped_true__WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));


/***/ }),

/***/ "./src/views/setting/serviceChat.vue?vue&type=template&id=ffc18d78&scoped=true":
/*!*************************************************************************************!*\
  !*** ./src/views/setting/serviceChat.vue?vue&type=template&id=ffc18d78&scoped=true ***!
  \*************************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_cache_loader_dist_cjs_js_cacheDirectory_node_modules_cache_vue_loader_cacheIdentifier_caf44c8e_vue_loader_template_node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_serviceChat_vue_vue_type_template_id_ffc18d78_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/cache-loader/dist/cjs.js?{"cacheDirectory":"node_modules/.cache/vue-loader","cacheIdentifier":"caf44c8e-vue-loader-template"}!../../../node_modules/cache-loader/dist/cjs.js??ref--13-0!../../../node_modules/babel-loader/lib!../../../node_modules/vue-loader/lib/loaders/templateLoader.js??ref--6!../../../node_modules/cache-loader/dist/cjs.js??ref--1-0!../../../node_modules/vue-loader/lib??vue-loader-options!./serviceChat.vue?vue&type=template&id=ffc18d78&scoped=true */ "./node_modules/cache-loader/dist/cjs.js?{\"cacheDirectory\":\"node_modules/.cache/vue-loader\",\"cacheIdentifier\":\"caf44c8e-vue-loader-template\"}!./node_modules/cache-loader/dist/cjs.js?!./node_modules/babel-loader/lib/index.js!./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/cache-loader/dist/cjs.js?!./node_modules/vue-loader/lib/index.js?!./src/views/setting/serviceChat.vue?vue&type=template&id=ffc18d78&scoped=true");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _node_modules_cache_loader_dist_cjs_js_cacheDirectory_node_modules_cache_vue_loader_cacheIdentifier_caf44c8e_vue_loader_template_node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_serviceChat_vue_vue_type_template_id_ffc18d78_scoped_true__WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _node_modules_cache_loader_dist_cjs_js_cacheDirectory_node_modules_cache_vue_loader_cacheIdentifier_caf44c8e_vue_loader_template_node_modules_cache_loader_dist_cjs_js_ref_13_0_node_modules_babel_loader_lib_index_js_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_cache_loader_dist_cjs_js_ref_1_0_node_modules_vue_loader_lib_index_js_vue_loader_options_serviceChat_vue_vue_type_template_id_ffc18d78_scoped_true__WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });



/***/ })

}]);
//# sourceMappingURL=16.undefined.1767527922963.js.map