Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.PlatformManager = undefined;
var $9GameConfig = require("GameConfig");
var $9GameData = require("GameData");
var $9GameUser = require("GameUser");
var $9SysData = require("SysData");
var $9Instance = require("Instance");
var $9PlatformUtils = require("PlatformUtils");
var $9RandomUtils = require("RandomUtils");
var $9TimeUtils = require("TimeUtils");
var $9ADAbilityManager = require("ADAbilityManager");
var $9Android = require("Android");
var $9BL = require("BL");
var $9IOS = require("IOS");
var $9KS = require("KS");
var $9OPPO = require("OPPO");
var $9PlatformConfig = require("PlatformConfig");
var $9TT = require("TT");
var $9WX = require("WX");
var $9Web = require("Web");
var $9ZFB = require("ZFB");
var exp_PlatformManager = function () {
  function _ctor() {
    this._isInit = false;
    this.platform = null;
    this.platformType = $9PlatformConfig.PlatformType.TTMiniGame;
    this.recorderSetTime = -1;
    this.recorderCall = null;
  }
  _ctor.getInstance = function () {
    return $9Instance.Instance.get(_ctor);
  };
  _ctor.prototype.init = function () {
    if (!this._isInit) {
      this._isInit = true;
      if ($9PlatformUtils.PlatformUtils.isTT()) {
        this.platformType = $9PlatformConfig.PlatformType.TTMiniGame, this.platform = new $9TT.TT();
      } else if ($9PlatformUtils.PlatformUtils.isBL()) {
        this.platformType = $9PlatformConfig.PlatformType.BLMiniGame, this.platform = new $9BL.BL();
      } else if ($9PlatformUtils.PlatformUtils.isWechat()) {
        this.platformType = $9PlatformConfig.PlatformType.WXMiniGame, this.platform = new $9WX.WX();
      } else if ($9PlatformUtils.PlatformUtils.isWebMobile()) {
        this.platformType = $9PlatformConfig.PlatformType.WebMobile, this.platform = new $9Web.Web();
      } else if ($9PlatformUtils.PlatformUtils.isKS()) {
        this.platformType = $9PlatformConfig.PlatformType.KSMiniGame, this.platform = new $9KS.KS();
      } else if ($9PlatformUtils.PlatformUtils.isAndroid()) {
        this.platformType = $9PlatformConfig.PlatformType.Android, this.platform = new $9Android.Android();
      } else if ($9PlatformUtils.PlatformUtils.isIOS()) {
        this.platformType = $9PlatformConfig.PlatformType.IOS, this.platform = new $9IOS.IOS();
      } else if ($9PlatformUtils.PlatformUtils.isOppo()) {
        this.platformType = $9PlatformConfig.PlatformType.OPPO, this.platform = new $9OPPO.OPPO();
      } else {
        $9PlatformUtils.PlatformUtils.isZFB() && (this.platformType = $9PlatformConfig.PlatformType.ZFBMiniGame, this.platform = new $9ZFB.ZFB());
      }
      this.platform && this.platform.init();
    }
  };
  _ctor.prototype.checkShortcut = function () {
    this.platform.checkShortcut && this.platform.checkShortcut();
  };
  _ctor.prototype.addShortcut = function () {
    this.platform && this.platform.addShortcut();
  };
  _ctor.prototype.bannerCreate = function (p0, p1) {
    $9GameConfig.GameConfig.isShowAD && this.platform && this.platform.bannerCreate(p0, p1);
  };
  _ctor.prototype.bannerDestroy = function (p0) {
    $9GameConfig.GameConfig.isShowAD && this.platform && this.platform.bannerDestroy(p0);
  };
  _ctor.prototype.bannerHide = function (p0) {
    $9GameConfig.GameConfig.isShowAD && this.platform && this.platform.bannerHide(p0);
  };
  _ctor.prototype.bannerRefreshAD = function (p0, p1) {
    $9GameConfig.GameConfig.isShowAD && this.platform && this.platform.bannerRefreshAD(p0, p1);
  };
  _ctor.prototype.bannerShow = function (p0, p1) {
    $9GameConfig.GameConfig.isShowAD && this.platform && this.platform.bannerShow(p0, p1);
  };
  _ctor.prototype.bannerTempHide = function () {
    $9GameConfig.GameConfig.isShowAD && this.platform && this.platform.bannerTempHide();
  };
  _ctor.prototype.bannerTempShow = function () {
    $9GameConfig.GameConfig.isShowAD && this.platform && this.platform.bannerTempShow();
  };
  _ctor.prototype.getStorageSync = function (p0) {
    this.platform && this.platform.getStorageSync(p0);
  };
  _ctor.prototype.interstitialShow = function (p0, p1) {
    $9GameConfig.GameConfig.isShowAD && this.platform && this.platform.interstitialShow(p0, p1);
  };
  _ctor.prototype.onFavoriteStateChange = function (p0) {
    this.platform && this.platform.onFavoriteStateChange(p0);
  };
  _ctor.prototype.recorderPause = function () {
    this.platform && this.platform.recorderPause();
  };
  _ctor.prototype.recorderResume = function () {
    this.platform && this.platform.recorderResume();
  };
  _ctor.prototype.recorderStart = function (p0, p1) {
    var _bWb = this;
    this.platform && this.platform.recorderStart();
    this.recorderCall = p1;
    this.recorderSetTime = setTimeout(function () {
      _bWb.recorderStop();
    }, 1e3 * p0);
  };
  _ctor.prototype.recorderStop = function () {
    $9GameData.GameData.startTranscribeTime = 0;
    this.platform && this.platform.recorderStop();
    this.recorderSetTime >= 0 && clearTimeout(this.recorderSetTime);
    this.recorderCall && this.recorderCall();
    this.recorderSetTime = -1;
    this.recorderCall = null;
  };
  _ctor.prototype.createVideo = function () {
    this.platform && this.platform.createVideo();
  };
  _ctor.prototype.rewardVideoAdShow = function (p0, p1, p2) {
    if (!$9GameConfig.GameConfig.isShowAD) {
      $9GameUser.GameUser.getInstance().rewardedVideoAdCount++;
      return void p0(true);
    }
    if (this.platform) {
      $9GameUser.GameUser.getInstance().showAdTime = $9TimeUtils.TimeUtils.getTime();
      $9ADAbilityManager.ADAbilityManager.getInstance().onAdShow($9ADAbilityManager.AD_VIDEO_KEY.global_scene);
      this.platform.rewardVideoAdShow(function (p3, p4) {
        if (p3) {
          $9ADAbilityManager.ADAbilityManager.getInstance().onAdSuccess($9ADAbilityManager.AD_VIDEO_KEY.global_scene);
          $9GameUser.GameUser.getInstance().rewardedVideoAdCount++;
          p0(p3, p4);
        }
      }, p1, p2);
    }
  };
  _ctor.prototype.addCommonUse = function () {
    this.platform && this.platform.addCommonUse();
  };
  _ctor.prototype.sendEvent = function (p0, p1, p2) {
    this.platform && this.platform.sendEvent(p0, p1, p2);
  };
  _ctor.prototype.setStorageSync = function (p0, p1) {
    this.platform && this.platform.setStorageSync(p0, p1);
  };
  _ctor.prototype.shareAppMessage = function (p0) {
    if ($9GameData.GameData.shareConfig.length > 0) {
      var _cKl = $9RandomUtils.RandomUtils.randInt(0, $9GameData.GameData.shareConfig.length - 1);
      var _cMi = $9GameData.GameData.shareConfig[_cKl];
      p0.templateId = _cMi ? _cMi.templateId : null;
      p0.title = _cMi ? _cMi.title : null;
      p0.desc = _cMi ? _cMi.desc : null;
      p0.query = _cMi ? _cMi.query : null;
      p0.imageUrl = _cMi ? _cMi.imageUrl : null;
    }
    this.platform && this.platform.shareAppMessage(p0);
  };
  _ctor.prototype.shareAppMessageByVideo = function (p0) {
    this.platform && this.platform.shareAppMessageByVideo(p0);
  };
  _ctor.prototype.showFavoriteGuide = function (p0) {
    this.platform && this.platform.showFavoriteGuide(p0);
  };
  _ctor.prototype.getCloudStorageSync = function (p0) {
    this.platform && this.platform.getCloudStorageSync(p0);
  };
  _ctor.prototype.setCloudStorageSync = function (p0) {
    this.platform && this.platform.setCloudStorageSync(p0);
  };
  _ctor.prototype.requestSubscribeMessages = function (p0) {
    undefined === p0 && (p0 = []);
    this.platform && this.platform.requestSubscribeMessages(p0);
  };
  _ctor.prototype.shareAppMessageByReward = function (p0, p1) {
    $9SysData.SysData.getInstance().sharing = true;
    $9SysData.SysData.getInstance().shareTime = new Date().getTime();
    _ctor.getInstance().shareAppMessage({
      query: "shareLevelId=" + $9GameUser.GameUser.getInstance().openid,
      success() {
        p0 && p0();
      },
      fail() {
        p1 && p1();
      }
    });
  };
  _ctor.prototype.vibrateShort = function () {
    this.platform && this.platform.vibrateShort();
  };
  _ctor.prototype.vibrateLong = function () {
    this.platform && this.platform.vibrateLong();
  };
  _ctor.prototype.triggerGC = function () {
    this.platform && this.platform.triggerGC && this.platform.triggerGC();
  };
  _ctor.prototype.setClipboardData = function (p0) {
    this.platform && this.platform.setClipboardData(p0);
  };
  _ctor.prototype.getClipboardData = function () {
    this.platform && this.platform.getClipboardData();
  };
  _ctor.prototype.setUserCloudStorage = function (p0) {
    this.platform && this.platform.setUserCloudStorage && this.platform.setUserCloudStorage(p0);
  };
  _ctor.prototype.requirePrivacyAuthorize = function () {
    this.platform && this.platform.requirePrivacyAuthorize && this.platform.requirePrivacyAuthorize();
  };
  _ctor.prototype.requestFriendInfo = function (p0) {
    this.platform && this.platform.requestFriendInfo && this.platform.requestFriendInfo(p0);
  };
  _ctor.prototype.createUserInfoButton = function (p0, p1) {
    this.platform && this.platform.createUserInfoButton && this.platform.createUserInfoButton(p0, p1);
  };
  _ctor.prototype.hideUserInfoButton = function () {
    this.platform && this.platform.hideUserInfoButton && this.platform.hideUserInfoButton();
  };
  _ctor.prototype.showUserInfoButton = function () {
    this.platform && this.platform.showUserInfoButton && this.platform.showUserInfoButton();
  };
  _ctor.prototype.destroyUserInfoButton = function () {
    this.platform && this.platform.destroyUserInfoButton && this.platform.destroyUserInfoButton();
  };
  _ctor.prototype.showRankList = function () {
    this.platform && this.platform.showRankList && this.platform.showRankList();
  };
  return _ctor;
}();
exports.PlatformManager = exp_PlatformManager;