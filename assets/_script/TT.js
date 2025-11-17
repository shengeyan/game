var cc__awaiter = __awaiter;
var cc__generator = __generator;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.TT = undefined;
var $9GameConfig = require("GameConfig");
var $9GameData = require("GameData");
var $9GameUser = require("GameUser");
var $9GameEvent = require("GameEvent");
var $9GameDataManager = require("GameDataManager");
var $9AudioManager = require("AudioManager");
var $9SysData = require("SysData");
var $9EventManager = require("EventManager");
var $9SysEvent = require("SysEvent");
var $9ToastManager = require("ToastManager");
var $9HttpUtils = require("HttpUtils");
var $9TimeUtils = require("TimeUtils");
var $9PlatformConfig = require("PlatformConfig");
var $9PlatformManager = require("PlatformManager");
var $9TTBanner = require("TTBanner");
var $9TTInterstitial = require("TTInterstitial");
var $9TTRecorder = require("TTRecorder");
var $9TTRewardVideo = require("TTRewardVideo");
var _0x369203 = window.tt;
var exp_TT = function () {
  function _ctor() {
    this.platformConfig = null;
    this.launchOptions = null;
    this.systemInfo = null;
    this.startTime = 0;
    this.networkType = null;
    this.cloud = null;
    this.collection = null;
    this.openid = null;
    this.canCreateCloud = false;
    this._liveRoomScene = ["103010", "023010"];
    this._pushCarScene = ["023040", "103040"];
    this._issuerScene = ["023002", "023001", "103001", "103002"];
    this._desktop = "021020";
    console.log("抖音小游戏");
    this.openid = $9GameUser.GameUser.getInstance().openid;
  }
  _ctor.prototype.setClipboardData = function (p0) {
    console.log("setClipboardData=>>>>>>>>>>>>>>>>>>>>>>");
    _0x369203.setClipboardData({
      data: p0,
      success() {
        $9ToastManager.ToastManager.getInstance().show("已复制到剪切板");
        console.log("setClipboardData调用成功");
      },
      fail() {
        console.log("setClipboardData调用失败");
      }
    });
  };
  _ctor.prototype.getClipboardData = function () {
    _0x369203.getClipboardData({
      success(p0) {
        console.log("" + p0.data);
      },
      fail() {
        console.log("getClipboardData调用失败");
      }
    });
  };
  _ctor.prototype.addCommonUse = function () {};
  _ctor.prototype.addShortcut = function () {
    _0x369203.addShortcut({
      success() {
        $9ToastManager.ToastManager.getInstance().show("添加桌面成功！");
        $9GameData.GameData.isAddDesktop = true;
        $9EventManager.EventManager.getInstance().postEvent($9GameEvent.GameEvent.EVENT_ADD_DESKTOP);
      },
      fail(p0) {
        console.error(p0);
        $9ToastManager.ToastManager.getInstance().show("添加桌面失败，请稍后再试！");
      }
    });
  };
  _ctor.prototype._getBannerId = function (p0) {
    undefined === p0 && (p0 = 0);
    return this.platformConfig.adConfig.banner[p0];
  };
  _ctor.prototype.bannerCreate = function (p0, p1) {
    undefined === p0 && (p0 = 0);
    $9TTBanner.TTBanner.getInstance().create(this._getBannerId(p0), p1);
  };
  _ctor.prototype.bannerDestroy = function (p0) {
    undefined === p0 && (p0 = 0);
    $9TTBanner.TTBanner.getInstance().destroy(this._getBannerId(p0));
  };
  _ctor.prototype.bannerHide = function (p0) {
    undefined === p0 && (p0 = 0);
    $9TTBanner.TTBanner.getInstance().hide(this._getBannerId(p0));
  };
  _ctor.prototype.bannerRefreshAD = function (p0, p1) {
    undefined === p0 && (p0 = 0);
    $9TTBanner.TTBanner.getInstance().refreshAD(this._getBannerId(p0), p1);
  };
  _ctor.prototype.bannerShow = function (p0, p1) {
    undefined === p0 && (p0 = 0);
    $9TTBanner.TTBanner.getInstance().show(this._getBannerId(p0), p1);
  };
  _ctor.prototype.bannerTempHide = function () {
    $9TTBanner.TTBanner.getInstance().tempHide();
  };
  _ctor.prototype.bannerTempShow = function () {
    $9TTBanner.TTBanner.getInstance().tempShow();
  };
  _ctor.prototype.checkSession = function (p0) {
    var _dos = this;
    _0x369203.checkSession({
      success() {
        console.log("session 未过期", _dos.openid);
        if ("" == _dos.openid) {
          _dos._ttLogin(p0);
        } else {
          p0(true);
        }
      },
      fail() {
        console.log("session 已过期，需要重新登录");
        _dos._ttLogin(p0);
      }
    });
  };
  _ctor.prototype._ttLogin = function (p0) {
    var _dxB = this;
    _0x369203.login({
      success(p1) {
        var _dzi = $9GameUser.GameUser.getInstance();
        console.log("登录成功", p1);
        if ("" != _dzi.openid && _dzi.sendLoginEvent) {
          p0(true);
        } else {
          $9HttpUtils.HttpUtils.doPost($9GameConfig.GameConfig.adminUrlBase + "v1/dygame/login", null, {
            appkey: _dxB.platformConfig.appKey,
            code: p1.code,
            anonymous_code: p1.anonymousCode
          }, true, function (p2, p3) {
            _dzi.sendLoginEvent = true;
            console.log("_ttLogin", p3);
            if (p2) {
              _dxB.openid = p3.data.openid;
              _dzi.openid = p3.data.openid;
              _dzi.unionId = p3.data.unionid;
              $9GameDataManager.GameDataManager.recoveryData(true);
            }
            var _dQE = null;
            $9GameData.GameData.shareLevelId && (_dQE = {
              shareId: $9GameData.GameData.shareLevelId
            });
            _dxB.sendEvent($9SysEvent.SysEvent.EVENT_SYS_YK_APP_LOGIN, _dQE);
            p0(true);
          });
        }
      },
      fail(p1) {
        console.log("登录失败", p1);
        p0(false);
      }
    });
  };
  _ctor.prototype.getStorageSync = function (p0) {
    try {
      return _0x369203.getStorageSync(p0);
    } catch (_0x338a90) {
      console.log("getStorageSync调用失败");
      return null;
    }
  };
  _ctor.prototype.checkCommonUse = function () {
    _0x369203.checkScene && _0x369203.checkScene({
      scene: "sidebar",
      success(p0) {
        console.log("check scene success: ", p0.isExist);
      },
      fail(p0) {
        console.log("check scene fail:", p0);
      }
    });
    _0x369203.checkShortcut({
      success(p0) {
        console.log("检查快捷方式", p0.status);
        $9GameData.GameData.isAddDesktop = p0.status.exist;
      },
      fail(p0) {
        console.log("检查快捷方式失败", p0.errMsg);
      }
    });
  };
  _ctor.prototype.init = function () {
    console.log("抖音小游戏 init");
    $9TTRecorder.TTRecorder.getInstance().initGameRecorderManager();
    this._initParam();
    this._initNetworkType();
    this._initLaunchOptions();
    this._initPushCar();
    this._checkSidebar();
    this._initEvent();
    this.checkCommonUse();
    this.updateVersion();
    this._login();
  };
  _ctor.prototype._getSavedFileList = function () {
    console.info("_getSavedFileList >>>>>>>>>>>");
    _0x369203.getFileSystemManager().getSavedFileList({
      success(p0) {
        console.log("_getSavedFileList success: ", p0);
        p0.fileList.forEach(function (p1) {
          console.log(p1.filePath, p1.createTime, p1.size);
        });
      },
      fail(p0) {
        console.log("_getSavedFileList fail: ", p0.errMsg);
      }
    });
  };
  _ctor.prototype._initParam = function () {
    this.platformConfig = $9GameConfig.GameConfig.platformConfig[$9PlatformConfig.PlatformType.TTMiniGame];
    this.launchOptions = _0x369203.getLaunchOptionsSync();
    this.systemInfo = _0x369203.getSystemInfoSync();
    $9GameData.GameData.safeAreaY = this.systemInfo.safeArea.top;
    console.log("launchOptions: ", this.launchOptions);
    console.log("systemInfo: ", this.systemInfo);
  };
  _ctor.prototype._initNetworkType = function () {
    var _eSe = this;
    return new Promise(function (p0) {
      _0x369203.getNetworkType({
        success(p1) {
          console.log("networkType =====>>>>> " + p1.networkType);
          _eSe.networkType = p1.networkType;
          if ("none" == _eSe.networkType) {
            $9ToastManager.ToastManager.getInstance().show("网络异常，请检查网络!");
            p0(false);
          } else {
            p0(true);
          }
        },
        fail(p1) {
          console.log("getNetworkType调用失败", p1);
          p0(false);
        }
      });
    });
  };
  _ctor.prototype._initLaunchOptions = function () {
    var _fga = this.launchOptions.query;
    if (null != _fga) {
      if ("" == $9GameUser.GameUser.getInstance().clickId) {
        var _fiP = _fga.clickid;
        null != _fiP && "" != _fiP && ($9GameUser.GameUser.getInstance().clickId = _fiP);
      }
      if ("" == $9GameUser.GameUser.getInstance().projectId) {
        var _fng = _fga.projectid;
        null != _fng && "" != _fng && ($9GameUser.GameUser.getInstance().projectId = _fng);
      }
      if ("" == $9GameUser.GameUser.getInstance().promotionId) {
        var _frD = _fga.promotionid;
        null != _frD && "" != _frD && ($9GameUser.GameUser.getInstance().promotionId = _frD);
      }
      _fga.shareLevelId && ($9GameData.GameData.shareLevelId = _fga.shareLevelId.toString());
    }
    "" == $9GameUser.GameUser.getInstance().sceneId && ($9GameUser.GameUser.getInstance().sceneId = this.launchOptions.scene);
    this._liveRoomScene.indexOf(this.launchOptions.scene);
    this._issuerScene.indexOf(this.launchOptions.scene) >= 0 && ($9GameData.GameData.issuerComeIn = true);
    this.launchOptions.scene == this._desktop && ($9GameData.GameData.isDesktopEnter = true);
    this._initFeedGame();
  };
  _ctor.prototype._initFeedGame = function () {
    var _fGh = this.launchOptions.query;
    this.launchOptions.scene.indexOf("3041") > -1 && _fGh && _fGh.feed_game_scene && ($9GameData.GameData.isFeedGameComeIn = 3 == _fGh.feed_game_scene);
  };
  _ctor.prototype._initPushCar = function () {};
  _ctor.prototype._checkSidebar = function () {
    _0x369203.checkScene && _0x369203.checkScene({
      scene: "sidebar",
      success(p0) {
        console.log("check scene success: ", p0.isExist);
        $9GameData.GameData.isSidebarCardScene = p0.isExist;
      },
      fail(p0) {
        console.log("check scene fail:", p0);
      }
    });
  };
  _ctor.prototype._initEvent = function () {
    var _fUA = this;
    _0x369203.onShow(function (p0) {
      console.log("onShow", p0.query, $9SysData.SysData.getInstance().playRewardVideoAd);
      $9AudioManager.AudioManager.getInstance().resumeAll();
      $9GameData.GameData.isLaunchFromTTSidebarCard = "homepage" === p0.launch_from && "sidebar_card" === p0.location;
      $9SysData.SysData.getInstance().playRewardVideoAd || (_fUA.startTime = new Date().getTime());
      $9SysData.SysData.getInstance().playRewardVideoAd = false;
      $9EventManager.EventManager.getInstance().postEvent($9SysEvent.SysEvent.EVENT_SYS_GAME_SHOW);
    });
    _0x369203.onHide(function (p0) {
      console.log("onHide", p0.query, $9SysData.SysData.getInstance().playRewardVideoAd, _fUA.startTime);
      $9AudioManager.AudioManager.getInstance().pauseAll();
      !$9SysData.SysData.getInstance().playRewardVideoAd && _fUA.startTime > 0 && _fUA.sendEvent($9SysEvent.SysEvent.EVENT_SYS_YK_APP_DURATION, null, Math.floor((new Date().getTime() - _fUA.startTime) / 1e3));
      $9EventManager.EventManager.getInstance().postEvent($9SysEvent.SysEvent.EVENT_SYS_GAME_HIDE);
    });
    _0x369203.onKeyboardConfirm(function (p0) {
      console.log("键盘输入的当前值", p0.value);
      $9EventManager.EventManager.getInstance().postEvent($9GameEvent.GameEvent.EVENT_GAME_SET_EDIT_BOX, p0.value);
    });
  };
  _ctor.prototype._getInitCloudStorage = function () {
    return cc__awaiter(this, undefined, undefined, function () {
      var _gyK;
      var _gzg;
      return cc__generator(this, function (p0) {
        switch (p0.label) {
          case 0:
            console.info("tt getCloudStorage =====>>>>>");
            if ($9GameConfig.GameConfig.canCreateCloud && null != this.cloud) {
              return [4, this.cloud.get()];
            } else {
              return [2];
            }
          case 1:
            _gyK = p0.sent();
            console.info("tt getCloudStorage res =====>>>>> ", _gyK);
            $9GameUser.GameUser.getInstance().cloudStorage = true;
            if (_gyK.data && _gyK.data.length > 0) {
              _gzg = _gyK.data[0];
              $9GameUser.GameUser.getInstance().uuid = _gzg.uuid;
              $9GameUser.GameUser.getInstance().installTime = _gzg.installTime;
              $9GameUser.GameUser.getInstance().openid = _gzg.openid;
              $9GameUser.GameUser.getInstance().unionId = _gzg.unionId;
              $9GameUser.GameUser.getInstance().clickId = _gzg.clickId;
              $9GameUser.GameUser.getInstance().projectId = _gzg.projectId;
              $9GameUser.GameUser.getInstance().promotionId = _gzg.promotionId;
              $9GameUser.GameUser.getInstance().sceneId = _gzg.sceneId;
            }
            return [2];
        }
      });
    });
  };
  _ctor.prototype._getCloudStorageData = function () {
    return {
      uuid: $9GameUser.GameUser.getInstance().uuid,
      installTime: $9GameUser.GameUser.getInstance().installTime,
      openid: $9GameUser.GameUser.getInstance().openid,
      unionId: $9GameUser.GameUser.getInstance().unionId,
      clickId: $9GameUser.GameUser.getInstance().clickId,
      projectId: $9GameUser.GameUser.getInstance().projectId,
      promotionId: $9GameUser.GameUser.getInstance().promotionId,
      sceneId: $9GameUser.GameUser.getInstance().sceneId
    };
  };
  _ctor.prototype._login = function () {
    var _hmu = this;
    var _hmW = this;
    this.checkSession(function () {
      return cc__awaiter(_hmu, undefined, undefined, function () {
        return cc__generator(this, function () {
          _hmW.sendEvent($9SysEvent.SysEvent.EVENT_SYS_YK_APP_OPEN);
          $9GameDataManager.GameDataManager.loadServerUserDataVersion();
          _hmW.canCreateCloud = _0x369203.canIUse("createCloud") && _0x369203.canIUse("createCloud.return.database");
          _hmW.canCreateCloud && _hmW._initCloudDatabase();
          return [2];
        });
      });
    });
  };
  _ctor.prototype._initCloudDatabase = function () {
    var _hzw = this;
    var _hzY = this;
    _0x369203.login({
      success() {
        return cc__awaiter(_hzw, undefined, undefined, function () {
          var _hCU;
          return cc__generator(this, function (p0) {
            switch (p0.label) {
              case 0:
                return [4, _0x369203.createCloud({
                  envID: _hzY.platformConfig.cloudEnvID
                }).database()];
              case 1:
                _hCU = p0.sent();
                _hzY.collection = _hCU.collection("GameUser");
                _hzY.cloud = "" == _hzY.openid ? null : _hzY.collection.doc(_hzY.openid);
                _hzY.cloud && !$9GameUser.GameUser.getInstance().cloudStorage && _hzY._getInitCloudStorage();
                return [2];
            }
          });
        });
      }
    });
  };
  _ctor.prototype.interstitialShow = function (p0, p1) {
    undefined === p0 && (p0 = 0);
    $9TTInterstitial.TTInterstitial.getInstance().show(this.platformConfig.adConfig.interstitial[p0], p1);
  };
  _ctor.prototype.onFavoriteStateChange = function (p0) {
    _0x369203.onFavoriteStateChange && _0x369203.onFavoriteStateChange(p0);
  };
  _ctor.prototype.recorderPause = function () {
    $9TTRecorder.TTRecorder.getInstance().pause();
  };
  _ctor.prototype.recorderResume = function () {
    $9TTRecorder.TTRecorder.getInstance().resume();
  };
  _ctor.prototype.recorderStart = function () {
    $9TTRecorder.TTRecorder.getInstance().start();
  };
  _ctor.prototype.recorderStop = function () {
    $9TTRecorder.TTRecorder.getInstance().stop();
  };
  _ctor.prototype.createVideo = function (p0) {
    undefined === p0 && (p0 = 0);
    $9TTRewardVideo.TTRewardVideo.getInstance().create(this.platformConfig.adConfig.video[p0], null);
  };
  _ctor.prototype.rewardVideoAdShow = function (p0, p1, p2) {
    var _ioq = this;
    undefined === p1 && (p1 = 0);
    undefined === p2 && (p2 = null);
    this._initNetworkType().then(function (p3) {
      p3 && $9TTRewardVideo.TTRewardVideo.getInstance().playVideo(_ioq.platformConfig.adConfig.video[p1], p0, p2);
    });
  };
  _ctor.prototype.sendEvent = function (p0, p1, p2) {
    var _iwF = $9SysData.SysData.getInstance().startBackupAdmin ? $9GameConfig.GameConfig.backupAdminUrlBase : $9GameConfig.GameConfig.adminUrlBase;
    p1 && p1.time && (p2 = p1.time);
    console.info("sendEvent >>>>>>>>>> ", _iwF, p0, p1);
    var _iCo = {
      appkey: this.platformConfig.appKey,
      uuid: $9GameUser.GameUser.getInstance().uuid,
      app_channel: "douyin",
      app_init_channel: "douyin",
      host_app_name: this.systemInfo.appName,
      sdk_version: this.systemInfo.SDKVersion,
      app_version: this.launchOptions.extra.mpVersion,
      os_version: this.systemInfo.system,
      brand: this.systemInfo.brand,
      device_model: this.systemInfo.model,
      network_type: this.networkType,
      os_type: this.systemInfo.platform,
      event_time: $9TimeUtils.TimeUtils.formatDate(new Date()),
      install_time: $9GameUser.GameUser.getInstance().installTime,
      event_id: p0,
      event_param: p1,
      duration: p2,
      openid: $9GameUser.GameUser.getInstance().openid,
      unionid: $9GameUser.GameUser.getInstance().unionId,
      clickid: $9GameUser.GameUser.getInstance().clickId,
      projectid: $9GameUser.GameUser.getInstance().projectId,
      promotionid: $9GameUser.GameUser.getInstance().promotionId,
      scene_id: $9GameUser.GameUser.getInstance().sceneId,
      scene_id_2: this.launchOptions.scene
    };
    console.info("sendEvent >>>>>>>>>> ", _iCo);
    $9HttpUtils.HttpUtils.doPost(_iwF + "v1/dygame/event", null, _iCo, true, function (p3, p4) {
      console.info("tt sendEvent isSuccess: " + p3 + "  data: ", p4);
      try {
        if (!(p3 && null != p4.code && 200 == p4.code)) {
          console.info("tt start start backup admin =============>>>>>>>>>>>>>>>>");
          $9SysData.SysData.getInstance().startBackupAdmin = true;
        }
      } catch (_0x9cc12f) {
        console.info("tt sendEvent catch: ", _0x9cc12f);
      }
    });
  };
  _ctor.prototype.setStorageSync = function (p0, p1) {
    try {
      _0x369203.setStorageSync(p0, p1);
    } catch (_0x42bcff) {
      console.log("setStorageSync调用失败");
    }
  };
  _ctor.prototype.shareAppMessage = function (p0) {
    var _jrl = {
      success() {
        console.log("分享成功");
        p0.success && p0.success();
      },
      fail(p1) {
        console.log("分享失败", p1);
        p0.fail && p0.fail();
      }
    };
    p0 && p0.channel && (_jrl.channel = p0.channel);
    p0 && p0.query && (_jrl.query = p0.query);
    p0 && p0.title && (_jrl.title = p0.title);
    p0 && p0.desc && (_jrl.desc = p0.desc);
    p0 && p0.imageUrl && (_jrl.imageUrl = p0.imageUrl);
    _0x369203.shareAppMessage && _0x369203.shareAppMessage(_jrl);
  };
  _ctor.prototype.shareAppMessageByVideo = function (p0) {
    $9TTRecorder.TTRecorder.getInstance().shareAppMessage(p0);
  };
  _ctor.prototype.showFavoriteGuide = function (p0) {
    _0x369203.showFavoriteGuide && _0x369203.showFavoriteGuide(p0);
  };
  _ctor.prototype.updateVersion = function () {
    if (_0x369203 && _0x369203.getUpdateManager) {
      var _jNn = _0x369203.getUpdateManager();
      _jNn.onCheckForUpdate(function (p0) {
        if (p0.hasUpdate) {
          _jNn.onUpdateReady(function () {
            _0x369203.showModal({
              title: "更新提示",
              content: "新版本已经准备好，是否重启应用？",
              success(p1) {
                p1.confirm && _jNn.applyUpdate();
              }
            });
          });
          _jNn.onUpdateFailed(function () {
            _0x369203.showModal({
              title: "发现新版本",
              content: "请删除当前小程序，重新搜索打开..."
            });
          });
        }
      });
    }
  };
  _ctor.prototype.getCloudStorageSync = function () {
    cc.log("Web getCloudStorageSync ======>>>>>>>>>>>>>>>>>>");
  };
  _ctor.prototype.setCloudStorageSync = function () {
    return cc__awaiter(this, undefined, undefined, function () {
      return cc__generator(this, function () {
        return [2];
      });
    });
  };
  _ctor.prototype.requestSubscribeMessages = function (p0) {
    var _kiX = this;
    undefined === p0 && (p0 = []);
    cc.log("TT requestSubscribeMessages======>>>>>>>>>>>>>>>>>>", p0);
    var _kma = [];
    var _kmA = null;
    p0.forEach(function (p1) {
      (_kmA = _kiX.platformConfig.subscribeMessageTmplIdsConfig[p1]) && -1 == $9GameUser.GameUser.getInstance().subscribeMessageTmplIds.indexOf(_kmA) && _kma.push(_kmA);
    });
    0 == $9GameUser.GameUser.getInstance().isFeedTriggered && "Douyin" == _0x369203.getSystemInfoSync().appName && this.checkFeedSubscribeStatus(_kma);
  };
  _ctor.prototype.normalSubscribe = function (p0) {
    if (p0.length > 0) {
      $9GameUser.GameUser.getInstance().isGameUpdateTriggered = true;
      "Douyin" == _0x369203.getSystemInfoSync().appName && _0x369203.requestSubscribeMessage && _0x369203.requestSubscribeMessage({
        tmplIds: p0,
        success(p1) {
          console.log("requestSubscribeMessage success: ", p1);
          for (var _kDS = 0; _kDS < p0.length; _kDS++) {
            $9GameUser.GameUser.getInstance().setSubscribeMessageTmplIds(p0[_kDS]);
          }
          $9PlatformManager.PlatformManager.getInstance().sendEvent("reqSubMsg", {
            tmplIds: p0,
            result: "success"
          });
        },
        fail(p1) {
          console.log("requestSubscribeMessage fail: ", p1);
          $9PlatformManager.PlatformManager.getInstance().sendEvent("reqSubMsg", {
            tmplIds: p0,
            result: "fail"
          });
        },
        complete(p1) {
          console.log("requestSubscribeMessage complete: ", p1);
        }
      });
    }
  };
  _ctor.prototype.checkFeedSubscribeStatus = function (p0) {
    console.log("checkFeedSubscribeStatus  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>> ");
    var _kVB = this;
    _0x369203.checkFeedSubscribeStatus && _0x369203.checkFeedSubscribeStatus({
      type: "play",
      scene: 3,
      success(p1) {
        console.log("checkFeedSubscribeStatus success: ", p1);
        p1.status || _kVB.requestFeedSubscribe(p0);
      },
      fail(p1) {
        console.log("checkFeedSubscribeStatus fail: ", p1);
      },
      complete(p1) {
        console.log("checkFeedSubscribeStatus complete: ", p1);
      }
    });
  };
  _ctor.prototype.requestFeedSubscribe = function (p0) {
    $9GameUser.GameUser.getInstance().isFeedTriggered = true;
    console.log("requestFeedSubscribe  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>> ");
    _0x369203.requestFeedSubscribe && _0x369203.requestFeedSubscribe({
      type: "play",
      scene: 3,
      contentIDs: p0,
      success(p1) {
        console.log("requestFeedSubscribe success: ", p1);
      },
      fail(p1) {
        console.log("requestFeedSubscribe fail: ", p1);
      },
      complete(p1) {
        console.log("requestFeedSubscribe complete: ", p1);
      }
    });
  };
  _ctor.prototype.showRevisitGuide = function () {
    _0x369203.showRevisitGuide({
      success() {
        console.log("成功调起复访引导弹窗");
      },
      fail(p0) {
        console.log("调用失败，错误信息：%s", p0.errMsg);
      }
    });
  };
  _ctor.prototype.vibrateShort = function () {
    _0x369203.vibrateShort && _0x369203.vibrateShort();
  };
  _ctor.prototype.vibrateLong = function () {
    _0x369203.vibrateLong && _0x369203.vibrateLong();
  };
  _ctor.prototype.triggerGC = function () {
    _0x369203.triggerGC && _0x369203.triggerGC();
  };
  _ctor.prototype.setUserCloudStorage = function (p0) {
    _0x369203.setImRankData && _0x369203.setImRankData({
      dataType: 0,
      value: p0.toString(),
      priority: 0,
      extra: "extra",
      success(p1) {
        console.log("setImRankData success res: " + p1);
      },
      fail(p1) {
        console.log("setImRankData fail res: " + p1.errMsg);
      }
    });
  };
  _ctor.prototype.showRankList = function () {
    _0x369203.getImRankList && _0x369203.getImRankList({
      relationType: "default",
      dataType: 0,
      rankType: "all",
      suffix: "关",
      rankTitle: "排行榜",
      success(p0) {
        console.log("getImRankData success res: " + p0);
      },
      fail(p0) {
        console.log("getImRankData fail res: " + p0.errMsg);
      }
    });
  };
  _ctor.prototype.createUserInfoButton = function () {
    var _lYA = this;
    _0x369203.getSetting && _0x369203.getSetting({
      success(p0) {
        p0.authSetting["scope.userInfo"] || _lYA.getUserInfo();
      },
      fail(p0) {
        console.log("getSetting fail res: " + p0.errMsg);
      }
    });
  };
  _ctor.prototype.getUserInfo = function () {
    var _mfH = $9GameUser.GameUser.getInstance();
    "" == _mfH.userName && _0x369203.getUserInfo && _0x369203.getUserInfo({
      success(p0) {
        console.log("getUserInfo 调用成功", p0.userInfo);
        _mfH.userName = p0.userInfo.nickName;
        _mfH.userIcon = p0.userInfo.avatarUrl;
      },
      fail(p0) {
        console.log("getUserInfo 调用失败", p0.errMsg);
      }
    });
  };
  return _ctor;
}();
exports.TT = exp_TT;