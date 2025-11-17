Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.GameShareManager = undefined;
var $9Instance = require("Instance");
var $9PlatformUtils = require("PlatformUtils");
var $9TypeUtils = require("TypeUtils");
var $9GameConfig = require("GameConfig");
var $9GameUser = require("GameUser");
var $9GameManager = require("GameManager");
var exp_GameShareManager = function () {
  function _ctor() {
    this._adConvertShareAllLimitCount = 3;
    this._adConvertShareS1LimitCount = 2;
    this._adConvertShareS1TrigFirst = -1;
    this._adConvertShareS1TrigInterval = 1;
    this._adConvertShareS1TrigLimit = 1;
    this._adConvertShareS2LimitCount = 3;
    this._adConvertShareS2TrigFirst = -1;
    this._adConvertShareS2TrigInterval = 5;
    this._adConvertShareS2TrigLimit = 1;
    this._shareScene = "";
  }
  _ctor.getInstance = function () {
    return $9Instance.Instance.get(_ctor);
  };
  _ctor.prototype.initShareConfigs = function (p0) {
    $9GameConfig.GameConfig.logSwitch && console.log("拉取到后台分享配置：", p0);
    if ($9TypeUtils.TypeUtils.isAllNull(p0)) {
      $9GameConfig.GameConfig.logSwitch && console.log("后台分享配置格式不合法，启用默认配置");
    } else {
      this._adConvertShareAllLimitCount = p0.s0[0] || 0;
      this._adConvertShareS1LimitCount = p0.s1[0] || 0;
      this._adConvertShareS1TrigFirst = p0.s1[1] || -1;
      this._adConvertShareS1TrigInterval = p0.s1[2] || 0;
      this._adConvertShareS1TrigLimit = p0.s1[3] || 0;
      this._adConvertShareS2LimitCount = p0.s2[0] || -1;
      this._adConvertShareS2TrigFirst = p0.s2[1] || 0;
      this._adConvertShareS2TrigInterval = p0.s2[2] || 0;
      this._adConvertShareS2TrigLimit = p0.s2[3] || 0;
    }
  };
  _ctor.prototype.setShareSuccess = function () {
    $9GameUser.GameUser.getInstance().adConvertShareTodayCount++;
    if ("S1" == this._shareScene) {
      $9GameUser.GameUser.getInstance().adConvertShareTodayS1Level = $9GameUser.GameUser.getInstance().adConvertShareTodayS1Level + this._adConvertShareS1TrigInterval;
    } else {
      "S2" == this._shareScene && ($9GameUser.GameUser.getInstance().adConvertShareTodayS2Level = $9GameUser.GameUser.getInstance().adConvertShareTodayS2Level + this._adConvertShareS2TrigInterval);
    }
  };
  _ctor.prototype.checkS1Condition = function () {
    return !(!$9PlatformUtils.PlatformUtils.isWechat() || (-1 == this._adConvertShareS1TrigFirst ? ($9GameConfig.GameConfig.logSwitch && console.log("!!!广告转分享!!!S1场景首次触发条件为-1(不触发)"), 1) : $9GameUser.GameUser.getInstance().adConvertShareTodayCount >= this._adConvertShareS1LimitCount ? ($9GameConfig.GameConfig.logSwitch && console.log("!!!广告转分享!!!S1场景触发次数超过限制"), 1) : 1 == this._adConvertShareS1TrigLimit && $9GameUser.GameUser.getInstance().adConvertShareTodayCount > this._adConvertShareAllLimitCount ? ($9GameConfig.GameConfig.logSwitch && console.log("!!!广告转分享!!!S1场景触发次数超过总限制"), 1) : $9GameUser.GameUser.getInstance().currentLevel < this._adConvertShareS1TrigFirst ? ($9GameConfig.GameConfig.logSwitch && console.log("!!!广告转分享!!!S1场景首次触发条件未达到"), 1) : 0 !== $9GameUser.GameUser.getInstance().adConvertShareTodayS1Level && $9GameUser.GameUser.getInstance().adConvertShareTodayS1Level > $9GameUser.GameUser.getInstance().currentLevel ? ($9GameConfig.GameConfig.logSwitch && console.log("!!!广告转分享!!!S1场景触发间隔条件未达到:", $9GameUser.GameUser.getInstance().adConvertShareTodayS2Level), 1) : $9GameManager.GameManager.getInstance().currentLevelProgress >= 50 ? ($9GameConfig.GameConfig.logSwitch && console.log("!!!广告转分享!!!S1场景触发进度条件不满足"), 1) : ($9GameUser.GameUser.getInstance().adConvertShareTodayS1Level = $9GameUser.GameUser.getInstance().currentLevel, this._shareScene = "S1", 0)));
  };
  _ctor.prototype.checkS2Condition = function () {
    return !(!$9PlatformUtils.PlatformUtils.isWechat() || (-1 == this._adConvertShareS2TrigFirst ? ($9GameConfig.GameConfig.logSwitch && console.log("!!!广告转分享!!!S2场景首次触发条件为-1(不触发)"), 1) : $9GameUser.GameUser.getInstance().adConvertShareTodayCount >= this._adConvertShareS2LimitCount ? ($9GameConfig.GameConfig.logSwitch && console.log("!!!广告转分享!!!S2场景触发次数超过限制"), 1) : 1 == this._adConvertShareS2TrigLimit && $9GameUser.GameUser.getInstance().adConvertShareTodayCount > this._adConvertShareAllLimitCount ? ($9GameConfig.GameConfig.logSwitch && console.log("!!!广告转分享!!!S2场景触发次数超过总限制"), 1) : $9GameUser.GameUser.getInstance().currentLevel < this._adConvertShareS2TrigFirst ? ($9GameConfig.GameConfig.logSwitch && console.log("!!!广告转分享!!!S2场景首次触发条件未达到"), 1) : 0 !== $9GameUser.GameUser.getInstance().adConvertShareTodayS2Level && $9GameUser.GameUser.getInstance().adConvertShareTodayS2Level > $9GameUser.GameUser.getInstance().currentLevel ? ($9GameConfig.GameConfig.logSwitch && console.log("!!!广告转分享!!!S2场景触发间隔条件未达到:", $9GameUser.GameUser.getInstance().adConvertShareTodayS2Level), 1) : ($9GameUser.GameUser.getInstance().adConvertShareTodayS2Level = $9GameUser.GameUser.getInstance().currentLevel, this._shareScene = "S2", 0)));
  };
  return _ctor;
}();
exports.GameShareManager = exp_GameShareManager;