var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ZFBRewardVideo = undefined;
var $9Instance = require("Instance");
var $9AudioManager = require("AudioManager");
var $9ToastManager = require("ToastManager");
var $9SysData = require("SysData");
var $9GameData = require("GameData");
var $9EventManager = require("EventManager");
var $9GameEvent = require("GameEvent");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var _0x29eed1 = window.my;
var exp_ZFBRewardVideo = function () {
  function _ctor() {
    this._rewardVideoAd = new Map();
    this._rewardComplete = new Map();
    this.playing = false;
  }
  var _JU;
  _JU = _ctor;
  _ctor.getInstance = function () {
    return $9Instance.Instance.get(_JU);
  };
  _ctor.prototype.create = function (p0, p1) {
    var _NY = this;
    var _OA = this;
    console.log("准备开始创建视频", p0);
    this._rewardComplete.set(p0, p1);
    if (0 == this._rewardVideoAd.has(p0)) {
      console.log("创建视频", p0);
      var _SL = _0x29eed1.createRewardedAd({
        adUnitId: p0
      });
      _SL.onLoad(function () {
        console.log("广告加载完成");
        if (0 == $9GameData.GameData.isOwnAd) {
          $9GameData.GameData.isOwnAd = true;
          $9EventManager.EventManager.getInstance().postEvent($9GameEvent.GameEvent.EVENT_GAME_UPDATE_AD_COUPONS);
        }
      });
      _SL.onError(function (p2) {
        var _bbr = p2.errCode;
        console.log("广告拉取失败 ", p0, _bbr);
        _NY.playing = false;
        cc.game.resume();
        $9AudioManager.AudioManager.getInstance().resumeAll();
        if (2 == _bbr || 3 == _bbr || 61001 == _bbr || 61002 == _bbr || 61003 == _bbr || 61004 == _bbr) {
          $9ToastManager.ToastManager.getInstance().show("获取广告失败！");
        } else if (61e3 == _bbr) {
          $9GameData.GameData.isOwnAd = false;
          $9EventManager.EventManager.getInstance().postEvent($9GameEvent.GameEvent.EVENT_GAME_UPDATE_AD_COUPONS);
          $9ToastManager.ToastManager.getInstance().show("今日广告已看完，请分享！");
        } else {
          $9ToastManager.ToastManager.getInstance().show("观看完整广告才可以获得奖励！");
        }
        var _bqQ = _OA._rewardComplete.get(p0);
        null != _bqQ && _bqQ(_bbr);
      });
      _SL.onClose(function (p2) {
        cc.game.resume();
        $9AudioManager.AudioManager.getInstance().resumeAll();
        _NY._rewardVideoAd.get(p0).showing = false;
        if (p2 && p2.isEnded) {
          _NY.playing = false;
          console.log("视频播放完毕", p2);
          var _bzU = _OA._rewardComplete.get(p0);
          null != _bzU && _bzU(true);
        } else {
          var _bCD = _OA._rewardComplete.get(p0);
          null != _bCD && _bCD(false);
          console.log("中途退出");
        }
        _NY._rewardVideoAd.get(p0).load().then(function () {}).catch(function (p3) {
          console.log("激励广告加载失败", p3);
        });
      });
      this._rewardVideoAd.set(p0, _SL);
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
    console.log("调取广告", p0);
    var _bRR = this;
    0 == this.playing && (this.playing = true);
    this.create(p0, p1);
    this._rewardVideoAd.get(p0).show().then(function () {
      _bRR._gamePause();
    }).catch(function (p2) {
      console.log("激励广告显示失败", p2);
    });
  };
  _ctor.prototype._gamePause = function () {
    "ios" == _0x29eed1.getSystemInfoSync().platform && ($9SysData.SysData.getInstance().playRewardVideoAd = true);
    console.log(" 激励视频展示成功 ");
    $9AudioManager.AudioManager.getInstance().pauseAll();
  };
  return _JU = cc__decorate([ccp_ccclass], _ctor);
}();
exports.ZFBRewardVideo = exp_ZFBRewardVideo;