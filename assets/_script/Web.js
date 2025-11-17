var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Web = undefined;
var $9GameConfig = require("GameConfig");
var $9GameData = require("GameData");
var $9GameEmun = require("GameEmun");
var $9SysData = require("SysData");
var $9EventManager = require("EventManager");
var $9SysEvent = require("SysEvent");
var _0x5e12e0 = cc._decorator.ccclass;
var exp_Web = function () {
  function _ctor() {
    this.shareFuncSource = "";
    this.shareSuccessCall = null;
    this.shareFailCall = null;
    cc.log("WebMobile");
    $9GameConfig.GameConfig.isDev = true;
    $9GameConfig.GameConfig.isUseRemoteAvatar = true;
  }
  _ctor.prototype.setClipboardData = function () {};
  _ctor.prototype.getClipboardData = function () {};
  _ctor.prototype.addCommonUse = function () {};
  _ctor.prototype.requestSubscribeMessages = function (p0) {
    undefined === p0 && (p0 = []);
    cc.log("Web requestSubscribeMessages======>>>>>>>>>>>>>>>>>>", p0);
  };
  _ctor.prototype.getCloudStorageSync = function () {
    cc.log("Web getCloudStorageSync======>>>>>>>>>>>>>>>>>>");
  };
  _ctor.prototype.setCloudStorageSync = function (p0) {
    cc.log("Web setCloudStorageSync======>>>>>>>>>>>>>>>>>> key: ", p0);
  };
  _ctor.prototype.addShortcut = function () {
    cc.log("Web addShortcut======>>>>>>>>>>>>>>>>>>");
  };
  _ctor.prototype.bannerCreate = function () {
    cc.log("Web bannerCreate======>>>>>>>>>>>>>>>>>>");
  };
  _ctor.prototype.bannerDestroy = function () {
    cc.log("Web bannerDestroy======>>>>>>>>>>>>>>>>>>");
  };
  _ctor.prototype.bannerHide = function () {
    cc.log("Web bannerHide======>>>>>>>>>>>>>>>>>>");
  };
  _ctor.prototype.bannerRefreshAD = function () {
    cc.log("Web bannerRefreshAD======>>>>>>>>>>>>>>>>>>");
  };
  _ctor.prototype.bannerShow = function () {
    cc.log("Web bannerShow======>>>>>>>>>>>>>>>>>>");
  };
  _ctor.prototype.bannerTempHide = function () {
    cc.log("Web bannerTempHide======>>>>>>>>>>>>>>>>>>");
  };
  _ctor.prototype.bannerTempShow = function () {
    cc.log("Web bannerTempShow======>>>>>>>>>>>>>>>>>>");
  };
  _ctor.prototype.checkSession = function () {
    cc.log("Web checkSession======>>>>>>>>>>>>>>>>>>");
  };
  _ctor.prototype.getStorageSync = function () {
    cc.log("Web getStorageSync======>>>>>>>>>>>>>>>>>>");
  };
  _ctor.prototype.init = function () {
    cc.log("WebMobile 初始化");
    this._initEvent();
  };
  _ctor.prototype.interstitialShow = function (p0, p1) {
    cc.log("Web interstitialShow======>>>>>>>>>>>>>>>>>>");
    p1 && p1();
  };
  _ctor.prototype.onFavoriteStateChange = function () {
    cc.log("Web onFavoriteStateChange======>>>>>>>>>>>>>>>>>>");
  };
  _ctor.prototype.recorderPause = function () {
    cc.log("Web recorderPause======>>>>>>>>>>>>>>>>>>");
  };
  _ctor.prototype.recorderResume = function () {
    cc.log("Web recorderResume======>>>>>>>>>>>>>>>>>>");
  };
  _ctor.prototype.recorderStart = function () {
    cc.log("Web recorderStart======>>>>>>>>>>>>>>>>>>");
  };
  _ctor.prototype.recorderStop = function () {
    cc.log("Web recorderStop======>>>>>>>>>>>>>>>>>>");
  };
  _ctor.prototype.triggerGC = function () {
    cc.log("Web triggerGC======>>>>>>>>>>>>>>>>>>");
  };
  _ctor.prototype.createVideo = function () {};
  _ctor.prototype.rewardVideoAdShow = function (p0) {
    p0 && p0(true);
  };
  _ctor.prototype.sendEvent = function (p0, p1, p2) {
    cc.log("Web sendEvent eventId:  ", p0, "  eventParams:  ", p1, "  duration:  ", p2);
  };
  _ctor.prototype.setStorageSync = function () {
    cc.log("Web setStorageSync======>>>>>>>>>>>>>>>>>>");
  };
  _ctor.prototype._initEvent = function () {
    var _bWV = this;
    cc.game.on(cc.game.EVENT_HIDE, function () {
      console.log("游戏进入后台");
      $9EventManager.EventManager.getInstance().postEvent($9SysEvent.SysEvent.EVENT_SYS_YK_APP_DURATION);
    });
    cc.game.on(cc.game.EVENT_SHOW, function () {
      console.log("游戏进入前台");
      console.log("onShow", $9SysData.SysData.getInstance().sharing, $9SysData.SysData.getInstance().playRewardVideoAd);
      if ($9SysData.SysData.getInstance().sharing) {
        $9SysData.SysData.getInstance().sharing = false;
        $9GameData.GameData.gameStatus = $9GameEmun.GameStatus.GAMING;
        $9EventManager.EventManager.getInstance().postEvent($9SysEvent.SysEvent.EVENT_SYS_GET_TIPS_BY_SHARE, (new Date().getTime() - $9SysData.SysData.getInstance().shareTime) / 1e3 > 3);
        if ((new Date().getTime() - $9SysData.SysData.getInstance().shareTime) / 1e3 > 3) {
          _bWV.shareSuccessCall && _bWV.shareSuccessCall(), $9SysData.SysData.getInstance().isAdConvertShare && ($9GameData.GameData.adConvertShareFailNum = 0);
        } else if ($9SysData.SysData.getInstance().isAdConvertShare) {
          $9GameData.GameData.adConvertShareFailNum++, $9GameData.GameData.adConvertShareFailNum >= 2 ? ($9GameData.GameData.adConvertShareFailNum = 0, _bWV.shareFailCall && _bWV.shareFailCall()) : $9EventManager.EventManager.getInstance().postEvent($9SysEvent.SysEvent.EVENT_SYS_WECHAT_SHARE_END, {
            shareFuncName: _bWV.shareFuncSource,
            success: _bWV.shareSuccessCall,
            fail: _bWV.shareFailCall,
            isAdConvertShare: true
          });
        } else {
          $9EventManager.EventManager.getInstance().postEvent($9SysEvent.SysEvent.EVENT_SYS_WECHAT_SHARE_END, {
            shareFuncName: _bWV.shareFuncSource
          });
        }
        $9SysData.SysData.getInstance().isAdConvertShare = false;
        _bWV.shareSuccessCall = null;
        _bWV.shareFailCall = null;
      }
    });
  };
  _ctor.prototype.shareAppMessage = function (p0) {
    cc.log("Web shareAppMessage data:  ", p0);
    this.shareFuncSource = "shareAppMessage";
    $9SysData.SysData.getInstance().sharing = true;
    $9SysData.SysData.getInstance().shareTime = new Date().getTime();
    this.shareSuccessCall = p0 ? p0.success : null;
    this.shareFailCall = p0 ? p0.fail : null;
  };
  _ctor.prototype.shareAppMessageByVideo = function (p0) {
    cc.log("Web shareAppMessageByVideo======>>>>>>>>>>>>>>>>>>");
    this.shareFuncSource = "shareAppMessageByVideo";
    $9SysData.SysData.getInstance().sharing = true;
    $9SysData.SysData.getInstance().shareTime = new Date().getTime();
    this.shareSuccessCall = p0 ? p0.success : null;
    this.shareFailCall = p0 ? p0.fail : null;
  };
  _ctor.prototype.showFavoriteGuide = function () {
    cc.log("Web showFavoriteGuide======>>>>>>>>>>>>>>>>>>");
  };
  _ctor.prototype.updateVersion = function () {
    cc.log("Web updateVersion======>>>>>>>>>>>>>>>>>>");
  };
  _ctor.prototype.vibrateShort = function () {
    cc.log("Web vibrateShort======>>>>>>>>>>>>>>>>>>");
  };
  _ctor.prototype.vibrateLong = function () {
    cc.log("Web vibrateLong======>>>>>>>>>>>>>>>>>>");
  };
  _ctor.prototype.setUserCloudStorage = function (p0) {
    cc.log("Web setUserCloudStorage======>>>>>>>>>>>>>>>>>>", p0);
  };
  _ctor.prototype.requestFriendInfo = function (p0) {
    cc.log("Web requestFriendInfo======>>>>>>>>>>>>>>>>>>");
    p0 && p0(false);
  };
  return cc__decorate([_0x5e12e0], _ctor);
}();
exports.Web = exp_Web;