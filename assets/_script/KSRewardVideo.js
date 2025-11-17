Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.KSRewardVideo = undefined;
var $9Instance = require("Instance");
var $9AudioManager = require("AudioManager");
var $9ToastManager = require("ToastManager");
var $9SysData = require("SysData");
var $9GameData = require("GameData");
var $9EventManager = require("EventManager");
var $9GameEvent = require("GameEvent");
var _0xb0138 = window.ks;
var exp_KSRewardVideo = function () {
  function _ctor() {
    this._rewardVideoAd = new Map();
    this._rewardComplete = new Map();
    this.playing = false;
  }
  _ctor.getInstance = function () {
    return $9Instance.Instance.get(_ctor);
  };
  _ctor.prototype.create = function (p0, p1) {
    var _sq = this;
    var _sS = this;
    this._rewardComplete.set(p0, p1);
    if (0 == this._rewardVideoAd.has(p0)) {
      console.log("创建视频", p0);
      var _wn = _0xb0138.createRewardedVideoAd({
        adUnitId: p0
      });
      if (_wn) {
        _wn.onLoad(function () {
          console.log("广告加载完成");
          if (0 == $9GameData.GameData.isOwnAd) {
            $9GameData.GameData.isOwnAd = true;
            $9EventManager.EventManager.getInstance().postEvent($9GameEvent.GameEvent.EVENT_GAME_UPDATE_AD_COUPONS);
          }
        });
        _wn.onError(function (p2) {
          var _FO = p2.errCode;
          console.log("广告拉取失败 ", p0, _FO);
          _sq.playing = false;
          cc.game.resume();
          $9AudioManager.AudioManager.getInstance().resumeAll();
          if (1005 == _FO || 1006 == _FO || 1007 == _FO) {
            $9ToastManager.ToastManager.getInstance().show("获取广告失败！");
          } else if (1004 == _FO) {
            $9GameData.GameData.isOwnAd = false;
            $9EventManager.EventManager.getInstance().postEvent($9GameEvent.GameEvent.EVENT_GAME_UPDATE_AD_COUPONS);
            $9ToastManager.ToastManager.getInstance().show("今日广告已看完，请分享！");
          } else {
            $9ToastManager.ToastManager.getInstance().show("观看完整广告才可以获得奖励！");
          }
          var _UG = _sS._rewardComplete.get(p0);
          null != _UG && _UG(_FO);
        });
        _wn.onClose(function (p2) {
          cc.game.resume();
          $9AudioManager.AudioManager.getInstance().resumeAll();
          _sq._rewardVideoAd.get(p0).showing = false;
          if (p2 && p2.isEnded) {
            _sq.playing = false;
            console.log("视频播放完毕", p2);
            var _bee = _sS._rewardComplete.get(p0);
            null != _bee && _bee(true);
          } else {
            var _bgT = _sS._rewardComplete.get(p0);
            null != _bgT && _bgT(false);
            console.log("中途退出");
          }
        });
      } else {
        console.log("创建激励视频组件失败");
      }
      this._rewardVideoAd.set(p0, _wn);
    }
  };
  _ctor.prototype.destroy = function (p0) {
    if (this._rewardVideoAd.has(p0)) {
      this._rewardVideoAd.get(p0).destroy();
      this._rewardVideoAd["delete"](p0);
      this._rewardComplete["delete"](p0);
    }
  };
  _ctor.prototype.playVideo = function (p0, p1) {
    var _btC = this;
    0 == this.playing && (this.playing = true);
    this.create(p0, p1);
    this._rewardVideoAd.get(p0).show().then(function () {
      _btC._gamePause();
    }).catch(function (p2) {
      _btC.playing = false;
      console.log(" 激励存在异常", p2);
      $9ToastManager.ToastManager.getInstance().show("获取广告失败！");
    });
  };
  _ctor.prototype._gamePause = function () {
    "ios" == _0xb0138.getSystemInfoSync().platform && ($9SysData.SysData.getInstance().playRewardVideoAd = true);
    console.log(" 激励视频展示成功 ");
    $9AudioManager.AudioManager.getInstance().pauseAll();
  };
  return _ctor;
}();
exports.KSRewardVideo = exp_KSRewardVideo;