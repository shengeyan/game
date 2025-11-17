Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.OPPO = undefined;
var $9GameConfig = require("GameConfig");
var $9GameUser = require("GameUser");
var $9SysData = require("SysData");
var $9EventManager = require("EventManager");
var $9SysEvent = require("SysEvent");
var $9PlatformConfig = require("PlatformConfig");
var $9OPPORewardVideo = require("OPPORewardVideo");
var _0x4fd3be = window.qg;
var exp_OPPO = function () {
  function _ctor() {
    this.platformConfig = null;
    this.launchOptions = null;
    this.systemInfo = null;
    this.startTime = 0;
    this.networkType = null;
  }
  _ctor.prototype.setClipboardData = function () {};
  _ctor.prototype.getClipboardData = function () {};
  _ctor.prototype.addCommonUse = function () {};
  _ctor.prototype.init = function () {
    console.log("OPPO小游戏 init");
    this._initParam();
    this._initNetworkType();
    this._initEvent();
    this._login();
  };
  _ctor.prototype._initParam = function () {
    this.platformConfig = $9GameConfig.GameConfig.platformConfig[$9PlatformConfig.PlatformType.OPPO];
    $9OPPORewardVideo.OPPORewardVideo.getInstance().create(this.platformConfig.adConfig.video[0], function () {});
  };
  _ctor.prototype._initNetworkType = function () {
    var _CC = this;
    _0x4fd3be.getNetworkType({
      success(p0) {
        console.log("networkType =====>>>>> " + p0.networkType);
        _CC.networkType = p0.networkType;
      },
      fail(p0) {
        console.log("getNetworkType调用失败", p0);
      }
    });
  };
  _ctor.prototype._initLaunchOptions = function () {
    var _Km = this.launchOptions.query;
    var _Li = this.launchOptions.scene;
    if (null != _Km) {
      if ("" == $9GameUser.GameUser.getInstance().clickId) {
        var _NX = _Km.callback;
        null != _NX && "" != _NX && ($9GameUser.GameUser.getInstance().clickId = _NX);
      }
      if ("" == $9GameUser.GameUser.getInstance().projectId) {
        var _Sp = _Km.aid;
        null != _Sp && "" != _Sp && ($9GameUser.GameUser.getInstance().projectId = _Sp);
      }
      if ("" == $9GameUser.GameUser.getInstance().promotionId) {
        var _WG = _Km.cid;
        null != _WG && "" != _WG && ($9GameUser.GameUser.getInstance().promotionId = _WG);
      }
    }
    "" == $9GameUser.GameUser.getInstance().sceneId && ($9GameUser.GameUser.getInstance().sceneId = _Li);
  };
  _ctor.prototype._initEvent = function () {
    var _bdd = this;
    _0x4fd3be.onShow(function (p0) {
      console.log("onShow", p0.query, $9SysData.SysData.getInstance().playRewardVideoAd);
      if ($9SysData.SysData.getInstance().sharing) {
        $9SysData.SysData.getInstance().sharing = false;
        $9EventManager.EventManager.getInstance().postEvent($9SysEvent.SysEvent.EVENT_SYS_GET_TIPS_BY_SHARE, (new Date().getTime() - $9SysData.SysData.getInstance().shareTime) / 1e3 > 3);
      }
      $9SysData.SysData.getInstance().playRewardVideoAd || (_bdd.startTime = new Date().getTime());
      $9SysData.SysData.getInstance().playRewardVideoAd = false;
    });
    _0x4fd3be.onHide(function (p0) {
      console.log("onHide", p0.query, $9SysData.SysData.getInstance().playRewardVideoAd);
      !$9SysData.SysData.getInstance().playRewardVideoAd && _bdd.startTime > 0 && _bdd.sendEvent($9SysEvent.SysEvent.EVENT_SYS_YK_APP_DURATION, null, Math.floor((new Date().getTime() - _bdd.startTime) / 1e3));
    });
  };
  _ctor.prototype._login = function () {
    var _byl = this;
    this.checkSession(function () {
      _byl.sendEvent($9SysEvent.SysEvent.EVENT_SYS_YK_APP_OPEN);
    });
  };
  _ctor.prototype.checkSession = function (p0) {
    p0(true);
  };
  _ctor.prototype.updateVersion = function () {};
  _ctor.prototype.createVideo = function () {};
  _ctor.prototype.rewardVideoAdShow = function (p0, p1) {
    undefined === p1 && (p1 = 0);
    $9OPPORewardVideo.OPPORewardVideo.getInstance().playVideo(this.platformConfig.adConfig.video[p1], p0);
  };
  _ctor.prototype.interstitialShow = function () {};
  _ctor.prototype.bannerCreate = function () {};
  _ctor.prototype.bannerRefreshAD = function () {};
  _ctor.prototype.bannerDestroy = function () {};
  _ctor.prototype.bannerShow = function () {};
  _ctor.prototype.bannerHide = function () {};
  _ctor.prototype.bannerTempHide = function () {};
  _ctor.prototype.bannerTempShow = function () {};
  _ctor.prototype.recorderStart = function () {};
  _ctor.prototype.recorderStop = function () {};
  _ctor.prototype.recorderPause = function () {};
  _ctor.prototype.recorderResume = function () {};
  _ctor.prototype.shareAppMessageByVideo = function () {};
  _ctor.prototype.shareAppMessage = function () {};
  _ctor.prototype.showFavoriteGuide = function () {};
  _ctor.prototype.onFavoriteStateChange = function () {};
  _ctor.prototype.addShortcut = function () {
    _0x4fd3be.hasShortcutInstalled({
      success(p0) {
        0 == p0 && _0x4fd3be.installShortcut({
          success() {},
          fail() {},
          complete() {}
        });
      },
      fail() {},
      complete() {}
    });
  };
  _ctor.prototype.sendEvent = function () {};
  _ctor.prototype.getStorageSync = function () {};
  _ctor.prototype.setStorageSync = function () {};
  _ctor.prototype.getCloudStorageSync = function () {};
  _ctor.prototype.setCloudStorageSync = function () {};
  _ctor.prototype.requestSubscribeMessages = function () {};
  _ctor.prototype.vibrateShort = function () {};
  _ctor.prototype.vibrateLong = function () {};
  return _ctor;
}();
exports.OPPO = exp_OPPO;