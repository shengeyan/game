Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.GameUser = undefined;
var $9PlatformManager = require("PlatformManager");
var $9LocalStorageUtils = require("LocalStorageUtils");
var $9LZString = require("LZString");
var $9PlatformUtils = require("PlatformUtils");
var $9StringUtils = require("StringUtils");
var $9TimeUtils = require("TimeUtils");
var $9TypeUtils = require("TypeUtils");
var exp_GameUser = function () {
  function _ctor() {
    this._audio = true;
    this._bgm = true;
    this._vibration = true;
    this._uuid = "";
    this._sendLoginEvent = false;
    this._cloudStorage = false;
    this._openid = "";
    this._unionId = "";
    this._clickId = "";
    this._projectId = "";
    this._promotionId = "";
    this._sceneId = "";
    this._lastVersion = "";
    this._sidebarCardRewardDate = "";
    this._levelPassRateDate = "";
    this._deskEnterRewardDate = "";
    this._installTime = "";
    this._todayDate = "";
    this._todayTime = 0;
    this._exitTime = 0;
    this._onlinePlaytime = 0;
    this._userName = "";
    this._userIcon = "";
    this._feedbackSubmitTime = 0;
    this._userGameExchange = [];
    this._adCouponsWatchRecord = {};
    this._subscribeMessageTmplIds = [];
    this._isFeedTriggered = false;
    this._isGameUpdateTriggered = false;
    this._feedRewardToday = false;
    this._showTimesCount = {};
    this._rewardedVideoAdCount = 0;
    this._showAdTime = 0;
    this._ttSideBarPopBackHome = false;
    this._ttSideBarPopNextLevel = false;
    this._dataSubmitVersion = 0;
    this._adConvertShareTodayCount = 0;
    this._adConvertShareTodayS2Level = 0;
    this._adConvertShareTodayS1Level = 0;
    this._adVideoTime = [];
    this._currentLevel = 1;
    this._currentSaveDate = null;
    this._ownPropNum = {};
    this._newPlayUnlock = {};
    this._collectLevel = 0;
    this._collectRed = false;
    this._heart = 5;
    this._heartTime = 0;
    this._heartInfiniteVideoCount = 0;
    this._dailyHeart = false;
    this._callback = "";
    this._ksCampaignId = "";
    this._ksUnitId = "";
    this._campaignId = "";
    this._unitId = "";
  }
  Object.defineProperty(_ctor.prototype, "campaignId", {
    get() {
      return this._campaignId;
    },
    set(p0) {
      this._campaignId = p0;
      this.save("_campaignId", this._campaignId);
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "unitId", {
    get() {
      return this._unitId;
    },
    set(p0) {
      this._unitId = p0;
      this.save("_unitId", this._unitId);
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "callback", {
    get() {
      return this._callback;
    },
    set(p0) {
      this._callback = p0;
      this.save("_callback", this._callback);
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "ksCampaignId", {
    get() {
      return this._ksCampaignId;
    },
    set(p0) {
      this._ksCampaignId = p0;
      this.save("_ksCampaignId", this._ksCampaignId);
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "ksUnitId", {
    get() {
      return this._ksUnitId;
    },
    set(p0) {
      this._ksUnitId = p0;
      this.save("_ksUnitId", this._ksUnitId);
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "userName", {
    get() {
      return this._userName;
    },
    set(p0) {
      this._userName = p0;
      this.save("_userName", this._userName);
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "userIcon", {
    get() {
      return this._userIcon;
    },
    set(p0) {
      this._userIcon = p0;
      this.save("_userIcon", this._userIcon);
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "sidebarCardRewardDate", {
    get() {
      return this._sidebarCardRewardDate;
    },
    set(p0) {
      this._sidebarCardRewardDate = p0;
      this.save("_sidebarCardRewardDate", this._sidebarCardRewardDate);
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "levelPassRateDate", {
    get() {
      return this._levelPassRateDate;
    },
    set(p0) {
      this._levelPassRateDate = p0;
      this.save("_levelPassRateDate", this._levelPassRateDate);
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "deskEnterRewardDate", {
    get() {
      return this._deskEnterRewardDate;
    },
    set(p0) {
      this._deskEnterRewardDate = p0;
      this.save("_deskEnterRewardDate", this._deskEnterRewardDate);
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "lastVersion", {
    get() {
      return this._lastVersion;
    },
    set(p0) {
      this._lastVersion = p0;
      this.save("_lastVersion", this._lastVersion);
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "todayDate", {
    get() {
      return this._todayDate;
    },
    set(p0) {
      this._todayDate = p0;
      this.save("_todayDate", this._todayDate);
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "todayTime", {
    get() {
      return this._todayTime;
    },
    set(p0) {
      this._todayTime = p0;
      this.save("_todayTime", this._todayTime);
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "exitTime", {
    get() {
      return this._exitTime;
    },
    set(p0) {
      this._exitTime = p0;
      this.save("_exitTime", this._exitTime);
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "uuid", {
    get() {
      return this._uuid;
    },
    set(p0) {
      this._uuid = p0;
      this.save("_uuid", this._uuid);
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "installTime", {
    get() {
      return this._installTime;
    },
    set(p0) {
      this._installTime = p0;
      this.save("_installTime", this._installTime);
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "sendLoginEvent", {
    get() {
      return this._sendLoginEvent;
    },
    set(p0) {
      this._sendLoginEvent = p0;
      this.save("_sendLoginEvent", this._sendLoginEvent);
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "cloudStorage", {
    get() {
      return this._cloudStorage;
    },
    set(p0) {
      this._cloudStorage = p0;
      this.save("_cloudStorage", this._cloudStorage);
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "audio", {
    get() {
      return this._audio;
    },
    set(p0) {
      this._audio = p0;
      this.save("_audio", this._audio);
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "bgm", {
    get() {
      return this._bgm;
    },
    set(p0) {
      this._bgm = p0;
      this.save("_bgm", this._bgm);
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "vibration", {
    get() {
      return this._vibration;
    },
    set(p0) {
      this._vibration = p0;
      this.save("_vibration", this._vibration);
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "openid", {
    get() {
      return this._openid;
    },
    set(p0) {
      this._openid = p0;
      this.save("_openid", this._openid);
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "unionId", {
    get() {
      return this._unionId;
    },
    set(p0) {
      this._unionId = p0;
      this.save("_unionId", this._unionId);
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "clickId", {
    get() {
      return this._clickId;
    },
    set(p0) {
      this._clickId = p0;
      this.save("_clickId", this._clickId);
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "projectId", {
    get() {
      return this._projectId;
    },
    set(p0) {
      this._projectId = p0;
      this.save("_projectId", this._projectId);
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "promotionId", {
    get() {
      return this._promotionId;
    },
    set(p0) {
      this._promotionId = p0;
      this.save("_promotionId", this._promotionId);
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "sceneId", {
    get() {
      return this._sceneId;
    },
    set(p0) {
      this._sceneId = p0;
      this.save("_sceneId", this._sceneId);
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "feedbackSubmitTime", {
    get() {
      return this._feedbackSubmitTime;
    },
    set(p0) {
      this._feedbackSubmitTime = p0;
      this.save("_feedbackSubmitTime", this._feedbackSubmitTime);
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "userGameExchange", {
    get() {
      return this._userGameExchange;
    },
    set(p0) {
      this._userGameExchange = p0;
      this.save("_userGameExchange", this._userGameExchange);
    },
    enumerable: false,
    configurable: true
  });
  _ctor.prototype.pushUserGameExchange = function (p0) {
    this._userGameExchange.push(p0);
    this.save("_userGameExchange", this._userGameExchange);
  };
  Object.defineProperty(_ctor.prototype, "adCouponsWatchRecord", {
    get() {
      return this._adCouponsWatchRecord;
    },
    set(p0) {
      this._adCouponsWatchRecord = p0;
      this.save("_adCouponsWatchRecord", this._adCouponsWatchRecord);
    },
    enumerable: false,
    configurable: true
  });
  _ctor.prototype.getAdCouponsWatchRecord = function (p0) {
    this._adCouponsWatchRecord[p0] || (this._adCouponsWatchRecord[p0] = 0);
    return this._adCouponsWatchRecord[p0];
  };
  _ctor.prototype.setAdCouponsWatchRecord = function (p0, p1) {
    undefined === p1 && (p1 = 0);
    this._adCouponsWatchRecord[p0] = p1;
    this.save("_adCouponsWatchRecord", this._adCouponsWatchRecord);
  };
  _ctor.prototype.addAdCouponsWatchRecord = function (p0) {
    this._adCouponsWatchRecord[p0]++;
    this.save("_adCouponsWatchRecord", this._adCouponsWatchRecord);
    return this._adCouponsWatchRecord[p0];
  };
  Object.defineProperty(_ctor.prototype, "subscribeMessageTmplIds", {
    get() {
      return this._subscribeMessageTmplIds;
    },
    set(p0) {
      this._subscribeMessageTmplIds = p0;
      this.save("_subscribeMessageTmplIds", this._subscribeMessageTmplIds);
    },
    enumerable: false,
    configurable: true
  });
  _ctor.prototype.setSubscribeMessageTmplIds = function (p0) {
    if (-1 == this._subscribeMessageTmplIds.indexOf(p0)) {
      this._subscribeMessageTmplIds.push(p0);
      this.save("_subscribeMessageTmplIds", this._subscribeMessageTmplIds);
    }
  };
  Object.defineProperty(_ctor.prototype, "isFeedTriggered", {
    get() {
      return this._isFeedTriggered;
    },
    set(p0) {
      this._isFeedTriggered = p0;
      this.save("_isFeedTriggered", this._isFeedTriggered);
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "isGameUpdateTriggered", {
    get() {
      return this._isGameUpdateTriggered;
    },
    set(p0) {
      this._isGameUpdateTriggered = p0;
      this.save("_isGameUpdateTriggered", this._isGameUpdateTriggered);
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "feedRewardToday", {
    get() {
      return this._feedRewardToday;
    },
    set(p0) {
      this._feedRewardToday = p0;
      this.save("_feedRewardToday", this._feedRewardToday);
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "showTimesCount", {
    get() {
      return this._showTimesCount;
    },
    set(p0) {
      this._showTimesCount = p0;
      this.saveShowTimesCount();
    },
    enumerable: false,
    configurable: true
  });
  _ctor.prototype.saveShowTimesCount = function () {
    this.save("_showTimesCount", this._showTimesCount);
  };
  Object.defineProperty(_ctor.prototype, "showAdTime", {
    get() {
      return this._showAdTime;
    },
    set(p0) {
      this._showAdTime = p0;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "rewardedVideoAdCount", {
    get() {
      return this._rewardedVideoAdCount;
    },
    set(p0) {
      this._rewardedVideoAdCount = p0;
      this.save("_rewardedVideoAdCount", this._rewardedVideoAdCount);
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "onlinePlaytime", {
    get() {
      return this._onlinePlaytime;
    },
    set(p0) {
      this._onlinePlaytime = p0;
      this.save("_onlinePlaytime", this._onlinePlaytime);
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "ttSideBarPopBackHome", {
    get() {
      return this._ttSideBarPopBackHome;
    },
    set(p0) {
      this._ttSideBarPopBackHome = p0;
      this.save("_ttSideBarPopBackHome", this._ttSideBarPopBackHome);
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "ttSideBarPopNextLevel", {
    get() {
      return this._ttSideBarPopNextLevel;
    },
    set(p0) {
      this._ttSideBarPopNextLevel = p0;
      this.save("_ttSideBarPopNextLevel", this._ttSideBarPopNextLevel);
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "dataSubmitVersion", {
    get() {
      return this._dataSubmitVersion;
    },
    set(p0) {
      this._dataSubmitVersion = p0;
      this.save("_dataSubmitVersion", this._dataSubmitVersion);
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "adConvertShareTodayCount", {
    get() {
      return this._adConvertShareTodayCount;
    },
    set(p0) {
      this._adConvertShareTodayCount = p0;
      this.save("_adConvertShareTodayCount", this._adConvertShareTodayCount);
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "adConvertShareTodayS2Level", {
    get() {
      return this._adConvertShareTodayS2Level;
    },
    set(p0) {
      this._adConvertShareTodayS2Level = p0;
      this.save("_adConvertShareTodayS2Level", this._adConvertShareTodayS2Level);
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "adConvertShareTodayS1Level", {
    get() {
      return this._adConvertShareTodayS1Level;
    },
    set(p0) {
      this._adConvertShareTodayS1Level = p0;
      this.save("_adConvertShareTodayS1Level", this._adConvertShareTodayS1Level);
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "adVideoTime", {
    get() {
      return this._adVideoTime;
    },
    set(p0) {
      this._adVideoTime = p0;
      this.save("_adVideoTime", this._adVideoTime);
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "currentLevel", {
    get() {
      return this._currentLevel;
    },
    set(p0) {
      this._currentLevel = p0;
      this.save("_currentLevel", this._currentLevel);
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "currentSaveDate", {
    get() {
      return this._currentSaveDate;
    },
    set(p0) {
      this._currentSaveDate = p0;
      this.save("_currentSaveDate", this._currentSaveDate);
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "ownPropNum", {
    get() {
      return this._ownPropNum;
    },
    set(p0) {
      this._ownPropNum = p0;
      this.save("_ownPropNum", this._ownPropNum);
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "newPlayUnlock", {
    get() {
      return this._newPlayUnlock;
    },
    set(p0) {
      this._newPlayUnlock = p0;
      this.save("_newPlayUnlock", this._newPlayUnlock);
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "collectLevel", {
    get() {
      return this._collectLevel;
    },
    set(p0) {
      this._collectLevel = p0;
      this.save("_collectLevel", this._collectLevel);
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "collectRed", {
    get() {
      return this._collectRed;
    },
    set(p0) {
      this._collectRed = p0;
      this.save("_collectRed", this._collectRed);
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "heart", {
    get() {
      return this._heart;
    },
    set(p0) {
      this._heart = p0;
      this.save("_heart", this._heart);
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "heartTime", {
    get() {
      return this._heartTime;
    },
    set(p0) {
      this._heartTime = p0;
      this.save("_heartTime", this._heartTime);
    },
    enumerable: false,
    configurable: true
  });
  _ctor.prototype.setTempHeartTime = function (p0) {
    this._heartTime = p0;
  };
  _ctor.prototype.saveHeartTime = function () {
    this.save("_heartTime", this._heartTime);
  };
  Object.defineProperty(_ctor.prototype, "heartInfiniteVideoCount", {
    get() {
      return this._heartInfiniteVideoCount;
    },
    set(p0) {
      this._heartInfiniteVideoCount = p0;
      this.save("_heartInfiniteVideoCount", this._heartInfiniteVideoCount);
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "dailyHeart", {
    get() {
      return this._dailyHeart;
    },
    set(p0) {
      this._dailyHeart = p0;
      this.save("_dailyHeart", this._dailyHeart);
    },
    enumerable: false,
    configurable: true
  });
  _ctor.prototype.getPropNum = function (p0) {
    return this._ownPropNum[p0.toString()] || 0;
  };
  _ctor.prototype.setPropNum = function (p0, p1) {
    this._ownPropNum[p0.toString()] = p1;
    this.save("_ownPropNum", this._ownPropNum);
  };
  _ctor.prototype.getNewPlayUnlock = function (p0) {
    return this._newPlayUnlock[p0];
  };
  _ctor.prototype.setNewPlayUnlock = function (p0, p1) {
    this._newPlayUnlock[p0] = p1;
    this.save("_newPlayUnlock", this._newPlayUnlock);
  };
  _ctor.prototype.initData = function () {
    var _ieb = null;
    var _ieD = 0;
    for (var _ifh = Object.keys(this); _ieD < _ifh.length; _ieD++) {
      var _igR = _ifh[_ieD];
      _ieb = _igR;
      "_" == _igR[0] && (_ieb = _igR.substring(1));
      this[_ieb] = $9LocalStorageUtils.LocalStorageUtils.getInstance().getItem(_igR, this[_igR]);
    }
  };
  _ctor.prototype.resetDayData = function () {
    this.ttSideBarPopBackHome = false;
    this.ttSideBarPopNextLevel = false;
    this.isGameUpdateTriggered = false;
    this.feedRewardToday = false;
    this.isFeedTriggered = false;
    this.adConvertShareTodayCount = 0;
    this.adConvertShareTodayS2Level = 0;
    this.adConvertShareTodayS1Level = 0;
  };
  _ctor.prototype.resetWeekData = function () {};
  _ctor.prototype.save = function (p0, p1) {
    if ($9TypeUtils.TypeUtils.isObj(p1) || $9TypeUtils.TypeUtils.isArray(p1)) {
      $9LocalStorageUtils.LocalStorageUtils.getInstance().setItem(p0, JSON.stringify(p1));
    } else {
      $9LocalStorageUtils.LocalStorageUtils.getInstance().setItem(p0, p1);
    }
  };
  _ctor.prototype.firstInstall = function () {};
  _ctor.prototype.getRegisterDay = function () {
    var _iDA = new Date(_ctor.getInstance().installTime.replace(" ", "T")).getTime();
    return $9TimeUtils.TimeUtils.getDiffStdDay(_iDA / 1e3, $9TimeUtils.TimeUtils.getTime() / 1e3) + 1;
  };
  _ctor.getInstance = function () {
    if (null == this._instance) {
      this._instance = new _ctor();
      this._instance.initData();
      if ("" == this._instance._uuid) {
        this._instance.uuid = $9StringUtils.StringUtils.getInstance().uuid(), this._instance.installTime = $9TimeUtils.TimeUtils.formatDate(new Date()), this._instance.firstInstall();
      }
    }
    return this._instance;
  };
  _ctor.getAllData = function () {
    var _iQG = {};
    var _iRg = null;
    var _iRI = 0;
    for (var _iSm = Object.keys(this._instance); _iRI < _iSm.length; _iRI++) {
      var _iUg = _iSm[_iRI];
      _iRg = _iUg;
      "_" == _iUg[0] && (_iRg = _iUg.substring(1));
      _iQG[_iRg] = $9LocalStorageUtils.LocalStorageUtils.getInstance().getItem(_iUg, this._instance[_iUg]);
    }
    return _iQG;
  };
  _ctor.sendData = function () {
    if ($9PlatformUtils.PlatformUtils.isWechat() || $9PlatformUtils.PlatformUtils.isTT()) {
      _ctor.getInstance().dataSubmitVersion = _ctor.getInstance().dataSubmitVersion + 1;
      var _jel = this.getAllData();
      var _jfc = ["newPlayUnlock", "currentSaveDate", "collectRed", "heartTime"];
      for (var _jgS = 0; _jgS < _jfc.length; _jgS++) {
        delete _jel[_jfc[_jgS]];
      }
      cc.log("userData>>>>>>>>>>>>>>>>>>>>>", _jel);
      cc.log("userData>>>>>>>>>>>>>>>>>>>>>", JSON.stringify(_jel));
      cc.log("userData>>>>>>>>>>>>>>>>>>>>>", $9LZString.LZString.compressToBase64(JSON.stringify(_jel)));
      $9PlatformManager.PlatformManager.getInstance().sendEvent("userData", {
        userData: $9LZString.LZString.compressToBase64(JSON.stringify(_jel)),
        version: _ctor.getInstance().dataSubmitVersion
      });
    }
    $9PlatformManager.PlatformManager.getInstance().setUserCloudStorage(_ctor.getInstance().currentLevel);
  };
  _ctor.prototype.recoverData = function (p0) {
    var _jwb = JSON.parse($9LZString.LZString.decompressFromBase64(p0));
    var _jxJ = null;
    var _jyl = 0;
    for (var _jyP = Object.keys(_jwb); _jyl < _jyP.length; _jyl++) {
      var _jAE = _jyP[_jyl];
      _jxJ = _jAE;
      "_" == _jAE[0] && (_jxJ = _jAE.substring(1));
      this[_jxJ] = $9LocalStorageUtils.LocalStorageUtils.getInstance().getItem(_jAE, _jwb[_jAE]);
    }
  };
  _ctor._instance = null;
  return _ctor;
}();
exports.GameUser = exp_GameUser;