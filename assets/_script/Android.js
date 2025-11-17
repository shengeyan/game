var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Android = undefined;
var $9GameConfig = require("GameConfig");
var $9GameUser = require("GameUser");
var $9PlatformConfig = require("PlatformConfig");
var $9SysData = require("SysData");
var $9HttpUtils = require("HttpUtils");
var $9TimeUtils = require("TimeUtils");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var exp_Android = function () {
  function _ctor() {
    this.platformConfig = null;
    this.eventStartArr = ["level_pass", "ad_video", "ad_rev", "Total_Ads_Revenue"];
    console.log("Android =====>>>>>>");
  }
  var _IU;
  _IU = _ctor;
  _ctor.prototype.createVideo = function () {};
  _ctor.prototype.addCommonUse = function () {};
  _ctor.prototype.shareAppMessageByVideo = function () {};
  _ctor.prototype.checkShortcut = function () {};
  _ctor.prototype.triggerGC = function () {};
  _ctor.prototype.setUserCloudStorage = function () {};
  _ctor.prototype.requirePrivacyAuthorize = function () {};
  _ctor.prototype.requestFriendInfo = function () {};
  _ctor.prototype.createUserInfoButton = function () {};
  _ctor.prototype.hideUserInfoButton = function () {};
  _ctor.prototype.showRankList = function () {};
  _ctor.prototype.setClipboardData = function () {};
  _ctor.prototype.getClipboardData = function () {};
  _ctor.prototype.getSafeAreaY = function () {
    return cc.sys.getSafeAreaRect().y;
  };
  _ctor.prototype.addShortcut = function () {};
  _ctor.prototype.bannerCreate = function () {};
  _ctor.prototype.bannerDestroy = function () {};
  _ctor.prototype.bannerHide = function () {};
  _ctor.prototype.bannerRefreshAD = function () {};
  _ctor.prototype.bannerShow = function () {};
  _ctor.prototype.bannerTempHide = function () {};
  _ctor.prototype.bannerTempShow = function () {};
  _ctor.prototype.checkSession = function () {};
  _ctor.prototype.getCloudStorageSync = function () {};
  _ctor.prototype.getStorageSync = function () {};
  _ctor.prototype.init = function () {
    this.platformConfig = $9GameConfig.GameConfig.platformConfig[$9PlatformConfig.PlatformType.Android];
    jsb.reflection.callStaticMethod("com/yk/tenjinlibrary/TenjinManager", "getClickId", "()V");
  };
  _ctor.prototype.interstitialShow = function () {
    jsb.reflection.callStaticMethod("com/yk/lovinlibrary/YkSDKCocosPlugin", "interstitialAdShow", "()V");
  };
  _ctor.prototype.onFavoriteStateChange = function () {};
  _ctor.prototype.recorderPause = function () {};
  _ctor.prototype.recorderResume = function () {};
  _ctor.prototype.recorderStart = function () {};
  _ctor.prototype.recorderStop = function () {};
  _ctor.prototype.requestSubscribeMessages = function () {};
  _ctor.prototype.rewardVideoAdShow = function (p0) {
    window.rewardedVideoRewardCallback = p0;
    console.log("callStaticMethod,rewardVideoAdShow==========================,rewardVideoAdShow");
    jsb.reflection.callStaticMethod("com/yk/lovinlibrary/YkSDKCocosPlugin", "rewardVideoAdShow", "()V");
  };
  _ctor.prototype.sendEvent = function (p0, p1, p2) {
    var _bJo;
    var _bJJ;
    var _bKe;
    var _bKz;
    var _bKU;
    var _bLp;
    var _bLK;
    var _bMf;
    var _bMA;
    var _bMV;
    var _bNq;
    var _bNL;
    var _bOg;
    var _bOB;
    undefined === p1 && (p1 = null);
    undefined === p2 && (p2 = 0);
    p1 && JSON.stringify(p1);
    console.info("Android sendEvent eventId >>>>>>>>>>>>>>>>>>>>>>> " + p0);
    console.info("Android sendEvent eventParams >>>>>>>>>>>>>>>>>>>>>>> " + JSON.stringify(p1));
    console.info("Android sendEvent duration >>>>>>>>>>>>>>>>>>>>>>> " + p2);
    for (var _bXn = 0; _bXn < this.eventStartArr.length; _bXn++) {
      if (p0.startsWith(this.eventStartArr[_bXn])) {
        jsb.reflection.callStaticMethod("org/cocos2dx/javascript/AppActivity", "send", "(Ljava/lang/String;Ljava/lang/String;)V", p0, JSON.stringify(p1));
        break;
      }
    }
    p1 && p1.time && (p2 = p1.time);
    var _cfq = {
      appkey: this.platformConfig.appKey,
      uuid: $9GameUser.GameUser.getInstance().uuid,
      android_id: null === (_bJo = _IU.androidEventProps) || undefined === _bJo ? undefined : _bJo.android_id,
      idfa: null,
      idfv: null,
      gaid: null === (_bJJ = _IU.androidEventProps) || undefined === _bJJ ? undefined : _bJJ.gaid,
      ad_network: null === (_bKe = _IU.androidEventProps) || undefined === _bKe ? undefined : _bKe.ad_network,
      campaign_id: null === (_bKz = _IU.androidEventProps) || undefined === _bKz ? undefined : _bKz.campaign_id,
      campaign_name: null === (_bKU = _IU.androidEventProps) || undefined === _bKU ? undefined : _bKU.campaign_name,
      site_id: null === (_bLp = _IU.androidEventProps) || undefined === _bLp ? undefined : _bLp.campaign_name,
      referrer: null,
      version: null === (_bLK = _IU.androidEventProps) || undefined === _bLK ? undefined : _bLK.network_type.version,
      network_type: null === (_bMf = _IU.androidEventProps) || undefined === _bMf ? undefined : _bMf.network_type,
      os_version: null === (_bMA = _IU.androidEventProps) || undefined === _bMA ? undefined : _bMA.os_version,
      device_model: null === (_bMV = _IU.androidEventProps) || undefined === _bMV ? undefined : _bMV.network_type.device_model,
      brand: null === (_bNq = _IU.androidEventProps) || undefined === _bNq ? undefined : _bNq.network_type.brand,
      orientation: null === (_bNL = _IU.androidEventProps) || undefined === _bNL ? undefined : _bNL.orientation,
      resolution_width: null === (_bOg = _IU.androidEventProps) || undefined === _bOg ? undefined : _bOg.resolution_width,
      resolution_height: null === (_bOB = _IU.androidEventProps) || undefined === _bOB ? undefined : _bOB.resolution_height,
      ua: "",
      event_id: p0,
      event_param: p1,
      os_type: "android",
      install_time: $9GameUser.GameUser.getInstance().installTime,
      event_time: $9TimeUtils.TimeUtils.formatDate(new Date())
    };
    for (var _cYQ in _cfq) {
      _cfq.hasOwnProperty(_cYQ) && console.log("sendEvent-属性名：", _cYQ, "，属性值：", _cfq[_cYQ]);
    }
    $9HttpUtils.HttpUtils.doPost($9GameConfig.GameConfig.adminUrlBase + "v1/dygame/event", null, _cfq, true, function (p3, p4) {
      console.info("tt sendEvent isSuccess: " + p3 + "  data: ", p4);
      try {
        if (!(p3 && null != p4.code && 200 == p4.code)) {
          console.info("tt start start backup admin =============>>>>>>>>>>>>>>>>");
          $9SysData.SysData.getInstance().startBackupAdmin = true;
        }
      } catch (_0x7e933) {
        console.info("tt sendEvent catch: ", _0x7e933);
      }
    });
  };
  _ctor.prototype.setCloudStorageSync = function () {};
  _ctor.prototype.setStorageSync = function () {};
  _ctor.prototype.shareAppMessage = function (p0) {
    jsb.reflection.callStaticMethod("org/cocos2dx/javascript/AppActivity", "share", "(Ljava/lang/String;Ljava/lang/String;)V", p0.title, p0.desc);
  };
  _ctor.prototype.showFavoriteGuide = function () {};
  _ctor.prototype.updateVersion = function () {};
  _ctor.prototype.vibrateLong = function () {};
  _ctor.prototype.vibrateShort = function () {};
  _ctor.androidEventProps = null;
  return _IU = cc__decorate([ccp_ccclass], _ctor);
}();
exports.Android = exp_Android;