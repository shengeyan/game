var cc__decorate = __decorate;
var cc__awaiter = __awaiter;
var cc__generator = __generator;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ZFB = undefined;
var $9GameConfig = require("GameConfig");
var $9GameUser = require("GameUser");
var $9SysEvent = require("SysEvent");
var $9HttpUtils = require("HttpUtils");
var $9PlatformConfig = require("PlatformConfig");
var $9ZFBRecorder = require("ZFBRecorder");
var $9ZFBRewardVideo = require("ZFBRewardVideo");
var $9GameData = require("GameData");
var $9SysData = require("SysData");
var $9EventManager = require("EventManager");
var $9TimeUtils = require("TimeUtils");
var $9ToastManager = require("ToastManager");
var $9ZFBInterstitial = require("ZFBInterstitial");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var _0x59e72b = window.my;
var exp_ZFB = function () {
  function _ctor() {
    this.platformConfig = null;
    this.launchOptions = null;
    this.systemInfo = null;
    this.startTime = 0;
    this.networkType = null;
    this.openid = null;
    console.log("支付宝小游戏");
    this.openid = $9GameUser.GameUser.getInstance().openid;
  }
  _ctor.prototype.init = function () {
    console.log("支付宝小游戏 init");
    $9GameConfig.GameConfig.adminUrlBase = "https://bi-api.yigomob.com/api/";
    $9ZFBRecorder.ZFBRecorder.getInstance().initGameRecorderManager();
    this._initParam();
    this._initNetworkType();
    this._initLaunchOptions();
    this._initEvent();
    this._login();
  };
  _ctor.prototype._initParam = function () {
    this.platformConfig = $9GameConfig.GameConfig.platformConfig[$9PlatformConfig.PlatformType.ZFBMiniGame];
    this.launchOptions = _0x59e72b.getLaunchOptionsSync();
    this.systemInfo = _0x59e72b.getSystemInfoSync();
    $9ZFBRewardVideo.ZFBRewardVideo.getInstance().create(this.platformConfig.adConfig.video[0], function () {});
    console.log("platformConfig: ", this.platformConfig);
    console.log("launchOptions: ", this.launchOptions);
    console.log("systemInfo: ", this.systemInfo);
    $9GameData.GameData.safeAreaY = 60;
  };
  _ctor.prototype._initNetworkType = function () {
    var _cRn = this;
    _0x59e72b.getNetworkType({
      success(p0) {
        console.log("networkType =====>>>>> " + p0.networkType);
        _cRn.networkType = p0.networkType;
      },
      fail(p0) {
        console.log("getNetworkType调用失败", p0);
      }
    });
  };
  _ctor.prototype._initLaunchOptions = function () {
    var _cYX = this.launchOptions.query;
    if (null != _cYX) {
      if ("" == $9GameUser.GameUser.getInstance().clickId) {
        var _dbM = _cYX.clickid;
        null != _dbM && "" != _dbM && ($9GameUser.GameUser.getInstance().clickId = _dbM);
      }
      if ("" == $9GameUser.GameUser.getInstance().projectId) {
        var _dgd = _cYX.projectid;
        null != _dgd && "" != _dgd && ($9GameUser.GameUser.getInstance().projectId = _dgd);
      }
      if ("" == $9GameUser.GameUser.getInstance().promotionId) {
        var _dkA = _cYX.promotionid;
        null != _dkA && "" != _dkA && ($9GameUser.GameUser.getInstance().promotionId = _dkA);
      }
    }
    "" == $9GameUser.GameUser.getInstance().sceneId && ($9GameUser.GameUser.getInstance().sceneId = this.launchOptions.scene);
  };
  _ctor.prototype._initEvent = function () {
    var _dru = this;
    _0x59e72b.onShow(function (p0) {
      console.log("onShow", p0.query, $9SysData.SysData.getInstance().playRewardVideoAd);
      $9SysData.SysData.getInstance().playRewardVideoAd || (_dru.startTime = new Date().getTime());
      $9SysData.SysData.getInstance().playRewardVideoAd = false;
      $9EventManager.EventManager.getInstance().postEvent($9SysEvent.SysEvent.EVENT_SYS_GAME_SHOW);
    });
    _0x59e72b.onHide(function (p0) {
      console.log("onHide", p0.query, $9SysData.SysData.getInstance().playRewardVideoAd, _dru.startTime);
      !$9SysData.SysData.getInstance().playRewardVideoAd && _dru.startTime > 0 && _dru.sendEvent($9SysEvent.SysEvent.EVENT_SYS_YK_APP_DURATION, null, Math.floor((new Date().getTime() - _dru.startTime) / 1e3));
      $9EventManager.EventManager.getInstance().postEvent($9SysEvent.SysEvent.EVENT_SYS_GAME_HIDE);
    });
  };
  _ctor.prototype._login = function () {
    var _dKG = this;
    var _dLi = this;
    this.checkSession(function () {
      return cc__awaiter(_dKG, undefined, undefined, function () {
        return cc__generator(this, function () {
          _dLi.sendEvent($9SysEvent.SysEvent.EVENT_SYS_YK_APP_OPEN);
          return [2];
        });
      });
    });
  };
  _ctor.prototype.checkSession = function (p0) {
    $9GameUser.GameUser.getInstance().openid && console.log("openid >>>>1>>>>", $9GameUser.GameUser.getInstance().openid);
    if ($9GameUser.GameUser.getInstance().openid) {
      p0(true);
    } else {
      this._zfbLogin(p0);
    }
  };
  _ctor.prototype._zfbLogin = function (p0) {
    var _dYU = this;
    _0x59e72b.getAuthCode({
      scopes: "auth_base",
      success(p1) {
        console.log("授权成功", p1);
        var _eca = $9GameUser.GameUser.getInstance();
        console.log("gameUser.openid >>>>>", _eca.openid);
        console.log("gameUser.sendLoginEvent >>>>>", _eca.sendLoginEvent);
        if (null != _eca.openid && "" != _eca.openid && _eca.sendLoginEvent) {
          console.log("openid >>>>3>>>>", _dYU.openid);
          p0(true);
        } else {
          $9HttpUtils.HttpUtils.doPost($9GameConfig.GameConfig.adminUrlBase + "v1/dygame/aliLogin", null, {
            appkey: _dYU.platformConfig.appKey,
            appid: _dYU.platformConfig.appId,
            code: p1.authCode
          }, true, function (p2, p3) {
            var _epY;
            var _eqB;
            _eca.sendLoginEvent = true;
            if (p2) {
              console.log("获取openid数据集 >>>>>>>>", p3);
              _dYU.openid = p3.data.open_id;
              _eca.openid = p3.data.open_id;
              _eca.unionId = p3.data.user_id;
            }
            _dYU.sendEvent($9SysEvent.SysEvent.EVENT_SYS_YK_APP_LOGIN);
            null === (_eqB = null === (_epY = _0x59e72b.gameBiz) || undefined === _epY ? undefined : _epY.reportAuthorized) || undefined === _eqB || _eqB.call(_epY);
            console.log("openid >>>>2>>>>", _dYU.openid);
            p0(true);
          });
        }
      },
      fail(p1) {
        console.log("my.getAuthCode 调用失败", p1);
        p0(false);
      }
    });
  };
  _ctor.prototype.updateVersion = function () {};
  _ctor.prototype.createVideo = function (p0) {
    undefined === p0 && (p0 = 0);
    $9ZFBRewardVideo.ZFBRewardVideo.getInstance().create(this.platformConfig.adConfig.video[p0], null);
  };
  _ctor.prototype.rewardVideoAdShow = function (p0, p1) {
    undefined === p1 && (p1 = 0);
    $9ZFBRewardVideo.ZFBRewardVideo.getInstance().playVideo(this.platformConfig.adConfig.video[p1], p0);
  };
  _ctor.prototype.interstitialShow = function (p0, p1) {
    undefined === p0 && (p0 = 0);
    $9ZFBInterstitial.ZFBInterstitial.getInstance().show(this.platformConfig.adConfig.interstitial[p0], p1);
  };
  _ctor.prototype.bannerCreate = function () {};
  _ctor.prototype.bannerRefreshAD = function () {};
  _ctor.prototype.bannerDestroy = function () {};
  _ctor.prototype.bannerShow = function () {};
  _ctor.prototype.bannerHide = function () {};
  _ctor.prototype.bannerTempHide = function () {};
  _ctor.prototype.bannerTempShow = function () {};
  _ctor.prototype.recorderStart = function () {
    $9ZFBRecorder.ZFBRecorder.getInstance().start();
  };
  _ctor.prototype.recorderStop = function () {
    $9ZFBRecorder.ZFBRecorder.getInstance().stop();
  };
  _ctor.prototype.recorderPause = function () {
    $9ZFBRecorder.ZFBRecorder.getInstance().pause();
  };
  _ctor.prototype.recorderResume = function () {
    $9ZFBRecorder.ZFBRecorder.getInstance().resume();
  };
  _ctor.prototype.shareAppMessageByVideo = function () {};
  _ctor.prototype.shareAppMessage = function () {};
  _ctor.prototype.showFavoriteGuide = function () {};
  _ctor.prototype.onFavoriteStateChange = function () {};
  _ctor.prototype.addShortcut = function () {};
  _ctor.prototype.sendEvent = function (p0, p1, p2) {
    var _fuz = $9SysData.SysData.getInstance().startBackupAdmin ? $9GameConfig.GameConfig.backupAdminUrlBase : $9GameConfig.GameConfig.adminUrlBase;
    p1 && p1.time && (p2 = p1.time);
    console.info("sendEvent >>>>>>>>>> ", _fuz, p0, p1);
    var _fAh = {
      appkey: this.platformConfig.appKey,
      uuid: $9GameUser.GameUser.getInstance().uuid,
      app_channel: "alipay",
      app_init_channel: "alipay",
      host_app_name: this.systemInfo.app,
      sdk_version: this.systemInfo.version,
      app_version: this.systemInfo.version,
      os_version: this.systemInfo.system,
      brand: this.systemInfo.brand,
      device_model: this.systemInfo.model,
      network_type: this.networkType,
      os_type: this.systemInfo.platform,
      event_time: $9TimeUtils.TimeUtils.formatDate(new Date()),
      install_time: $9GameUser.GameUser.getInstance().installTime,
      event_id: p0,
      event_param: JSON.stringify(p1),
      duration: p2,
      openid: $9GameUser.GameUser.getInstance().openid,
      unionid: $9GameUser.GameUser.getInstance().unionId,
      clickid: $9GameUser.GameUser.getInstance().clickId,
      projectid: $9GameUser.GameUser.getInstance().projectId,
      promotionid: $9GameUser.GameUser.getInstance().promotionId,
      scene_id: $9GameUser.GameUser.getInstance().sceneId,
      scene_id_2: this.launchOptions.scene
    };
    $9HttpUtils.HttpUtils.doPost(_fuz + "v1/dygame/event", null, _fAh, true, function (p3, p4) {
      console.info("tt sendEvent isSuccess: " + p3 + "  data: ", p4);
      try {
        if (!(p3 && null != p4.code && 200 == p4.code)) {
          console.info("tt start start backup admin =============>>>>>>>>>>>>>>>>");
          $9SysData.SysData.getInstance().startBackupAdmin = true;
        }
      } catch (_0x45b5b9) {
        console.info("tt sendEvent catch: ", _0x45b5b9);
      }
    });
  };
  _ctor.prototype.getStorageSync = function () {};
  _ctor.prototype.setStorageSync = function () {};
  _ctor.prototype.getCloudStorageSync = function () {};
  _ctor.prototype.setCloudStorageSync = function () {};
  _ctor.prototype.requestSubscribeMessages = function () {};
  _ctor.prototype.setClipboardData = function (p0) {
    _0x59e72b.setClipboard({
      text: p0,
      success(p1) {
        $9ToastManager.ToastManager.getInstance().show("已复制到剪切板");
        console.log(p1);
      },
      fail(p1) {
        console.log(p1);
      }
    });
  };
  _ctor.prototype.getClipboardData = function () {
    _0x59e72b.getClipboard({
      success(p0) {
        console.log(p0);
      },
      fail(p0) {
        console.log(p0);
      }
    });
  };
  _ctor.prototype.addCommonUse = function () {};
  _ctor.prototype.vibrateShort = function () {
    _0x59e72b.vibrateShort();
  };
  _ctor.prototype.vibrateLong = function () {
    _0x59e72b.vibrateLong();
  };
  return cc__decorate([ccp_ccclass], _ctor);
}();
exports.ZFB = exp_ZFB;