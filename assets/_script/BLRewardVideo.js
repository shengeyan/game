var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.BLRewardVideo = undefined;
var $9GameData = require("GameData");
var $9GameUser = require("GameUser");
var $9GameEvent = require("GameEvent");
var $9AudioManager = require("AudioManager");
var $9SysData = require("SysData");
var $9EventManager = require("EventManager");
var $9ToastManager = require("ToastManager");
var $9Instance = require("Instance");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var _0x295b15 = window.bl;
var exp_BLRewardVideo = function () {
  function _ctor() {
    this._rewardVideoAd = new Map();
    this._rewardComplete = new Map();
    this.playing = false;
    this._currentAdUnitId = null;
  }
  var _LI;
  _LI = _ctor;
  _ctor.getInstance = function () {
    return $9Instance.Instance.get(_LI);
  };
  _ctor.prototype.create = function (p0, p1, p2) {
    var _PX = this;
    undefined === p2 && (p2 = null);
    var _RA = this;
    console.info("BLRewardVideo multiReward: ", p2);
    this._rewardComplete.set(p0, p1);
    if (0 == this._rewardVideoAd.has(p0)) {
      console.log("创建视频", p0);
      var _Wf = p2 ? _0x295b15.createRewardedVideoAd({
        adUnitId: p0,
        multiton: true,
        multitonRewardMsg: p2.multitonRewardMsg,
        multitonRewardTimes: p2.multitonRewardTimes,
        progressTip: p2.progressTip
      }) : _0x295b15.createRewardedVideoAd({
        adUnitId: p0,
        multiton: false
      });
      _Wf.onLoad(function () {
        console.log("广告加载完成");
        if (0 == $9GameData.GameData.isOwnAd) {
          $9GameData.GameData.isOwnAd = true;
          $9EventManager.EventManager.getInstance().postEvent($9GameEvent.GameEvent.EVENT_GAME_UPDATE_AD_COUPONS);
        }
      });
      _Wf.onError(function (p3) {
        var _bkM = p3.errCode;
        console.log("广告拉取失败 ", p0, _bkM);
        _PX.playing = false;
        cc.game.resume();
        $9AudioManager.AudioManager.getInstance().resumeAll();
        $9ToastManager.ToastManager.getInstance().show("获取广告失败！");
        if (1005 == _bkM || 1006 == _bkM || 1007 == _bkM) {
          $9ToastManager.ToastManager.getInstance().show("获取广告失败！");
        } else if (1004 == _bkM) {
          $9GameData.GameData.isOwnAd = false;
          $9EventManager.EventManager.getInstance().postEvent($9GameEvent.GameEvent.EVENT_GAME_UPDATE_AD_COUPONS);
          $9ToastManager.ToastManager.getInstance().show("今日广告已看完，请分享！");
        } else {
          $9ToastManager.ToastManager.getInstance().show("观看完整广告才可以获得奖励！");
        }
        var _bAo = _RA._rewardComplete.get(p0);
        null != _bAo && _bAo(_bkM);
      });
      _Wf.onClose(function (p3) {
        cc.game.resume();
        $9AudioManager.AudioManager.getInstance().resumeAll();
        _PX._rewardVideoAd.get(p0).showing = false;
        if (p3 && p3.isEnded || undefined === p3) {
          _PX.playing = false;
          console.log("视频播放完毕", p3);
          var _bJT = _RA._rewardComplete.get(p0);
          null != _bJT && _bJT(true, p3.count);
        } else {
          var _bMT = _RA._rewardComplete.get(p0);
          null != _bMT && _bMT(false);
          console.log("中途退出");
        }
      });
      _Wf.load();
      this._rewardVideoAd.set(p0, _Wf);
    }
  };
  _ctor.prototype.destroy = function (p0) {
    if (this._rewardVideoAd.has(p0)) {
      this._rewardVideoAd.get(p0).destroy();
      this._rewardVideoAd["delete"](p0);
      this._rewardComplete["delete"](p0);
    }
  };
  _ctor.prototype.playVideo = function (p0, p1, p2) {
    undefined === p2 && (p2 = null);
    var _bZU = this;
    null != this._currentAdUnitId && p0 != this._currentAdUnitId && this.destroy(this._currentAdUnitId);
    this._currentAdUnitId = p0;
    0 == this.playing && (this.playing = true);
    this.create(p0, p1, p2);
    _0x295b15.reportScene({
      sceneId: $9GameUser.GameUser.getInstance().sceneId
    });
    this._rewardVideoAd.get(p0).show().then(function () {
      _bZU._gamePause();
    }).catch(function () {
      console.log(" 激励存在异常，尝试2次拉去 ");
      _bZU._rewardVideoAd.get(p0).load().then(function () {
        _bZU._gamePause();
      }).catch(function () {
        _bZU.playing = false;
      });
    });
  };
  _ctor.prototype._gamePause = function () {
    "ios" == _0x295b15.getSystemInfoSync().platform && ($9SysData.SysData.getInstance().playRewardVideoAd = true);
    console.log(" 激励视频展示成功 ");
    $9AudioManager.AudioManager.getInstance().pauseAll();
  };
  return _LI = cc__decorate([ccp_ccclass], _ctor);
}();
exports.BLRewardVideo = exp_BLRewardVideo;