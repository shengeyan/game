Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.TTRewardVideo = undefined;
var $9GameData = require("GameData");
var $9GameEvent = require("GameEvent");
var $9AudioManager = require("AudioManager");
var $9SysData = require("SysData");
var $9EventManager = require("EventManager");
var $9ToastManager = require("ToastManager");
var $9Instance = require("Instance");
var _0x1f7d6e = window.tt;
var exp_TTRewardVideo = function () {
  function _ctor() {
    this._rewardVideoAd = new Map();
    this._rewardComplete = new Map();
    this.playing = false;
    this._currentAdUnitId = null;
  }
  _ctor.getInstance = function () {
    return $9Instance.Instance.get(_ctor);
  };
  _ctor.prototype.create = function (p0, p1, p2) {
    var _tm = this;
    undefined === p2 && (p2 = null);
    var _uP = this;
    console.info("TTRewardVideo multiReward: ", p2);
    this._rewardComplete.set(p0, p1);
    if (0 == this._rewardVideoAd.has(p0)) {
      console.log("创建视频", p0);
      var _zu = p2 ? _0x1f7d6e.createRewardedVideoAd({
        adUnitId: p0,
        multiton: true,
        multitonRewardMsg: p2.multitonRewardMsg,
        multitonRewardTimes: p2.multitonRewardTimes,
        progressTip: p2.progressTip
      }) : _0x1f7d6e.createRewardedVideoAd({
        adUnitId: p0,
        multiton: false
      });
      _zu.onLoad(function () {
        console.log("广告加载完成");
        if (0 == $9GameData.GameData.isOwnAd) {
          $9GameData.GameData.isOwnAd = true;
          $9EventManager.EventManager.getInstance().postEvent($9GameEvent.GameEvent.EVENT_GAME_UPDATE_AD_COUPONS);
        }
      });
      _zu.onError(function (p3) {
        var _NY = p3.errCode;
        console.log("广告拉取失败 ", p0, _NY);
        _tm.playing = false;
        cc.game.resume();
        $9AudioManager.AudioManager.getInstance().resumeAll();
        if (1005 == _NY || 1006 == _NY || 1007 == _NY) {
          $9ToastManager.ToastManager.getInstance().show("获取广告失败！");
        } else if (1004 == _NY) {
          $9GameData.GameData.isOwnAd = false;
          $9EventManager.EventManager.getInstance().postEvent($9GameEvent.GameEvent.EVENT_GAME_UPDATE_AD_COUPONS);
          $9ToastManager.ToastManager.getInstance().show("今日广告已看完，请分享！");
        } else {
          $9ToastManager.ToastManager.getInstance().show("观看完整广告才可以获得奖励！");
        }
        var _bco = _uP._rewardComplete.get(p0);
        null != _bco && _bco(_NY);
      });
      _zu.onClose(function (p3) {
        cc.game.resume();
        $9AudioManager.AudioManager.getInstance().resumeAll();
        _tm._rewardVideoAd.get(p0).showing = false;
        if (p3 && p3.isEnded) {
          _tm.playing = false;
          console.log("视频播放完毕", p3);
          var _blr = _uP._rewardComplete.get(p0);
          null != _blr && _blr(true, p3.count);
        } else {
          console.log("中途退出", p3);
          var _bpj = _uP._rewardComplete.get(p0);
          null != _bpj && _bpj(false, p3.count);
        }
      });
      this._rewardVideoAd.set(p0, _zu);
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
    var _bBt = this;
    null != this._currentAdUnitId && p0 != this._currentAdUnitId && this.destroy(this._currentAdUnitId);
    this._currentAdUnitId = p0;
    0 == this.playing && (this.playing = true);
    this.create(p0, p1, p2);
    this._rewardVideoAd.get(p0).show().then(function () {
      _bBt._gamePause();
    }).catch(function () {
      console.log(" 激励存在异常，尝试2次拉去 ");
      _bBt._rewardVideoAd.get(p0).load().then(function () {
        _bBt._gamePause();
      }).catch(function () {
        _bBt.playing = false;
      });
    });
  };
  _ctor.prototype._gamePause = function () {
    "ios" == _0x1f7d6e.getSystemInfoSync().platform && ($9SysData.SysData.getInstance().playRewardVideoAd = true);
    console.log(" 激励视频展示成功 ");
    $9AudioManager.AudioManager.getInstance().pauseAll();
  };
  return _ctor;
}();
exports.TTRewardVideo = exp_TTRewardVideo;